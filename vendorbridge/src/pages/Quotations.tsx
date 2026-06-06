/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { initialQuotations } from '../data/mockData';
import { Quotation } from '../types';
import {
  Star,
  CheckCircle,
  AlertCircle,
  TrendingUp,
  FileSpreadsheet,
  Check,
  ShieldCheck,
  Coins,
  ChevronRight,
  Info,
  Sparkles
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Quotations() {
  const navigate = useNavigate();
  // We'll manageQuotations and selected state
  const [quotations] = useState<Quotation[]>(initialQuotations);
  // Default selected is QUOT-102-02 (Apex Manufacturing, Preferred Partner) per wireframe matching
  const [selectedQuoteId, setSelectedQuoteId] = useState('QUOT-102-02');

  const selectedQuote = quotations.find((q) => q.id === selectedQuoteId);

  // Target values from RFQ #102 description ($40,500 is the budget)
  const targetBudget = 40500.00;

  const currentSelectionSavings = selectedQuote
    ? targetBudget - selectedQuote.totalPrice
    : 0;

  const isWithinBudget = currentSelectionSavings >= 0;

  const handleRouteToApprovals = () => {
    navigate(`/approvals?quoteId=${selectedQuoteId}`);
  };

  return (
    <div className="space-y-6">
      {/* Upper context banner */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center bg-surface-container-low/20 p-5 rounded-xl border border-outline-variant/30 gap-4">
        <div>
          <span className="text-[10px] font-bold text-primary uppercase tracking-widest block font-mono">
            Active Bid Comparison // RFQ #102
          </span>
          <h3 className="font-bold text-lg text-on-surface mt-1">Office Furniture Replenishment</h3>
          <p className="text-xs text-on-surface-variant font-medium mt-1 leading-relaxed">
            Replenishment bids submitted by invited vendors are audited against targeted pricing schedules.
          </p>
        </div>
        <button
          onClick={handleRouteToApprovals}
          className="bg-primary hover:bg-primary/95 text-white px-5 py-2.5 rounded-lg text-xs font-bold transition-all shadow-sm active:scale-95 whitespace-nowrap shrink-0 flex items-center gap-1.5 cursor-pointer"
        >
          <span>Proceed to Approval</span>
          <ChevronRight size={14} />
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Main Comparison Column */}
        <div className="lg:col-span-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {quotations.map((quote) => {
              const isSelected = quote.id === selectedQuoteId;

              return (
                <div
                  key={quote.id}
                  onClick={() => setSelectedQuoteId(quote.id)}
                  className={`bg-surface-container-lowest border rounded-xl overflow-hidden shadow-sm flex flex-col justify-between cursor-pointer transition-all duration-300 transform hover:-translate-y-1 relative ${
                    isSelected
                      ? 'border-primary ring-2 ring-primary/10 bg-surface-container-lowest scale-[1.02]'
                      : 'border-outline-variant/30 bg-surface-container-lowest hover:border-outline-variant'
                  }`}
                >
                  {/* Banner Indicators */}
                  <div className="absolute top-0 left-0 right-0 flex pointer-events-none">
                    {quote.isBestPrice && (
                      <span className="bg-primary text-white text-[9px] font-bold py-1 px-3 grow text-center uppercase tracking-wider block">
                        Best Price Card
                      </span>
                    )}
                    {quote.isStrategicMatch && !quote.isBestPrice && (
                      <span className="bg-secondary-container text-on-secondary-container text-[9px] font-bold py-1 px-3 grow text-center uppercase tracking-wider block">
                        Recommended
                      </span>
                    )}
                  </div>

                  {/* Top content section inside card */}
                  <div className="p-5 pt-9">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <span className="text-[10px] font-bold text-secondary uppercase tracking-widest block font-mono">
                          {quote.tier}
                        </span>
                        <h4 className="font-bold text-sm text-on-surface mt-1 truncate">
                          {quote.vendorName}
                        </h4>
                      </div>
                      <div className="w-8 h-8 rounded-full bg-surface-container-high/40 text-secondary text-xs font-bold leading-none flex items-center justify-center">
                        {quote.logoInitials}
                      </div>
                    </div>

                    {/* Ratings */}
                    <div className="flex items-center gap-1 text-sm font-semibold text-on-surface mb-4">
                      <Star size={14} className="fill-amber-400 text-amber-500 shrink-0" />
                      <span>{quote.vendorRating}</span>
                      <span className="text-secondary opacity-60 text-xs font-medium">/ 5.0</span>
                    </div>

                    <div className="space-y-2.5 border-t border-b border-outline-variant/10 py-3 mb-4">
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-secondary font-medium">Unit Bid Price:</span>
                        <span className="font-mono font-bold text-right text-on-surface">
                          ${quote.unitPrice.toFixed(2)}
                        </span>
                      </div>
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-secondary font-medium" title="Calculated Total for all ordered rows">Total Bid Spend:</span>
                        <span className="font-mono font-extrabold text-right text-sm text-primary">
                          ${quote.totalPrice.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                        </span>
                      </div>
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-secondary font-medium">Delivery Speed:</span>
                        <span className="font-bold text-on-surface text-right">{quote.deliveryTimeline}</span>
                      </div>
                    </div>

                    <p className="text-[11px] text-on-surface-variant leading-relaxed font-semibold">
                      "{quote.notes}"
                    </p>
                  </div>

                  {/* Recommended strategic check banner row on strategic values */}
                  {quote.isStrategicMatch && (
                    <div className="px-5 py-2.5 bg-primary-container/10 border-t border-primary-container/20 flex items-start gap-1.5 pointer-events-none">
                      <ShieldCheck size={14} className="text-primary shrink-0 mt-0.5" />
                      <span className="text-[10px] font-bold text-primary-container leading-tight">
                        Current primary standardized vendor.
                      </span>
                    </div>
                  )}

                  {/* Actions select bubble */}
                  <div className="p-4 bg-surface-container-low/20 border-t border-outline-variant/10 flex justify-between items-center">
                    <span className="text-[9px] font-mono text-secondary tracking-wider block">
                      ID: {quote.id}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedQuoteId(quote.id);
                      }}
                      className={`px-3 py-1.5 rounded-md font-bold text-[11px] transition-all flex items-center gap-1 cursor-pointer ${
                        isSelected
                          ? 'bg-primary text-white shadow-xs'
                          : 'bg-white border border-outline-variant/30 text-semibold text-secondary hover:bg-surface-container-low'
                      }`}
                    >
                      {isSelected ? <Check size={12} /> : null}
                      <span>{isSelected ? 'Selected' : 'Select'}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Audit Sidebar / Checklist column */}
        <div className="lg:col-span-4 space-y-6">
          {/* Budget Verification Card Component */}
          <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-xl p-5 shadow-sm">
            <h4 className="font-bold text-xs text-on-surface mb-3 pb-2 border-b border-outline-variant/15 flex items-center gap-2">
              <Coins size={15} className="text-primary" />
              <span>Budget Verification</span>
            </h4>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
                <div>
                  <span className="text-secondary uppercase text-[10px] block">Target Budget</span>
                  <span className="font-mono text-on-surface font-extrabold block text-sm mt-1">
                    ${targetBudget.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </span>
                </div>
                <div>
                  <span className="text-secondary uppercase text-[10px] block text-right">Selected Bid</span>
                  <span className="font-mono text-primary font-extrabold block text-sm mt-1 text-right">
                    ${selectedQuote?.totalPrice.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </span>
                </div>
              </div>

              {/* Status flag */}
              <div className={`p-3.5 rounded-lg flex items-start gap-2.5 ${
                isWithinBudget
                  ? 'bg-primary-container/10 text-primary-container border border-primary-container/15'
                  : 'bg-error-container/15 text-error border border-error-container/20'
              }`}>
                {isWithinBudget ? (
                  <CheckCircle size={16} className="shrink-0 mt-0.5 text-primary" />
                ) : (
                  <AlertCircle size={16} className="shrink-0 mt-0.5" />
                )}
                <div>
                  <span className="text-xs font-bold leading-tight">
                    {isWithinBudget ? 'Within Approved Budget' : 'Exceeds Targeted Budget'}
                  </span>
                  <p className="text-[10px] opacity-90 mt-0.5 leading-relaxed font-semibold">
                    {isWithinBudget
                      ? `Saving calculation: $${currentSelectionSavings.toLocaleString('en-US', {
                          minimumFractionDigits: 2
                        })} under historical targeted pricing.`
                      : 'Requires financial compliance officer signature to override.'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Specification Compliance Checklist card snippet */}
          <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-xl p-5 shadow-sm">
            <h4 className="font-bold text-xs text-on-surface mb-3 pb-2 border-b border-outline-variant/15 flex items-center gap-2">
              <FileSpreadsheet size={15} className="text-primary" />
              <span>Audited Specification Checklist</span>
            </h4>

            <ul className="space-y-3">
              {[
                { label: 'Mesh Material ergonomic specification', verified: true },
                { label: 'Standardized Steel support structure', verified: true },
                { label: 'BIFMA-compliant load testing certified', verified: true },
                { label: 'Preferred Partner SLA requirements', verified: true }
              ].map((item, idx) => (
                <li key={idx} className="flex items-center justify-between text-xs font-semibold text-on-surface">
                  <span className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    <span className="truncate max-w-[200px] text-on-surface-variant font-medium">
                      {item.label}
                    </span>
                  </span>
                  <span className="text-[10px] font-bold text-primary-container bg-primary-container/10 px-2 py-0.5 rounded tracking-wide leading-none select-none uppercase">
                    Verified
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
