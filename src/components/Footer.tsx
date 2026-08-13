import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { ArrowUp } from 'lucide-react';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-white pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-slate-800 items-start">
          {/* Left Column Brand */}
          <div className="md:col-span-6 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center font-extrabold text-lg shadow-lg">
                AJ
              </div>
              <div>
                <h3 className="font-black tracking-tight text-white text-xl">ANIKET JOSHI</h3>
                <p className="text-xs font-semibold text-blue-400">Full-Stack Developer</p>
              </div>
            </div>

            <p className="text-slate-400 text-xs sm:text-sm max-w-sm leading-relaxed">
              Laravel • React • Mobile Apps • AI & Computer Vision. <br />
              {PERSONAL_INFO.shortIntro}
            </p>
          </div>

          {/* Right Column Links */}
          <div className="md:col-span-6 flex flex-wrap justify-between gap-8">
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Navigation</p>
              <ul className="space-y-2 text-xs font-medium text-slate-300">
                {['home', 'about', 'skills', 'projects', 'experience', 'services', 'contact'].map((nav) => (
                  <li key={nav}>
                    <button
                      onClick={() => onNavigate(nav)}
                      className="hover:text-blue-400 transition cursor-pointer capitalize"
                    >
                      {nav}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col justify-between items-start md:items-end">
              <button
                onClick={scrollToTop}
                className="p-3 rounded-full bg-slate-900 hover:bg-blue-600 border border-slate-800 text-slate-300 hover:text-white transition shadow-md cursor-pointer group"
                aria-label="Back to top"
              >
                <ArrowUp className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 Aniket Joshi. All rights reserved.</p>
          <p className="font-mono text-[11px]">
            Designed with Apple + Linear + Vercel design principles
          </p>
        </div>
      </div>
    </footer>
  );
};
