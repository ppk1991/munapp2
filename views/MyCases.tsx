
import React from 'react';
import { CASES } from '../constants';
import { ChevronRight, Filter } from 'lucide-react';

export const MyCasesView: React.FC = () => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Approved': return 'bg-green-100 text-green-700 border-green-200';
      case 'Pending Review': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'Resolved': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Completed': return 'bg-purple-100 text-purple-700 border-purple-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  return (
    <div className="p-4 pt-6 animate-in fade-in duration-300">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">My Cases History</h1>
        <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-lg">
          <Filter className="w-5 h-5" />
        </button>
      </div>

      <div className="space-y-4">
        {CASES.map((item) => (
          <div key={item.id} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex justify-between items-center hover:shadow-md transition-shadow group">
            <div className="space-y-1">
              <h3 className="font-bold text-gray-800 text-sm group-hover:text-[#0066FF] transition-colors">{item.title}</h3>
              <div className="flex flex-wrap items-center gap-2">
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${getStatusColor(item.status)}`}>
                  Status: {item.status}
                </span>
                <span className="text-[10px] text-gray-400 font-medium italic">Authority: {item.authority}</span>
              </div>
            </div>
            
            <button className="bg-[#0066FF] text-white text-[10px] font-bold py-2 px-4 rounded-lg flex items-center gap-1 hover:bg-blue-700 active:scale-95 transition-all">
              View Details
            </button>
          </div>
        ))}
      </div>

      <div className="mt-10 p-4 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200 text-center">
        <p className="text-xs text-gray-500 font-medium">Cases view a comprehensive history of all municipal interactions and cases.</p>
      </div>
    </div>
  );
};
