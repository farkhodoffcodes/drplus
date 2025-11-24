import React, { useState } from 'react';
import { Activity, ArrowUpRight } from 'lucide-react';

interface BodyViewerProps {
  onPartClick: (part: string) => void;
}

export const BodyViewer: React.FC<BodyViewerProps> = ({ onPartClick }) => {
  const [activePart, setActivePart] = useState<string | null>('heart');

  return (
    <div className="relative h-full w-full flex items-center justify-center">
      {/* 
        Using a high-quality conceptual image to match the requested design aesthetic 
        as generating a realistic rigged 3D human in raw code is not feasible for this format.
      */}
      <div className="relative h-[600px] w-[300px] transition-all duration-500">
        {/* Silhouette / Mannequin Image */}
        <img 
            src="https://images.unsplash.com/photo-1618498082410-b4aa22193b38?q=80&w=1000&auto=format&fit=crop" 
            alt="Human Model Analysis"
            className="h-full w-full object-cover rounded-[4rem] grayscale contrast-125 opacity-90 mix-blend-multiply filter brightness-75"
            style={{ objectPosition: 'center' }}
        />
        
        {/* Overlay Gradient for the "Model" look */}
        <div className="absolute inset-0 bg-gradient-to-t from-gray-100 via-transparent to-transparent pointer-events-none"></div>

        {/* Interactive Hotspot: Heart */}
        <button 
            onClick={() => { setActivePart('heart'); onPartClick('heart'); }}
            className={`absolute top-[30%] left-[55%] w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${activePart === 'heart' ? 'bg-white shadow-[0_0_15px_rgba(255,255,255,0.8)] scale-110' : 'bg-white/30 hover:bg-white/60'}`}
        >
            <div className="w-3 h-3 bg-gray-900 rounded-full animate-pulse"></div>
        </button>

         {/* Floating Card Connection Line */}
         {activePart === 'heart' && (
             <svg className="absolute top-[30%] left-[55%] overflow-visible pointer-events-none w-64 h-64" style={{ transform: 'translate(-110%, -20%)' }}>
                 <path d="M 100 40 L 180 40 L 200 60" fill="none" stroke="rgba(0,0,0,0.1)" strokeWidth="2" strokeDasharray="4 4" />
                 <circle cx="200" cy="60" r="4" fill="white" stroke="black" strokeWidth="2" />
             </svg>
         )}

        {/* Floating Diagnosis Card */}
        {activePart === 'heart' && (
            <div className="absolute top-[22%] -left-[50%] bg-white p-4 rounded-2xl shadow-xl w-48 animate-fade-in-up border border-gray-100">
                <div className="flex items-start justify-between mb-2">
                    <div className="bg-red-500 text-white p-1.5 rounded-lg">
                        <Activity size={16} />
                    </div>
                    <div className="text-xs text-gray-400 font-mono">12.06.2024</div>
                </div>
                <h3 className="text-lg font-bold text-gray-900 leading-tight">Arrhythmia</h3>
                <p className="text-xs text-gray-500 mt-1">4 medications • 3 weeks</p>
                
                <div className="mt-3 flex items-center gap-2 pt-3 border-t border-gray-50">
                    <img src="https://picsum.photos/id/1005/30/30" className="w-6 h-6 rounded-full" alt="Dr" />
                    <div className="flex-1">
                        <div className="text-[10px] font-bold text-gray-800">Dr. Rosser</div>
                        <div className="text-[9px] text-gray-500">Cardiologist</div>
                    </div>
                    <button className="bg-gray-900 text-white p-1 rounded-full">
                        <ArrowUpRight size={12} />
                    </button>
                </div>
            </div>
        )}
      </div>
    </div>
  );
};
