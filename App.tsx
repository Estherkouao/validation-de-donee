
import React, { useState, useCallback } from 'react';
import Layout from './components/Layout';
import FileUploader from './components/FileUploader';
import Dashboard from './components/Dashboard';
import ValidationResults from './components/ValidationResults';
import AiInsights from './components/AiInsights';
import { analyzeDataWithGemini } from './services/geminiService';
import { validateData } from './services/dataValidator';
import { DataRow, ValidationError, DataQualitySummary, AIAnalysisResult } from './types';
import { Play, Download, Trash2, LayoutDashboard, ListChecks, Sparkle } from 'lucide-react';

const App: React.FC = () => {
  const [data, setData] = useState<DataRow[] | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'errors' | 'ai'>('dashboard');
  
  const [analysis, setAnalysis] = useState<AIAnalysisResult | null>(null);
  const [validation, setValidation] = useState<{ errors: ValidationError[], summary: DataQualitySummary } | null>(null);

  const handleFileSelect = useCallback(async (parsedData: DataRow[], name: string) => {
    setIsLoading(true);
    setFileName(name);
    setData(parsedData);

    try {
      // Step 1: Get AI Analysis (schema + rules)
      const sample = parsedData.slice(0, 10); // Send first 10 rows as sample
      const aiResult = await analyzeDataWithGemini(sample);
      setAnalysis(aiResult);

      // Step 2: Run Local Validation based on AI rules
      const valResult = validateData(parsedData, aiResult.suggestedRules);
      setValidation(valResult);
      
      setActiveTab('dashboard');
    } catch (error) {
      console.error(error);
      alert("Une erreur est survenue lors de l'analyse des données.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  const reset = () => {
    setData(null);
    setFileName(null);
    setAnalysis(null);
    setValidation(null);
  };

  const exportCleanedData = () => {
    if (!data || !validation) return;
    // Exporting rows that don't have CRITICAL errors
    const errorRows = new Set(validation.errors.filter(e => e.severity === 'error').map(e => e.row));
    const cleanedData = data.filter((_, i) => !errorRows.has(i + 1));
    
    const headers = Object.keys(data[0]);
    const csvRows = [
      headers.join(','),
      ...cleanedData.map(row => headers.map(h => `"${row[h] || ''}"`).join(','))
    ];
    
    const blob = new Blob([csvRows.join('\n')], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.setAttribute('hidden', '');
    a.setAttribute('href', url);
    a.setAttribute('download', `cleaned_${fileName}`);
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <Layout>
      <div className="space-y-12">
        {/* Hero Section */}
        <section className="text-center space-y-4">
          <h2 className="text-4xl font-extrabold text-slate-900 tracking-tight">
            Validez vos données avec l'IA
          </h2>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto">
            Chargez vos fichiers, laissez notre pipeline intelligent définir les règles et identifier les anomalies en quelques secondes.
          </p>
        </section>

        {/* Uploader Section */}
        <div className="max-w-3xl mx-auto">
          <FileUploader 
            onFileSelect={handleFileSelect} 
            isLoading={isLoading} 
            fileName={fileName}
            onReset={reset}
          />
        </div>

        {/* Analysis Result Section */}
        {validation && analysis && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Action Bar */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
              <div className="flex bg-white p-1 rounded-xl border border-slate-200 shadow-sm w-full sm:w-auto">
                <button
                  onClick={() => setActiveTab('dashboard')}
                  className={`flex-1 sm:flex-none px-6 py-2.5 rounded-lg text-sm font-bold flex items-center justify-center gap-2 transition-all ${
                    activeTab === 'dashboard' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  <LayoutDashboard className="w-4 h-4" /> Dashboard
                </button>
                <button
                  onClick={() => setActiveTab('errors')}
                  className={`flex-1 sm:flex-none px-6 py-2.5 rounded-lg text-sm font-bold flex items-center justify-center gap-2 transition-all ${
                    activeTab === 'errors' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  <ListChecks className="w-4 h-4" /> Anomalies ({validation.errors.length})
                </button>
                <button
                  onClick={() => setActiveTab('ai')}
                  className={`flex-1 sm:flex-none px-6 py-2.5 rounded-lg text-sm font-bold flex items-center justify-center gap-2 transition-all ${
                    activeTab === 'ai' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  <Sparkle className="w-4 h-4" /> Intelligence IA
                </button>
              </div>

              <div className="flex items-center gap-3 w-full sm:w-auto">
                <button 
                  onClick={exportCleanedData}
                  className="flex-1 sm:flex-none bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all shadow-sm active:scale-95"
                >
                  <Download className="w-4 h-4" /> Exporter Données Sains
                </button>
                <button 
                  onClick={reset}
                  className="p-2.5 bg-white border border-slate-200 rounded-xl text-slate-400 hover:text-rose-600 hover:border-rose-100 transition-all shadow-sm"
                  title="Réinitialiser"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Content Tabs */}
            <div className="space-y-12">
              {activeTab === 'dashboard' && (
                <Dashboard summary={validation.summary} aiScore={analysis.dataQualityScore} />
              )}
              {activeTab === 'errors' && (
                <ValidationResults errors={validation.errors} />
              )}
              {activeTab === 'ai' && (
                <AiInsights analysis={analysis} />
              )}
            </div>
          </div>
        )}

        {/* Features Preview (Empty State) */}
        {!validation && !isLoading && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12 border-t border-slate-200">
            <div className="space-y-3">
              <div className="bg-blue-100 w-10 h-10 rounded-lg flex items-center justify-center">
                <Sparkle className="w-6 h-6 text-blue-600" />
              </div>
              <h4 className="font-bold text-slate-800 text-lg">Analyse Sémantique</h4>
              <p className="text-sm text-slate-500">
                Gemini identifie automatiquement les types complexes (emails, devises, formats de dates) sans configuration manuelle.
              </p>
            </div>
            <div className="space-y-3">
              <div className="bg-emerald-100 w-10 h-10 rounded-lg flex items-center justify-center">
                <Play className="w-6 h-6 text-emerald-600" />
              </div>
              <h4 className="font-bold text-slate-800 text-lg">Validation en Temps Réel</h4>
              <p className="text-sm text-slate-500">
                Des milliers de lignes validées instantanément contre des règles déduites intelligemment.
              </p>
            </div>
            <div className="space-y-3">
              <div className="bg-indigo-100 w-10 h-10 rounded-lg flex items-center justify-center">
                <Download className="w-6 h-6 text-indigo-600" />
              </div>
              <h4 className="font-bold text-slate-800 text-lg">Exportation Nettoyée</h4>
              <p className="text-sm text-slate-500">
                Générez instantanément une version propre de votre dataset en excluant les lignes corrompues.
              </p>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default App;
