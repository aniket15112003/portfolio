import React from 'react';
import { Project } from '../types';
import { X, CheckCircle2, Code2, Server, ExternalLink, ShieldCheck, Cpu } from 'lucide-react';
import { AiAttendanceMockup } from './mockups/AiAttendanceMockup';
import { LaravelEnterpriseMockup } from './mockups/LaravelEnterpriseMockup';
import { RestaurantPosMockup } from './mockups/RestaurantPosMockup';
import { ApnaMessMockup } from './mockups/ApnaMessMockup';
import { ThreeRestaurantMockup } from './mockups/ThreeRestaurantMockup';
import { NeveSamajMockup } from './mockups/NeveSamajMockup';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  const renderMockup = () => {
    switch (project.mockupType) {
      case 'ai_attendance': return <AiAttendanceMockup />;
      case 'laravel_enterprise': return <LaravelEnterpriseMockup />;
      case 'restaurant_pos': return <RestaurantPosMockup />;
      case 'apna_mess': return <ApnaMessMockup />;
      case 'three_restaurant': return <ThreeRestaurantMockup />;
      case 'neve_samaj': return <NeveSamajMockup />;
      default: return null;
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-4xl w-full border border-slate-200 shadow-2xl overflow-hidden relative max-h-[92vh] flex flex-col my-auto">
        {/* Modal Top Sticky Header */}
        <div className="p-4 sm:p-6 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800 shrink-0">
          <div>
            <span className="text-xs font-mono px-2.5 py-1 rounded bg-blue-500/20 text-blue-300 border border-blue-500/30 font-semibold">
              {project.category}
            </span>
            <h3 className="text-xl sm:text-2xl font-black text-white mt-1.5">{project.title}</h3>
            <p className="text-xs text-slate-400 font-mono">{project.subtitle}</p>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-4 sm:p-8 overflow-y-auto space-y-8 flex-1">
          {/* Interactive Live Mockup Container */}
          <div className="space-y-2">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
              <Cpu className="w-4 h-4 text-blue-600" /> Interactive Live Interface Preview
            </p>
            {renderMockup()}
          </div>

          {/* Detailed Overview */}
          <div className="space-y-3">
            <h4 className="text-lg font-bold text-slate-900">System Architecture & Overview</h4>
            <p className="text-slate-600 text-sm leading-relaxed">
              {project.longDescription}
            </p>
          </div>

          {/* Technology Stack Grid */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Technology Stack</h4>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 bg-slate-100 border border-slate-200/80 rounded-xl text-slate-800 font-mono text-xs font-semibold shadow-2xs"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Key Features Bullet List */}
          <div className="space-y-3 bg-slate-50 p-5 rounded-2xl border border-slate-200/80">
            <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Key Engineering Features</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {project.features.map((feature, idx) => (
                <div key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Bottom Sticky Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <span className="text-xs text-slate-500 font-medium">
            Real enterprise & production implementation
          </span>

          <button
            onClick={onClose}
            className="px-5 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl transition cursor-pointer"
          >
            Close Case Study
          </button>
        </div>
      </div>
    </div>
  );
};
