
import React, { useState } from 'react';
import { CATEGORIES, ICON_MAP } from '../constants';
import { CreditCard, ArrowRight, Wallet, Info } from 'lucide-react';

interface Props {
  onStartService: () => void;
}

export const ServicesView: React.FC<Props> = ({ onStartService }) => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  if (selectedCategory) {
    return (
      <div className="p-4 pt-6 animate-in fade-in slide-in-from-right-4 duration-300">
        <button onClick={() => setSelectedCategory(null)} className="mb-6 text-[#0066FF] font-medium flex items-center gap-1">
          <ArrowRight className="w-4 h-4 rotate-180" /> Back to Menu
        </button>

        <h1 className="text-2xl font-bold mb-2">Service Interaction & Case Creation</h1>
        <p className="text-gray-500 text-sm mb-6">
          Upon selecting a service, the system initiates the interaction, creating a new case linked to the "Cardul Chișinăuianului".
        </p>

        <div className="mb-8 opacity-80 pointer-events-none grayscale-[0.5]">
          <div className="bg-[#0066FF] rounded-xl p-4 text-white shadow-lg text-center">
            <h2 className="text-sm font-bold">Cardul Chișinăuianului</h2>
            <div className="text-[10px] opacity-80 mt-1">Linked Case Instance</div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-blue-50 border border-blue-100 p-4 rounded-2xl">
            <h3 className="font-bold text-blue-900 mb-2 flex items-center gap-2">
              <Info className="w-4 h-4" /> Selected Service
            </h3>
            <p className="text-sm text-blue-800">Application for {selectedCategory} related permits.</p>
          </div>

          <div className="grid grid-cols-1 gap-4">
            <button
              onClick={onStartService}
              className="bg-[#0066FF] text-white p-4 rounded-2xl font-bold flex flex-col items-center gap-2 hover:bg-blue-700 transition-colors shadow-lg shadow-blue-100"
            >
              <Wallet className="w-6 h-6" />
              <span>Initiate Service (Requires Payment)</span>
              <span className="text-[10px] font-normal opacity-80">Requires processing fee</span>
            </button>

            <button
              onClick={onStartService}
              className="bg-white border-2 border-[#0066FF] text-[#0066FF] p-4 rounded-2xl font-bold flex flex-col items-center gap-2 hover:bg-blue-50 transition-colors"
            >
              <CreditCard className="w-6 h-6" />
              <span>Initiate Service (No Payment)</span>
              <span className="text-[10px] font-normal opacity-80">No immediate fee needed</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 pt-6 animate-in fade-in duration-300">
      <h1 className="text-2xl font-bold text-gray-800 mb-2">Services Menu</h1>
      <p className="text-gray-500 text-sm mb-8">Users can select from various municipal services categorized by their needs.</p>

      <div className="grid grid-cols-2 gap-4">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.name)}
            className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center hover:bg-blue-50 transition-colors group"
          >
            <div className="mb-3 text-[#0066FF] bg-blue-50 p-3 rounded-full group-hover:bg-[#0066FF] group-hover:text-white transition-all">
              {ICON_MAP[cat.icon]}
            </div>
            <span className="text-sm font-bold text-gray-800 mb-1">{cat.name}</span>
            <span className="text-[10px] text-gray-400 leading-tight line-clamp-2">{cat.description}</span>
          </button>
        ))}
      </div>
    </div>
  );
};
