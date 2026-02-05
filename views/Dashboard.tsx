
import React from 'react';
import { CardDigital } from '../components/CardDigital';
import { CATEGORIES, ICON_MAP } from '../constants';

interface Props {
  onSelectService: () => void;
}

export const DashboardView: React.FC<Props> = ({ onSelectService }) => {
  const dashboardCategories = CATEGORIES.slice(0, 6);

  return (
    <div className="p-4 pt-6 space-y-6">
      <div className="flex justify-between items-center px-1">
        <h1 className="text-2xl font-bold text-gray-800">My Chișinău Dashboard</h1>
      </div>

      <CardDigital balance="150.00" />

      <div className="grid grid-cols-2 gap-4">
        {dashboardCategories.map((cat) => (
          <button
            key={cat.id}
            onClick={onSelectService}
            className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center hover:shadow-md transition-shadow group"
          >
            <div className="mb-3 text-[#0066FF] group-hover:scale-110 transition-transform">
              {ICON_MAP[cat.icon]}
            </div>
            <span className="text-sm font-semibold text-gray-700 leading-tight">{cat.name}</span>
            <span className="text-[10px] text-gray-400 mt-1">Manage and access services</span>
          </button>
        ))}
      </div>
    </div>
  );
};
