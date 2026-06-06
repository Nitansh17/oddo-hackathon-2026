/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BarChart3, TrendingUp, TrendingDown, DollarSign, Download, PieChart, ShieldCheck } from 'lucide-react';

export default function Reports() {
  const categorySpend = [
    { name: 'Hardware & Infrastructure', spend: 1200000, percentage: '52%', count: 42 },
    { name: 'Software Licensing', spend: 428000, percentage: '19%', count: 28 },
    { name: 'Supply Chain Logistics', spend: 250000, percentage: '11%', count: 18 },
    { name: 'Legal & Advisory', spend: 220000, percentage: '10%', count: 12 },
    { name: 'Marketing Services', spend: 180000, percentage: '8%', count: 14 }
  ];

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-surface-container-low/20 p-5 border border-outline-variant/30 rounded-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <span className="text-[10px] font-bold text-primary uppercase tracking-widest block font-mono">
            Enterprise Analytics // FY24 Q4
          </span>
          <h3 className="font-bold text-lg text-on-surface mt-1">Procurement & Spend Intelligence</h3>
          <p className="text-xs text-on-surface-variant font-medium mt-1 leading-relaxed">
            Synthesized reports on quarterly expenditure indices, vendor allocations, and compliance statistics.
          </p>
        </div>
        <button
          onClick={() => alert('Generating full spreadsheet report compiled ...')}
          className="bg-primary hover:bg-primary/95 text-white px-4 py-2 rounded-lg text-xs font-bold transition-all shadow-sm active:scale-95 flex items-center gap-1.5 cursor-pointer"
        >
          <Download size={13} />
          <span>Export Excel</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-surface-container-lowest p-5 rounded-xl border border-outline-variant/25 shadow-sm">
          <span className="text-[9px] font-bold text-secondary uppercase tracking-widest block mb-2">
            Quarterly Spend Ratio
          </span>
          <div className="flex justify-between items-end">
            <div>
              <span className="text-2xl font-extrabold text-on-surface font-sans">$2.28M</span>
              <span className="text-[10px] font-bold text-primary-container block mt-1">+9.4% vs Q3</span>
            </div>
            <TrendingUp size={24} className="text-primary-container shrink-0" />
          </div>
        </div>

        <div className="bg-surface-container-lowest p-5 rounded-xl border border-outline-variant/25 shadow-sm">
          <span className="text-[9px] font-bold text-secondary uppercase tracking-widest block mb-2">
            Average Order Cycle
          </span>
          <div className="flex justify-between items-end">
            <div>
              <span className="text-2xl font-extrabold text-on-surface font-sans">8.4 Days</span>
              <span className="text-[10px] font-bold text-primary-container block mt-1">-1.2 Days quicker</span>
            </div>
            <TrendingDown size={24} className="text-primary" />
          </div>
        </div>

        <div className="bg-surface-container-lowest p-5 rounded-xl border border-outline-variant/25 shadow-sm">
          <span className="text-[9px] font-bold text-secondary uppercase tracking-widest block mb-2">
            Overall Savings Index
          </span>
          <div className="flex justify-between items-end">
            <div>
              <span className="text-2xl font-extrabold text-on-surface font-sans">14.6%</span>
              <span className="text-[10px] font-bold text-on-surface-variant block mt-1">Estimated $384K saved</span>
            </div>
            <BarChart3 size={24} className="text-secondary shrink-0" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Expenditure categories map progress list */}
        <div className="lg:col-span-8 bg-surface-container-lowest border border-outline-variant/30 rounded-xl p-6 shadow-sm space-y-4">
          <h4 className="font-bold text-xs text-on-surface block uppercase pb-2 border-b border-outline-variant/15">
            Category Allocations Map
          </h4>

          <div className="space-y-4 pt-2">
            {categorySpend.map((cat, idx) => (
              <div key={idx} className="space-y-1.5">
                <div className="flex justify-between items-center text-xs font-semibold text-on-surface">
                  <span className="text-on-surface-variant font-medium">{cat.name}</span>
                  <div className="text-right space-x-2">
                    <span className="font-mono text-secondary">({cat.count} Orders)</span>
                    <span className="font-bold text-primary">${cat.spend.toLocaleString()}</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex-1 bg-surface-container h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-primary h-full rounded-full transition-all duration-1000"
                      style={{ width: cat.percentage }}
                    />
                  </div>
                  <span className="text-[10px] font-bold w-8 text-right font-mono text-secondary">
                    {cat.percentage}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Action item block */}
        <div className="lg:col-span-4 bg-inverse-surface rounded-xl p-6 shadow-sm text-surface-container-lowest flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-1.5 text-primary-fixed mb-2 font-bold text-[10px] uppercase block tracking-wider">
              <PieChart size={14} />
              <span>SLA Target Review</span>
            </div>
            <h4 className="text-base font-bold text-white tracking-tight leading-snug">
              Audit Compliance Report
            </h4>
            <p className="text-[11px] text-secondary-fixed-dim mt-2.5 leading-relaxed font-semibold">
              Verify legal records, certificates of insurance liability, and active tax compliance rates for active suppliers in our framework.
            </p>
          </div>

          <div className="mt-6 pt-4 border-t border-outline/20 flex flex-col gap-2">
            <div className="flex items-center gap-2 text-primary-fixed">
              <ShieldCheck size={14} className="shrink-0" />
              <span className="text-[11px] font-bold">100% Secure Digital Signatures</span>
            </div>
            <button
              onClick={() => alert('Compiling active compliance dossier dossier compiled...')}
              className="mt-2 w-full py-2.5 bg-primary-container text-white font-bold text-xs rounded-lg hover:bg-primary-container/90 transition-all text-center shadow-sm cursor-pointer"
            >
              Verify Onshore Compliance
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
