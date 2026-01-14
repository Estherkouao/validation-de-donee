
import React from 'react';
import { Sparkles, Lightbulb, Wand2, Info } from 'lucide-react';
import { AIAnalysisResult } from '../types';

interface AiInsightsProps {
  analysis: AIAnalysisResult;
}

const AiInsights: React.FC<AiInsightsProps> = ({ analysis }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {/* Rules & Logic */}
      <div className="bg-gradient-to-br from-indigo-50 to-blue-50 p-6 rounded-2xl border border-indigo-100 shadow-sm">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-indigo-600 p-2 rounded-lg">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <h3 className="text-lg font-bold text-slate-800">Logique de Validation IA</h3>
        </div>
        <div className="space-y-4">
          {analysis.suggestedRules.map((rule, i) => (
            <div key={i} className="bg-white/80 backdrop-blur-sm p-4 rounded-xl border border-indigo-100">
              <div className="flex items-center justify-between mb-2">
                <span className="font-bold text-slate-800 text-sm">{rule.field}</span>
                <span className="text-[10px] font-bold bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded uppercase">
                  {rule.type}
                </span>
              </div>
              <p className="text-xs text-slate-500 italic mb-2">"{rule.description}"</p>
              <div className="flex flex-wrap gap-2">
                {rule.required && <span className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded">Obligatoire</span>}
                {rule.min !== undefined && <span className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded">Min: {rule.min}</span>}
                {rule.max !== undefined && <span className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded">Max: {rule.max}</span>}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Observations & Suggestions */}
      <div className="space-y-8">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-amber-100 p-2 rounded-lg">
              <Lightbulb className="w-5 h-5 text-amber-600" />
            </div>
            <h3 className="text-lg font-bold text-slate-800">Observations Qualitatives</h3>
          </div>
          <ul className="space-y-3">
            {analysis.observations.map((obs, i) => (
              <li key={i} className="flex gap-3 text-sm text-slate-600">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0"></span>
                {obs}
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-emerald-100 p-2 rounded-lg">
              <Wand2 className="w-5 h-5 text-emerald-600" />
            </div>
            <h3 className="text-lg font-bold text-slate-800">Actions de Nettoyage Recommandées</h3>
          </div>
          <ul className="space-y-3">
            {analysis.cleaningSuggestions.map((sug, i) => (
              <li key={i} className="flex gap-3 text-sm text-slate-600">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0"></span>
                {sug}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default AiInsights;
