
import React from 'react';

interface UploaderProps {
  onFileSelect: (file: File) => void;
  isLoading: boolean;
}

const Uploader: React.FC<UploaderProps> = ({ onFileSelect, isLoading }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onFileSelect(e.target.files[0]);
    }
  };

  return (
    <div className="relative group">
      <div className={`
        border-2 border-dashed rounded-2xl p-12 flex flex-col items-center transition-all duration-300
        ${isLoading ? 'border-indigo-300 bg-indigo-50' : 'border-slate-300 bg-white hover:border-indigo-500 hover:bg-slate-50'}
      `}>
        <div className={`
          w-20 h-20 rounded-full flex items-center justify-center mb-6 transition-transform group-hover:scale-110
          ${isLoading ? 'bg-indigo-100 animate-pulse' : 'bg-slate-100 text-slate-400 group-hover:bg-indigo-100 group-hover:text-indigo-600'}
        `}>
          <i className={`fas ${isLoading ? 'fa-spinner fa-spin' : 'fa-cloud-arrow-up'} text-3xl`}></i>
        </div>
        
        <h3 className="text-lg font-semibold text-slate-800 mb-2">
          {isLoading ? 'Processing Invoice...' : 'Upload your Invoice'}
        </h3>
        <p className="text-slate-500 text-center max-w-sm mb-6">
          Support PDF or Image formats. We'll extract data and generate a valid UBL 2.1 XML for Elfatoora.
        </p>

        {!isLoading && (
          <label className="cursor-pointer bg-indigo-600 text-white px-8 py-3 rounded-xl font-medium hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200">
            Select File
            <input 
              type="file" 
              className="hidden" 
              accept=".pdf,image/*" 
              onChange={handleChange}
              disabled={isLoading}
            />
          </label>
        )}
      </div>
      
      {isLoading && (
        <div className="mt-8">
           <div className="flex items-center justify-between text-xs font-semibold text-slate-500 uppercase tracking-widest mb-2 px-1">
            <span>Analyzing structure</span>
            <span>85%</span>
           </div>
           <div className="w-full bg-slate-200 rounded-full h-2">
              <div className="bg-indigo-600 h-2 rounded-full animate-[progress_2s_ease-in-out_infinite]" style={{ width: '85%' }}></div>
           </div>
        </div>
      )}
    </div>
  );
};

export default Uploader;
