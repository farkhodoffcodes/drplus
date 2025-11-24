import React from 'react';
import { Video, MapPin, Calendar as CalendarIcon } from 'lucide-react';

export const AppointmentList: React.FC = () => {
  return (
    <div className="bg-white rounded-[2.5rem] p-8 h-full shadow-sm flex flex-col">
        <div className="flex justify-between items-center mb-8">
            <h2 className="text-xl font-bold text-gray-800">Appointments</h2>
            <button className="p-2 bg-gray-100 rounded-full text-gray-600 hover:bg-gray-200 transition-colors">
                <CalendarIcon size={20} />
            </button>
        </div>

        <div className="flex-1 relative pl-6 border-l border-gray-100 space-y-8">
            {/* Item 1 */}
            <div className="relative group">
                <div className="absolute -left-[29px] top-1 w-3 h-3 rounded-full bg-gray-300 border-2 border-white group-hover:bg-black transition-colors"></div>
                <div className="absolute -left-16 top-0 text-gray-500 text-xs font-bold flex flex-col items-end pr-4">
                    <span className="text-lg text-gray-800">15</span>
                    <span>Jun</span>
                </div>
                
                <div className="bg-gray-50 p-4 rounded-2xl hover:bg-gray-100 transition-colors cursor-pointer">
                    <div className="flex justify-between items-start mb-3">
                         <div>
                             <h4 className="font-bold text-gray-900">Heart auscultation</h4>
                             <p className="text-xs text-gray-500 mt-0.5">9:00 am • 130 W 79th St, NY</p>
                         </div>
                         <div className="bg-white p-1.5 rounded-lg text-gray-400 shadow-sm">
                            <MapPin size={14} />
                         </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <img src="https://picsum.photos/id/1005/40/40" className="w-8 h-8 rounded-full" alt="Dr"/>
                        <div>
                            <div className="text-xs font-bold">Dr. Rosser</div>
                            <div className="text-[10px] text-gray-500">Cardiologist</div>
                        </div>
                    </div>
                </div>
            </div>

             {/* Item 2 - Online */}
             <div className="relative group">
                <div className="absolute -left-[29px] top-1 w-3 h-3 rounded-full bg-red-400 border-2 border-white shadow-[0_0_0_2px_rgba(248,113,113,0.2)]"></div>
                
                <div className="bg-gray-50 p-4 rounded-2xl hover:bg-gray-100 transition-colors cursor-pointer">
                    <div className="flex justify-between items-start mb-3">
                         <div>
                             <h4 className="font-bold text-gray-900">Online consultation</h4>
                             <p className="text-xs text-gray-500 mt-0.5">1:30 pm • Zoom</p>
                         </div>
                         <div className="bg-blue-100 p-1.5 rounded-lg text-blue-500 shadow-sm">
                            <Video size={14} />
                         </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <img src="https://picsum.photos/id/669/40/40" className="w-8 h-8 rounded-full" alt="Dr"/>
                        <div>
                            <div className="text-xs font-bold">Dr. Calzoni</div>
                            <div className="text-[10px] text-gray-500">Therapist</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Item 3 */}
            <div className="relative group">
                <div className="absolute -left-[29px] top-1 w-3 h-3 rounded-full bg-gray-300 border-2 border-white group-hover:bg-black transition-colors"></div>
                <div className="absolute -left-16 top-0 text-gray-500 text-xs font-bold flex flex-col items-end pr-4">
                    <span className="text-lg text-gray-800">21</span>
                    <span>Jun</span>
                </div>
                
                <div className="bg-gray-50 p-4 rounded-2xl hover:bg-gray-100 transition-colors cursor-pointer">
                     <div className="flex justify-between items-start mb-3">
                         <div>
                             <h4 className="font-bold text-gray-900">Annual checkup</h4>
                             <p className="text-xs text-gray-500 mt-0.5">3:00 pm • 234 E 149th St, NY</p>
                         </div>
                         <div className="bg-white p-1.5 rounded-lg text-gray-400 shadow-sm">
                            <MapPin size={14} />
                         </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <img src="https://picsum.photos/id/823/40/40" className="w-8 h-8 rounded-full" alt="Dr"/>
                        <div>
                            <div className="text-xs font-bold">Dr. Perry</div>
                            <div className="text-[10px] text-gray-500">Ophthalmologist</div>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    </div>
  );
};
