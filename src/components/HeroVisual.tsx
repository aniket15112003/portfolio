import React, { useState } from 'react';
import { Code2, Server, Database, Globe, Check, Copy } from 'lucide-react';

export const HeroVisual: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const developerCode = `const developer = {
  name: "Aniket Joshi",
  role: "Web Developer",
  stack: ["Laravel", "React", "PHP", "MySQL"]
};`;

  const copyCode = () => {
    navigator.clipboard.writeText(developerCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative w-full max-w-[520px] mx-auto p-2 sm:p-4 select-none">
      {/* Background Soft Subtle Glow */}
      <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/5 via-purple-500/5 to-blue-500/5 rounded-3xl blur-2xl -z-10" />

      {/* Main 2D Code Editor Card */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-xl overflow-hidden relative">
        {/* Header Bar */}
        <div className="bg-slate-950 px-4 py-3 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
            <span className="ml-2 text-xs font-mono text-slate-400">developer.ts</span>
          </div>
          <button
            onClick={copyCode}
            className="text-slate-400 hover:text-slate-200 transition text-xs flex items-center gap-1 font-mono cursor-pointer"
            title="Copy snippet"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-400">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>

        {/* Code Body */}
        <div className="p-4 sm:p-5 font-mono text-xs sm:text-sm leading-relaxed text-slate-200">
          <pre className="text-slate-100">
            <code>
              <span className="text-purple-400">const</span> <span className="text-blue-400">developer</span> = &#123;{'\n'}
              {'  '}<span className="text-slate-400">name</span>: <span className="text-emerald-300">"Aniket Joshi"</span>,{'\n'}
              {'  '}<span className="text-slate-400">role</span>: <span className="text-emerald-300">"Web Developer"</span>,{'\n'}
              {'  '}<span className="text-slate-400">stack</span>: [<span className="text-amber-300">"Laravel"</span>, <span className="text-amber-300">"React"</span>, <span className="text-amber-300">"PHP"</span>, <span className="text-amber-300">"MySQL"</span>]{'\n'}
              &#125;;
            </code>
          </pre>
        </div>

        {/* Code Footer Status */}
        <div className="bg-slate-950/80 px-4 py-2 border-t border-slate-800 flex items-center justify-between text-[11px] font-mono text-slate-400">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-emerald-400 font-medium">Ready for new projects</span>
          </div>
          <span>UTF-8 • TypeScript</span>
        </div>
      </div>

      {/* 2D Floating Feature Badges around editor */}
      <div className="absolute -top-3 -left-2 bg-white/95 border border-slate-200 rounded-xl px-3 py-2 shadow-md flex items-center gap-2 text-xs font-bold text-slate-800 hover:border-blue-300 transition-colors">
        <div className="w-6 h-6 rounded-lg bg-red-50 text-red-600 flex items-center justify-center font-bold">
          <Server className="w-3.5 h-3.5" />
        </div>
        <span>Laravel</span>
      </div>

      <div className="absolute -top-2 -right-2 bg-white/95 border border-slate-200 rounded-xl px-3 py-2 shadow-md flex items-center gap-2 text-xs font-bold text-slate-800 hover:border-blue-300 transition-colors">
        <div className="w-6 h-6 rounded-lg bg-cyan-50 text-cyan-600 flex items-center justify-center font-bold">
          <Code2 className="w-3.5 h-3.5" />
        </div>
        <span>React</span>
      </div>

      <div className="absolute -bottom-3 -left-2 bg-white/95 border border-slate-200 rounded-xl px-3 py-2 shadow-md flex items-center gap-2 text-xs font-bold text-slate-800 hover:border-blue-300 transition-colors">
        <div className="w-6 h-6 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center font-bold">
          <Globe className="w-3.5 h-3.5" />
        </div>
        <span>REST API</span>
      </div>

      <div className="absolute -bottom-2 -right-2 bg-white/95 border border-slate-200 rounded-xl px-3 py-2 shadow-md flex items-center gap-2 text-xs font-bold text-slate-800 hover:border-blue-300 transition-colors">
        <div className="w-6 h-6 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
          <Database className="w-3.5 h-3.5" />
        </div>
        <span>MySQL</span>
      </div>
    </div>
  );
};
