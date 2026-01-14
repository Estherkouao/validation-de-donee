
import React from 'react';
import { Database, ShieldCheck, BarChart3, Settings } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-2 rounded-lg">
              <ShieldCheck className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
              DataValidator AI
            </h1>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <a href="#" className="text-sm font-medium text-slate-600 hover:text-blue-600 flex items-center gap-2">
              <Database className="w-4 h-4" /> Pipeline
            </a>
            <a href="#" className="text-sm font-medium text-slate-600 hover:text-blue-600 flex items-center gap-2">
              <BarChart3 className="w-4 h-4" /> Rapports
            </a>
            <a href="#" className="text-sm font-medium text-slate-600 hover:text-blue-600 flex items-center gap-2">
              <Settings className="w-4 h-4" /> Paramètres
            </a>
          </nav>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>

      <footer className="bg-white border-t border-slate-200 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm text-slate-500">
          &copy; {new Date().getFullYear()} DataValidator AI. Propulsé par Google Gemini.
        </div>
      </footer>
    </div>
  );
};

export default Layout;
