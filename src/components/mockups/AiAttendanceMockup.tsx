import React, { useState, useEffect } from 'react';
import { Camera, CheckCircle2, ShieldCheck, RefreshCw, Cpu, UserCheck, AlertCircle } from 'lucide-react';

export const AiAttendanceMockup: React.FC = () => {
  const [isScanning, setIsScanning] = useState(true);
  const [scanIndex, setScanIndex] = useState(0);

  const mockUsers = [
    { name: 'Aniket Joshi', id: 'EMP-4029', role: 'Full-Stack Lead', match: '98.9%', time: '09:02:14 AM', status: 'Verified' },
    { name: 'Priya Sharma', id: 'EMP-3102', role: 'UI Engineer', match: '97.4%', time: '09:03:41 AM', status: 'Verified' },
    { name: 'Rahul Verma', id: 'EMP-1194', role: 'System Admin', match: '99.1%', time: '09:05:02 AM', status: 'Verified' },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setScanIndex((prev) => (prev + 1) % mockUsers.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  const currentUser = mockUsers[scanIndex];

  return (
    <div className="bg-slate-900 rounded-xl overflow-hidden border border-slate-800 shadow-2xl text-slate-100 font-sans select-none text-xs sm:text-sm">
      {/* Top Stream Bar */}
      <div className="bg-slate-950 px-3 py-2.5 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </span>
          <span className="font-mono text-[11px] font-medium text-slate-300">RTSP Stream // CAM-01 (1080p @ 30FPS)</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20 font-mono text-[10px]">
            InsightFace ONNX
          </span>
          <button
            onClick={() => setIsScanning(!isScanning)}
            className="p-1 hover:bg-slate-800 rounded transition text-slate-400 hover:text-white"
            title="Toggle Scan Simulation"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isScanning ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {/* Camera Feed Visualizer */}
      <div className="relative aspect-[16/9] bg-slate-950 flex items-center justify-center overflow-hidden">
        {/* Simulated Camera Grid Background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:16px_16px]"></div>

        {/* Center Face Target Silhouette */}
        <div className="relative w-40 h-40 sm:w-48 sm:h-48 rounded-2xl border-2 border-emerald-500/80 bg-emerald-500/5 backdrop-blur-[2px] flex flex-col items-center justify-center p-3 transition-all duration-500">
          {/* Target Corner Reticles */}
          <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-emerald-400 -mt-1 -ml-1"></div>
          <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-emerald-400 -mt-1 -mr-1"></div>
          <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-emerald-400 -mb-1 -ml-1"></div>
          <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-emerald-400 -mb-1 -mr-1"></div>

          {/* Scanning Bar */}
          {isScanning && (
            <div className="absolute inset-x-0 h-0.5 bg-emerald-400 shadow-[0_0_8px_#34d399] animate-pulse top-1/2 -translate-y-1/2"></div>
          )}

          {/* Avatar Icon */}
          <div className="w-16 h-16 rounded-full bg-slate-800/80 border border-slate-700 flex items-center justify-center mb-2 shadow-inner">
            <UserCheck className="w-8 h-8 text-emerald-400" />
          </div>

          {/* Face Detection Bounding Tag */}
          <div className="bg-slate-900/90 border border-emerald-500/50 rounded px-2 py-1 text-center backdrop-blur shadow-md">
            <p className="font-semibold text-emerald-300 text-xs">{currentUser.name}</p>
            <p className="text-[10px] text-slate-400 font-mono">Embedding Match: <span className="text-emerald-400 font-bold">{currentUser.match}</span></p>
          </div>
        </div>

        {/* Stream Overlay Meta */}
        <div className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur border border-slate-800 rounded px-2 py-1 text-[10px] text-slate-300 font-mono">
          Detection: <span className="text-emerald-400">YOLOv8-Face</span> | Latency: <span className="text-blue-400">14ms</span>
        </div>

        <div className="absolute bottom-3 right-3 bg-slate-900/80 backdrop-blur border border-slate-800 rounded px-2.5 py-1 text-[10px] text-emerald-400 flex items-center gap-1.5 font-medium">
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>Attendance Recorded</span>
        </div>
      </div>

      {/* Recent Attendance Logs Strip */}
      <div className="bg-slate-900 p-3 border-t border-slate-800">
        <div className="flex items-center justify-between text-[11px] text-slate-400 mb-2">
          <span className="font-medium text-slate-300 flex items-center gap-1">
            <Cpu className="w-3.5 h-3.5 text-blue-400" /> Live Detection Stream
          </span>
          <span className="font-mono text-slate-500">MySQL Database Sync: OK</span>
        </div>

        <div className="space-y-1.5">
          {mockUsers.map((user, idx) => (
            <div
              key={user.id}
              className={`flex items-center justify-between p-2 rounded text-xs transition-all ${
                idx === scanIndex ? 'bg-slate-800/90 border border-emerald-500/30 text-white' : 'bg-slate-950/50 text-slate-400'
              }`}
            >
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${idx === scanIndex ? 'bg-emerald-400 animate-ping' : 'bg-slate-600'}`}></div>
                <span className="font-medium text-slate-200">{user.name}</span>
                <span className="text-[10px] font-mono text-slate-500">({user.id})</span>
              </div>
              <div className="flex items-center gap-3 font-mono text-[11px]">
                <span className="text-slate-400">{user.time}</span>
                <span className="px-1.5 py-0.2 rounded bg-emerald-500/10 text-emerald-400 text-[10px] border border-emerald-500/20">
                  {user.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
