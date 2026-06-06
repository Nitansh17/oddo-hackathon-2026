/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  TrendingUp,
  AlertCircle,
  Users,
  DollarSign,
  Plus,
  ArrowRight,
  TrendingDown,
  CheckCircle,
  XCircle,
  FileText,
  Clock,
  Shield,
  Briefcase,
  Layers,
  Sparkles
} from 'lucide-react';
import { initialActivities, initialPOs } from '../data/mockData';

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [tableTab, setTableTab] = useState<'pos' | 'activities'>('pos');
  const [hoveredBar, setHoveredBar] = useState<number | null>(null);

  // Spend details
  const totalSpendMTD = '$428,290.00';
  const spendTrend = '12.5% vs last month';

  // Metrics Data
  const metrics = [
    {
      title: 'Total RFQs',
      value: '12',
      trend: '+8%',
      trendUp: true,
      icon: FileText,
      iconColor: 'text-primary-container bg-primary-container/10'
    },
    {
      title: 'Pending Approvals',
      value: '5',
      trend: 'Urgent',
      trendUp: false,
      isWarning: true,
      icon: AlertCircle,
      iconColor: 'text-error bg-error-container/20'
    },
    {
      title: 'Total Spending',
      value: '$2.3M',
      trend: 'FY24 Q3',
      trendNeutral: true,
      icon: DollarSign,
      iconColor: 'text-primary bg-primary-fixed/30'
    },
    {
      title: 'Active Vendors',
      value: '3',
      trend: '+1 this month',
      trendUp: true,
      icon: Users,
      iconColor: 'text-on-tertiary-fixed-variant bg-tertiary-fixed'
    }
  ];

  // Benchmark chart data
  const chartData = [
    { month: 'AUG', volume: 60, height: '40%' },
    { month: 'SEP', volume: 98, height: '65%' },
    { month: 'OCT', volume: 142, height: '90%', active: true },
    { month: 'NOV', volume: 83, height: '55%' },
    { month: 'DEC', volume: 110, height: '75%' }
  ];

  const handleCreateRFQ = () => {
    navigate('/rfqs?new=true'); // Open the creation wizard
  };

  const handleViewAllPOs = () => {
    navigate('/purchase-orders');
  };

  const handleViewAllActivities = () => {
    navigate('/activity');
  };

  return (
    <div className="space-y-6">
      {/* Welcome Banner + Spend Bento Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Welcome Hero Card */}
        <div className="lg:col-span-8 bg-surface-container-lowest rounded-xl border border-outline-variant/30 p-6 relative overflow-hidden flex flex-col justify-between shadow-sm transition-transform hover:-translate-y-0.5">
          <div className="relative z-10">
            <div className="flex items-center gap-2 text-primary-container font-semibold text-xs tracking-wider uppercase mb-2">
              <Sparkles size={14} className="animate-spin-slow" />
              <span>System Operational</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-on-surface mb-2 tracking-tight">
              Welcome back, {user?.name || 'Marcus'}
            </h3>
            <p className="text-on-surface-variant font-medium text-sm max-w-lg mb-6 leading-relaxed">
              You have <span className="font-bold text-primary">12 pending RFQs</span> requiring immediate review and <span className="font-bold text-error">4 high-priority approvals</span> waiting in your queue.
            </p>
          </div>
          <div className="mt-auto flex flex-wrap gap-3 relative z-10">
            <button
              onClick={handleCreateRFQ}
              className="px-5 py-2.5 bg-primary-container text-white font-semibold text-xs rounded-lg hover:bg-primary-container/90 transition-all flex items-center gap-2 shadow-sm active:scale-95 cursor-pointer"
            >
              <Plus size={16} />
              <span>Create New RFQ</span>
            </button>
            <button
              onClick={() => navigate('/approvals')}
              className="px-5 py-2.5 bg-white border border-outline-variant/40 text-on-surface font-semibold text-xs rounded-lg hover:bg-surface-container-low transition-all active:scale-95 cursor-pointer"
            >
              View Active Approvals
            </button>
          </div>

          {/* Abstract architectural element background shape */}
          <div className="absolute -right-16 -top-16 w-64 h-64 bg-primary-container/5 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute right-8 bottom-0 opacity-[0.03] select-none pointer-events-none transition-opacity duration-300">
            <FileText size={200} className="rotate-12" />
          </div>
        </div>

        {/* Spend Card */}
        <div className="lg:col-span-4 bg-inverse-surface rounded-xl p-6 flex flex-col justify-between text-surface-container-lowest shadow-sm hover:scale-[1.01] transition-transform duration-300">
          <div>
            <span className="text-[10px] font-bold text-secondary-fixed-dim/80 uppercase tracking-widest block mb-1">
              Total Procurement Spend (MTD)
            </span>
            <h4 className="text-3xl font-bold tracking-tight text-white mt-1">
              {totalSpendMTD}
            </h4>
            <div className="flex items-center gap-1 text-primary-fixed mt-2">
              <TrendingUp size={14} />
              <span className="text-xs font-semibold">{spendTrend}</span>
            </div>
          </div>
          {/* Custom Sparkline Chart mimicking the UI */}
          <div className="h-16 w-full mt-6 flex items-end gap-1.5 pt-2">
            {[20, 45, 30, 60, 100].map((h, i) => (
              <div
                key={i}
                className="w-full bg-primary-fixed rounded-t-lg transition-all duration-500 origin-bottom"
                style={{
                  height: `${h}%`,
                  opacity: 0.2 + i * 0.2
                }}
                title={`Period ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((m) => {
          const Icon = m.icon;
          return (
            <div
              key={m.title}
              className="bg-surface-container-lowest p-5 rounded-xl border border-outline-variant/30 transition-all hover:shadow-md hover:-translate-y-0.5 shadow-sm"
            >
              <div className="flex justify-between items-start mb-3">
                <span className="text-xs font-semibold text-secondary">{m.title}</span>
                <span className={`p-2 rounded-lg shrink-0 ${m.iconColor}`}>
                  <Icon size={16} />
                </span>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold text-on-surface font-sans">{m.value}</span>
                {m.trendUp && (
                  <span className="text-xs font-semibold text-primary-container flex items-center gap-0.5">
                    <TrendingUp size={11} />
                    {m.trend}
                  </span>
                )}
                {m.isWarning && (
                  <span className="text-xs font-semibold text-error flex items-center gap-0.5">
                    <AlertCircle size={11} />
                    {m.trend}
                  </span>
                )}
                {m.trendNeutral && (
                  <span className="text-xs font-semibold text-secondary flex items-center">
                    {m.trend}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Data split bento columns */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Table area: dual views matching Dashboard PO and Dashboard Activities wireframes */}
        <div className="lg:col-span-8 bg-surface-container-lowest border border-outline-variant/30 rounded-xl overflow-hidden shadow-sm flex flex-col justify-between">
          <div>
            {/* Tab selection */}
            <div className="px-6 py-4 border-b border-outline-variant/30 flex justify-between items-center bg-surface-container-low/20">
              <div className="flex bg-surface-container-low p-1 rounded-lg">
                <button
                  onClick={() => setTableTab('pos')}
                  className={`px-4 py-1.5 rounded-md font-semibold text-xs transition-all ${
                    tableTab === 'pos'
                      ? 'bg-white text-primary shadow-sm'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  Recent Purchase Orders
                </button>
                <button
                  onClick={() => setTableTab('activities')}
                  className={`px-4 py-1.5 rounded-md font-semibold text-xs transition-all ${
                    tableTab === 'activities'
                      ? 'bg-white text-primary shadow-sm'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  System Activities
                </button>
              </div>
              <button
                onClick={tableTab === 'pos' ? handleViewAllPOs : handleViewAllActivities}
                className="text-xs font-semibold text-primary hover:underline flex items-center gap-1"
              >
                <span>View All</span>
                <ArrowRight size={12} />
              </button>
            </div>

            {/* List Table container */}
            <div className="overflow-x-auto">
              {tableTab === 'pos' ? (
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-surface-container-low/30 border-b border-outline-variant/20">
                      <th className="px-6 py-3 text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">
                        Order ID
                      </th>
                      <th className="px-6 py-3 text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">
                        Vendor
                      </th>
                      <th className="px-6 py-3 text-[11px] font-bold text-on-surface-wider uppercase tracking-wider">
                        Date
                      </th>
                      <th className="px-6 py-3 text-[11px] font-bold text-on-surface-variant uppercase tracking-wider text-right">
                        Amount
                      </th>
                      <th className="px-6 py-3 text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-outline-variant/10">
                    {initialPOs.slice(0, 3).map((po) => (
                      <tr
                        key={po.id}
                        onClick={() => navigate(`/purchase-orders?id=${po.id}`)}
                        className="hover:bg-surface-container-low/20 transition-colors cursor-pointer group"
                      >
                        <td className="px-6 py-4 font-mono text-xs font-semibold text-on-text-color text-on-surface">
                          {po.id}
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded bg-secondary-container/40 flex items-center justify-center text-[9px] font-bold text-primary">
                              {po.vendorName.substring(0, 2).toUpperCase()}
                            </div>
                            <span className="font-semibold text-xs text-on-surface">
                              {po.vendorName}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-xs text-on-surface-variant font-medium">
                          {po.dateIssued}
                        </td>
                        <td className="px-6 py-4 text-xs font-bold text-on-surface text-right font-mono">
                          ${po.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                              po.status === 'Completed'
                                ? 'bg-primary-container/10 text-primary-container'
                                : po.status === 'Processing'
                                ? 'bg-secondary-container text-on-secondary-container'
                                : po.status === 'Flagged'
                                ? 'bg-error-container text-on-error-container'
                                : 'bg-surface-container-highest text-secondary'
                            }`}
                          >
                            {po.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-surface-container-low/30 border-b border-outline-variant/20">
                      <th className="px-6 py-3 text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">
                        Date
                      </th>
                      <th className="px-6 py-3 text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">
                        Action Event
                      </th>
                      <th className="px-6 py-3 text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">
                        Staff Officer
                      </th>
                      <th className="px-6 py-3 text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">
                        Status Code
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-outline-variant/10">
                    {initialActivities.map((act) => (
                      <tr
                        key={act.id}
                        className="hover:bg-surface-container-low/20 transition-colors font-medium text-xs text-on-surface"
                      >
                        <td className="px-6 py-3.5 text-on-surface-variant font-mono">
                          {act.date}
                        </td>
                        <td className="px-6 py-3.5 font-bold text-on-surface">
                          {act.action}
                        </td>
                        <td className="px-6 py-3.5 text-on-surface-variant">
                          {act.user}
                        </td>
                        <td className="px-6 py-3.5">
                          <span
                            className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider ${
                              act.status === 'ACTIVE'
                                ? 'bg-primary-container/10 text-primary-container'
                                : act.status === 'COMPLETED'
                                ? 'bg-secondary-container text-on-secondary-container'
                                : act.status === 'UPDATE'
                                ? 'bg-tertiary-container/20 text-tertiary'
                                : act.status === 'DECLINED'
                                ? 'bg-error-container/20 text-error'
                                : 'bg-primary-container/10 text-secondary'
                            }`}
                          >
                            {act.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
          <div className="p-4 border-t border-outline-variant/25 bg-surface-container-low/10 text-right">
            <span className="text-[10px] text-on-surface-variant font-mono">
              SECURE SECESSION // DB_SYNCRONIZED
            </span>
          </div>
        </div>

        {/* Performance & Charts Sidebar Bento Columns */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          {/* Monthly procurement statistics bar chart */}
          <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-xl p-5 flex flex-col justify-between shadow-sm">
            <div className="flex justify-between items-center mb-4 pb-2 border-b border-outline-variant/10">
              <span className="text-xs font-bold text-on-surface">Monthly Procurement</span>
              <span className="w-1.5 h-1.5 bg-primary-container rounded-full animate-ping" />
            </div>

            {/* Custom Interactive SVG Chart */}
            <div className="h-44 relative flex items-end justify-between px-1 mb-2">
              {chartData.map((d, i) => (
                <div
                  key={d.month}
                  className="flex flex-col items-center flex-1 h-full justify-end relative group cursor-pointer"
                  onMouseEnter={() => setHoveredBar(i)}
                  onMouseLeave={() => setHoveredBar(null)}
                >
                  {/* Tooltip on Hover */}
                  {hoveredBar === i && (
                    <div className="absolute top-2 left-1/2 -translate-x-1/2 bg-inverse-surface text-white text-[10px] font-bold px-2 py-1 rounded shadow-lg z-20 animate-in fade-in zoom-in duration-100 whitespace-nowrap">
                      {d.volume} Orders
                    </div>
                  )}

                  {/* Chart Bar */}
                  <div
                    className={`w-[60%] rounded-t-sm transition-all duration-300 origin-bottom ${
                      d.active
                        ? 'bg-primary shadow-sm hover:opacity-90'
                        : 'bg-primary-container/20 hover:bg-primary-container/50'
                    }`}
                    style={{ height: d.height }}
                  />

                  {/* Month Label */}
                  <span className="text-[10px] font-bold text-secondary mt-2 tracking-wider">
                    {d.month}
                  </span>
                </div>
              ))}
            </div>

            <div className="border-t border-outline-variant/30 pt-3 mt-2 flex items-center justify-between">
              <div>
                <p className="text-[10px] font-semibold text-secondary uppercase tracking-widest leading-none">
                  Total Volume
                </p>
                <p className="text-lg font-bold text-on-surface mt-1">142 Orders</p>
              </div>
              <div className="w-10 h-10 bg-primary-container/10 text-primary-container rounded-full flex items-center justify-center">
                <TrendingUp size={20} />
              </div>
            </div>
          </div>

          {/* Vendor performance indexes */}
          <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/30 p-5 shadow-sm">
            <h3 className="text-xs font-bold text-on-surface mb-4">Vendor Performance Index</h3>
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between text-xs font-semibold text-secondary mb-1">
                  <span>Compliance Rate</span>
                  <span className="text-primary-container font-bold">98.2%</span>
                </div>
                <div className="w-full bg-surface-container h-1.5 rounded-full overflow-hidden">
                  <div className="bg-primary-container h-full rounded-full" style={{ width: '98.2%' }} />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-xs font-semibold text-secondary mb-1">
                  <span>On-time Delivery</span>
                  <span className="text-primary font-bold">84.5%</span>
                </div>
                <div className="w-full bg-surface-container h-1.5 rounded-full overflow-hidden">
                  <div className="bg-primary h-full opacity-80 rounded-full" style={{ width: '84.5%' }} />
                </div>
              </div>
            </div>

            <div className="mt-5 p-4 bg-primary-container text-white rounded-lg flex items-center justify-between shadow-sm">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-primary-fixed">
                  Pending RFQs
                </p>
                <p className="text-xl font-bold mt-1">24</p>
              </div>
              <Clock size={32} className="opacity-40" />
            </div>
          </div>
        </div>
      </div>

      {/* Floating Action Button (FAB) matching design rule parameters */}
      <button
        onClick={handleCreateRFQ}
        className="fixed bottom-6 right-6 w-14 h-14 bg-primary-container text-white rounded-full shadow-lg flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-40 group cursor-pointer"
        title="Create New RFQ"
      >
        <Plus size={28} />
        <span className="absolute right-16 bg-inverse-surface text-white px-3 py-1.5 rounded-lg text-xs font-bold tracking-wide opacity-0 group-hover:opacity-100 pointer-events-none transition-all shadow-md transform translate-x-2 group-hover:translate-x-0 whitespace-nowrap">
          Create RFQ
        </span>
      </button>
    </div>
  );
}
