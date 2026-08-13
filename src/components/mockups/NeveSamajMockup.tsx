import React, { useState } from 'react';
import { Search, Users, Phone, MapPin, ExternalLink, ShieldCheck, Heart } from 'lucide-react';

export const NeveSamajMockup: React.FC = () => {
  const [searchFilter, setSearchFilter] = useState('');

  const members = [
    { name: 'Rajesh N. Neve', occupation: 'Civil Engineer', location: 'Jalgaon, MH', phone: '+91 98230 *****', bloodGroup: 'O+' },
    { name: 'Dr. Sunita Neve', occupation: 'Pediatrician', location: 'Mumbai, MH', phone: '+91 98901 *****', bloodGroup: 'A+' },
    { name: 'Aniket V. Joshi', occupation: 'Software Developer', location: 'Mumbai, MH', phone: '+91 91580 *****', bloodGroup: 'B+' },
  ];

  const filtered = members.filter(m => 
    m.name.toLowerCase().includes(searchFilter.toLowerCase()) || 
    m.occupation.toLowerCase().includes(searchFilter.toLowerCase())
  );

  return (
    <div className="bg-white rounded-xl overflow-hidden border border-slate-200 shadow-lg text-slate-800 font-sans text-xs sm:text-sm">
      {/* Directory Portal Bar */}
      <div className="bg-slate-900 text-slate-100 p-3 sm:p-4 flex items-center justify-between border-b border-slate-800">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-teal-600 flex items-center justify-center font-bold text-white text-xs">
            N
          </div>
          <div>
            <h5 className="font-semibold text-white text-xs sm:text-sm">Neve Samaj Sampark Directory</h5>
            <p className="text-[10px] text-slate-400 font-mono">Laravel + Inertia.js + React Monolith</p>
          </div>
        </div>

        <span className="px-2.5 py-1 rounded-full bg-teal-500/10 text-teal-400 border border-teal-500/20 text-[10px] font-mono flex items-center gap-1">
          <ShieldCheck className="w-3 h-3" /> SPA Inertia Active
        </span>
      </div>

      {/* Directory Search Header */}
      <div className="p-3 bg-slate-50 border-b border-slate-200">
        <div className="relative">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search member name, profession, or city..."
            value={searchFilter}
            onChange={(e) => setSearchFilter(e.target.value)}
            className="w-full bg-white border border-slate-200 rounded-lg pl-9 pr-3 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-teal-500"
          />
        </div>
      </div>

      {/* Directory Cards List */}
      <div className="p-3 space-y-2 max-h-56 overflow-y-auto">
        {filtered.map((m, idx) => (
          <div key={idx} className="p-2.5 rounded-lg border border-slate-200/80 bg-white hover:border-teal-500/40 transition flex items-center justify-between">
            <div className="space-y-0.5">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-slate-900 text-xs">{m.name}</span>
                <span className="px-1.5 py-0.2 rounded bg-rose-50 text-rose-600 border border-rose-200 text-[9px] font-bold">
                  {m.bloodGroup}
                </span>
              </div>
              <p className="text-[11px] text-slate-500">{m.occupation}</p>
              <p className="text-[10px] text-slate-400 flex items-center gap-1">
                <MapPin className="w-2.5 h-2.5" /> {m.location}
              </p>
            </div>

            <div className="text-right space-y-1">
              <span className="text-[10px] font-mono text-slate-600 bg-slate-100 px-2 py-0.5 rounded block">
                {m.phone}
              </span>
              <button className="text-[10px] text-teal-600 font-semibold hover:underline flex items-center justify-end gap-0.5 cursor-pointer">
                View Profile <ExternalLink className="w-2.5 h-2.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
