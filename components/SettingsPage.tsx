import React from 'react';
import { User, Bell, Shield, Moon, Globe } from 'lucide-react';

export const SettingsPage: React.FC = () => {
  return (
    <div className="flex-1 h-full flex gap-6 py-2 animate-fade-in">
         <div className="flex-[1] bg-white rounded-[2.5rem] p-8 shadow-sm flex flex-col h-full overflow-y-auto no-scrollbar">
             <h1 className="text-3xl font-bold text-gray-900 mb-8">Settings</h1>
             
             <div className="flex items-center gap-4 mb-8 p-6 bg-gray-50 rounded-[2rem]">
                <img src="https://picsum.photos/id/64/80/80" className="w-16 h-16 rounded-full object-cover border-2 border-white shadow-md" alt="Profile" />
                <div>
                    <h2 className="font-bold text-xl text-gray-900">Jane Doe</h2>
                    <p className="text-gray-500 text-sm">Patient ID: #8839201</p>
                </div>
                <button className="ml-auto text-sm font-bold text-blue-600 hover:underline bg-blue-50 px-4 py-2 rounded-full">Edit Profile</button>
             </div>

             <div className="space-y-3">
                 <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 ml-2 mt-4">Account</h3>
                 <button className="w-full flex items-center gap-4 p-4 rounded-3xl hover:bg-gray-50 text-left transition-colors border border-transparent hover:border-gray-100">
                     <div className="bg-gray-100 p-3 rounded-2xl"><User size={20} className="text-gray-700"/></div>
                     <div className="flex-1">
                         <span className="font-bold text-gray-800 block">Personal Information</span>
                         <span className="text-xs text-gray-400">Email, Phone, Address</span>
                     </div>
                 </button>
                 <button className="w-full flex items-center gap-4 p-4 rounded-3xl hover:bg-gray-50 text-left transition-colors border border-transparent hover:border-gray-100">
                     <div className="bg-gray-100 p-3 rounded-2xl"><Bell size={20} className="text-gray-700"/></div>
                     <div className="flex-1">
                         <span className="font-bold text-gray-800 block">Notifications</span>
                         <span className="text-xs text-gray-400">Manage alerts and reminders</span>
                     </div>
                     <div className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full min-w-[24px] text-center">2</div>
                 </button>
                 <button className="w-full flex items-center gap-4 p-4 rounded-3xl hover:bg-gray-50 text-left transition-colors border border-transparent hover:border-gray-100">
                     <div className="bg-gray-100 p-3 rounded-2xl"><Shield size={20} className="text-gray-700"/></div>
                     <div className="flex-1">
                         <span className="font-bold text-gray-800 block">Privacy & Security</span>
                         <span className="text-xs text-gray-400">Password, 2FA, Data</span>
                     </div>
                 </button>
             </div>

             <div className="space-y-3 mt-8">
                 <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 ml-2">Preferences</h3>
                 <div className="w-full flex items-center justify-between p-4 rounded-3xl hover:bg-gray-50 transition-colors border border-transparent hover:border-gray-100">
                     <div className="flex items-center gap-4">
                        <div className="bg-gray-100 p-3 rounded-2xl"><Moon size={20} className="text-gray-700"/></div>
                        <span className="font-bold text-gray-800">Dark Mode</span>
                     </div>
                     <div className="w-14 h-8 bg-gray-200 rounded-full p-1 cursor-pointer relative transition-colors hover:bg-gray-300">
                         <div className="w-6 h-6 bg-white rounded-full shadow-sm transform translate-x-0 transition-transform"></div>
                     </div>
                 </div>
                 <div className="w-full flex items-center justify-between p-4 rounded-3xl hover:bg-gray-50 transition-colors border border-transparent hover:border-gray-100">
                     <div className="flex items-center gap-4">
                        <div className="bg-gray-100 p-3 rounded-2xl"><Globe size={20} className="text-gray-700"/></div>
                        <span className="font-bold text-gray-800">Language</span>
                     </div>
                     <span className="text-sm text-gray-400 font-medium bg-white px-3 py-1 rounded-lg shadow-sm">English (US)</span>
                 </div>
             </div>
         </div>
         
         {/* Optional Sidebar for Settings context or Help */}
         <div className="w-96 h-full flex flex-col gap-6">
             <div className="bg-blue-600 rounded-[2.5rem] p-8 shadow-lg text-white flex flex-col justify-between relative overflow-hidden">
                 <div className="relative z-10">
                     <h2 className="text-2xl font-bold mb-2">Dr+ Premium</h2>
                     <p className="text-blue-100 text-sm mb-6">Upgrade for advanced AI diagnostics and 24/7 doctor access.</p>
                     <button className="bg-white text-blue-600 px-6 py-3 rounded-xl font-bold text-sm hover:bg-blue-50 transition-colors">Upgrade Plan</button>
                 </div>
                 {/* Decorative Circles */}
                 <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-blue-500 rounded-full opacity-50"></div>
                 <div className="absolute top-10 -right-10 w-20 h-20 bg-blue-400 rounded-full opacity-30"></div>
             </div>

             <div className="bg-white rounded-[2.5rem] p-8 shadow-sm flex-1">
                 <h3 className="font-bold text-gray-900 mb-4">Support</h3>
                 <div className="space-y-4">
                     <div className="text-sm text-gray-500">Need help with your account?</div>
                     <button className="w-full py-3 border-2 border-gray-100 rounded-xl font-bold text-gray-700 hover:bg-gray-50 transition-colors">Contact Support</button>
                     <button className="w-full py-3 border-2 border-gray-100 rounded-xl font-bold text-gray-700 hover:bg-gray-50 transition-colors">FAQs</button>
                 </div>
             </div>
         </div>
    </div>
  );
}