import React from 'react';
import { EXPERIENCE_LIST, EDUCATION_LIST } from '../data/portfolioData';
import { Briefcase, GraduationCap, Calendar, MapPin, CheckCircle2 } from 'lucide-react';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-20 sm:py-28 bg-[#fafafa] relative border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider mb-3">
            <Briefcase className="w-3.5 h-3.5" /> Professional History & Track Record
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
            Work Experience
          </h2>
          <p className="text-slate-600 text-base sm:text-lg mt-2">
            Hands-on software development across enterprise web systems, database architectures, and API backends.
          </p>
        </div>

        {/* Experience Timeline Item */}
        <div className="space-y-12 max-w-4xl">
          {EXPERIENCE_LIST.map((exp) => (
            <div
              key={exp.id}
              className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm relative overflow-hidden space-y-6"
            >
              {/* Top Accent Line */}
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700"></div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-5">
                <div>
                  <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200/80 text-xs font-bold font-mono inline-block mb-2">
                    {exp.role}
                  </span>
                  <h3 className="text-2xl font-black text-slate-900">{exp.company}</h3>
                </div>

                <div className="text-left sm:text-right space-y-1">
                  <span className="text-xs font-bold text-slate-700 font-mono flex items-center sm:justify-end gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-blue-600" /> {exp.period}
                  </span>
                  <span className="text-xs text-slate-500 font-medium flex items-center sm:justify-end gap-1">
                    <MapPin className="w-3.5 h-3.5" /> {exp.location}
                  </span>
                </div>
              </div>

              {/* Description Narrative */}
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed font-normal">
                "{exp.description}"
              </p>

              {/* Key Bullet Highlights */}
              <div className="space-y-2.5 bg-slate-50 p-4 sm:p-5 rounded-2xl border border-slate-200/60">
                <p className="text-xs font-bold text-slate-900 uppercase tracking-wider">Key Contributions & Technical Impact</p>
                <div className="space-y-2">
                  {exp.highlights.map((highlight, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technologies Badges Strip */}
              <div className="pt-2">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Technologies Used</p>
                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-slate-100 border border-slate-200/80 rounded-lg text-slate-800 font-mono text-xs font-semibold"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
