/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Vendor {
  id: string; // e.g. VEND-001
  name: string;
  category: string;
  gstNumber: string;
  contactName: string;
  contactEmail: string;
  status: 'Active' | 'Pending' | 'Inactive';
  avatarUrl?: string;
  logoInitials: string;
  complianceRate: number; // e.g. 98.2
  onTimeDelivery: number; // e.g. 84.5
}

export interface LineItem {
  id: string;
  productName: string;
  quantity: number;
  targetPrice: number;
}

export interface RFQ {
  id: string; // e.g. RFQ #102
  title: string;
  description: string;
  deadline: string;
  status: 'Pending' | 'Active' | 'Completed' | 'Draft';
  dateCreated: string;
  lineItems: LineItem[];
  assignedVendors: string[]; // Vendor IDs
}

export interface Quotation {
  id: string;
  rfqId: string;
  vendorId: string;
  vendorName: string;
  logoInitials: string;
  isBestPrice: boolean;
  unitPrice: number;
  totalPrice: number;
  deliveryTimeline: string;
  vendorRating: number;
  notes: string;
  isStrategicMatch?: boolean;
  strategicMatchText?: string;
  tier: string; // e.g. "Tier 2 Supplier", "Preferred Partner"
}

export interface PO {
  id: string; // e.g. #PO-2025-0882
  vendorId: string;
  vendorName: string;
  vendorAddress: string;
  vendorContact: string;
  vendorPhone: string;
  shipTo: string;
  shipToAddress: string;
  shipToRef: string;
  requestedBy: string;
  dateIssued: string;
  status: 'Processing' | 'Completed' | 'Flagged' | 'Pending';
  amount: number;
  items: {
    description: string;
    model: string;
    qty: number;
    unitPrice: number;
  }[];
}

export interface Activity {
  id: string;
  date: string;
  action: string;
  user: string;
  status: 'ACTIVE' | 'COMPLETED' | 'UPDATE' | 'DECLINED' | 'PENDING';
}

export interface User {
  name: string;
  role: string;
  dept: string;
  avatarUrl?: string;
  email?: string;
}
