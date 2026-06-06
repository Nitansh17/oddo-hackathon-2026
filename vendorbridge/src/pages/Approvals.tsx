/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { initialQuotations } from '../data/mockData';
import {
  CheckCircle,
  Clock,
  AlertTriangle,
  Paperclip,
  Share2,
  Plus,
  Send,
  ArrowRight,
  ThumbsDown,
  X,
  FileCheck,
  ShieldCheck,
  Check
} from 'lucide-react';

export default function Approvals() {
  const location = useLocation();
  const navigate = useNavigate();

  // Read selected query quotation, default to apex
  const searchParams = new URLSearchParams(location.search);
  const queryQuoteId = searchParams.get('quoteId') || 'QUOT-102-02';

  const defaultRemarks = 'After analyzing the bids compiled for RFQ #102, Apex Manufacturing represents the absolute best financial and logistical fit. They are compliant on all SLA targets and their quote of $38,500.00 is $2,000.00 under the targeted project estimate. We recommend approving this bid immediately.';

  // State
  const [remarks, setRemarks] = useState(defaultRemarks);
  const [attachments, setAttachments] = useState<string[]>(['RFQ_102_SpecSheet.pdf', 'Apex_Mfg_Compliance_Certificate.pdf']);
  const [stakeholders, setStakeholders] = useState<{ name: string; checked: boolean }[]>([
    { name: 'Marcus Chen (CPO)', checked: true },
    { name: 'Sarah Jenkins (Financial Controller)', checked: true },
    { name: 'IT Infrastructure Purchasing Div', checked: false }
  ]);
  const [approvalStatus, setApprovalStatus] = useState<'pending' | 'approved' | 'rejected'>('pending');

  const selectedQuote = initialQuotations.find((q) => q.id === queryQuoteId) || initialQuotations[1];

  const handleToggleStakeholder = (idx: number) => {
    setStakeholders(
      stakeholders.map((st, i) => (i === idx ? { ...st, checked: !st.checked } : st))
    );
  };

  const handleAddAttachment = () => {
    const docName = prompt('Enter document file name (e.g. Audit_Matrix_v1.xlsx):');
    if (docName && docName.trim()) {
      setAttachments([...attachments, docName.trim()]);
    }
  };

  const handleRemoveAttachment = (idx: number) => {
    setAttachments(attachments.filter((_, i) => i !== idx));
  };

  const handleApproveAndIssue = () => {
    setApprovalStatus('approved');
    alert('Bid request approved! Generating System Purchase Order #PO-2025-0882...');
    // Redirect to the PO document view page
    navigate('/purchase-orders?id=PO-2025-0882&success=true');
  };

  const handleReject = () => {
    if (confirm('Are you sure you want to reject this procurement request?')) {
      setApprovalStatus('rejected');
    }
  };

  return (
    <div className="space-y-6">
      {/* Visual Workflow Stepper Header */}
      <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-xl p-6 shadow-sm">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <span className="text-[10px] font-bold text-secondary uppercase tracking-widest block font-mono">
              Audit Process Map // RFQ #102
            </span>
            <h3 className="font-bold text-sm text-on-surface mt-1">Approval Workflow Stepper</h3>
          </div>

          {/* Graphical timeline bullets */}
          <div className="flex items-center gap-2 sm:gap-4 w-full md:w-auto overflow-x-auto py-1">
            <div className="flex items-center gap-2 shrink-0">
              <span className="w-6 h-6 rounded-full bg-primary-container/20 text-primary-container flex items-center justify-center text-xs font-bold font-mono">
                ✓
              </span>
              <span className="text-xs font-bold text-on-surface">Created</span>
            </div>
            <div className="w-8 h-[2px] bg-primary/30 shrink-0" />

            <div className="flex items-center gap-2 shrink-0">
              <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold font-mono ${
                approvalStatus === 'pending'
                  ? 'bg-amber-100 text-amber-700 animate-pulse'
                  : approvalStatus === 'approved'
                  ? 'bg-primary-container/25 text-primary'
                  : 'bg-error-container/25 text-error'
              }`}>
                {approvalStatus === 'pending' ? '2' : '✓'}
              </span>
              <span className="text-xs font-bold text-on-surface">Pending Audit</span>
            </div>
            <div className="w-8 h-[2px] bg-primary/30 shrink-0" />

            <div className="flex items-center gap-2 shrink-0">
              <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold font-mono ${
                approvalStatus === 'approved' ? 'bg-primary text-white' : 'bg-surface-container text-secondary'
              }`}>
                3
              </span>
              <span className="text-xs font-bold text-secondary">Final Approved</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Step Memo Form Content */}
        <div className="lg:col-span-8 bg-surface-container-lowest border border-outline-variant/30 rounded-xl p-6 shadow-sm space-y-6">
          <div className="border-b border-outline-variant/15 pb-2">
            <h4 className="font-bold text-sm text-on-surface flex items-center gap-2">
              <FileCheck size={16} className="text-primary" />
              <span>Approval Remarks Memorandum</span>
            </h4>
            <p className="text-xs text-on-surface-variant font-semibold mt-1">
              Add your review remarks here. These comments will persist directly on the signed document.
            </p>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-secondary uppercase block">
              Audit Memorandum Draft
            </label>
            <textarea
              rows={4}
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
              disabled={approvalStatus !== 'pending'}
              className="w-full px-4 py-2.5 border border-outline/30 rounded-lg text-xs font-medium focus:ring-2 focus:ring-primary-container/20 focus:border-primary-container outline-none resize-none leading-relaxed"
            />
          </div>

          {/* Interactive Document Attachment field */}
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-bold text-secondary uppercase tracking-widest block">
                Attached Reference Documentation
              </span>
              {approvalStatus === 'pending' && (
                <button
                  onClick={handleAddAttachment}
                  className="text-xs font-bold text-primary hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <Plus size={14} />
                  <span>Attach Document</span>
                </button>
              )}
            </div>

            <div className="flex flex-wrap gap-2">
              {attachments.map((doc, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2.5 px-3 py-1.5 bg-surface-container-low border border-outline-variant/30 rounded-lg text-xs font-bold text-on-surface"
                >
                  <Paperclip size={12} className="text-on-surface-variant shrink-0" />
                  <span className="max-w-[180px] truncate">{doc}</span>
                  {approvalStatus === 'pending' && (
                    <button
                      onClick={() => handleRemoveAttachment(idx)}
                      className="text-on-surface-variant hover:text-error transition-colors ml-1 cursor-pointer"
                      title="Remove draft"
                    >
                      <X size={12} />
                    </button>
                  )}
                </div>
              ))}
              {attachments.length === 0 && (
                <span className="text-xs text-on-surface-variant font-medium">
                  No reference attachments appended.
                </span>
              )}
            </div>
          </div>

          {/* Core Controls Buttons */}
          <div className="pt-6 border-t border-outline-variant/30 flex flex-wrap gap-3 justify-end">
            {approvalStatus === 'pending' ? (
              <>
                <button
                  onClick={handleReject}
                  className="px-5 py-2.5 border border-error text-error hover:bg-error/10 font-bold text-xs rounded-lg transition-colors flex items-center gap-2 cursor-pointer"
                >
                  <ThumbsDown size={14} />
                  <span>Reject Request</span>
                </button>
                <button
                  onClick={handleApproveAndIssue}
                  className="px-6 py-2.5 bg-primary hover:bg-primary-container text-white font-bold text-xs rounded-lg flex items-center gap-2 shadow-sm transition-all cursor-pointer"
                >
                  <FileCheck size={14} />
                  <span>Approve & Issue PO</span>
                </button>
              </>
            ) : (
              <div className={`p-3.5 w-full rounded-lg text-xs font-bold text-center ${
                approvalStatus === 'approved' ? 'bg-primary-container/10 text-primary' : 'bg-error-container/20 text-error'
              }`}>
                {approvalStatus === 'approved'
                  ? 'Request Approved! PO has successfully generated and dispatched to Apex.'
                  : 'Procurement Request Rejected. Notification sent to purchasing coordinators.'}
              </div>
            )}
          </div>
        </div>

        {/* Audit Details on Apex Quote Sidebar */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-xl p-5 shadow-sm space-y-4">
            <h4 className="font-bold text-xs text-on-surface pb-2 border-b border-outline-variant/15 block uppercase">
              Selected Quotation Audit
            </h4>

            <div className="p-3.5 bg-surface-container-low border border-outline-variant/20 rounded-lg space-y-2">
              <div className="flex justify-between font-mono text-[10px] font-bold text-secondary">
                <span>BID REFERENCE</span>
                <span>{selectedQuote.id}</span>
              </div>
              <h5 className="font-bold text-sm text-primary leading-tight mt-1">
                {selectedQuote.vendorName}
              </h5>
              <p className="text-[10px] text-on-surface-variant font-medium font-mono leading-none mt-1">
                Preferred partner accredited
              </p>
            </div>

            <div className="space-y-2 text-xs font-semibold">
              <div className="flex justify-between">
                <span className="text-secondary font-medium">Accreditation Category:</span>
                <span className="text-on-surface font-bold">Workspace Architecture</span>
              </div>
              <div className="flex justify-between">
                <span className="text-secondary font-medium">Aggregated Bid Total:</span>
                <span className="text-on-surface font-extrabold font-mono text-sm">
                  ${selectedQuote.totalPrice.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-secondary font-medium">Delivery Speed:</span>
                <span className="text-on-surface font-bold">{selectedQuote.deliveryTimeline}</span>
              </div>
            </div>

            <div className="p-3.5 bg-primary-container/10 border border-primary-container/25 text-primary rounded-lg flex items-start gap-2">
              <ShieldCheck size={16} className="shrink-0 mt-0.5" />
              <div>
                <span className="text-[11px] font-bold">Compliance Status</span>
                <p className="text-[10px] opacity-90 mt-0.5 leading-relaxed font-semibold">
                  Selected bidder presents perfect SLA coverage +100% and holds clear historical delivery ratings.
                </p>
              </div>
            </div>
          </div>

          {/* Interactive Collaborators Notification Box */}
          <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-xl p-5 shadow-sm">
            <h4 className="font-bold text-xs text-on-surface pb-2 border-b border-outline-variant/15 flex items-center gap-2">
              <Share2 size={14} className="text-primary" />
              <span>Notify Financial Stakeholders</span>
            </h4>

            <p className="text-[10px] text-on-surface-variant leading-relaxed font-semibold mt-2 mb-3">
              Trigger instant slack/email compliance summaries on final digital approval signatures.
            </p>

            <div className="space-y-2.5">
              {stakeholders.map((st, idx) => (
                <div
                  key={st.name}
                  onClick={() => handleToggleStakeholder(idx)}
                  className="flex items-center gap-2.5 cursor-pointer leading-none text-xs font-semibold hover:text-on-surface select-none text-on-surface-variant"
                >
                  <div className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                    st.checked ? 'bg-primary border-primary text-white' : 'border-outline/40 bg-white'
                  }`}>
                    {st.checked && <Check size={11} />}
                  </div>
                  <span>{st.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
