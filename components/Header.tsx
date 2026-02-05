
import React from 'react';
import { User } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="bg-[#0066FF] text-white px-4 py-3 flex justify-between items-center sticky top-0 z-50 shadow-md">
      <div className="font-bold text-xl tracking-wider">MUNAPP</div>
      <div className="flex items-center gap-2 text-sm font-medium">
        <span>My Chișinău Profile</span>
        <div className="bg-white/20 p-1 rounded-full">
          <User className="w-5 h-5" />
        </div>
      </div>
    </header>
  );
};
