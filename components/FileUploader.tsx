
import React, { useCallback } from 'react';
import { Upload, FileSpreadsheet, X, CheckCircle2 } from 'lucide-react';

interface FileUploaderProps {
  onFileSelect: (data: any[], fileName: string) => void;
  isLoading: boolean;
  fileName: string | null;
  onReset: () => void;
}

const FileUploader: React.FC<FileUploaderProps> = ({ onFileSelect, isLoading, fileName, onReset }) => {
  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const csv = event.target?.result as string;
      // Simple CSV parsing (in a real app, use PapaParse)
      const lines = csv.split('\n');
      const headers = lines[0].split(',').map(h => h.trim().replace(/"/g, ''));
      const rows = lines.slice(1).filter(line => line.trim().length > 0).map(line => {
        const values = line.split(',').map(v => v.trim().replace(/"/g, ''));
        const obj: any = {};
        headers.forEach((h, i) => {
          obj[h] = values[i];
        });
        return obj;
      });
      onFileSelect(rows, file.name);
    };
    reader.readAsText(file);
  }, [onFileSelect]);

  if (fileName) {
    return (
      <div className="bg-white border border-blue-100 rounded-xl p-6 shadow-sm flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="bg-blue-50 p-3 rounded-full">
            <FileSpreadsheet className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <h3 className="font-semibold text-slate-800">{fileName}</h3>
            <p className="text-sm text-slate-500 flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4 text-green-500" /> Prêt pour l'analyse
            </p>
          </div>
        </div>
        <button 
          onClick={onReset}
          className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-400 hover:text-slate-600"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
    );
  }

  return (
    <div className="relative group">
      <input
        type="file"
        accept=".csv"
        onChange={handleFileChange}
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
        disabled={isLoading}
      />
      <div className={`
        border-2 border-dashed rounded-2xl p-12 text-center transition-all
        ${isLoading ? 'bg-slate-50 border-slate-200' : 'bg-white border-slate-300 group-hover:border-blue-400 group-hover:bg-blue-50/30'}
      `}>
        {isLoading ? (
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-4"></div>
            <p className="text-slate-600 font-medium">Analyse des données par l'IA en cours...</p>
          </div>
        ) : (
          <>
            <div className="bg-blue-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
              <Upload className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-lg font-bold text-slate-800 mb-2">Chargez votre fichier CSV</h3>
            <p className="text-slate-500 mb-6 max-w-xs mx-auto">
              Glissez-déposez ou cliquez pour parcourir. Vos données seront analysées automatiquement par l'IA.
            </p>
            <div className="inline-flex items-center gap-2 bg-slate-100 px-4 py-2 rounded-lg text-sm text-slate-600 font-medium">
              <FileSpreadsheet className="w-4 h-4" />
              Supporte CSV (format standard)
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default FileUploader;
