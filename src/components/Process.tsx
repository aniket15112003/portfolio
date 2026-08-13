import React, { useState } from 'react';
import { PROCESS_STEPS } from '../data/portfolioData';
import { GitCommit, CheckCircle2 } from 'lucide-react';

export const Process: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(0);

  return (
    <section className="py-20 sm:py-28 bg-[#fafafa] relative border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider mb-3 border border-blue-100">
            <GitCommit className="w-3.5 h-3.5 text-blue-600" /> Development Process
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
            How I Work
          </h2>
          <p className="text-slate-600 text-base sm:text-lg mt-2 font-medium">
            A clear 4-step process from initial requirements to successful product launch.
          </p>
        </div>

        {/* Desktop Horizontal Connector Bar */}
        <div className="hidden lg:block relative mb-12">
          {/* Connecting Line */}
          <div className="absolute top-1/2 left-0 right-0 h-1 bg-slate-200 -translate-y-1/2 z-0"></div>
          <div
            className="absolute top-1/2 left-0 h-1 bg-blue-600 -translate-y-1/2 z-0 transition-all duration-500"
            style={{ width: `${(activeStep / (PROCESS_STEPS.length - 1)) * 100}%` }}
          ></div>

          {/* Step Nodes Row */}
          <div className="grid grid-cols-4 relative z-10">
            {PROCESS_STEPS.map((step, idx) => (
              <button
                key={step.number}
                onClick={() => setActiveStep(idx)}
                className="flex flex-col items-center cursor-pointer group focus:outline-none"
              >
                <div
                  className={`w-10 h-10 rounded-full border-2 flex items-center justify-center font-mono font-bold text-xs transition-all duration-300 ${
                    activeStep >= idx
                      ? 'bg-blue-600 text-white border-blue-600 shadow-md scale-110'
                      : 'bg-white text-slate-500 border-slate-300 group-hover:border-slate-400'
                  }`}
                >
                  {step.number}
                </div>
                <span className={`text-xs font-bold mt-2.5 transition-colors ${
                  activeStep === idx ? 'text-blue-600 font-extrabold' : 'text-slate-700'
                }`}>
                  {step.title}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Process Steps Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROCESS_STEPS.map((step, idx) => {
            const isActive = activeStep === idx;

            return (
              <div
                key={step.number}
                onClick={() => setActiveStep(idx)}
                className={`p-6 rounded-3xl border transition-all duration-300 cursor-pointer space-y-3 ${
                  isActive
                    ? 'bg-slate-900 text-white border-slate-900 shadow-xl scale-[1.02]'
                    : 'bg-white text-slate-800 border-slate-200/80 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`text-xs font-mono font-black px-2.5 py-1 rounded-full ${
                    isActive ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700'
                  }`}>
                    STEP {step.number}
                  </span>
                  {isActive && <CheckCircle2 className="w-5 h-5 text-emerald-400" />}
                </div>

                <h3 className="text-xl font-black tracking-tight">{step.title}</h3>
                <p className={`text-xs font-semibold ${isActive ? 'text-blue-300' : 'text-blue-600'}`}>
                  {step.description}
                </p>
                <p className={`text-xs leading-relaxed ${isActive ? 'text-slate-300' : 'text-slate-600'}`}>
                  {step.details}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

