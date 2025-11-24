import React, { useState, useEffect } from 'react';
import { HealthCharts } from './HealthCharts';
import { BodyViewer } from './BodyViewer';
import { DiseaseHistory } from './DiseaseHistory';
import { AppointmentList } from './AppointmentList';
import { getHealthDiagnosis } from '../services/geminiService';
import { Sparkles } from 'lucide-react';

export const DashboardPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'indicators' | 'diagnosis'>('indicators');
  const [diagnosis, setDiagnosis] = useState<string | null>(null);
  const [isLoadingDiagnosis, setIsLoadingDiagnosis] = useState(false);

  const handleGenerateDiagnosis = async () => {
    setIsLoadingDiagnosis(true);
    const metrics = {
      bp: '100/67',
      hr: '95',
      ph: '11', 
      hgb: '8.23',
      rbc: '4.99'
    };
    const result = await getHealthDiagnosis(metrics);
    setDiagnosis(result);
    setIsLoadingDiagnosis(false);
  };

  useEffect(() => {
    if (activeTab === 'diagnosis' && !diagnosis) {
        handleGenerateDiagnosis();
    }
  }, [activeTab]);

  return (
      <div className="flex gap-6 h-full animate-fade-in">
        {/* Center Column */}
        <div className="flex-[2] flex flex-col h-full py-2">
          
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Health overview</h1>
            
            <div className="bg-white p-1 rounded-full flex shadow-sm">
                <button 
                    onClick={() => setActiveTab('indicators')}
                    className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${activeTab === 'indicators' ? 'bg-gray-900 text-white shadow-md' : 'text-gray-500 hover:text-gray-900'}`}
                >
                    Health indicators
                </button>
                <button 
                    onClick={() => setActiveTab('diagnosis')}
                    className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${activeTab === 'diagnosis' ? 'bg-gray-900 text-white shadow-md' : 'text-gray-500 hover:text-gray-900'}`}
                >
                    Diagnosis
                </button>
            </div>
          </div>

          <div className="flex-1 flex flex-col relative overflow-y-auto no-scrollbar pr-1">
              <div className="flex flex-1 gap-6 min-h-[400px]">
                  {/* Left: Charts */}
                  <div className="w-[45%] flex flex-col">
                    <HealthCharts />
                    
                    {activeTab === 'diagnosis' && (
                        <div className="mt-4 bg-blue-50 border border-blue-100 p-4 rounded-3xl animate-fade-in">
                             <div className="flex items-center gap-2 text-blue-600 mb-2">
                                <Sparkles size={18} />
                                <span className="font-bold text-sm">AI Insight</span>
                             </div>
                             <p className="text-sm text-blue-900 leading-relaxed">
                                {isLoadingDiagnosis ? (
                                    <span className="animate-pulse">Analyzing vitals...</span>
                                ) : (
                                    diagnosis
                                )}
                             </p>
                        </div>
                    )}
                  </div>

                  {/* Center: Human Model */}
                  <div className="flex-1 relative">
                      <BodyViewer onPartClick={(part) => console.log(part)} />
                  </div>
              </div>

              {/* Bottom: History */}
              <DiseaseHistory />
          </div>
        </div>

        {/* Right Column: Appointments */}
        <div className="w-96 h-full py-2">
            <AppointmentList />
        </div>
      </div>
  );
};