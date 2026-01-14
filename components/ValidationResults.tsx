
import React, { useState } from 'react';
import { ValidationError } from '../types';
import { AlertCircle, AlertTriangle, Search, Filter } from 'lucide-react';

interface ValidationResultsProps {
  errors: ValidationError[];
}

const ValidationResults: React.FC<ValidationResultsProps> = ({ errors }) => {
  const [filter, setFilter] = useState<'all' | 'error' | 'warning'>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredErrors = errors.filter(e => {
    const matchesFilter = filter === 'all' || e.severity === filter;
    const matchesSearch = e.field.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         e.message.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h3 className="text-lg font-bold text-slate-800">Détails des Anomalies</h3>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Rechercher..." 
              className="pl-9 pr-4 py-2 bg-slate-50 border-none rounded-lg text-sm focus:ring-2 focus:ring-blue-500 w-full sm:w-64"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex bg-slate-100 p-1 rounded-lg">
            {(['all', 'error', 'warning'] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1 text-xs font-semibold rounded-md transition-all ${
                  filter === f ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                {f === 'all' ? 'Tous' : f === 'error' ? 'Erreurs' : 'Alertes'}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-100">
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Ligne</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Champ</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Gravité</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Message</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Valeur Trouvée</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredErrors.length > 0 ? (
              filteredErrors.map((error, i) => (
                <tr key={i} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4 text-sm font-medium text-slate-600">#{error.row}</td>
                  <td className="px-6 py-4 text-sm font-bold text-slate-800">{error.field}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold ${
                      error.severity === 'error' ? 'bg-rose-50 text-rose-600' : 'bg-amber-50 text-amber-600'
                    }`}>
                      {error.severity === 'error' ? <AlertCircle className="w-3 h-3" /> : <AlertTriangle className="w-3 h-3" />}
                      {error.severity.toUpperCase()}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">{error.message}</td>
                  <td className="px-6 py-4 text-sm font-mono bg-slate-50/30 text-slate-500">
                    {error.value !== undefined ? String(error.value) : <span className="italic">null</span>}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="px-6 py-12 text-center text-slate-400">
                  Aucune anomalie trouvée selon vos critères.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ValidationResults;
