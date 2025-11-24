import React from 'react';
import { LayoutGrid, Calendar, Clock, Settings, LogOut } from 'lucide-react';

interface SidebarProps {
  currentView: string;
  onNavigate: (view: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentView, onNavigate }) => {
  const getButtonClass = (view: string) =>
    `p-3 rounded-2xl transition-all ${
      currentView === view
        ? 'bg-gray-900 text-white shadow-lg shadow-gray-300 scale-105'
        : 'text-gray-400 hover:text-gray-600 hover:bg-gray-100'
    }`;

  return (
    <div className="w-24 bg-white h-[95vh] my-auto rounded-[2rem] flex flex-col items-center py-8 shadow-sm ml-4 sticky top-6">
      <div className="text-2xl font-bold text-gray-800 mb-12">
        Dr<span className="text-red-500">+</span>
      </div>

      <nav className="flex-1 flex flex-col gap-8 w-full items-center">
        <button 
            onClick={() => onNavigate('dashboard')}
            className={getButtonClass('dashboard')}
            aria-label="Dashboard"
        >
          <LayoutGrid size={24} />
        </button>
        <button 
            onClick={() => onNavigate('calendar')}
            className={getButtonClass('calendar')}
            aria-label="Calendar"
        >
          <Calendar size={24} />
        </button>
        <button 
            onClick={() => onNavigate('history')}
            className={getButtonClass('history')}
            aria-label="History"
        >
          <Clock size={24} />
        </button>
        <button 
            onClick={() => onNavigate('settings')}
            className={getButtonClass('settings')}
            aria-label="Settings"
        >
          <Settings size={24} />
        </button>
      </nav>

      <div className="mt-auto flex flex-col gap-6 items-center">
         <button className="p-3 text-gray-400 hover:text-red-500 transition-all">
          <LogOut size={24} />
        </button>
        <div className="relative">
            <img 
                src="https://picsum.photos/id/64/200/200" 
                alt="User" 
                className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-md"
            />
            <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
        </div>
      </div>
    </div>
  );
};