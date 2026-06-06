/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { initialVendors } from '../data/mockData';
import { Vendor } from '../types';
import {
  Search,
  Plus,
  Trash2,
  Edit,
  ChevronLeft,
  ChevronRight,
  Download,
  AlertCircle,
  X,
  PlusCircle,
  UserPlus,
  Briefcase,
  ShieldCheck,
  CheckCircle,
  CheckCircle2,
  ListFilter
} from 'lucide-react';

export default function Vendors() {
  const [vendors, setVendors] = useState<Vendor[]>(initialVendors);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingVendor, setEditingVendor] = useState<Vendor | null>(null);

  // Form Fields
  const [formName, setFormName] = useState('');
  const [formCategory, setFormCategory] = useState('Hardware & Infrastructure');
  const [formGst, setFormGst] = useState('');
  const [formContactName, setFormContactName] = useState('');
  const [formContactEmail, setFormContactEmail] = useState('');
  const [formStatus, setFormStatus] = useState<'Active' | 'Pending' | 'Inactive'>('Active');
  const [formCompliance, setFormCompliance] = useState(90);
  const [formDelivery, setFormDelivery] = useState(90);

  // Open Modal for Add
  const handleOpenAdd = () => {
    setEditingVendor(null);
    setFormName('');
    setFormCategory('Hardware & Infrastructure');
    setFormGst('');
    setFormContactName('');
    setFormContactEmail('');
    setFormStatus('Active');
    setFormCompliance(95);
    setFormDelivery(90);
    setIsModalOpen(true);
  };

  // Open Modal for Edit
  const handleOpenEdit = (v: Vendor) => {
    setEditingVendor(v);
    setFormName(v.name);
    setFormCategory(v.category);
    setFormGst(v.gstNumber);
    setFormContactName(v.contactName);
    setFormContactEmail(v.contactEmail);
    setFormStatus(v.status);
    setFormCompliance(v.complianceRate);
    setFormDelivery(v.onTimeDelivery);
    setIsModalOpen(true);
  };

  // Close Modal
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingVendor(null);
  };

  // Save Add/Edit
  const handleSaveVendor = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formContactEmail.trim()) return;

    if (editingVendor) {
      // Edit mode
      setVendors(
        vendors.map((v) =>
          v.id === editingVendor.id
            ? {
                ...v,
                name: formName,
                category: formCategory,
                gstNumber: formGst,
                contactName: formContactName,
                contactEmail: formContactEmail,
                status: formStatus,
                complianceRate: formCompliance,
                onTimeDelivery: formDelivery
              }
            : v
        )
      );
    } else {
      // Add mode
      const nextNum = vendors.length + 1;
      const formattedNum = String(nextNum).padStart(3, '0');
      const initials = formName
        .split(' ')
        .map((s) => s.charAt(0))
        .join('')
        .substring(0, 2)
        .toUpperCase();

      const newVendor: Vendor = {
        id: `VEND-${formattedNum}`,
        name: formName,
        category: formCategory,
        gstNumber: formGst || `GST${formattedNum}AABCG${formattedNum}Z1`,
        contactName: formContactName,
        contactEmail: formContactEmail,
        status: formStatus,
        logoInitials: initials || 'VN',
        complianceRate: formCompliance,
        onTimeDelivery: formDelivery
      };
      setVendors([...vendors, newVendor]);
    }
    handleCloseModal();
  };

  // Delete Vendor
  const handleDeleteVendor = (id: string) => {
    if (confirm('Are you sure you want to delete this vendor?')) {
      setVendors(vendors.filter((v) => v.id !== id));
    }
  };

  // Categories list for filtering
  const categoriesList = useMemo(() => {
    const list = new Set(vendors.map((v) => v.category));
    return ['All', ...Array.from(list)];
  }, [vendors]);

  // Filter vendors
  const filteredVendors = useMemo(() => {
    return vendors.filter((v) => {
      const matchesSearch =
        v.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        v.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        v.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        v.gstNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
        v.contactName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        v.contactEmail.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory = categoryFilter === 'All' || v.category === categoryFilter;
      const matchesStatus = statusFilter === 'All' || v.status === statusFilter;

      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [vendors, searchQuery, categoryFilter, statusFilter]);

  return (
    <div className="space-y-6">
      {/* Search and action row */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2 items-center flex-1">
          {/* Search box */}
          <div className="relative w-full md:w-80">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" />
            <input
              type="text"
              placeholder="Search vendors..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-surface-container-lowest border border-outline-variant/40 rounded-lg outline-none focus:ring-2 focus:ring-primary-container/20 focus:border-primary-container text-xs font-semibold tracking-wide transition-all "
            />
          </div>

          {/* Category filter option dropdown */}
          <div className="flex items-center gap-1.5 bg-surface-container-lowest border border-outline-variant/30 px-3 py-2 rounded-lg cursor-pointer">
            <ListFilter size={14} className="text-secondary" />
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="bg-transparent border-none text-[11px] font-bold text-secondary focus:ring-0 outline-none cursor-pointer"
            >
              {categoriesList.map((cat) => (
                <option key={cat} value={cat}>
                  {cat === 'All' ? 'All Categories' : cat}
                </option>
              ))}
            </select>
          </div>

          {/* Status filter option */}
          <div className="flex items-center gap-1.5 bg-surface-container-lowest border border-outline-variant/30 px-3 py-2 rounded-lg">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-transparent border-none text-[11px] font-bold text-secondary focus:ring-0 outline-none cursor-pointer"
            >
              <option value="All">All Statuses</option>
              <option value="Active">Active</option>
              <option value="Pending">Pending</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>
        </div>

        {/* Add Trigger */}
        <button
          onClick={handleOpenAdd}
          className="bg-primary-container hover:bg-primary-container/95 text-white px-5 py-2.5 rounded-lg font-bold text-xs flex items-center justify-center gap-2 shadow-sm shrink-0 active:scale-95 cursor-pointer"
        >
          <UserPlus size={15} />
          <span>Add Vendor</span>
        </button>
      </div>

      {/* Main Vendor Data Table */}
      <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-low border-b border-outline-variant/30">
                <th className="px-6 py-4 text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">
                  Vendor Name
                </th>
                <th className="px-6 py-4 text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">
                  Category
                </th>
                <th className="px-6 py-4 text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">
                  GST Number
                </th>
                <th className="px-6 py-4 text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">
                  Contact
                </th>
                <th className="px-6 py-4 text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-4 text-[11px] font-bold text-on-surface-variant uppercase tracking-wider text-right">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/15">
              {filteredVendors.length > 0 ? (
                filteredVendors.map((v) => (
                  <tr
                    key={v.id}
                    className="hover:bg-surface-container-low/20 transition-colors group text-xs text-on-surface font-medium"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        {v.avatarUrl ? (
                          <img
                            src={v.avatarUrl}
                            alt={v.name}
                            className="w-10 h-10 rounded-full border border-outline-variant/20 object-cover shrink-0"
                          />
                        ) : (
                          <div className="w-10 h-10 rounded-full bg-primary-fixed text-on-primary-fixed flex items-center justify-center font-bold text-sm shrink-0">
                            {v.logoInitials}
                          </div>
                        )}
                        <div>
                          <div className="font-bold text-sm text-on-surface">
                            {v.name}
                          </div>
                          <div className="text-[10px] text-on-surface-variant mt-0.5 tracking-wider font-mono">
                            ID: {v.id}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 font-semibold text-secondary">{v.category}</td>
                    <td className="px-6 py-4 font-mono font-bold text-on-surface-variant">
                      {v.gstNumber}
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-bold leading-none">{v.contactName}</div>
                      <div className="text-[10px] text-on-surface-variant font-medium mt-1">
                        {v.contactEmail}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wide ${
                          v.status === 'Active'
                            ? 'bg-primary-container/20 text-primary-container'
                            : v.status === 'Pending'
                            ? 'bg-tertiary-container/30 text-secondary'
                            : 'bg-error-container/20 text-error'
                        }`}
                      >
                        {v.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-1.5">
                        <button
                          onClick={() => handleOpenEdit(v)}
                          className="p-1.5 text-on-surface-variant hover:text-primary hover:bg-surface-container-high rounded-md transition-colors cursor-pointer"
                          title="Edit Details"
                        >
                          <Edit size={14} />
                        </button>
                        <button
                          onClick={() => handleDeleteVendor(v.id)}
                          className="p-1.5 text-on-surface-variant hover:text-error hover:bg-error-container/20 rounded-md transition-colors cursor-pointer"
                          title="Delete Vendor"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="px-6 py-10 text-center text-on-surface-variant font-semibold">
                    No matching vendors found matching criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Table pagination footer */}
        <div className="px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-outline-variant/30 bg-surface-container-low/20">
          <p className="text-[11px] font-semibold text-on-surface-variant">
            Showing <span className="font-bold text-on-surface">1</span> to{' '}
            <span className="font-bold text-on-surface">{filteredVendors.length}</span> of{' '}
            <span className="font-bold text-on-surface">{vendors.length}</span> vendors
          </p>
          <div className="flex items-center gap-1.5">
            <button
              disabled
              className="p-1.5 rounded-md border border-outline-variant/30 hover:bg-surface-container-low text-secondary opacity-50 cursor-not-allowed"
            >
              <ChevronLeft size={14} />
            </button>
            <button className="px-2.5 py-1 text-[11px] font-bold text-white bg-primary rounded-md">
              1
            </button>
            <button className="p-1.5 rounded-md border border-outline-variant/30 hover:bg-surface-container-low text-secondary">
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* Structured metrics summary row at footer */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Asymmetric Block 1: New Vendors */}
        <div className="bg-surface-container-lowest p-5 rounded-xl border border-outline-variant/30 shadow-sm relative overflow-hidden flex flex-col justify-between">
          <div>
            <span className="text-[10px] font-bold text-secondary uppercase tracking-widest block mb-2">
              New Vendor Requests
            </span>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold text-primary font-sans">12</span>
              <span className="text-xs font-semibold text-primary-container">+15% vs last month</span>
            </div>
          </div>
          <p className="text-[11px] font-medium leading-relaxed text-on-surface-variant mt-2">
            New onboarding requests currently routing for financial department documentation signoff.
          </p>
          <div className="absolute right-4 top-2 opacity-[0.03] select-none pointer-events-none">
            <UserPlus size={90} />
          </div>
        </div>

        {/* Asymmetrical Block 2: Compliant Ratio */}
        <div className="bg-surface-container-lowest p-5 rounded-xl border border-outline-variant/30 shadow-sm flex flex-col justify-between">
          <div>
            <span className="text-[10px] font-bold text-secondary uppercase tracking-widest block mb-2">
              Compliance Target
            </span>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold text-on-surface font-sans">88%</span>
              <span className="text-xs font-semibold text-on-surface-variant">Validated Index</span>
            </div>
            <div className="w-full bg-surface-container h-1.5 rounded-full overflow-hidden mt-3">
              <div className="bg-primary h-full rounded-full" style={{ width: '88%' }} />
            </div>
          </div>
          <p className="text-[11px] font-medium leading-relaxed text-on-surface-variant mt-2">
            Weighted proportion of vendors currently presenting valid up-to-date documentation.
          </p>
        </div>

        {/* Asymmetrical Block 3: Quick PDF Export call option */}
        <div className="bg-inverse-surface text-surface-container-lowest p-5 rounded-xl shadow-md flex flex-col justify-between">
          <div>
            <span className="text-[10px] font-bold text-secondary-fixed-dim uppercase tracking-widest block mb-1">
              Quick Export
            </span>
            <h4 className="text-lg font-bold text-white tracking-tight mt-1">
              Vendor Analytics Index
            </h4>
          </div>
          <button
            onClick={() => alert('Generating compliance spreadsheet report... (System Sandbox Simulated)')}
            className="mt-4 flex items-center justify-between px-4 py-2.5 bg-on-secondary-fixed-variant hover:bg-on-tertiary-fixed-variant rounded-lg transition-all text-sm font-semibold hover:text-white group text-white cursor-pointer"
          >
            <span>Download PDF Report</span>
            <Download size={14} className="group-hover:translate-y-0.5 transition-transform" />
          </button>
        </div>
      </div>

      {/* CRUD Add/Edit Dialog Dialog Box */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl border border-outline-variant shadow-2xl w-full max-w-lg overflow-hidden animate-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="px-6 py-4 bg-surface-container-low/50 border-b border-outline-variant/40 flex justify-between items-center text-on-surface">
              <h3 className="font-bold text-sm tracking-tight text-primary flex items-center gap-2">
                <Briefcase size={16} />
                <span>{editingVendor ? 'Edit Vendor Details' : 'Onboard New Vendor'}</span>
              </h3>
              <button
                onClick={handleCloseModal}
                className="p-1 hover:bg-surface-container-low rounded-lg text-on-surface-variant hover:text-on-surface cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            {/* Modal Form Content */}
            <form onSubmit={handleSaveVendor} className="p-6 space-y-4">
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-on-surface-variant uppercase block">
                  Vendor / Company Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Global Tech Solutions"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  className="w-full px-4 py-2.5 border border-outline/30 rounded-lg text-xs font-semibold focus:ring-2 focus:ring-primary-container/20 focus:border-primary-container outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-on-surface-variant uppercase block">
                    Product Category
                  </label>
                  <select
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value)}
                    className="w-full px-4 py-2.5 border border-outline/30 rounded-lg text-xs font-semibold outline-none bg-white cursor-pointer"
                  >
                    <option value="Hardware & Infrastructure">Hardware & Infrastructure</option>
                    <option value="Software Licensing">Software Licensing</option>
                    <option value="Supply Chain">Supply Chain</option>
                    <option value="Legal & Advisory">Legal & Advisory</option>
                    <option value="Marketing Services">Marketing Services</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-on-surface-variant uppercase block">
                    GST Tax Number
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. GST25AABCG5512Z2"
                    value={formGst}
                    onChange={(e) => setFormGst(e.target.value)}
                    className="w-full px-4 py-2.5 border border-outline/30 rounded-lg text-xs font-mono font-semibold focus:ring-2 focus:ring-primary-container/20 focus:border-primary-container outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-on-surface-variant uppercase block">
                    Contact Liaison Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. John Doe"
                    value={formContactName}
                    onChange={(e) => setFormContactName(e.target.value)}
                    className="w-full px-4 py-2.5 border border-outline/30 rounded-lg text-xs font-semibold focus:ring-2 focus:ring-primary-container/20 focus:border-primary-container outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-on-surface-variant uppercase block">
                    Contact Email Address
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. j.doe@company.com"
                    value={formContactEmail}
                    onChange={(e) => setFormContactEmail(e.target.value)}
                    className="w-full px-4 py-2.5 border border-outline/30 rounded-lg text-xs font-semibold focus:ring-2 focus:ring-primary-container/20 focus:border-primary-container outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 pt-2">
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-on-surface-variant uppercase block">
                    Onboarding Status
                  </label>
                  <select
                    value={formStatus}
                    onChange={(e) => setFormStatus(e.target.value as any)}
                    className="w-full px-3 py-2 border border-outline/30 rounded-lg text-xs font-semibold outline-none bg-white cursor-pointer"
                  >
                    <option value="Active">Active</option>
                    <option value="Pending">Pending</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-on-surface-variant uppercase block" title="Compliance Target Percentage">
                    Compliance %
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    placeholder="95"
                    value={formCompliance}
                    onChange={(e) => setFormCompliance(Number(e.target.value))}
                    className="w-full px-3 py-2 border border-outline/30 rounded-lg text-xs font-semibold focus:ring-2 focus:ring-primary-container/20 focus:border-primary-container outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-on-surface-variant uppercase block" title="On-time Delivery Target Percentage">
                    On-time %
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    placeholder="90"
                    value={formDelivery}
                    onChange={(e) => setFormDelivery(Number(e.target.value))}
                    className="w-full px-3 py-2 border border-outline/30 rounded-lg text-xs font-semibold focus:ring-2 focus:ring-primary-container/20 focus:border-primary-container outline-none"
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-outline-variant/30 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="px-4 py-2 border border-outline-variant/40 rounded-lg font-semibold text-xs text-on-surface-variant hover:bg-surface-container-low transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-primary text-white rounded-lg font-bold text-xs hover:opacity-95 transition-all shadow-sm cursor-pointer"
                >
                  {editingVendor ? 'Save Changes' : 'Onboard Vendor'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
