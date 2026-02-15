
import React, { useState } from 'react';
import Header from './components/Header';
import Home from './components/Home';
import DeviceAnalyzer from './components/DeviceAnalyzer';
import RecyclingCenters from './components/RecyclingCenters';
import EnvironmentalImpact from './components/EnvironmentalImpact';
import { ViewState, DeviceAnalysis } from './types';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('landing');
  const [analysis, setAnalysis] = useState<DeviceAnalysis | null>(null);

  const handleAnalysisComplete = (data: DeviceAnalysis) => {
    setAnalysis(data);
    setView('impact');
  };

  const renderContent = () => {
    switch (view) {
      case 'landing':
        return <Home onStart={() => setView('identify')} />;
      case 'identify':
        return <DeviceAnalyzer onAnalysisComplete={handleAnalysisComplete} />;
      case 'verify':
        return (
          <div className="max-w-xl mx-auto py-20 px-4 text-center">
            <div className="bg-white rounded-3xl p-12 shadow-sm border border-slate-100">
              <div className="w-20 h-20 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-8">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h2 className="text-3xl font-black text-slate-900 mb-4">Identity Verification</h2>
              <p className="text-slate-500 mb-8">Confirm your identity to receive a verified disposal certificate and potential recycling incentives.</p>
              <button 
                className="w-full py-4 bg-emerald-600 text-white font-bold rounded-2xl hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-200"
                onClick={() => alert("Identity validation simulated successfully!")}
              >
                Scan Biometrics
              </button>
            </div>
          </div>
        );
      case 'map':
        return <RecyclingCenters />;
      case 'impact':
        return (
          <div className="space-y-12 pb-20">
            {analysis && (
              <div className="max-w-4xl mx-auto px-4 pt-10">
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex flex-col md:flex-row gap-8 items-center">
                  <div className="w-24 h-24 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-600 shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold text-slate-800">{analysis.deviceName}</h2>
                    <p className="text-slate-500 mt-1 uppercase font-bold tracking-widest text-xs">{analysis.category}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {analysis.hazardousComponents.map((comp, idx) => (
                        <span key={idx} className="px-3 py-1 bg-red-50 text-red-700 text-xs font-bold rounded-full border border-red-100">
                          ⚠ Contains {comp}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="ml-auto flex gap-3 w-full md:w-auto">
                    <button 
                      onClick={() => setView('map')}
                      className="flex-1 md:flex-none px-6 py-3 bg-emerald-600 text-white font-bold rounded-xl shadow-lg shadow-emerald-200"
                    >
                      Find Center
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                  <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
                    <h3 className="text-xl font-bold text-slate-800 mb-4">Handling Instructions</h3>
                    <ul className="space-y-3">
                      {analysis.handlingInstructions.map((step, i) => (
                        <li key={i} className="flex gap-4 text-slate-600 text-sm">
                          <span className="w-6 h-6 rounded-full bg-slate-100 text-slate-700 flex items-center justify-center text-[10px] font-bold shrink-0">{i + 1}</span>
                          {step}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
                    <h3 className="text-xl font-bold text-slate-800 mb-4">Disposal Advice</h3>
                    <p className="text-slate-600 text-sm leading-relaxed italic">"{analysis.disposalAdvice}"</p>
                  </div>
                </div>
              </div>
            )}
            <EnvironmentalImpact analysis={analysis} />
          </div>
        );
      default:
        return <Home onStart={() => setView('identify')} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Header currentView={view} setView={setView} />
      <main>
        {renderContent()}
      </main>
      
      {/* Persistent Call-to-Action for Mobile */}
      {view !== 'identify' && (
        <div className="md:hidden fixed bottom-6 left-1/2 -translate-x-1/2 w-[calc(100%-48px)] z-40">
          <button 
            onClick={() => setView('identify')}
            className="w-full py-4 bg-emerald-600 text-white font-bold rounded-2xl shadow-2xl shadow-emerald-300 transition-transform active:scale-95 flex items-center justify-center gap-3"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            Identify Waste
          </button>
        </div>
      )}

      <footer className="py-12 px-4 border-t border-slate-100 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center text-white">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            </div>
            <span className="font-bold text-slate-800">EcoCycle AI</span>
          </div>
          <div className="flex gap-8 text-sm font-medium text-slate-500">
            <a href="#" className="hover:text-emerald-600">Privacy Policy</a>
            <a href="#" className="hover:text-emerald-600">Compliance</a>
            <a href="#" className="hover:text-emerald-600">Recycling Standards</a>
          </div>
          <p className="text-slate-400 text-xs">© 2024 EcoCycle AI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
