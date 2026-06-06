/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Vendor, RFQ, Quotation, PO, Activity, User } from '../types';

export const mockUsers: User[] = [
  {
    name: 'Marcus Chen',
    role: 'Chief Procurement Officer',
    dept: 'Procurement Dept.',
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBq6FKzl-vaOl5RcYZY7myszSGHJwl-_AHIVe4xUyk2lhb7uPfjKndiYjFququqbeQ4QUrO07ByfcNM-EfivW9TaErkMZBgF9m1oEwI4X9oQSRHfacqym1fdtqZNZY0T4cbNVOZFyReQW-ZJjc7atokCukkT4UWWjhZGRoaNV9TJKikpT832xVIZxqYn1c8Lb6kBg5JEmuktqoXV20b4BM00StLu6b6NetD8I2_l1Vd8VzzFz2Vj0FD67efA_ZrkGh7JCuapZBF7sLJ'
  },
  {
    name: 'Alex Sterling',
    role: 'Lead Procurement',
    dept: 'Procurement Lead',
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBZVTvR_OU9dqKwWkHUtABe_KDzPJMdnaUm3_WErFVZRGldMbB8KhE0UyR8Jr6n43JjGIChMDzSJcyq8ZbwjxKgWWxTWu8BatdVvAgj-vcPy7VLv1Es-acC0LGfx2r4Tgv19am_HraQ9fi5s1JmlREyMzpOHNdkw-A-iycV21c8qesPk9xW3Rd1iKkDO1OJ6YhhApcqwkVGMN6askQfCh4nQPJGwGCXfU3AXAOkABrO8Gqje3wb4pFnDNEiIX_2kJYZ-StMLE2aK61M'
  },
  {
    name: 'Alex Thompson',
    role: 'Sr. Buyer',
    dept: 'Procurement Dept.',
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDNRJUYb14iEWUP-jSYsYBu_LOYvHOOhV_x5rZ8aovXfDSPv2GhnErhPupQ18dodNCu9TaH-DR36G7Xvo4fKHzWvICktd3hEWKjuh9lmFbjbzbVH9vZat68hNiwBFHlERsNx-r3WeP5U9yeDGQQZxfA_qGUea-ZPKvHVwJt2Y4bXiL0ntTJdsonHLk6ddLyRmuG5jKzMysXJrFseXjh_kOiWSNRn4Nvbp4D-eeEIpFTdQTozv2Yley0LBdfxPJVO6XlFV94r5gmtFlz'
  },
  {
    name: 'John Doe',
    role: 'Procurement Officer',
    dept: 'Procurement Office',
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDQcqtD1yR3YXgcygBwkqe3fHZb7LneFqRwkNDm_vSeciK_-rHQAqAnS3vOgmkhsL3PQL3VhGiuFIkKK-tYnENDttutcfaf2dmxy1RE9IuVClKDZG8Fcb5gWhfb4Mde36xgVGLoh9sPvXvG1DbXefW1afORUfrxegcCdcKOEr8FSN71mVm8afMewXhXB6xSybHMGyFMy6ddIGPo9js3642SjaKQzvndwZhIUyp5I0nG2p0LmOiI1gzXlEN9YzaEZTQUlDg5grtSdPY7'
  }
];

export const initialVendors: Vendor[] = [
  {
    id: 'VEND-001',
    name: 'Global Solutions Ltd.',
    category: 'Hardware & Infrastructure',
    gstNumber: 'GST22AABCG1234Z1',
    contactName: 'Sarah Johnson',
    contactEmail: 'sarah.j@globalsolutions.com',
    status: 'Active',
    logoInitials: 'GS',
    complianceRate: 98.2,
    onTimeDelivery: 84.5
  },
  {
    id: 'VEND-042',
    name: 'NexGen Systems',
    category: 'Software Licensing',
    gstNumber: 'GST22AABCN9988X5',
    contactName: 'Michael Chen',
    contactEmail: 'm.chen@nexgen.io',
    status: 'Pending',
    logoInitials: 'NS',
    complianceRate: 85.0,
    onTimeDelivery: 78.0
  },
  {
    id: 'VEND-012',
    name: 'Apex Logistics',
    category: 'Supply Chain',
    gstNumber: 'GST15AADDA4432P2',
    contactName: 'Elena Rodriguez',
    contactEmail: 'elena@apexlog.com',
    status: 'Active',
    logoInitials: 'AL',
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCpRYd_07bPvQAzBd7tIySE8QiUOvsJn1iP9-aXN_ikhF2CGMNiThNZ-wrh96YSIBBIQPiXsG-gv3YLWOKAxep6tHWHcPJaypKqmS6GBxfR-gcbszQK5-zRuMhSehn1kJU-z3uu4JEBuHRQLyOLSh-RZ5wMCWhV94OzhWL1_FA6zRKVpeeMA5VoilLno7kFSTwL5UnpmRLoqPSHrhVdY-lhM4EYdpBZ4NOO35EUKFCFGrlfYTyuFJOLj1Mv3uxYZEDCeQC0JeqQ81Aj',
    complianceRate: 92.0,
    onTimeDelivery: 88.0
  },
  {
    id: 'VEND-089',
    name: 'BlueChip Consult',
    category: 'Legal & Advisory',
    gstNumber: 'GST33PPXAA1122K8',
    contactName: 'David Miller',
    contactEmail: 'd.miller@bluechip.com',
    status: 'Active',
    logoInitials: 'BC',
    complianceRate: 95.0,
    onTimeDelivery: 91.0
  },
  {
    id: 'VEND-156',
    name: 'Modern Text Co.',
    category: 'Marketing Services',
    gstNumber: 'GST08LLMMA7766M1',
    contactName: 'Sophia Wu',
    contactEmail: 'sophia@moderntext.com',
    status: 'Pending',
    logoInitials: 'MT',
    complianceRate: 80.0,
    onTimeDelivery: 82.0
  }
];

export const initialRFQs: RFQ[] = [
  {
    id: 'RFQ #102',
    title: 'Office Furniture Replenishment',
    description: 'Procurement of ergonomic mesh workspace chairs and motorized standing desks for Palo Alto office floor 3.',
    deadline: '2026-06-30',
    status: 'Active',
    dateCreated: 'Oct 24, 2023',
    lineItems: [
      { id: 'item-1', productName: 'Ergonomic Chairs (AeroTask v2 - Onyx Black)', quantity: 45, targetPrice: 450.00 },
      { id: 'item-2', productName: 'Standing Desks (RisePro Electric - Oak Finish)', quantity: 22, targetPrice: 825.00 }
    ],
    assignedVendors: ['VEND-001', 'VEND-012', 'VEND-089'] // Global Tech (Solutions), Apex Manufacturing, BlueChip
  },
  {
    id: 'RFQ #101',
    title: 'Enterprise Server Upgrade',
    description: 'High performance rack mount servers upgrade for primary datacenter.',
    deadline: '2026-06-15',
    status: 'Completed',
    dateCreated: 'Sep 12, 2023',
    lineItems: [
      { id: 'item-101-1', productName: 'Primary Blade Server v3', quantity: 6, targetPrice: 4500.00 }
    ],
    assignedVendors: ['VEND-001', 'VEND-042']
  }
];

export const initialQuotations: Quotation[] = [
  {
    id: 'QUOT-102-01',
    rfqId: 'RFQ #102',
    vendorId: 'VEND-001',
    vendorName: 'Global Tech Solutions',
    logoInitials: 'GS',
    isBestPrice: false,
    unitPrice: 425.00,
    totalPrice: 42500.00, // For the items combined
    deliveryTimeline: '14-21 Days',
    vendorRating: 4.2,
    notes: 'Includes 2-year standard warranty and white-glove installation service.',
    tier: 'Tier 2 Supplier'
  },
  {
    id: 'QUOT-102-02',
    rfqId: 'RFQ #102',
    vendorId: 'VEND-012', // Apex
    vendorName: 'Apex Manufacturing',
    logoInitials: 'AM',
    isBestPrice: true,
    unitPrice: 385.00,
    totalPrice: 38500.00,
    deliveryTimeline: '7-10 Days',
    vendorRating: 4.8,
    notes: 'Apex is our current primary furniture vendor. Standardized pricing applied.',
    isStrategicMatch: true,
    strategicMatchText: 'Apex is our current primary furniture vendor. Standardized pricing applied.',
    tier: 'Preferred Partner'
  },
  {
    id: 'QUOT-102-03',
    rfqId: 'RFQ #102',
    vendorId: 'VEND-156',
    vendorName: 'Modular Edge',
    logoInitials: 'ME',
    isBestPrice: false,
    unitPrice: 495.00,
    totalPrice: 49500.00,
    deliveryTimeline: '30+ Days',
    vendorRating: 4.9,
    notes: 'Premium ergonomic designs. Extended delivery due to custom fabric options.',
    tier: 'Specialist Designer'
  }
];

export const initialPOs: PO[] = [
  {
    id: '#PO-2024-001',
    vendorId: 'VEND-001',
    vendorName: 'TechLogistics Inc.',
    vendorAddress: '55 Commerce Blvd, Suite 100, Chicago, IL 60601',
    vendorContact: 'sales@techlogistics.com',
    vendorPhone: '(312) 555-8932',
    shipTo: 'VendorBridge Palo Alto',
    shipToAddress: '889 Innovation Way, Palo Alto, CA 94304',
    shipToRef: 'Logistics / Receiving Dock 2',
    requestedBy: 'Marcus Chen',
    dateIssued: 'Oct 24, 2023',
    status: 'Processing',
    amount: 12450.00,
    items: [
      { description: 'Courier Router Hub v2', model: 'M-HUB44', qty: 3, unitPrice: 4150 }
    ]
  },
  {
    id: '#PO-2024-002',
    vendorId: 'VEND-001',
    vendorName: 'Global Systems',
    vendorAddress: '100 Core Road, Boston, MA 02110',
    vendorContact: 'hardware@globalsystems.com',
    vendorPhone: '(617) 555-0921',
    shipTo: 'VendorBridge Palo Alto',
    shipToAddress: '889 Innovation Way, Palo Alto, CA 94304',
    shipToRef: 'IT Infrastructure Dept',
    requestedBy: 'Alex Sterling',
    dateIssued: 'Oct 23, 2023',
    status: 'Completed',
    amount: 8900.00,
    items: [
      { description: 'Network Switches 24-Port', model: 'NET-SW24', qty: 10, unitPrice: 890 }
    ]
  },
  {
    id: '#PO-2024-003',
    vendorId: 'VEND-156',
    vendorName: 'Modular Edge',
    vendorAddress: '12 Creative Studio Suite, New York, NY 10001',
    vendorContact: 'info@modedge.com',
    vendorPhone: '(212) 555-1102',
    shipTo: 'VendorBridge Palo Alto',
    shipToAddress: '889 Innovation Way, Palo Alto, CA 94304',
    shipToRef: 'Marketing Floor 4',
    requestedBy: 'Marcus Chen',
    dateIssued: 'Oct 22, 2023',
    status: 'Flagged',
    amount: 45210.00,
    items: [
      { description: 'Premium Acoustic Board sets', model: 'ACO-PANEL50', qty: 34, unitPrice: 1330 }
    ]
  },
  {
    id: 'PO-2025-0882',
    vendorId: 'VEND-012',
    vendorName: 'Apex Manufacturing',
    vendorAddress: '1284 Industrial Parkway, Suite 400, Detroit, MI 48226',
    vendorContact: 'orders@apex-mfg.com',
    vendorPhone: '(313) 555-0198',
    shipTo: 'VendorBridge HQ',
    shipToAddress: '889 Innovation Way, Palo Alto, CA 94304, United States',
    shipToRef: 'Logistics / Floor 3 Reception',
    requestedBy: 'Alex Thompson',
    dateIssued: 'Oct 25, 2023',
    status: 'Pending',
    amount: 45430.00,
    items: [
      { description: 'Ergonomic Chairs', model: 'AeroTask v2 - Onyx Black, Mesh Support', qty: 45, unitPrice: 450.00 },
      { description: 'Standing Desks', model: 'RisePro Electric - Oak Finish, 60x30"', qty: 22, unitPrice: 825.00 }
    ]
  }
];

export const initialActivities: Activity[] = [
  {
    id: 'ACT-001',
    date: 'Oct 24, 2023',
    action: 'RFQ #102 Created',
    user: 'Alex Sterling',
    status: 'ACTIVE'
  },
  {
    id: 'ACT-002',
    date: 'Oct 23, 2023',
    action: 'Invoice #INV-990 Approved',
    user: 'Sarah Jenkins',
    status: 'COMPLETED'
  },
  {
    id: 'ACT-003',
    date: 'Oct 22, 2023',
    action: "Vendor 'TechNova' Updated",
    user: 'Mike Ross',
    status: 'UPDATE'
  },
  {
    id: 'ACT-004',
    date: 'Oct 21, 2023',
    action: 'Quotation #Q-445 Rejected',
    user: 'Alex Sterling',
    status: 'DECLINED'
  },
  {
    id: 'ACT-005',
    date: 'Oct 20, 2023',
    action: 'PO #882 Sent to Vendor',
    user: 'Sarah Jenkins',
    status: 'PENDING'
  }
];
