
import React, { useState } from 'react';
import { LogIn, Fingerprint, Mail, Phone, ChevronRight } from 'lucide-react';

interface Props {
  onLogin: () => void;
}

export const LoginView: React.FC<Props> = ({ onLogin }) => {
  const [loginMode, setLoginMode] = useState<'options' | 'email' | 'phone'>('options');

  const renderOptions = () => (
    <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
      <button
        onClick={onLogin}
        className="w-full bg-[#0066FF] hover:bg-blue-700 text-white font-bold py-4 px-6 rounded-2xl flex items-center justify-between transition-all active:scale-[0.98] shadow-lg shadow-blue-100 group"
      >
        <div className="flex items-center gap-3">
          <LogIn className="w-5 h-5" />
          <span>Login with eID</span>
        </div>
        <ChevronRight className="w-4 h-4 opacity-50 group-hover:translate-x-1 transition-transform" />
      </button>

      <button
        onClick={onLogin}
        className="w-full bg-white border border-gray-200 text-gray-700 font-bold py-4 px-6 rounded-2xl flex items-center justify-between transition-all active:scale-[0.98] hover:bg-gray-50 group"
      >
        <div className="flex items-center gap-3 text-blue-600">
          <Fingerprint className="w-5 h-5" />
          <span className="text-gray-700">Biometric Login</span>
        </div>
        <ChevronRight className="w-4 h-4 opacity-30 group-hover:translate-x-1 transition-transform" />
      </button>

      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={() => setLoginMode('email')}
          className="bg-white border border-gray-200 text-gray-700 font-semibold py-3 px-4 rounded-xl flex flex-col items-center gap-2 transition-all active:scale-[0.98] hover:bg-gray-50"
        >
          <Mail className="w-5 h-5 text-gray-400" />
          <span className="text-xs">Email</span>
        </button>
        <button
          onClick={() => setLoginMode('phone')}
          className="bg-white border border-gray-200 text-gray-700 font-semibold py-3 px-4 rounded-xl flex flex-col items-center gap-2 transition-all active:scale-[0.98] hover:bg-gray-50"
        >
          <Phone className="w-5 h-5 text-gray-400" />
          <span className="text-xs">Phone</span>
        </button>
      </div>
    </div>
  );

  const renderEmailForm = () => (
    <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
      <div className="space-y-1 text-left">
        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-1">Email Address</label>
        <input 
          type="email" 
          placeholder="name@example.com"
          className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:outline-none text-sm font-medium"
        />
      </div>
      <button
        onClick={onLogin}
        className="w-full bg-[#0066FF] text-white font-bold py-3 rounded-xl shadow-lg shadow-blue-100"
      >
        Continue
      </button>
      <button 
        onClick={() => setLoginMode('options')}
        className="w-full text-sm font-medium text-gray-400 py-1"
      >
        Back to options
      </button>
    </div>
  );

  const renderPhoneForm = () => (
    <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
      <div className="space-y-1 text-left">
        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-1">Phone Number</label>
        <div className="flex gap-2">
          <div className="bg-gray-100 border border-gray-200 rounded-xl px-3 py-3 text-sm font-bold text-gray-500 flex items-center">
            +373
          </div>
          <input 
            type="tel" 
            placeholder="60 000 000"
            className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:outline-none text-sm font-medium"
          />
        </div>
      </div>
      <button
        onClick={onLogin}
        className="w-full bg-[#0066FF] text-white font-bold py-3 rounded-xl shadow-lg shadow-blue-100"
      >
        Send SMS Code
      </button>
      <button 
        onClick={() => setLoginMode('options')}
        className="w-full text-sm font-medium text-gray-400 py-1"
      >
        Back to options
      </button>
    </div>
  );

  return (
    <div className="flex flex-col items-center justify-center min-h-[85vh] px-6 text-center">
      <div className="mb-10">
        <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-inner">
          <LogIn className="w-8 h-8 text-[#0066FF]" />
        </div>
        <h1 className="text-4xl font-extrabold text-[#0066FF] mb-2 tracking-tight">MUNAPP Login</h1>
        <p className="text-gray-500 font-medium">Digital Gateway to Chișinău</p>
      </div>

      <div className="w-full bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
        <p className="text-gray-500 text-sm mb-8 font-medium">Choose your preferred method to securely access your municipal profile.</p>
        
        {loginMode === 'options' && renderOptions()}
        {loginMode === 'email' && renderEmailForm()}
        {loginMode === 'phone' && renderPhoneForm()}
        
        <div className="mt-8 pt-6 border-t border-gray-50">
          <p className="text-[10px] text-gray-400 leading-relaxed uppercase tracking-tighter font-semibold">
            Secured by Government Trust Infrastructure
          </p>
        </div>
      </div>

      <p className="mt-8 text-xs text-gray-400 max-w-[240px]">
        By logging in, you agree to our <span className="text-blue-500 underline cursor-pointer">Terms</span> and <span className="text-blue-500 underline cursor-pointer">Privacy Policy</span>.
      </p>
    </div>
  );
};
