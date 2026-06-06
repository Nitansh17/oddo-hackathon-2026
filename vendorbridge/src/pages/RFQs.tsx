/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { initialRFQs, initialVendors } from '../data/mockData';
import { RFQ, LineItem, Vendor } from '../types';
import {
  Plus,
  Trash2,
  Calendar,
  Users,
  ChevronRight,
  ChevronLeft,
  CheckCircle,
  Clock,
  Briefcase,
  AlertCircle,
  ArrowLeft,
  X,
  FileQuestion,
  FileText
} from 'lucide-react';

export default function RFQs() {
  const location = useLocation();
  const navigate = useNavigate();

  // State
  const [rfqs, setRfqs] = useState<RFQ[]>(initialRFQs);
  const [isWizardActive, setIsWizardActive] = useState(false);
  const [wizardStep, setWizardStep] = useState(1);

  // Wizard fields
  const [rfqTitle, setRfqTitle] = useState('');
  const [rfqDesc, setRfqDesc] = useState('');
  const [rfqDeadline, setRfqDeadline] = useState('');
  const [lineItems, setLineItems] = useState<Omit<LineItem, 'id'>[]>([
    { productName: '', quantity: 1, targetPrice: 100 }
  ]);
  const [assignedVendorIds, setAssignedVendorIds] = useState<string[]>([]);
  const [preValidate, setPreValidate] = useState(true);

  // Read query parameters
  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    if (searchParams.get('new') === 'true') {
      setIsWizardActive(true);
      setWizardStep(1);
    }
  }, [location]);

  // Handle new item in the list
  const handleAddLineItem = () => {
    setLineItems([...lineItems, { productName: '', quantity: 1, targetPrice: 100 }]);
  };

  const handleRemoveLineItem = (index: number) => {
    if (lineItems.length === 1) return;
    setLineItems(lineItems.filter((_, i) => i !== index));
  };

  const handleLineItemChange = (index: number, field: keyof Omit<LineItem, 'id'>, value: any) => {
    setLineItems(
      lineItems.map((item, i) => (i === index ? { ...item, [field]: value } : item))
    );
  };

  const toggleVendorSelection = (id: string) => {
    if (assignedVendorIds.includes(id)) {
      setAssignedVendorIds(assignedVendorIds.filter((vId) => vId !== id));
    } else {
      setAssignedVendorIds([...assignedVendorIds, id]);
    }
  };

  // Step Navigations
  const handleNextStep = () => {
    if (wizardStep === 1) {
      if (!rfqTitle.trim() || !rfqDesc.trim() || !rfqDeadline) {
        alert('Please fill out the RFQ Title, Description, and Deadline date.');
        return;
      }
      const blankVal = lineItems.some((item) => !item.productName.trim());
      if (blankVal) {
        alert('Please enter a product name for all line items.');
        return;
      }
      setWizardStep(2);
    } else if (wizardStep === 2) {
      if (assignedVendorIds.length === 0) {
        alert('Please assign at least 1 vendor to request quotations.');
        return;
      }
      setWizardStep(3);
    }
  };

  const handlePrevStep = () => {
    if (wizardStep > 1) {
      setWizardStep(wizardStep - 1);
    }
  };

  // Wizard Complete Submission
  const handleSubmitRFQ = (e: React.FormEvent) => {
    e.preventDefault();

    const nextIdNum = rfqs.length + 101;
    const finalItems: LineItem[] = lineItems.map((item, i) => ({
      ...item,
      id: `item-${nextIdNum}-${i + 1}`
    }));

    const newRfq: RFQ = {
      id: `RFQ #${nextIdNum}`,
      title: rfqTitle,
      description: rfqDesc,
      deadline: rfqDeadline,
      status: 'Active',
      dateCreated: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      }),
      lineItems: finalItems,
      assignedVendors: assignedVendorIds
    };

    setRfqs([newRfq, ...rfqs]);
    setIsWizardActive(false);
    setWizardStep(1);

    // Reset fields
    setRfqTitle('');
    setRfqDesc('');
    setRfqDeadline('');
    setLineItems([{ productName: '', quantity: 1, targetPrice: 100 }]);
    setAssignedVendorIds([]);

    // Clear queries
    navigate('/rfqs', { replace: true });
  };

  // Helper calculating target budget
  const calculatedBudget = lineItems.reduce(
    (acc, curr) => acc + curr.quantity * curr.targetPrice,
    0
  );

  return (
    <div className="space-y-6">
      {!isWizardActive ? (
        /* list of active and completed RFQs */
        <div className="space-y-5">
          <div className="flex justify-between items-center bg-surface-container-low/20 p-4 border border-outline-variant/30 rounded-xl">
            <div>
              <h3 className="font-bold text-sm text-on-surface">Active Procurement Queries</h3>
              <p className="text-[11px] text-on-surface-variant font-medium mt-0.5">
                Listing all open-market and invited vendor-specific requests.
              </p>
            </div>
            <button
              onClick={() => setIsWizardActive(true)}
              className="bg-primary-container hover:bg-primary-container/95 text-white px-4 py-2 rounded-lg font-bold text-xs flex items-center gap-1.5 shadow-sm active:scale-95 cursor-pointer"
            >
              <Plus size={15} />
              <span>Create RFQ Request</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {rfqs.map((rfq) => {
              const rfqBudget = rfq.lineItems.reduce(
                (acc, curr) => acc + curr.quantity * curr.targetPrice,
                0
              );

              return (
                <div
                  key={rfq.id}
                  className="bg-surface-container-lowest border border-outline-variant/30 rounded-xl p-5 flex flex-col justify-between shadow-sm relative overflow-hidden group transition-all hover:border-primary-container/40 hover:-translate-y-0.5"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3 border-b border-outline-variant/10 pb-2">
                      <span className="font-mono text-xs font-bold text-primary">
                        {rfq.id}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                          rfq.status === 'Active'
                            ? 'bg-primary-container/10 text-primary-container'
                            : rfq.status === 'Completed'
                            ? 'bg-secondary-container text-on-secondary-container'
                            : 'bg-surface-container-high text-secondary'
                        }`}
                      >
                        {rfq.status}
                      </span>
                    </div>

                    <h4 className="font-bold text-sm text-on-surface tracking-tight truncate mb-1">
                      {rfq.title}
                    </h4>
                    <p className="text-xs text-on-surface-variant mt-1.5 line-clamp-2 max-w-sm font-medium">
                      {rfq.description}
                    </p>

                    {/* Specifications table snippet */}
                    <div className="mt-4 space-y-1.5">
                      <span className="text-[9px] font-bold text-secondary uppercase tracking-widest block">
                        Line Items Spec
                      </span>
                      <div className="bg-surface-container-low/40 p-2.5 rounded-lg border border-outline-variant/20">
                        {rfq.lineItems.map((item) => (
                          <div
                            key={item.id}
                            className="flex justify-between items-center text-xs font-semibold py-0.5 text-on-surface"
                          >
                            <span className="truncate max-w-[160px] sm:max-w-xs text-on-surface-variant">
                              • {item.productName}
                            </span>
                            <span className="shrink-0 text-right font-mono">
                              Qty {item.quantity}{' '}
                              <span className="text-secondary opacity-60">
                                @ ${item.targetPrice}
                              </span>
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 pt-3 border-t border-outline-variant/15 flex items-center justify-between text-[11px] font-bold text-secondary">
                    <div className="flex items-center gap-1.5">
                      <Calendar size={13} className="text-on-surface-variant" />
                      <span>Deadline: {rfq.deadline}</span>
                    </div>
                    <div className="flex items-center gap-1 text-primary">
                      <span>Total Target:</span>
                      <span className="font-mono font-bold text-xs text-on-surface">
                        ${rfqBudget.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        /* The 3-Step Wizard Frame */
        <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-xl overflow-hidden shadow-md">
          {/* Header */}
          <div className="px-6 py-4 bg-surface-container-low/50 border-b border-outline-variant/30 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsWizardActive(false)}
                className="p-1 hover:bg-surface-container-low rounded-lg text-on-surface-variant hover:text-on-surface mr-1 cursor-pointer"
              >
                <ArrowLeft size={16} />
              </button>
              <h3 className="font-bold text-sm text-primary tracking-tight">RFQ Proposal Wizard</h3>
            </div>
            {/* Visual stepper indicator */}
            <div className="flex items-center gap-1.5">
              {[1, 2, 3].map((s) => (
                <div
                  key={s}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    s === wizardStep
                      ? 'w-6 bg-primary'
                      : s < wizardStep
                      ? 'w-2.5 bg-primary-container'
                      : 'w-2.5 bg-outline-variant'
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="p-6 lg:p-8">
            {/* STEP 1: RFQ Details */}
            {wizardStep === 1 && (
              <div className="space-y-6">
                <div className="border-b border-outline-variant/20 pb-2">
                  <h4 className="font-bold text-sm text-on-surface">Step 1: Specification Details</h4>
                  <p className="text-xs text-on-surface-variant mt-0.5 leading-relaxed font-semibold">
                    Set project goals, key timeline dates, and the materials spreadsheet list.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="md:col-span-2 space-y-1">
                    <label className="text-[10px] font-bold text-secondary uppercase block">
                      RFQ Target Title
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Office Ergonomic Chairs replenishment"
                      value={rfqTitle}
                      onChange={(e) => setRfqTitle(e.target.value)}
                      className="w-full px-4 py-2.5 border border-outline/30 rounded-lg text-xs font-semibold focus:ring-2 focus:ring-primary-container/20 focus:border-primary-container outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-secondary uppercase block">
                      Response Deadline Date
                    </label>
                    <input
                      type="date"
                      required
                      value={rfqDeadline}
                      onChange={(e) => setRfqDeadline(e.target.value)}
                      className="w-full px-4 py-2.5 border border-outline/30 rounded-lg text-xs font-bold focus:ring-2 focus:ring-primary-container/20 focus:border-primary-container outline-none bg-white cursor-pointer"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-secondary uppercase block">
                    Strategic Project Description
                  </label>
                  <textarea
                    rows={2}
                    required
                    placeholder="Provide details about the required products and the delivery context..."
                    value={rfqDesc}
                    onChange={(e) => setRfqDesc(e.target.value)}
                    className="w-full px-4 py-2.5 border border-outline/30 rounded-lg text-xs font-medium focus:ring-2 focus:ring-primary-container/20 focus:border-primary-container outline-none resize-none leading-relaxed"
                  />
                </div>

                {/* Specification rows builder */}
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-bold text-secondary uppercase tracking-wider block">
                      Requested Line Items List
                    </span>
                    <button
                      type="button"
                      onClick={handleAddLineItem}
                      className="text-xs font-bold text-primary hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <Plus size={14} />
                      <span>Add Row</span>
                    </button>
                  </div>

                  <div className="border border-outline-variant/30 rounded-lg overflow-hidden">
                    <table className="w-full text-left">
                      <thead className="bg-surface-container-low text-[10px] font-bold text-on-surface-variant uppercase text-center">
                        <tr>
                          <th className="px-4 py-2 text-left">Description / Specification</th>
                          <th className="px-4 py-2 w-24">Quantity</th>
                          <th className="px-4 py-2 w-28 text-right">Target Price</th>
                          <th className="px-4 py-2 w-12" />
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-outline-variant/10">
                        {lineItems.map((item, idx) => (
                          <tr key={idx} className="bg-white">
                            <td className="p-2">
                              <input
                                type="text"
                                required
                                placeholder="e.g. Executive AeroDesk Height-Adjustable Framework"
                                value={item.productName}
                                onChange={(e) =>
                                  handleLineItemChange(idx, 'productName', e.target.value)
                                }
                                className="w-full px-3 py-1.5 border border-outline-variant/40 rounded text-xs font-semibold focus:ring-1 focus:ring-primary/20 outline-none"
                              />
                            </td>
                            <td className="p-2">
                              <input
                                type="number"
                                min="1"
                                value={item.quantity}
                                onChange={(e) =>
                                  handleLineItemChange(idx, 'quantity', Math.max(1, Number(e.target.value)))
                                }
                                className="w-full px-3 py-1.5 border border-outline-variant/40 rounded text-xs font-bold text-center focus:ring-1 focus:ring-primary/20 outline-none font-mono"
                              />
                            </td>
                            <td className="p-2">
                              <div className="relative">
                                <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[10px] font-bold text-secondary">
                                  $
                                </span>
                                <input
                                  type="number"
                                  min="0"
                                  value={item.targetPrice}
                                  onChange={(e) =>
                                    handleLineItemChange(idx, 'targetPrice', Math.max(0, Number(e.target.value)))
                                  }
                                  className="w-full pl-6 pr-3 py-1.5 border border-outline-variant/40 rounded text-xs font-bold text-right focus:ring-1 focus:ring-primary/20 outline-none font-mono"
                                />
                              </div>
                            </td>
                            <td className="p-2 text-center">
                              <button
                                type="button"
                                disabled={lineItems.length === 1}
                                onClick={() => handleRemoveLineItem(idx)}
                                className="p-1 text-on-surface-variant hover:text-error hover:bg-error-container/20 rounded disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                              >
                                <Trash2 size={13} />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 2: Select Vendors */}
            {wizardStep === 2 && (
              <div className="space-y-6">
                <div className="border-b border-outline-variant/20 pb-2">
                  <h4 className="font-bold text-sm text-on-surface">Step 2: Assign Eligible Vendors</h4>
                  <p className="text-xs text-on-surface-variant mt-0.5 leading-relaxed font-semibold">
                    Select the accredited vendor organizations to receive this secure digital quote invite.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {initialVendors.map((vendor) => {
                    const isSelected = assignedVendorIds.includes(vendor.id);
                    return (
                      <div
                        key={vendor.id}
                        onClick={() => toggleVendorSelection(vendor.id)}
                        className={`p-4 border rounded-xl flex items-center justify-between cursor-pointer transition-all ${
                          isSelected
                            ? 'bg-primary-container/10 border-primary-container shadow-xs'
                            : 'bg-white border-outline-variant/30 hover:border-outline-variant/80'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${
                            isSelected ? 'bg-primary text-white' : 'bg-surface-container text-secondary'
                          }`}>
                            {vendor.logoInitials}
                          </div>
                          <div>
                            <h5 className="font-bold text-xs text-on-surface">{vendor.name}</h5>
                            <span className="text-[10px] text-on-surface-variant font-medium mt-0.5 block">
                              Category: {vendor.category}
                            </span>
                          </div>
                        </div>

                        {/* Checkbox circle indicator */}
                        <div className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${
                          isSelected ? 'bg-primary border-primary text-white' : 'border-outline/40'
                        }`}>
                          {isSelected && <CheckCircle size={12} />}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* STEP 3: Review and Submit */}
            {wizardStep === 3 && (
              <form onSubmit={handleSubmitRFQ} className="space-y-6">
                <div className="border-b border-outline-variant/20 pb-2">
                  <h4 className="font-bold text-sm text-on-surface">Step 3: Specification Audit Review</h4>
                  <p className="text-xs text-on-surface-variant mt-0.5 leading-relaxed font-semibold">
                    Verify calculated parameters and confirm publication of this secure spec sheet.
                  </p>
                </div>

                <div className="p-5 border border-outline-variant/40 rounded-xl bg-surface-container-low/20 space-y-4">
                  <div className="border-b border-outline-variant/15 pb-3">
                    <span className="text-[9px] font-bold text-secondary uppercase tracking-widest block mb-1">
                      PROJECT META DETAILS
                    </span>
                    <h5 className="font-bold text-sm text-primary">{rfqTitle}</h5>
                    <p className="text-xs mt-1 text-on-surface-variant leading-relaxed max-w-xl font-medium">
                      {rfqDesc}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <span className="text-[9px] font-bold text-secondary uppercase tracking-widest block">
                        DEADLINE
                      </span>
                      <span className="text-xs font-bold text-on-surface block mt-1">
                        {rfqDeadline}
                      </span>
                    </div>
                    <div>
                      <span className="text-[9px] font-bold text-secondary uppercase tracking-widest block text-right">
                        CALCULATED APPROX BUDGET
                      </span>
                      <span className="text-sm font-bold text-primary block text-right mt-1 font-mono">
                        ${calculatedBudget.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                      </span>
                    </div>
                  </div>

                  <div>
                    <span className="text-[9px] font-bold text-secondary uppercase tracking-widest block mb-2">
                      INVITED VENDORS APPROVED
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {assignedVendorIds.map((id) => {
                        const original = initialVendors.find((v) => v.id === id);
                        return (
                          <span
                            key={id}
                            className="bg-primary-container/10 text-primary-container text-[10px] font-bold px-2 py-0.5 rounded border border-primary-container/20"
                          >
                            {original?.name || id}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Form verification switch checkboxes */}
                <div className="flex items-start gap-2.5 p-3.5 bg-primary-container/10 text-primary-container rounded-lg">
                  <input
                    type="checkbox"
                    id="preValidateInput"
                    checked={preValidate}
                    onChange={(e) => setPreValidate(e.target.checked)}
                    className="mt-0.5 accent-primary cursor-pointer w-4 h-4 rounded"
                  />
                  <div>
                    <label id="preValidateLabel" htmlFor="preValidateInput" className="text-xs font-bold select-none cursor-pointer">
                      Pre-validate pricing parameters
                    </label>
                    <p className="text-[10px] opacity-80 mt-0.5 leading-relaxed font-semibold">
                      This will crosscheck selected target amounts against historical catalog price histories for systemic spikes.
                    </p>
                  </div>
                </div>

                {/* Submit actions */}
                <div className="pt-6 border-t border-outline-variant/30 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={handlePrevStep}
                    className="px-4 py-2 border border-outline-variant/40 rounded-lg text-xs font-bold hover:bg-surface-container-low flex items-center gap-1 cursor-pointer"
                  >
                    <ChevronLeft size={14} />
                    <span>Back</span>
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-primary text-white rounded-lg font-bold text-xs hover:opacity-95 transition-all shadow-sm cursor-pointer"
                  >
                    Publish RFQ Specification Sheet
                  </button>
                </div>
              </form>
            )}

            {/* Stepper Buttons for Step 1 & 2 */}
            {wizardStep < 3 && (
              <div className="pt-6 border-t border-outline-variant/30 flex justify-between items-center mt-6">
                <button
                  type="button"
                  disabled={wizardStep === 1}
                  onClick={handlePrevStep}
                  className="px-4 py-2 border border-outline-variant/40 rounded-lg text-xs font-bold hover:bg-surface-container-low flex items-center gap-1 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                >
                  <ChevronLeft size={14} />
                  <span>Back</span>
                </button>
                <button
                  type="button"
                  onClick={handleNextStep}
                  className="px-5 py-2.5 bg-primary text-white rounded-lg font-bold text-xs hover:opacity-95 transition-all flex items-center gap-1 cursor-pointer"
                >
                  <span>Continue</span>
                  <ChevronRight size={14} />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
