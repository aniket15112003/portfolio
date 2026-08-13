import React, { useState } from 'react';
import { GraduationCap, Users, FileCheck, CheckCircle2, Search, Filter, ShieldCheck, FileText } from 'lucide-react';

export const AdmissionsMockup: React.FC = () => {
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  const applicants = [
    { id: 'ADM-2026-001', name: 'Rohan Sharma', course: 'MCA - Computer Applications', status: 'Approved', score: '92.4%', date: '2026-08-10' },
    { id: 'ADM-2026-002', name: 'Priya Verma', course: 'B.CS - Computer Science', status: 'Under Review', score: '88.1%', date: '2026-08-11' },
    { id: 'ADM-2026-003', name: 'Aditya Kulkarni', course: 'MCA - Computer Applications', status: 'Documents Pending', score: '85.6%', date: '2026-08-12' },
  ];

  const filtered = applicants.filter(a =>
    a.name.toLowerCase().includes(search.toLowerCase()) ||
    a.id.toLowerCase().includes(search.toLowerCase()) ||
    a.course.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-white rounded-xl overflow-hidden border border-slate-200 shadow-lg text-slate-800 font-sans text-xs sm:text-sm">
      {/* Header */}
      <div className="bg-slate-900 text-white p-3.5 flex items-center justify-between border-b border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-purple-600 text-white flex items-center justify-center font-bold">
            <GraduationCap className="w-4 h-4" />
          </div>
          <div>
            <h4 className="font-bold text-white text-xs sm:text-sm">Admissions Portal v2.0</h4>
            <p className="text-[10px] text-slate-400 font-mono">Laravel • PHP • MySQL • Workflow Engine</p>
          </div>
        </div>
        <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-[10px] font-mono border border-emerald-500/20">
          Academic Year 2026-27 Active
        </span>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-3 gap-2 p-3 bg-slate-50 border-b border-slate-200 text-center">
        <div className="p-2 bg-white rounded-lg border border-slate-200">
          <p className="text-[10px] font-bold text-slate-400 uppercase">Total Applications</p>
          <p className="text-sm font-bold text-slate-900">1,248</p>
        </div>
        <div className="p-2 bg-white rounded-lg border border-slate-200">
          <p className="text-[10px] font-bold text-slate-400 uppercase">Seats Allocated</p>
          <p className="text-sm font-bold text-purple-600">380 / 420</p>
        </div>
        <div className="p-2 bg-white rounded-lg border border-slate-200">
          <p className="text-[10px] font-bold text-slate-400 uppercase">Verification Speed</p>
          <p className="text-sm font-bold text-emerald-600">Automated</p>
        </div>
      </div>

      {/* Main Table */}
      <div className="p-3">
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <div className="relative flex-1 max-w-xs">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search applicant name, ID, or course..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-md pl-8 pr-3 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-purple-600"
            />
          </div>
          <span className="text-[11px] text-slate-400 font-mono">Showing {filtered.length} applicants</span>
        </div>

        <div className="overflow-x-auto border border-slate-200 rounded-lg">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-[10px] uppercase font-bold text-slate-500 border-b border-slate-200">
                <th className="p-2">Application ID</th>
                <th className="p-2">Student Name</th>
                <th className="p-2">Program</th>
                <th className="p-2">Merit CET Score</th>
                <th className="p-2">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {filtered.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/80">
                  <td className="p-2 font-mono text-purple-600 font-bold">{item.id}</td>
                  <td className="p-2 font-medium text-slate-900">{item.name}</td>
                  <td className="p-2 text-slate-600 text-[11px]">{item.course}</td>
                  <td className="p-2 font-bold text-slate-800">{item.score}</td>
                  <td className="p-2">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      item.status === 'Approved' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
                      item.status === 'Under Review' ? 'bg-amber-50 text-amber-700 border border-amber-200' :
                      'bg-slate-100 text-slate-600'
                    }`}>
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
