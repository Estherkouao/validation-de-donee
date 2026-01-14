
import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, Legend 
} from 'recharts';
import { DataQualitySummary, FieldStat } from '../types';
import { AlertCircle, AlertTriangle, CheckCircle, Percent } from 'lucide-react';

interface DashboardProps {
  summary: DataQualitySummary;
  aiScore: number;
}

const Dashboard: React.FC<DashboardProps> = ({ summary, aiScore }) => {
  const pieData = [
    { name: 'Lignes Valides', value: summary.validRows, color: '#10B981' },
    { name: 'Erreurs Critiques', value: summary.errorCount, color: '#EF4444' },
    { name: 'Avertissements', value: summary.warningCount, color: '#F59E0B' },
  ];

  const fieldData = Object.entries(summary.fieldStats).map(([name, stats]) => ({
    name,
    missing: stats.missing,
    valid: summary.totalRows - stats.missing
  }));

  const stats = [
    { label: 'Total Lignes', value: summary.totalRows, icon: CheckCircle, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Complétude', value: `${summary.completeness}%`, icon: Percent, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'Erreurs', value: summary.errorCount, icon: AlertCircle, color: 'text-rose-600', bg: 'bg-rose-50' },
    { label: 'Score IA', value: `${aiScore}/100`, icon: AlertTriangle, color: 'text-indigo-600', bg: 'bg-indigo-50' },
  ];

  return (
    <div className="space-y-8">
      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
            <div className={`${stat.bg} p-3 rounded-xl`}>
              <stat.icon className={`w-6 h-6 ${stat.color}`} />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500">{stat.label}</p>
              <p className="text-2xl font-bold text-slate-800">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Quality Mix */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold text-slate-800 mb-6">Répartition de la Qualité</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend verticalAlign="bottom" height={36} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Field Stats */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold text-slate-800 mb-6">Complétude par Champ</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={fieldData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip 
                  cursor={{ fill: '#F8FAFC' }} 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} 
                />
                <Bar dataKey="valid" fill="#3B82F6" radius={[4, 4, 0, 0]} name="Valides" stackId="a" />
                <Bar dataKey="missing" fill="#F87171" radius={[4, 4, 0, 0]} name="Manquants" stackId="a" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
