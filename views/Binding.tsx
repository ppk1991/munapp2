
import React, { useState, useEffect } from 'react';
import { Loader2, CheckCircle2 } from 'lucide-react';
import { CardDigital } from '../components/CardDigital';

interface Props {
  onComplete: () => void;
}

export const BindingView: React.FC<Props> = ({ onComplete }) => {
  const [step, setStep] = useState<'loading' | 'bound'>('loading');

  useEffect(() => {
    const timer = setTimeout(() => {
      setStep('bound');
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="p-6">
      <div className="text-center mb-10 mt-8">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Profile & Card Binding</h1>
      </div>

      <div className="bg-white rounded-3xl shadow-lg p-8 border border-gray-50 mb-8 min-h-[300px] flex flex-col items-center justify-center">
        {step === 'loading' ? (
          <div className="text-center space-y-6">
            <p className="text-gray-500 text-sm leading-relaxed max-w-xs mx-auto">
              The system is loading your personal profile and determining your eligibility for various services...
            </p>
            <div className="flex flex-col items-center gap-3">
              <Loader2 className="w-12 h-12 text-[#0066FF] animate-spin" />
              <span className="font-bold text-[#0066FF] animate-pulse">Loading profile and eligibility...</span>
            </div>
          </div>
        ) : (
          <div className="text-center w-full animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-yellow-50 text-yellow-800 px-4 py-2 rounded-lg inline-flex items-center gap-2 mb-6 font-semibold text-sm border border-yellow-200">
              <CheckCircle2 className="w-4 h-4 text-green-500" />
              Profile loaded, card bound
            </div>
            
            <p className="text-gray-500 text-sm mb-6 leading-relaxed">
              Based on your data, the "Cardul Chișinăuianului" will be bound to your profile or a new one will be issued.
            </p>

            <div className="scale-95 origin-center">
              <CardDigital balance="150.00" />
            </div>

            <button
              onClick={onComplete}
              className="mt-6 bg-[#0066FF] hover:bg-blue-700 text-white font-bold py-3 px-10 rounded-xl transition-all shadow-md shadow-blue-200"
            >
              Proceed to Dashboard
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
