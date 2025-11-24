import React from 'react';
import { Plus } from 'lucide-react';

export const DiseaseHistory: React.FC = () => {
  return (
    <div className="w-full mt-6">
        <h2 className="text-lg font-bold text-gray-800 mb-4">Disease history</h2>
        <div className="flex gap-4 overflow-x-auto no-scrollbar pb-4">
            
            {/* Card 1: Chest radiograph */}
            <div className="min-w-[200px] bg-white p-4 rounded-3xl shadow-sm flex flex-col gap-3 hover:-translate-y-1 transition-transform duration-300">
                <div className="flex items-center gap-2">
                    <div className="bg-gray-100 p-2 rounded-full text-gray-600"><div className="w-4 h-4 bg-gray-400 rounded-sm"></div></div>
                    <span className="text-sm font-semibold leading-tight">Chest <br/>radiograph</span>
                </div>
                <div className="h-20 bg-black rounded-xl overflow-hidden relative">
                    <img src="https://prod-images-static.radiopaedia.org/images/1384245/0a1287f4632405538f1c64248680e0_jumbo.jpeg" className="w-full h-full object-cover opacity-80" alt="Xray"/>
                </div>
            </div>

            {/* Card 2: Medications (Active) */}
            <div className="min-w-[220px] bg-white p-4 rounded-3xl shadow-sm flex flex-col justify-between hover:-translate-y-1 transition-transform duration-300">
                <div className="flex items-center gap-2 mb-2">
                     <img src="https://picsum.photos/id/1005/30/30" className="w-8 h-8 rounded-full" alt="Dr" />
                     <div>
                        <div className="text-xs font-bold">Dr. Jaxson</div>
                        <div className="text-[10px] text-gray-400">Gastroenterologist</div>
                     </div>
                </div>
                <div>
                    <div className="text-xs text-gray-400 mb-1">Medications</div>
                    <div className="flex items-center justify-between bg-gray-50 p-2 rounded-xl">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center text-xs">💊</div>
                            <div>
                                <div className="text-xs font-bold text-gray-800">Aflubin</div>
                                <div className="text-[10px] text-gray-400">200 mg</div>
                            </div>
                        </div>
                        <button className="bg-gray-800 text-white w-8 h-8 rounded-full flex items-center justify-center text-xs hover:bg-black transition-colors">
                            +1
                        </button>
                    </div>
                </div>
            </div>

             {/* Card 3: Brain MRI */}
             <div className="min-w-[200px] bg-white p-4 rounded-3xl shadow-sm flex flex-col gap-3 hover:-translate-y-1 transition-transform duration-300">
                <div className="flex items-center gap-2">
                    <div className="bg-gray-100 p-2 rounded-full text-gray-600"><div className="w-4 h-4 bg-gray-400 rounded-sm"></div></div>
                    <span className="text-sm font-semibold leading-tight">Brain <br/>MRI</span>
                </div>
                <div className="h-20 bg-black rounded-xl overflow-hidden flex gap-1 p-1">
                   <img src="https://prod-images-static.radiopaedia.org/images/52685569/c85905784562632521321200303033_jumbo.jpeg" className="w-1/3 h-full object-cover rounded-lg opacity-80" alt="MRI"/>
                   <img src="https://prod-images-static.radiopaedia.org/images/52685569/c85905784562632521321200303033_jumbo.jpeg" className="w-1/3 h-full object-cover rounded-lg opacity-80" alt="MRI"/>
                   <img src="https://prod-images-static.radiopaedia.org/images/52685569/c85905784562632521321200303033_jumbo.jpeg" className="w-1/3 h-full object-cover rounded-lg opacity-80" alt="MRI"/>
                </div>
            </div>

             {/* Card 4: Medications (Another) */}
             <div className="min-w-[220px] bg-white p-4 rounded-3xl shadow-sm flex flex-col justify-between hover:-translate-y-1 transition-transform duration-300">
                <div className="flex items-center gap-2 mb-2">
                     <img src="https://picsum.photos/id/338/30/30" className="w-8 h-8 rounded-full" alt="Dr" />
                     <div>
                        <div className="text-xs font-bold">Dr. Eniston</div>
                        <div className="text-[10px] text-gray-400">Nutritionist</div>
                     </div>
                </div>
                <div>
                    <div className="text-xs text-gray-400 mb-1">Medications</div>
                    <div className="flex items-center justify-between bg-gray-50 p-2 rounded-xl">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center text-xs">💊</div>
                            <div>
                                <div className="text-xs font-bold text-gray-800">Vitamin B12</div>
                                <div className="text-[10px] text-gray-400">150 mg</div>
                            </div>
                        </div>
                        <button className="bg-gray-800 text-white w-8 h-8 rounded-full flex items-center justify-center text-xs hover:bg-black transition-colors">
                            +2
                        </button>
                    </div>
                </div>
            </div>

        </div>
    </div>
  );
};
