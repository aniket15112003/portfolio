import React from 'react';
import { WHY_WORK_POINTS } from '../data/portfolioData';
import { ShieldCheck, CheckCircle2 } from 'lucide-react';

export const WhyMe: React.FC = () => {
  return (
    <section className="py-20 sm:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Banner */}
        <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 lg:p-16 relative overflow-hidden shadow-xl">
          <div className="relative z-10 max-w-4xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30 text-xs font-bold font-mono uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4 text-blue-400" /> Why Work With Me
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
              I don't just build websites.{' '}
              <span className="text-blue-400">I build systems that make work easier.</span>
            </h2>

            {/* 3 Key Advantages Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-slate-800">
              {WHY_WORK_POINTS.map((point) => (
                <div key={point.title} className="bg-slate-950/60 p-6 rounded-2xl border border-slate-800/80 space-y-2">
                  <div className="w-8 h-8 rounded-lg bg-blue-500/10 text-blue-400 flex items-center justify-center font-bold">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-white text-base pt-2">{point.title}</h3>
                  <p className="text-xs text-slate-300 leading-relaxed">{point.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

