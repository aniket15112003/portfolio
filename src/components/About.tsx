import React from 'react';
import { PERSONAL_INFO, QUICK_STATS, EDUCATION_LIST } from '../data/portfolioData';
import { GraduationCap, Code2, Award, Briefcase, CheckCircle2 } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 sm:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider mb-3 border border-blue-100">
            <Code2 className="w-3.5 h-3.5 text-blue-600" /> About Me
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            More Than Just Code.{' '}
            <span className="text-blue-600">I Build Solutions.</span>
          </h2>
        </div>

        {/* 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Narrative Introduction & Education */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-[#fafafa] rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-2xs space-y-4">
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                Software Engineering Philosophy
              </h3>
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
                I build web applications and business systems that simplify real-world workflows. My focus is writing maintainable backend systems, intuitive interfaces, and reliable database-driven applications.
              </p>
            </div>

            {/* Academic Credentials */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-2xs space-y-4">
              <div className="flex items-center gap-2 text-slate-900 font-bold text-sm uppercase tracking-wider">
                <GraduationCap className="w-5 h-5 text-blue-600" /> Academic Qualifications
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {EDUCATION_LIST.map((edu) => (
                  <div key={edu.degree} className="p-4 rounded-xl bg-[#fafafa] border border-slate-200/80">
                    <h4 className="font-bold text-slate-900 text-sm">{edu.degree}</h4>
                    <p className="text-xs text-slate-600 font-medium mt-1">{edu.institution}</p>
                    {edu.achievement && (
                      <span className="inline-block mt-2.5 px-2.5 py-0.5 rounded bg-blue-50 text-blue-700 text-[11px] font-bold border border-blue-200/60">
                        {edu.achievement}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: 4 Stat Cards Grid */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            <div className="bg-[#fafafa] p-6 rounded-2xl border border-slate-200 shadow-2xs hover:border-blue-300 transition-colors">
              <span className="text-3xl sm:text-4xl font-black text-blue-600 tracking-tight">3+</span>
              <p className="text-sm font-bold text-slate-900 mt-2">Years Experience</p>
              <p className="text-xs text-slate-500 mt-1">Professional development</p>
            </div>

            <div className="bg-[#fafafa] p-6 rounded-2xl border border-slate-200 shadow-2xs hover:border-blue-300 transition-colors">
              <span className="text-3xl sm:text-4xl font-black text-purple-600 tracking-tight">10+</span>
              <p className="text-sm font-bold text-slate-900 mt-2">Projects</p>
              <p className="text-xs text-slate-500 mt-1">Systems & applications</p>
            </div>

            <div className="bg-[#fafafa] p-6 rounded-2xl border border-slate-200 shadow-2xs hover:border-blue-300 transition-colors">
              <span className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">Laravel</span>
              <p className="text-sm font-bold text-slate-900 mt-2">Backend Expertise</p>
              <p className="text-xs text-slate-500 mt-1">APIs, DB & Architecture</p>
            </div>

            <div className="bg-[#fafafa] p-6 rounded-2xl border border-slate-200 shadow-2xs hover:border-blue-300 transition-colors">
              <span className="text-2xl sm:text-3xl font-black text-emerald-600 tracking-tight">Full Stack</span>
              <p className="text-sm font-bold text-slate-900 mt-2">Development</p>
              <p className="text-xs text-slate-500 mt-1">End-to-end solutions</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

