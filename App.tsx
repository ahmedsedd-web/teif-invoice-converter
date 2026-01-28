
import React, { useState } from 'react';
import Layout from './components/Layout';
import Uploader from './components/Uploader';
import DataView from './components/DataView';
import { extractInvoiceData } from './services/geminiService';
import { ExtractionResult } from './types';

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<ExtractionResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileSelect = async (file: File) => {
    setIsLoading(true);
    setError(null);

    try {
      const reader = new FileReader();
      reader.onload = async (e) => {
        const base64Data = e.target?.result as string;
        try {
          const extractionResult = await extractInvoiceData(base64Data, file.type);
          setResult(extractionResult);
        } catch (err: any) {
          console.error(err);
          setError("Failed to extract data. Please ensure the file is a clear invoice.");
        } finally {
          setIsLoading(false);
        }
      };
      reader.readAsDataURL(file);
    } catch (err) {
      setError("An error occurred while reading the file.");
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setError(null);
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto w-full">
        {!result ? (
          <div className="space-y-8 py-12">
            <div className="text-center">
              <h2 className="text-4xl font-black text-slate-900 mb-4">Digitize your Tunisian Invoices</h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                Automatic data extraction and UBL 2.1 XML generation compliant with Elfatoora (TTN) standards.
              </p>
            </div>

            <Uploader onFileSelect={handleFileSelect} isLoading={isLoading} />

            {error && (
              <div className="p-4 bg-red-50 border border-red-100 rounded-xl flex items-start space-x-3">
                <i className="fas fa-triangle-exclamation text-red-500 mt-1"></i>
                <div className="text-sm text-red-700 font-medium">{error}</div>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12 border-t border-slate-200">
              <div className="flex flex-col items-center text-center p-4">
                <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mb-4">
                  <i className="fas fa-check-double"></i>
                </div>
                <h4 className="font-bold text-slate-800 mb-1">Compliance</h4>
                <p className="text-sm text-slate-500">Strict UBL 2.1 schema validation for TTN system.</p>
              </div>
              <div className="flex flex-col items-center text-center p-4">
                <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mb-4">
                  <i className="fas fa-bolt"></i>
                </div>
                <h4 className="font-bold text-slate-800 mb-1">Fast Processing</h4>
                <p className="text-sm text-slate-500">AI-powered extraction in seconds from PDF or Images.</p>
              </div>
              <div className="flex flex-col items-center text-center p-4">
                <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mb-4">
                  <i className="fas fa-file-export"></i>
                </div>
                <h4 className="font-bold text-slate-800 mb-1">Ready to Integrate</h4>
                <p className="text-sm text-slate-500">Download XML and import directly into your ERP.</p>
              </div>
            </div>
          </div>
        ) : (
          <DataView result={result} onReset={handleReset} />
        )}
      </div>
    </Layout>
  );
};

export default App;
