import React from 'react';
import { LineChart, Line, XAxis, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { Droplets, Heart, Wind, ArrowUpRight, Plus } from 'lucide-react';

const bloodData = [
  { name: '1', hgb: 6, rbc: 4 },
  { name: '2', hgb: 7, rbc: 3 },
  { name: '3', hgb: 6.5, rbc: 5 },
  { name: '4', hgb: 8, rbc: 4.5 },
  { name: '5', hgb: 7.5, rbc: 4.8 },
  { name: '6', hgb: 8.23, rbc: 4.99 },
];

const heartData = [
  { v: 60 }, { v: 65 }, { v: 62 }, { v: 95 }, { v: 70 }, { v: 75 }, { v: 68 }, { v: 72 }, { v: 65 }, { v: 60 }
];

export const HealthCharts: React.FC = () => {
  return (
    <div className="grid grid-cols-2 gap-4 w-full">
      {/* Blood Cells Card */}
      <div className="bg-white p-5 rounded-3xl shadow-sm relative group hover:shadow-md transition-all">
        <div className="flex justify-between items-start mb-2">
            <div className="flex items-center gap-2">
                <div className="bg-gray-100 p-2 rounded-full text-gray-600">
                    <Droplets size={16} />
                </div>
                <span className="font-semibold text-sm text-gray-700">Blood cells</span>
            </div>
            <button className="text-gray-400 hover:text-gray-900">
                <ArrowUpRight size={16} />
            </button>
        </div>
        <div className="text-xs text-gray-400 mb-4">100/67 mmHg</div>
        
        <div className="h-24 w-full">
             <ResponsiveContainer width="100%" height="100%">
                <LineChart data={bloodData}>
                    <Line type="monotone" dataKey="hgb" stroke="#8884d8" strokeWidth={2} dot={false} />
                    <Line type="monotone" dataKey="rbc" stroke="#ff7373" strokeWidth={2} dot={false} />
                </LineChart>
            </ResponsiveContainer>
        </div>
        <div className="absolute right-4 top-1/2 transform -translate-y-1/2 flex flex-col gap-2 text-xs font-bold">
            <span className="text-purple-500">8.23 <span className="text-gray-300 font-normal">Hgb</span></span>
            <span className="text-red-400">4.99 <span className="text-gray-300 font-normal">RBC</span></span>
        </div>
      </div>

      {/* Acid Balance Card (Simulated Gauge) */}
      <div className="bg-white p-5 rounded-3xl shadow-sm relative hover:shadow-md transition-all">
        <div className="flex justify-between items-start mb-2">
            <div className="flex items-center gap-2">
                <div className="bg-gray-100 p-2 rounded-full text-gray-600">
                    <Wind size={16} />
                </div>
                <span className="font-semibold text-sm text-gray-700">Acid balance</span>
            </div>
            <button className="text-gray-400 hover:text-gray-900">
                <ArrowUpRight size={16} />
            </button>
        </div>
         <div className="text-xs text-gray-400 mb-2">11 pH</div>

         <div className="flex justify-center items-center h-24 relative">
            {/* CSS Gauge Hack */}
            <div className="w-32 h-16 overflow-hidden relative">
                <div className="w-32 h-32 rounded-full border-[12px] border-gray-100 absolute top-0 left-0 box-border"></div>
                <div className="w-32 h-32 rounded-full border-[12px] border-t-red-500 border-r-transparent border-b-transparent border-l-transparent absolute top-0 left-0 box-border transform rotate-45"></div>
            </div>
            <div className="absolute bottom-4 text-center">
                <span className="text-xs text-gray-400">pH scale</span>
            </div>
         </div>
      </div>

       {/* Heart Rate Card */}
       <div className="bg-white p-5 rounded-3xl shadow-sm relative hover:shadow-md transition-all">
        <div className="flex justify-between items-start mb-2">
            <div className="flex items-center gap-2">
                <div className="bg-gray-100 p-2 rounded-full text-gray-600">
                    <Heart size={16} />
                </div>
                <span className="font-semibold text-sm text-gray-700">Heart rate</span>
            </div>
             <button className="text-gray-400 hover:text-gray-900">
                <ArrowUpRight size={16} />
            </button>
        </div>
        <div className="text-xs text-gray-400 mb-2">95 bpm</div>
        
        <div className="h-20 w-full">
             <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={heartData}>
                    <defs>
                        <linearGradient id="colorHeart" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#ef4444" stopOpacity={0.2}/>
                        <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                        </linearGradient>
                    </defs>
                    <Area type="monotone" dataKey="v" stroke="#ef4444" fillOpacity={1} fill="url(#colorHeart)" strokeWidth={2} />
                </AreaChart>
            </ResponsiveContainer>
        </div>
        <div className="mt-1 text-xs text-red-400 text-center">Normal sinus rhythm</div>
      </div>

      {/* Add New Metric Placeholder */}
      <div className="bg-gray-100 rounded-3xl border-2 border-dashed border-gray-300 flex items-center justify-center hover:border-gray-400 transition-all cursor-pointer min-h-[160px]">
            <Plus size={24} className="text-gray-400" />
      </div>
    </div>
  );
};
