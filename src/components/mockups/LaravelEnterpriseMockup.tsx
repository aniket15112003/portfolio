import React, { useState } from 'react';
import { Database, ShieldCheck, Download, Filter, Search, ArrowUpRight, BarChart3, CheckCircle, FileText } from 'lucide-react';

export const LaravelEnterpriseMockup: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'roles' | 'logs'>('overview');
  const [searchQuery, setSearchQuery] = useState('');

  const tableData = [
    { id: 'INV-2026-091', client: 'Apex Operations', amount: '$14,250', status: 'Completed', date: '2026-08-12', role: 'Enterprise' },
    { id: 'INV-2026-092', client: 'Zenith Tech Systems', amount: '$8,900', status: 'In Review', date: '2026-08-11', role: 'Commercial' },
    { id: 'INV-2026-093', client: 'Horizon Logistics', amount: '$22,100', status: 'Completed', date: '2026-08-10', role: 'Enterprise' },
  ];

  const filteredData = tableData.filter(item => 
    item.client.toLowerCase().includes(searchQuery.toLowerCase()) || 
    item.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="bg-white rounded-xl overflow-hidden border border-slate-200 shadow-lg text-slate-800 font-sans text-xs sm:text-sm">
      {/* Admin Top Header */}
      <div className="bg-slate-900 text-slate-100 p-3 sm:p-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center font-bold text-white shadow-md">
            L
          </div>
          <div>
            <h4 className="font-semibold text-white text-sm">Enterprise ERP Suite v4.2</h4>
            <p className="text-[11px] text-slate-400 font-mono">Laravel 11 • MySQL 8.0 • RBAC Active</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-2.5 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 text-[11px] font-mono flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5" /> Super Admin
          </span>
          <button 
            onClick={() => alert('Simulated Excel Report Download Initiated')}
            className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded text-xs transition flex items-center gap-1 border border-slate-700 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" /> Export Report
          </button>
        </div>
      </div>

      {/* Analytics KPI Row */}
      <div className="p-3 sm:p-4 bg-slate-50 border-b border-slate-200 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <div className="bg-white p-2.5 rounded-lg border border-slate-200/80 shadow-xs">
          <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Total Revenue</p>
          <p className="text-base font-bold text-slate-900 mt-0.5">$184,250</p>
          <p className="text-[10px] text-emerald-600 font-medium flex items-center gap-0.5">
            +14.2% <ArrowUpRight className="w-3 h-3" />
          </p>
        </div>

        <div className="bg-white p-2.5 rounded-lg border border-slate-200/80 shadow-xs">
          <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Active Workflows</p>
          <p className="text-base font-bold text-slate-900 mt-0.5">142 Units</p>
          <p className="text-[10px] text-blue-600 font-medium">Auto-synced</p>
        </div>

        <div className="bg-white p-2.5 rounded-lg border border-slate-200/80 shadow-xs">
          <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">DB Response</p>
          <p className="text-base font-bold text-emerald-600 mt-0.5">8.4 ms</p>
          <p className="text-[10px] text-slate-500">Indexed MySQL</p>
        </div>

        <div className="bg-white p-2.5 rounded-lg border border-slate-200/80 shadow-xs">
          <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Security Audit</p>
          <p className="text-base font-bold text-slate-900 mt-0.5">Passed</p>
          <p className="text-[10px] text-emerald-600">CSRF / RBAC OK</p>
        </div>
      </div>

      {/* Main Data Table View */}
      <div className="p-3 sm:p-4">
        {/* Table Filters Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
          <div className="relative flex-1 max-w-xs">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search records by client or ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-md pl-8 pr-3 py-1.5 text-xs text-slate-700 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          <div className="flex items-center gap-1.5">
            <button className="px-2 py-1 bg-slate-100 hover:bg-slate-200 rounded text-[11px] font-medium text-slate-700 flex items-center gap-1">
              <Filter className="w-3 h-3 text-slate-500" /> Filter
            </button>
            <span className="text-[11px] text-slate-400 font-mono">Showing {filteredData.length} records</span>
          </div>
        </div>

        {/* Data Table */}
        <div className="overflow-x-auto border border-slate-200 rounded-lg">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                <th className="p-2.5">Invoice ID</th>
                <th className="p-2.5">Client Enterprise</th>
                <th className="p-2.5">Tier</th>
                <th className="p-2.5">Amount</th>
                <th className="p-2.5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-sans text-xs">
              {filteredData.map((row) => (
                <tr key={row.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="p-2.5 font-mono font-medium text-blue-600">{row.id}</td>
                  <td className="p-2.5 font-medium text-slate-800">{row.client}</td>
                  <td className="p-2.5">
                    <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[10px]">
                      {row.role}
                    </span>
                  </td>
                  <td className="p-2.5 font-semibold text-slate-900">{row.amount}</td>
                  <td className="p-2.5">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium inline-flex items-center gap-1 ${
                      row.status === 'Completed' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-amber-50 text-amber-700 border border-amber-200'
                    }`}>
                      <CheckCircle className="w-3 h-3" /> {row.status}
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
