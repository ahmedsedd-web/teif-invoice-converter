
import React from 'react';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center space-x-3">
              <div className="bg-indigo-600 p-2 rounded-lg">
                <i className="fas fa-file-invoice text-white text-xl"></i>
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900 tracking-tight">Elfatoora<span className="text-indigo-600 font-black">AI</span></h1>
                <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">TEIF UBL 2.1 Generator</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <span className="hidden md:inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 border border-green-200">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                Compliant with TTN
              </span>
            </div>
          </div>
        </div>
      </nav>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
      <footer className="bg-white border-t border-slate-200 py-6 mt-auto">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-sm text-slate-500">
            &copy; {new Date().getFullYear()} Elfatoora Extractor • Tunisian Electronic Invoice Format Expert
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
