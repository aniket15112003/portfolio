import React from 'react';
import { SERVICES_LIST } from '../data/portfolioData';
import { LayoutGrid, Server, Atom, Network, Building2, Database, ArrowUpRight, CheckCircle2 } from 'lucide-react';

interface ServicesProps {
  onNavigate: (sectionId: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onNavigate }) => {
  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'LayoutGrid': return LayoutGrid;
      case 'Server': return Server;
      case 'Atom': return Atom;
      case 'Network': return Network;
      case 'Building2': return Building2;
      case 'Database': return Database;
      default: return LayoutGrid;
    }
  };

  return (
    <section id="services" className="py-20 sm:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider mb-3 border border-blue-100">
            <LayoutGrid className="w-3.5 h-3.5 text-blue-600" /> Services
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
            What I Can Build For You
          </h2>
          <p className="text-slate-600 text-base sm:text-lg mt-2 font-medium">
            Custom web applications, backend APIs, and business systems designed around real workflows.
          </p>
        </div>

        {/* 6 Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES_LIST.map((service, index) => {
            const IconComponent = getServiceIcon(service.iconName);

            return (
              <div
                key={service.id}
                className="bg-[#fafafa] rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-2xs hover:shadow-lg hover:border-blue-500/40 transition-all duration-300 flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-slate-900 text-white flex items-center justify-center shadow-md group-hover:bg-blue-600 transition-colors">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span className="font-mono text-xs font-bold text-slate-400">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="text-xl font-extrabold text-slate-900 group-hover:text-blue-600 transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                    {service.fullDesc}
                  </p>

                  {/* Deliverables List */}
                  <div className="space-y-1.5 pt-2">
                    <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Key Outputs</p>
                    {service.deliverables.map((item) => (
                      <div key={item} className="flex items-center gap-2 text-xs text-slate-700 font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-200/80 space-y-3">
                  <div className="flex flex-wrap gap-1.5">
                    {service.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-0.5 bg-white border border-slate-200 rounded text-slate-700 font-mono text-[10px] font-semibold"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <button
                    onClick={() => onNavigate('contact')}
                    className="w-full py-2.5 bg-white hover:bg-slate-900 text-slate-900 hover:text-white border border-slate-300 font-bold text-xs rounded-xl transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer shadow-2xs group/btn"
                  >
                    <span>Discuss Requirement</span>
                    <ArrowUpRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

