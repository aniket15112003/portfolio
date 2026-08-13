import React, { useState } from 'react';
import { PROJECTS_LIST } from '../data/portfolioData';
import { Project } from '../types';
import { ProjectModal } from './ProjectModal';
import { Code2, ArrowUpRight } from 'lucide-react';
import { AiAttendanceMockup } from './mockups/AiAttendanceMockup';
import { LaravelEnterpriseMockup } from './mockups/LaravelEnterpriseMockup';
import { RestaurantPosMockup } from './mockups/RestaurantPosMockup';
import { ApnaMessMockup } from './mockups/ApnaMessMockup';
import { ThreeRestaurantMockup } from './mockups/ThreeRestaurantMockup';
import { NeveSamajMockup } from './mockups/NeveSamajMockup';
import { AdmissionsMockup } from './mockups/AdmissionsMockup';

export const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const renderMockupComponent = (mockupType: string) => {
    switch (mockupType) {
      case 'duradecor':
      case 'laravel_enterprise': 
        return <LaravelEnterpriseMockup />;
      case 'apna_mess': 
        return <ApnaMessMockup />;
      case 'ai_attendance': 
        return <AiAttendanceMockup />;
      case 'restaurant_pos': 
        return <RestaurantPosMockup />;
      case 'admissions': 
        return <AdmissionsMockup />;
      case 'three_restaurant': 
        return <ThreeRestaurantMockup />;
      case 'neve_samaj': 
        return <NeveSamajMockup />;
      default: 
        return <LaravelEnterpriseMockup />;
    }
  };

  return (
    <section id="projects" className="py-20 sm:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider mb-3 border border-blue-100">
            <Code2 className="w-3.5 h-3.5 text-blue-600" /> Featured Work
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
            Selected Work
          </h2>
          <p className="text-slate-600 text-base sm:text-lg mt-2 font-medium">
            Some of the systems and applications I've built.
          </p>
        </div>

        {/* Editorial Layout Projects List */}
        <div className="space-y-16 lg:space-y-24">
          {PROJECTS_LIST.map((project, index) => {
            const isEven = index % 2 === 0;

            return (
              <div
                key={project.id}
                className="bg-[#fafafa] rounded-3xl p-6 sm:p-8 lg:p-10 border border-slate-200/80 shadow-xs hover:shadow-md transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                {/* Left/Right Text Content */}
                <div className={`lg:col-span-5 space-y-5 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-bold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full border border-blue-200/60">
                      Project 0{index + 1}
                    </span>
                    <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                      {project.category}
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-snug">
                    {project.title}
                  </h3>

                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-normal">
                    {project.description}
                  </p>

                  {/* Tech Stack Pills */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 bg-white border border-slate-200 rounded-lg text-slate-700 font-mono text-[11px] font-medium shadow-2xs"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="pt-3 flex flex-wrap items-center gap-3">
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="px-5 py-2.5 bg-slate-900 hover:bg-blue-600 text-white text-xs sm:text-sm font-bold rounded-xl transition-all duration-200 shadow-xs flex items-center gap-2 cursor-pointer group"
                    >
                      <span>Explore Case Study</span>
                      <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </button>
                  </div>
                </div>

                {/* Left/Right Visual Interactive Mockup */}
                <div className={`lg:col-span-7 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                  {renderMockupComponent(project.mockupType)}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};

