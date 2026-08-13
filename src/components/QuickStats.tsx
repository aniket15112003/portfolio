import React from 'react';
import { QUICK_STATS } from '../data/portfolioData';
import { Award, Code2, Cpu, Smartphone } from 'lucide-react';

export const QuickStats: React.FC = () => {
  const icons = [Award, Code2, Cpu, Smartphone];

  return (
    <section className="bg-white border-y border-slate-200/80 py-8 relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 divide-y sm:divide-y-0 sm:divide-x divide-slate-100">
          {QUICK_STATS.map((stat, idx) => {
            const IconComponent = icons[idx % icons.length];
            return (
              <div
                key={stat.label}
                className={`flex flex-col items-start p-3 sm:p-4 rounded-xl hover:bg-slate-50/80 transition-all duration-300 ${
                  idx !== 0 ? 'sm:pl-6' : ''
                }`}
              >
                <div className="flex items-center gap-2 mb-1.5">
                  <div className="p-1.5 rounded-lg bg-blue-50 text-blue-600 border border-blue-100">
                    <IconComponent className="w-4 h-4" />
                  </div>
                  <span className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                    {stat.value}
                  </span>
                </div>
                <h4 className="text-xs sm:text-sm font-bold text-slate-800 uppercase tracking-wide">
                  {stat.label}
                </h4>
                <p className="text-xs text-slate-500 font-normal mt-0.5">
                  {stat.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
