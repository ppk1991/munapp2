
import React, { useState } from 'react';
import { CreditCard, ChevronDown, CheckCircle2, ShieldCheck } from 'lucide-react';

interface Props {
  onCancel: () => void;
  onComplete: () => void;
}

export const PaymentView: React.FC<Props> = ({ onCancel, onComplete }) => {
  const [formData, setFormData] = useState({
    type: 'Taxes',
    amount: '',
    ref: ''
  });
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    setTimeout(() => {
      onComplete();
    }, 2000);
  };

  return (
    <div className="p-4 pt-6 animate-in fade-in slide-in-from-bottom-4 duration-300">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Payment via MPay</h1>

      <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-6 shadow-xl border border-gray-50 space-y-6">
        <div className="space-y-4">
          <p className="text-sm text-gray-500 font-medium">Complete payments for services like taxes, utilities, parking, and transport through the integrated MPay system.</p>
          
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-500 px-1 uppercase tracking-wider">Select Service Type</label>
            <div className="relative">
              <select 
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 appearance-none focus:ring-2 focus:ring-blue-500 focus:outline-none text-sm font-medium"
                value={formData.type}
                onChange={(e) => setFormData({...formData, type: e.target.value})}
              >
                <option>Taxes</option>
                <option>Public Transport Monthly Pass</option>
                <option>Parking Permit</option>
                <option>Waste Management Fee</option>
                <option>Electricity (Premier Energy)</option>
                <option>Natural Gas (Moldovagaz)</option>
                <option>Water & Sewerage (Apă-Canal)</option>
                <option>Thermal Energy (Termoelectrica)</option>
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-500 px-1 uppercase tracking-wider">Amount to Pay</label>
            <input 
              type="text" 
              placeholder="e.g., 150.00 MDL"
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:outline-none text-sm font-medium"
              value={formData.amount}
              onChange={(e) => setFormData({...formData, amount: e.target.value})}
              required
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-gray-500 px-1 uppercase tracking-wider">Payment Reference (Optional)</label>
            <input 
              type="text" 
              placeholder="Enter reference number"
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:outline-none text-sm font-medium"
              value={formData.ref}
              onChange={(e) => setFormData({...formData, ref: e.target.value})}
            />
          </div>
        </div>

        <div className="bg-blue-50 p-3 rounded-xl flex items-center gap-3">
          <ShieldCheck className="w-5 h-5 text-blue-600 shrink-0" />
          <p className="text-[10px] text-blue-800 font-medium">Secure payment processed by MPay. Your data is protected by government-grade encryption.</p>
        </div>

        <div className="flex gap-4 pt-4">
          <button 
            type="button"
            onClick={onCancel}
            className="flex-1 bg-gray-500 text-white font-bold py-4 rounded-xl hover:bg-gray-600 transition-colors"
          >
            Cancel
          </button>
          <button 
            type="submit"
            disabled={isProcessing}
            className="flex-[2] bg-[#0066FF] text-white font-bold py-4 rounded-xl hover:bg-blue-700 shadow-lg shadow-blue-200 flex items-center justify-center gap-2 transition-all active:scale-95 disabled:opacity-50"
          >
            {isProcessing ? (
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Processing...
              </span>
            ) : (
              <>
                <CheckCircle2 className="w-5 h-5" />
                <span>Proceed to MPay</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};
