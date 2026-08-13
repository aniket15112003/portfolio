import React, { useState } from 'react';
import { SKILLS_LIST } from '../data/portfolioData';
import { Skill } from '../types';
import {
  Code, Server, Database, Network, ShieldCheck, Cpu, Atom, FileCode,
  Layout, Palette, Box, Sparkles, Zap, Layers, Smartphone, Compass,
  Wifi, HardDrive, Terminal, Eye, ScanFace, BrainCircuit, UserCheck,
  Focus, Video, CheckCircle2, GitBranch, Github, RefreshCw, Code2, Layers3
} from 'lucide-react';

export const Skills: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  const categories = [
    { id: 'all', label: 'All Technologies' },
    { id: 'backend', label: 'Backend' },
    { id: 'frontend', label: 'Frontend' },
    { id: 'mobile', label: 'Mobile' },
    { id: 'ai_cv', label: 'AI & Computer Vision' },
    { id: 'tools', label: 'Tools & DevOps' },
  ];

  const filteredSkills = selectedCategory === 'all'
    ? SKILLS_LIST
    : SKILLS_LIST.filter(s => s.category === selectedCategory);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code': return Code;
      case 'Server': return Server;
      case 'Database': return Database;
      case 'Network': return Network;
      case 'ShieldCheck': return ShieldCheck;
      case 'Cpu': return Cpu;
      case 'Atom': return Atom;
      case 'FileCode': return FileCode;
      case 'Layout': return Layout;
      case 'Palette': return Palette;
      case 'Box': return Box;
      case 'Sparkles': return Sparkles;
      case 'Zap': return Zap;
      case 'Layers': return Layers;
      case 'Smartphone': return Smartphone;
      case 'Compass': return Compass;
      case 'Wifi': return Wifi;
      case 'HardDrive': return HardDrive;
      case 'Terminal': return Terminal;
      case 'Eye': return Eye;
      case 'ScanFace': return ScanFace;
      case 'BrainCircuit': return BrainCircuit;
      case 'UserCheck': return UserCheck;
      case 'Focus': return Focus;
      case 'Video': return Video;
      case 'CheckCircle2': return CheckCircle2;
      case 'GitBranch': return GitBranch;
      case 'Github': return Github;
      case 'RefreshCw': return RefreshCw;
      case 'Code2': return Code2;
      default: return Code;
    }
  };

  return (
    <section id="skills" className="py-20 sm:py-28 bg-[#fafafa] relative border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider mb-3 border border-blue-100">
              <Cpu className="w-3.5 h-3.5 text-blue-600" /> Technical Skills
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
              Technologies I Work With
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2 max-w-xl font-medium">
              A comprehensive toolkit of languages, frameworks, databases, and development tools.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-1.5 bg-slate-200/70 p-1.5 rounded-2xl border border-slate-300/80">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-1.5 text-xs font-bold rounded-xl transition-all duration-200 cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'text-slate-700 hover:text-slate-900 hover:bg-white/60'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
          {filteredSkills.map((skill) => {
            const IconComponent = getIcon(skill.iconName);
            const isHovered = hoveredSkill === skill.name;

            return (
              <div
                key={skill.name}
                onMouseEnter={() => setHoveredSkill(skill.name)}
                onMouseLeave={() => setHoveredSkill(null)}
                className={`relative p-4 rounded-2xl border transition-all duration-300 cursor-pointer group flex flex-col justify-between ${
                  skill.featured
                    ? 'bg-white border-blue-200 shadow-sm hover:border-blue-500 hover:shadow-md'
                    : 'bg-white border-slate-200/80 shadow-2xs hover:border-slate-400'
                } ${isHovered ? 'scale-[1.03] -translate-y-1' : ''}`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className={`p-2 rounded-xl transition-transform duration-300 group-hover:scale-110 ${
                      skill.category === 'ai_cv' ? 'bg-purple-50 text-purple-600' :
                      skill.category === 'backend' ? 'bg-blue-50 text-blue-600' :
                      skill.category === 'mobile' ? 'bg-emerald-50 text-emerald-600' :
                      skill.category === 'frontend' ? 'bg-sky-50 text-sky-600' : 'bg-slate-100 text-slate-700'
                    }`}>
                      <IconComponent className="w-5 h-5" />
                    </div>

                    {skill.featured && (
                      <span className="px-1.5 py-0.5 rounded bg-blue-100 text-blue-800 font-mono text-[9px] font-bold">
                        Core
                      </span>
                    )}
                  </div>

                  <h3 className="font-extrabold text-slate-900 text-sm group-hover:text-blue-600 transition-colors">
                    {skill.name}
                  </h3>

                  <p className="text-[11px] text-slate-500 line-clamp-2 mt-1 leading-tight font-normal">
                    {skill.description}
                  </p>
                </div>

                <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] font-mono text-slate-400 uppercase">
                  <span>{skill.category.replace('_', ' ')}</span>
                  <span className="group-hover:text-blue-600 font-bold transition-colors">→</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
