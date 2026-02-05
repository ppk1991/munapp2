
import React from 'react';
import { LayoutDashboard, Grid, History } from 'lucide-react';
import { AppView } from '../types';

interface Props {
  activeView: AppView;
  onNavigate: (view: AppView) => void;
}

export const BottomNav: React.FC<Props> = ({ activeView, onNavigate }) => {
  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'services', label: 'Services', icon: Grid },
    { id: 'my-cases', label: 'My Cases', icon: History },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-[#333333] text-white flex justify-around items-center p-2 z-50">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeView === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onNavigate(tab.id as AppView)}
            className={`flex flex-col items-center gap-1 transition-colors px-6 py-2 rounded-lg ${
              isActive ? 'text-white' : 'text-gray-400'
            }`}
          >
            <Icon className="w-6 h-6" />
            <span className="text-xs font-medium">{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
};
