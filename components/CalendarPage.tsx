import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export const CalendarPage: React.FC = () => {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const dates = Array.from({ length: 35 }, (_, i) => {
    const day = i - 4; 
    if (day <= 0 || day > 30) return null;
    return day;
  });

  const events = [
    { day: 15, type: 'checkup' },
    { day: 21, type: 'consultation' },
    { day: 5, type: 'test' }
  ];

  return (
    <div className="flex-1 h-full flex gap-6 py-2 animate-fade-in">
        {/* Main Calendar Area */}
        <div className="flex-[2] bg-white rounded-[2.5rem] p-8 shadow-sm flex flex-col h-full">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-gray-900">Calendar</h1>
                <div className="flex items-center gap-4">
                    <div className="text-lg font-semibold text-gray-700">June 2024</div>
                    <div className="flex gap-2">
                        <button className="p-2 hover:bg-gray-100 rounded-full text-gray-600"><ChevronLeft size={20}/></button>
                        <button className="p-2 hover:bg-gray-100 rounded-full text-gray-600"><ChevronRight size={20}/></button>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-7 mb-4">
                {days.map(d => (
                    <div key={d} className="text-center text-gray-400 text-sm font-medium py-2">{d}</div>
                ))}
            </div>
            
            <div className="grid grid-cols-7 grid-rows-5 gap-4 flex-1">
                {dates.map((date, idx) => {
                    const event = events.find(e => e.day === date);
                    return (
                        <div key={idx} className={`relative rounded-2xl p-3 flex flex-col justify-between transition-all ${date ? 'hover:bg-gray-50 cursor-pointer' : ''} ${date === 15 ? 'bg-gray-900 text-white hover:bg-gray-800 shadow-lg' : 'bg-white border border-gray-100'}`}>
                           {date && (
                               <>
                                <span className={`text-sm font-bold ${date === 15 ? 'text-white' : 'text-gray-700'}`}>{date}</span>
                                {event && (
                                    <div className="flex gap-1 mt-2">
                                        {event.type === 'checkup' && <div className="w-2 h-2 rounded-full bg-red-400"></div>}
                                        {event.type === 'consultation' && <div className="w-2 h-2 rounded-full bg-blue-400"></div>}
                                        {event.type === 'test' && <div className="w-2 h-2 rounded-full bg-yellow-400"></div>}
                                    </div>
                                )}
                               </>
                           )}
                        </div>
                    )
                })}
            </div>
        </div>

        {/* Sidebar Details for Calendar */}
        <div className="w-96 flex flex-col h-full">
             <div className="bg-white rounded-[2.5rem] p-8 shadow-sm flex-1 h-full flex flex-col">
                <h2 className="text-xl font-bold text-gray-800 mb-6">Upcoming</h2>
                
                <div className="space-y-6 overflow-y-auto no-scrollbar flex-1">
                    <div className="bg-gray-50 p-4 rounded-3xl hover:bg-gray-100 transition-colors cursor-pointer">
                        <div className="text-sm font-bold text-gray-900 mb-1">Heart auscultation</div>
                        <div className="text-xs text-gray-500 mb-3">15 Jun • 09:00 AM</div>
                        <div className="flex items-center gap-3">
                            <img src="https://picsum.photos/id/1005/30/30" className="w-8 h-8 rounded-full" alt="Dr" />
                            <div className="text-xs">
                                <div className="font-bold">Dr. Rosser</div>
                                <div className="text-gray-500">Cardiologist</div>
                            </div>
                        </div>
                    </div>
                    
                    <div className="bg-blue-50 p-4 rounded-3xl hover:bg-blue-100 transition-colors cursor-pointer">
                        <div className="text-sm font-bold text-gray-900 mb-1">Online Consultation</div>
                        <div className="text-xs text-blue-500 mb-3">15 Jun • 01:30 PM</div>
                        <div className="flex items-center gap-3">
                            <img src="https://picsum.photos/id/669/30/30" className="w-8 h-8 rounded-full" alt="Dr" />
                            <div className="text-xs">
                                <div className="font-bold text-gray-900">Dr. Calzoni</div>
                                <div className="text-gray-500">Therapist</div>
                            </div>
                        </div>
                    </div>

                     <div className="bg-gray-50 p-4 rounded-3xl hover:bg-gray-100 transition-colors cursor-pointer">
                        <div className="text-sm font-bold text-gray-900 mb-1">Blood Test</div>
                        <div className="text-xs text-gray-500 mb-3">05 Jun • 08:00 AM</div>
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center text-xs font-bold text-yellow-600">Lab</div>
                            <div className="text-xs">
                                <div className="font-bold">Central Lab</div>
                                <div className="text-gray-500">Diagnostics</div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <button className="w-full py-3 bg-gray-900 text-white rounded-xl text-sm font-bold mt-4 shadow-lg hover:bg-black transition-colors">
                    Add Event
                </button>
             </div>
        </div>
    </div>
  );
}