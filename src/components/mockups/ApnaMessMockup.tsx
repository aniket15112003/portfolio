import React, { useState } from 'react';
import { Smartphone, MapPin, Star, Calendar, User, Search, Heart, Wifi } from 'lucide-react';

export const ApnaMessMockup: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'feed' | 'menu' | 'profile'>('feed');

  const messServices = [
    { name: 'Shree Krishna Veg Mess', rating: '4.8', distance: '0.4 km', timing: '7:00 AM - 10:00 PM', tags: 'Pure Veg • Thali', price: '₹2,800/mo' },
    { name: 'Royal Dining Services', rating: '4.6', distance: '0.9 km', timing: '8:00 AM - 10:30 PM', tags: 'Veg & Non-Veg', price: '₹3,200/mo' },
  ];

  return (
    <div className="flex justify-center p-2">
      {/* Smartphone Outer Shell */}
      <div className="w-full max-w-[280px] sm:max-w-[310px] bg-slate-900 rounded-[32px] p-3 border-4 border-slate-700 shadow-2xl relative text-slate-100 font-sans">
        {/* Phone Notch */}
        <div className="w-24 h-4 bg-slate-950 rounded-b-xl mx-auto absolute top-3 left-1/2 -translate-x-1/2 z-20 flex items-center justify-center">
          <div className="w-3 h-3 rounded-full bg-slate-800 border border-slate-700"></div>
        </div>

        {/* Screen Content */}
        <div className="bg-slate-950 rounded-[24px] pt-8 pb-3 px-3 overflow-hidden border border-slate-800 text-xs flex flex-col h-[380px]">
          {/* Top App Header */}
          <div className="flex items-center justify-between mb-3 px-1">
            <div>
              <span className="text-[10px] text-slate-400 font-medium">Location</span>
              <p className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                <MapPin className="w-3 h-3" /> Mumbai Campus
              </p>
            </div>
            <div className="w-7 h-7 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center">
              <User className="w-3.5 h-3.5 text-slate-300" />
            </div>
          </div>

          {/* Tab Navigation Content */}
          <div className="flex-1 overflow-y-auto pr-0.5 space-y-2.5">
            {activeTab === 'feed' && (
              <>
                {/* Search Bar */}
                <div className="bg-slate-900 rounded-lg p-2 flex items-center gap-2 border border-slate-800 text-slate-400 text-[11px]">
                  <Search className="w-3.5 h-3.5" />
                  <span>Search mess by area or meal type...</span>
                </div>

                {/* Banner Card */}
                <div className="bg-gradient-to-r from-emerald-600 to-teal-600 rounded-xl p-3 text-white shadow-md">
                  <p className="text-[10px] uppercase font-bold tracking-wider opacity-80">ApnaMess App</p>
                  <p className="font-bold text-sm">Monthly Mess Subscriptions</p>
                  <p className="text-[10px] opacity-90 mt-0.5">Explore 20+ verified local student messes</p>
                </div>

                {/* Mess Cards */}
                <div className="space-y-2">
                  {messServices.map((m) => (
                    <div key={m.name} className="bg-slate-900 border border-slate-800 rounded-xl p-2.5 hover:border-emerald-500/40 transition">
                      <div className="flex justify-between items-start">
                        <div>
                          <h6 className="font-bold text-slate-100 text-xs">{m.name}</h6>
                          <p className="text-[10px] text-slate-400">{m.tags}</p>
                        </div>
                        <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-1.5 py-0.5 rounded text-[10px] font-bold flex items-center gap-0.5">
                          <Star className="w-2.5 h-2.5 fill-current" /> {m.rating}
                        </span>
                      </div>
                      <div className="mt-2 pt-2 border-t border-slate-800/80 flex items-center justify-between text-[10px] text-slate-400">
                        <span>{m.distance} away</span>
                        <span className="text-emerald-400 font-bold">{m.price}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}

            {activeTab === 'menu' && (
              <div className="space-y-2">
                <p className="font-bold text-slate-200">Today's Menu Schedule</p>
                <div className="bg-slate-900 p-2.5 rounded-xl border border-slate-800 space-y-2">
                  <div className="flex justify-between text-[11px]">
                    <span className="font-semibold text-emerald-400">Lunch (12:30 PM)</span>
                    <span className="text-slate-400">Unlimited Thali</span>
                  </div>
                  <p className="text-[11px] text-slate-300">Paneer Kadhai, Dal Tadka, Chapati, Rice, Salad, Gulab Jamun</p>
                </div>
              </div>
            )}

            {activeTab === 'profile' && (
              <div className="text-center py-4 space-y-2">
                <div className="w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-500 text-emerald-400 font-bold flex items-center justify-center mx-auto text-sm">
                  AJ
                </div>
                <h6 className="font-bold text-slate-200 text-xs">Aniket Joshi</h6>
                <p className="text-[10px] text-slate-400">Active Pass: Shree Krishna Mess</p>
                <span className="inline-block px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-[10px] border border-emerald-500/20 font-mono">
                  AsyncStorage Cached
                </span>
              </div>
            )}
          </div>

          {/* Bottom App Navigation */}
          <div className="pt-2 border-t border-slate-800 grid grid-cols-3 text-center text-[10px]">
            <button
              onClick={() => setActiveTab('feed')}
              className={`py-1 rounded font-medium transition cursor-pointer ${activeTab === 'feed' ? 'text-emerald-400 font-bold' : 'text-slate-500'}`}
            >
              Explore
            </button>
            <button
              onClick={() => setActiveTab('menu')}
              className={`py-1 rounded font-medium transition cursor-pointer ${activeTab === 'menu' ? 'text-emerald-400 font-bold' : 'text-slate-500'}`}
            >
              Today Menu
            </button>
            <button
              onClick={() => setActiveTab('profile')}
              className={`py-1 rounded font-medium transition cursor-pointer ${activeTab === 'profile' ? 'text-emerald-400 font-bold' : 'text-slate-500'}`}
            >
              Profile
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
