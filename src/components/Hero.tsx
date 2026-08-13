import React from 'react';
import { ArrowRight, MessageSquare, CheckCircle2 } from 'lucide-react';
import { HeroVisual } from './HeroVisual';
import { PERSONAL_INFO } from '../data/portfolioData';

interface HeroProps {
  onNavigate: (sectionId: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  const techPills = ['PHP', 'Laravel', 'React', 'MySQL', 'JavaScript'];

  return (
    <section id="home" className="relative pt-28 sm:pt-36 pb-16 sm:pb-24 bg-[#fafafa] overflow-hidden">
      {/* Background Grid Accent */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f080_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f080_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8 text-left">
            {/* Top Eyebrow Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse"></span>
              <span className="text-xs font-bold tracking-wider text-emerald-800 uppercase">
                {PERSONAL_INFO.availability}
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.08]">
              Building Digital Products{' '}
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-700 bg-clip-text text-transparent">
                That Solve Real Problems.
              </span>
            </h1>

            {/* Supporting Description */}
            <p className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed max-w-2xl">
              I'm Aniket Joshi, a Web Developer specializing in Laravel, PHP, React, APIs, databases, and business management applications.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                onClick={() => onNavigate('projects')}
                className="px-6 py-3.5 bg-slate-900 hover:bg-blue-600 text-white font-bold text-sm sm:text-base rounded-full shadow-md hover:shadow-blue-600/20 transition-all duration-300 flex items-center gap-2 cursor-pointer group"
              >
                <span>View My Work</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => onNavigate('contact')}
                className="px-6 py-3.5 bg-white hover:bg-slate-50 text-slate-900 font-bold text-sm sm:text-base rounded-full border border-slate-300 shadow-2xs hover:border-slate-400 transition-all duration-300 flex items-center gap-2 cursor-pointer"
              >
                <MessageSquare className="w-4 h-4 text-blue-600" />
                <span>Let's Work Together</span>
              </button>
            </div>

            {/* Tech Tags Row */}
            <div className="pt-4 border-t border-slate-200/80 flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mr-1">Primary Tech:</span>
              {techPills.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 bg-white border border-slate-200 rounded-lg text-xs font-mono font-semibold text-slate-700 shadow-2xs"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Right Column: 2D Developer Workspace UI Composition */}
          <div className="lg:col-span-5">
            <HeroVisual />
          </div>
        </div>
      </div>
    </section>
  );
};

