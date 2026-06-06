/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { initialPOs } from '../data/mockData';
import { PO } from '../types';
import {
  Printer,
  Download,
  CheckCircle,
  FileText,
  Calendar,
  DollarSign,
  ChevronRight,
  Send,
  Sparkles,
  Info
} from 'lucide-react';

export default function PurchaseOrders() {
  const location = useLocation();

  // State
  const [purchaseOrders, setPurchaseOrders] = useState<PO[]>(initialPOs);
  const [selectedPoId, setSelectedPoId] = useState('PO-2025-0882');
  const [showSuccessBanner, setShowSuccessBanner] = useState(false);

  // Read URL parameters
  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const idParam = searchParams.get('id');
    const successParam = searchParams.get('success');

    if (idParam) {
      setSelectedPoId(idParam);
    }
    if (successParam === 'true') {
      setShowSuccessBanner(true);
      // Automatically hide after 8 seconds
      const timer = setTimeout(() => setShowSuccessBanner(false), 8000);
      return () => clearTimeout(timer);
    }
  }, [location]);

  const selectedPo = purchaseOrders.find((po) => po.id === selectedPoId) || purchaseOrders[3];

  // Calculations for print values
  const isApexPo = selectedPo.id === 'PO-2025-0882';
  const subtotal = isApexPo ? 38500.00 : selectedPo.amount;
  const tax = isApexPo ? 6930.00 : 0; // 18% GST specifically for APEX
  const grandTotal = isApexPo ? 45430.00 : selectedPo.amount;

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    alert(`Downloading ${selectedPo.id}_Invoice_Details.pdf ... (System Sandbox Simulated)`);
  };

  const handleSendToVendor = () => {
    alert(`Purchase Order ${selectedPo.id} has been re-dispatched and sent electronically to ${selectedPo.vendorContact}.`);
  };

  return (
    <div className="space-y-6">
      {/* Top success alert box if redirected from approve */}
      {showSuccessBanner && (
        <div className="bg-primary-container text-white p-4 rounded-xl flex items-center justify-between shadow-md border border-primary-fixed-dim/20 animate-in slide-in-from-top-6 duration-300">
          <div className="flex items-center gap-3">
            <Sparkles size={20} className="text-white shrink-0" />
            <div>
              <span className="text-xs font-bold font-sans">ORDER ISSUED SUCCESSFUL</span>
              <p className="text-[11px] opacity-90 mt-0.5 font-semibold">
                Approval of RFQ #102 audited. Dynamic Purchase order #PO-2025-0882 was officially compiled, signed, and dispatched to Apex Manufacturing's portal.
              </p>
            </div>
          </div>
          <button
            onClick={() => setShowSuccessBanner(false)}
            className="text-white/80 hover:text-white hover:bg-white/10 p-1.5 rounded-lg text-xs font-bold leading-none shrink-0 cursor-pointer"
          >
            Acknowledge
          </button>
        </div>
      )}

      {/* Main layout frame split PO column and list */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 print:block">
        {/* Left Hand PO List Selector Panel (hidden on print) */}
        <div className="lg:col-span-4 bg-surface-container-lowest border border-outline-variant/30 rounded-xl p-5 shadow-sm space-y-4 print:hidden">
          <h4 className="font-bold text-xs text-on-surface uppercase tracking-wider pb-2 border-b border-outline-variant/15 block">
            Purchase Orders
          </h4>

          <div className="space-y-2 max-h-[500px] overflow-y-auto">
            {purchaseOrders.map((po) => {
              const active = po.id === selectedPoId;
              return (
                <div
                  key={po.id}
                  onClick={() => {
                    setSelectedPoId(po.id);
                    setShowSuccessBanner(false);
                  }}
                  className={`p-3 border rounded-xl cursor-pointer transition-all flex items-center justify-between ${
                    active
                      ? 'border-primary bg-primary-container/10'
                      : 'bg-white border-outline-variant/20 hover:border-outline-variant'
                  }`}
                >
                  <div className="truncate">
                    <div className="flex items-center gap-1.5">
                      <span className="font-mono text-xs font-bold text-primary">
                        {po.id}
                      </span>
                      <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${
                        po.status === 'Completed'
                          ? 'bg-primary-container/15 text-primary-container'
                          : po.status === 'Processing'
                          ? 'bg-secondary-container text-on-secondary-container'
                          : po.status === 'Flagged'
                          ? 'bg-error-container text-on-error-container'
                          : 'bg-amber-100 text-amber-700'
                      }`}>
                        {po.status}
                      </span>
                    </div>
                    <p className="font-bold text-xs text-on-surface truncate mt-1 leading-tight">
                      {po.vendorName}
                    </p>
                    <span className="text-[10px] text-on-surface-variant font-medium mt-0.5 block">
                      Issued: {po.dateIssued}
                    </span>
                  </div>
                  <ChevronRight size={14} className="text-on-surface-variant" />
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Hand Document View Paper Canvas */}
        <div className="lg:col-span-8 space-y-6">
          {/* Quick Actions Panel above doc sheet (hidden on print) */}
          <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-xl p-4 shadow-sm flex flex-wrap justify-between items-center gap-3 print:hidden">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-primary-container" />
              <span className="text-xs font-bold text-on-surface">Secure Certified PDF Document</span>
            </div>

            <div className="flex gap-2">
              <button
                onClick={handlePrint}
                className="px-4 py-2 border border-outline-variant/40 hover:bg-surface-container-low text-on-surface font-semibold text-xs rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Printer size={13} />
                <span>Print PO</span>
              </button>
              <button
                onClick={handleDownload}
                className="px-4 py-2 border border-outline-variant/40 hover:bg-surface-container-low text-on-surface font-semibold text-xs rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Download size={13} />
                <span>Download PDF</span>
              </button>
              <button
                onClick={handleSendToVendor}
                className="px-4 py-2 bg-primary text-white font-bold text-xs rounded-lg flex items-center gap-1.5 hover:opacity-95 transition-all shadow-sm cursor-pointer"
              >
                <Send size={13} />
                <span>Dispatch Email</span>
              </button>
            </div>
          </div>

          {/* Actual Invoice Sheet (with media print target attributes) */}
          <div
            id="print-invoice"
            className="bg-white border border-outline-variant/40 rounded-xl p-8 lg:p-10 shadow-md max-w-4xl mx-auto space-y-8 font-sans text-on-surface text-xs leading-relaxed print:border-none print:shadow-none print:p-0"
          >
            {/* Sheet Brand Header */}
            <div className="flex justify-between items-start border-b border-outline-variant/30 pb-6">
              <div>
                <h3 className="text-lg font-extrabold text-primary tracking-tight leading-none uppercase">
                  VendorBridge
                </h3>
                <p className="text-[10px] text-on-surface-variant font-semibold tracking-wide uppercase mt-1">
                  Procurement Systems Inc.
                </p>
                <div className="text-[10px] text-on-surface-variant mt-2 font-medium leading-normal">
                  889 Innovation Way, Floor 3<br />
                  Palo Alto, CA 94304, USA<br />
                  info@vendorbridge.com
                </div>
              </div>

              <div className="text-right">
                <span className="text-xs font-bold text-secondary uppercase tracking-widest block font-mono">
                  Certified Invoice Sheet
                </span>
                <h4 className="text-xl font-black text-on-surface tracking-tight mt-1">
                  PURCHASE ORDER
                </h4>
                <div className="space-y-0.5 mt-3 text-[10px] font-bold text-secondary font-mono leading-none">
                  <div>
                    PO NO:{' '}
                    <span className="text-primary font-bold">{selectedPo.id}</span>
                  </div>
                  <div className="mt-1">ISSUED DATE: {selectedPo.dateIssued}</div>
                </div>
              </div>
            </div>

            {/* Address Information Grid blocks */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pb-6 border-b border-outline-variant/20">
              <div className="space-y-1 bg-surface-container-low/20 p-4 rounded-lg border border-outline-variant/10">
                <span className="text-[9px] font-bold text-secondary uppercase tracking-widest block font-mono">
                  I. PO VENDOR SPECIFICATION
                </span>
                <h5 className="font-extrabold text-sm text-primary">{selectedPo.vendorName}</h5>
                <p className="font-medium text-on-surface-variant text-[10px] whitespace-pre-line mt-1">
                  {selectedPo.vendorAddress}
                </p>
                <div className="text-[10px] text-secondary font-bold mt-2 font-mono">
                  Email: {selectedPo.vendorContact} <br />
                  Phone: {selectedPo.vendorPhone}
                </div>
              </div>

              <div className="space-y-1 bg-surface-container-low/20 p-4 rounded-lg border border-outline-variant/10">
                <span className="text-[9px] font-bold text-secondary uppercase tracking-widest block font-mono">
                  II. SHIP-TO AUDIT SPEC
                </span>
                <h5 className="font-extrabold text-sm text-on-surface">{selectedPo.shipTo}</h5>
                <p className="font-medium text-on-surface-variant text-[10px] mt-1">
                  {selectedPo.shipToAddress}
                </p>
                <div className="text-[10px] text-secondary font-bold mt-2 font-mono space-y-0.5">
                  <div>Ref: {selectedPo.shipToRef}</div>
                  <div>Buyer: {selectedPo.requestedBy}</div>
                </div>
              </div>
            </div>

            {/* Core Item Summary Table */}
            <div className="space-y-2">
              <span className="text-[9px] font-bold text-secondary uppercase tracking-widest block font-mono">
                III. PURCHASED PRODUCT SUMMARY
              </span>
              <div className="border border-outline-variant/30 rounded-lg overflow-hidden">
                <table className="w-full text-left order-collapse text-[11px]">
                  <thead>
                    <tr className="bg-surface-container-low text-[10px] font-bold text-on-surface-variant uppercase text-center border-b border-outline-variant/30">
                      <th className="px-4 py-2.5 text-left w-6">#</th>
                      <th className="px-4 py-2.5 text-left">Description Spec</th>
                      <th className="px-4 py-2.5">Specific Model</th>
                      <th className="px-4 py-2.5 w-16">Qty</th>
                      <th className="px-4 py-2.5 w-24 text-right">Unit Price</th>
                      <th className="px-4 py-2.5 w-28 text-right">Total Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-outline-variant/10">
                    {selectedPo.items.map((it, idx) => {
                      const itemTotal = it.qty * it.unitPrice;
                      return (
                        <tr key={idx} className="bg-white font-medium text-on-surface">
                          <td className="px-4 py-3">{idx + 1}</td>
                          <td className="px-4 py-3 font-bold text-on-surface">{it.description}</td>
                          <td className="px-4 py-3 text-secondary font-mono text-[10px]">{it.model}</td>
                          <td className="px-4 py-3 text-center font-bold font-mono">{it.qty}</td>
                          <td className="px-4 py-3 text-right font-mono">${it.unitPrice.toFixed(2)}</td>
                          <td className="px-4 py-3 text-right font-bold font-mono">
                            ${itemTotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Total Balance Calculations Section */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 pt-4">
              {/* Payment instructions */}
              <div className="sm:col-span-7 bg-surface-container-low/20 p-4 border border-outline-variant/10 rounded-lg">
                <span className="text-[9px] font-bold text-secondary uppercase tracking-widest block font-mono mb-1">
                  IV. PORTAL TRANSACTION TERMS
                </span>
                <p className="text-[10px] text-on-surface-variant font-medium leading-relaxed">
                  Payment is routed securely over VendorBridge portals based on standard terms. Please submit matching invoices quoting PO reference{' '}
                  <span className="font-bold text-on-surface">{selectedPo.id}</span> within the billing block cycle.
                </p>
                <div className="mt-3 text-[10px] font-bold text-secondary font-mono">
                  TIMELINE TERM: <span className="text-on-surface font-extrabold uppercase">Net 30 Days</span>
                </div>
              </div>

              {/* Aggregated sums */}
              <div className="sm:col-span-5 space-y-1.5 bg-surface-container-low p-4 rounded-lg border border-outline-variant/30 text-xs text-on-surface font-semibold">
                <div className="flex justify-between items-center text-[11px]">
                  <span className="text-secondary font-medium">SUBTOTAL PRICE:</span>
                  <span className="font-mono text-on-surface font-bold">
                    ${subtotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </span>
                </div>
                {isApexPo && (
                  <div className="flex justify-between items-center text-[10px]">
                    <span className="text-secondary font-medium">GST SALES TAX (18%):</span>
                    <span className="font-mono text-on-surface font-bold">
                      ${tax.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </span>
                  </div>
                )}
                <div className="h-[1px] bg-outline-variant/30 my-1"></div>
                <div className="flex justify-between items-center text-xs pt-1">
                  <span className="text-primary font-bold">GRAND TOTAL BALANCE:</span>
                  <span className="font-mono text-primary font-black text-sm">
                    ${grandTotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </span>
                </div>
              </div>
            </div>

            {/* Signatures footer stamp */}
            <div className="pt-8 border-t border-outline-variant/30 flex justify-between items-end">
              <div>
                <span className="text-[8px] font-bold text-secondary-fixed-dim bg-inverse-surface text-white px-2 py-0.5 rounded uppercase tracking-wider block w-max select-none font-mono">
                  Secure Digital Token Authenticated
                </span>
                <p className="text-[9px] text-on-surface-variant mt-1.5 leading-none font-medium">
                  Signed on UTC Oct 25, 2023 - Marcus Chen
                </p>
              </div>

              <div className="text-right flex flex-col items-end">
                <div className="h-10 w-28 flex items-center justify-center border border-dashed border-primary/20 rounded-lg p-2 mr-1">
                  <span className="font-mono font-bold text-primary opacity-60 uppercase text-[10px] select-none text-center leading-tight">
                    MARCUS CHEN
                  </span>
                </div>
                <span className="text-[9px] font-bold text-secondary uppercase block mt-1 tracking-wider leading-none">
                  Authorized Signer Stamp
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
