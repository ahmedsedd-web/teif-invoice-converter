
import React, { useState } from 'react';
import { ExtractionResult } from '../types';

interface DataViewProps {
  result: ExtractionResult;
  onReset: () => void;
}

const DataView: React.FC<DataViewProps> = ({ result, onReset }) => {
  const [activeTab, setActiveTab] = useState<'preview' | 'xml'>('preview');
  const [copied, setCopied] = useState(false);

  const { extractedData, ublXml } = result;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(ublXml);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadXml = () => {
    const blob = new Blob([ublXml], { type: 'text/xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Invoice_${extractedData.invoiceNumber || 'New'}.xml`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <button 
            onClick={onReset}
            className="text-slate-500 hover:text-indigo-600 text-sm font-medium flex items-center mb-2"
          >
            <i className="fas fa-arrow-left mr-2"></i>
            Process another invoice
          </button>
          <h2 className="text-2xl font-bold text-slate-900">Extraction Result</h2>
        </div>
        <div className="flex bg-slate-100 p-1 rounded-xl">
          <button
            onClick={() => setActiveTab('preview')}
            className={`px-6 py-2 rounded-lg text-sm font-semibold transition-all ${
              activeTab === 'preview' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            Visual Preview
          </button>
          <button
            onClick={() => setActiveTab('xml')}
            className={`px-6 py-2 rounded-lg text-sm font-semibold transition-all ${
              activeTab === 'xml' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            UBL XML
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        {activeTab === 'preview' ? (
          <div className="p-8">
            {/* Header: Parties */}
            <div className="grid md:grid-cols-2 gap-12 border-b border-slate-100 pb-8 mb-8">
              <div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-4">Supplier</span>
                <h3 className="text-lg font-bold text-slate-900 mb-1">{extractedData.supplier.name}</h3>
                <p className="text-sm text-slate-500 mb-3">{extractedData.supplier.address}</p>
                <div className="inline-flex items-center px-3 py-1 bg-slate-50 rounded-lg border border-slate-200">
                  <span className="text-[10px] font-bold text-slate-400 mr-2">MATRICULE FISCAL</span>
                  <span className="text-sm font-mono font-bold text-indigo-600 tracking-wider">
                    {extractedData.supplier.matriculeFiscal}
                  </span>
                </div>
              </div>
              <div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-4">Client</span>
                <h3 className="text-lg font-bold text-slate-900 mb-1">{extractedData.client.name}</h3>
                <p className="text-sm text-slate-500 mb-3">{extractedData.client.address}</p>
                <div className="inline-flex items-center px-3 py-1 bg-slate-50 rounded-lg border border-slate-200">
                  <span className="text-[10px] font-bold text-slate-400 mr-2">MATRICULE FISCAL</span>
                  <span className="text-sm font-mono font-bold text-indigo-600 tracking-wider">
                    {extractedData.client.matriculeFiscal}
                  </span>
                </div>
              </div>
            </div>

            {/* Invoice Info */}
            <div className="flex flex-wrap gap-8 mb-8">
              <div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-1">Invoice ID</span>
                <span className="font-semibold text-slate-900">{extractedData.invoiceNumber}</span>
              </div>
              <div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-1">Issue Date</span>
                <span className="font-semibold text-slate-900">{extractedData.issueDate}</span>
              </div>
              <div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-1">Currency</span>
                <span className="font-semibold text-indigo-600">{extractedData.currency}</span>
              </div>
            </div>

            {/* Line Items */}
            <div className="overflow-x-auto mb-8">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-slate-100">
                    <th className="py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Description</th>
                    <th className="py-4 text-xs font-bold text-slate-400 uppercase tracking-widest text-right">Qty</th>
                    <th className="py-4 text-xs font-bold text-slate-400 uppercase tracking-widest text-right">Unit Price</th>
                    <th className="py-4 text-xs font-bold text-slate-400 uppercase tracking-widest text-right">VAT %</th>
                    <th className="py-4 text-xs font-bold text-slate-400 uppercase tracking-widest text-right">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {extractedData.lineItems.map((item, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                      <td className="py-4 text-sm text-slate-900 font-medium">{item.description}</td>
                      <td className="py-4 text-sm text-slate-600 text-right">{item.quantity}</td>
                      <td className="py-4 text-sm text-slate-600 text-right">{item.unitPrice.toFixed(3)}</td>
                      <td className="py-4 text-sm text-slate-600 text-right">{item.taxRate}%</td>
                      <td className="py-4 text-sm text-slate-900 font-bold text-right">{item.totalAmount.toFixed(3)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Totals */}
            <div className="flex justify-end">
              <div className="w-full max-w-xs space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Net Amount</span>
                  <span className="font-semibold text-slate-900">{extractedData.netAmount.toFixed(3)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Total VAT</span>
                  <span className="font-semibold text-slate-900">{extractedData.taxTotal.toFixed(3)}</span>
                </div>
                <div className="flex justify-between text-sm pb-3 border-b border-slate-100">
                  <span className="text-slate-500">Timbre Fiscal (Stamp)</span>
                  <span className="font-semibold text-slate-900">{extractedData.stampDuty.toFixed(3)}</span>
                </div>
                <div className="flex justify-between items-center pt-2">
                  <span className="text-lg font-bold text-slate-900">Total Payable</span>
                  <div className="text-2xl font-black text-indigo-600">
                    {extractedData.totalPayable.toFixed(3)} <span className="text-sm font-bold uppercase">{extractedData.currency}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col h-[600px]">
            <div className="bg-slate-900 p-4 flex items-center justify-between border-b border-slate-800">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">UBL 2.1 Standard XML</span>
              <div className="flex space-x-2">
                <button 
                  onClick={copyToClipboard}
                  className="flex items-center px-3 py-1.5 bg-slate-800 text-white rounded-lg text-xs font-semibold hover:bg-slate-700 transition-colors"
                >
                  <i className={`fas ${copied ? 'fa-check text-green-400' : 'fa-copy'} mr-2`}></i>
                  {copied ? 'Copied!' : 'Copy'}
                </button>
                <button 
                  onClick={downloadXml}
                  className="flex items-center px-3 py-1.5 bg-indigo-600 text-white rounded-lg text-xs font-semibold hover:bg-indigo-700 transition-colors"
                >
                  <i className="fas fa-download mr-2"></i>
                  Download
                </button>
              </div>
            </div>
            <pre className="flex-1 bg-slate-950 text-slate-300 p-6 overflow-auto font-mono text-sm scrollbar-thin scrollbar-thumb-slate-800">
              <code>{ublXml}</code>
            </pre>
          </div>
        )}
      </div>
    </div>
  );
};

export default DataView;
