import React from 'react';
import { FileText, Activity, Pill, Search, Filter } from 'lucide-react';

export const HistoryPage: React.FC = () => {
  return (
    <div className="flex-1 h-full flex flex-col py-2 px-2 animate-fade-in">
        <div className="flex justify-between items-center mb-6">
             <h1 className="text-3xl font-bold text-gray-900">Medical History</h1>
             <div className="flex gap-4">
                 <div className="relative">
                     <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                     <input type="text" placeholder="Search records..." className="pl-10 pr-4 py-2 rounded-full border-none shadow-sm bg-white text-sm focus:ring-2 focus:ring-gray-200 outline-none w-64 text-gray-700" />
                 </div>
                 <button className="p-2 bg-white rounded-full text-gray-600 shadow-sm hover:bg-gray-50 transition-colors">
                    <Filter size={20} />
                 </button>
             </div>
        </div>

        <div className="flex-1 bg-white rounded-[2.5rem] p-8 shadow-sm overflow-y-auto no-scrollbar">
             <div className="relative border-l-2 border-gray-100 ml-4 space-y-8 pb-8">
                
                {/* Timeline Item 1 */}
                <div className="relative pl-8">
                    <div className="absolute -left-[9px] top-0 w-4 h-4 bg-red-500 rounded-full border-4 border-white shadow-sm"></div>
                    <div className="text-sm text-gray-400 font-medium mb-2">Today, 12 June 2024</div>
                    
                    <div className="bg-gray-50 p-6 rounded-3xl flex items-center justify-between group hover:bg-gray-100 transition-colors cursor-pointer">
                        <div className="flex items-center gap-4">
                             <div className="bg-red-100 p-3 rounded-2xl text-red-600">
                                <Activity size={24} />
                             </div>
                             <div>
                                <h3 className="font-bold text-gray-800 text-lg">Arrhythmia Diagnosis</h3>
                                <p className="text-gray-500 text-sm">Dr. Rosser • Cardiology</p>
                             </div>
                        </div>
                        <button className="px-4 py-2 bg-white rounded-xl text-sm font-bold text-gray-800 shadow-sm hover:shadow-md transition-all">View Report</button>
                    </div>
                </div>

                {/* Timeline Item 2 */}
                <div className="relative pl-8">
                    <div className="absolute -left-[9px] top-0 w-4 h-4 bg-gray-300 rounded-full border-4 border-white shadow-sm"></div>
                    <div className="text-sm text-gray-400 font-medium mb-2">10 May 2024</div>
                    
                    <div className="bg-gray-50 p-6 rounded-3xl flex items-center justify-between group hover:bg-gray-100 transition-colors cursor-pointer">
                        <div className="flex items-center gap-4">
                             <div className="bg-blue-100 p-3 rounded-2xl text-blue-600">
                                <FileText size={24} />
                             </div>
                             <div>
                                <h3 className="font-bold text-gray-800 text-lg">General Checkup Results</h3>
                                <p className="text-gray-500 text-sm">Dr. Perry • General Practice</p>
                             </div>
                        </div>
                         <div className="flex items-center gap-2 text-sm text-gray-500">
                             <span className="font-bold text-gray-900">3</span> attachments
                         </div>
                    </div>
                </div>

                 {/* Timeline Item 3 */}
                <div className="relative pl-8">
                    <div className="absolute -left-[9px] top-0 w-4 h-4 bg-yellow-400 rounded-full border-4 border-white shadow-sm"></div>
                    <div className="text-sm text-gray-400 font-medium mb-2">22 April 2024</div>
                    
                    <div className="bg-gray-50 p-6 rounded-3xl flex items-center justify-between group hover:bg-gray-100 transition-colors cursor-pointer">
                        <div className="flex items-center gap-4">
                             <div className="bg-yellow-100 p-3 rounded-2xl text-yellow-600">
                                <Pill size={24} />
                             </div>
                             <div>
                                <h3 className="font-bold text-gray-800 text-lg">Prescription Refill</h3>
                                <p className="text-gray-500 text-sm">Pharmacy • Vitamin B12</p>
                             </div>
                        </div>
                        <div className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold">Completed</div>
                    </div>
                </div>

                {/* Timeline Item 4 */}
                <div className="relative pl-8">
                    <div className="absolute -left-[9px] top-0 w-4 h-4 bg-gray-300 rounded-full border-4 border-white shadow-sm"></div>
                    <div className="text-sm text-gray-400 font-medium mb-2">15 March 2024</div>
                    
                    <div className="bg-gray-50 p-6 rounded-3xl flex items-center justify-between group hover:bg-gray-100 transition-colors cursor-pointer">
                        <div className="flex items-center gap-4">
                             <div className="bg-gray-200 p-3 rounded-2xl text-gray-600">
                                <FileText size={24} />
                             </div>
                             <div>
                                <h3 className="font-bold text-gray-800 text-lg">MRI Scan Report</h3>
                                <p className="text-gray-500 text-sm">City Imaging Center</p>
                             </div>
                        </div>
                         <div className="flex items-center gap-2 text-sm text-gray-500">
                             <span className="font-bold text-gray-900">1</span> attachment
                         </div>
                    </div>
                </div>
             </div>
        </div>
    </div>
  );
}