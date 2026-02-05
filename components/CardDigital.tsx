
import React from 'react';

interface Props {
  balance: string;
}

export const CardDigital: React.FC<Props> = ({ balance }) => {
  return (
    <div className="bg-[#0066FF] rounded-xl p-6 text-white shadow-xl relative overflow-hidden mb-6">
      <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl"></div>
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-blue-400/20 rounded-full -ml-12 -mb-12 blur-xl"></div>
      
      <div className="relative z-10">
        <h2 className="text-xl font-bold mb-1">Cardul Chișinăuianului</h2>
        <div className="flex items-center gap-2 mb-4">
          <span className="text-sm font-medium opacity-80">Status:</span>
          <span className="bg-green-500 text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">Active</span>
        </div>
        
        <div className="space-y-3">
          <div>
            <p className="text-[10px] uppercase opacity-70 font-semibold tracking-wider">Linked Services</p>
            <p className="text-sm font-medium">Transport • Parking • Benefits • Payments</p>
          </div>
          
          <div>
            <p className="text-[10px] uppercase opacity-70 font-semibold tracking-wider">Balance / Credits</p>
            <p className="text-2xl font-bold">{balance} MDL</p>
          </div>
        </div>
      </div>
    </div>
  );
};
