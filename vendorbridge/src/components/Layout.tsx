/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';

export default function Layout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();

  // Helper mapping pathnames to screen headings
  const getPageTitle = (path: string): string => {
    if (path === '/' || path.startsWith('/dashboard')) return 'Dashboard Overview';
    if (path.startsWith('/vendors')) return 'Vendors';
    if (path.startsWith('/rfqs')) {
      if (path.includes('/new') || path.includes('/wizard')) return 'Create New RFQ';
      return 'RFQs';
    }
    if (path.startsWith('/quotations')) return 'Quotation Comparison';
    if (path.startsWith('/approvals')) return 'Approval Workflow';
    if (path.startsWith('/purchase-orders')) return 'PO & Invoice View';
    if (path.startsWith('/reports')) return 'Reports';
    if (path.startsWith('/activity')) return 'Activity';
    return 'Procurement Portal';
  };

  const title = getPageTitle(location.pathname);

  return (
    <div className="flex min-h-screen bg-surface">
      {/* Persistent Sidebar */}
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      {/* Main Content Area Wrapper */}
      <div className="flex-1 flex flex-col lg:ml-[260px] min-w-0 transition-transform duration-300">
        {/* Persistent Top Nav Bar */}
        <Header title={title} onMenuToggle={() => setIsSidebarOpen(true)} />

        {/* Dynamic Inner Workspace Panel */}
        <main className="flex-1 bg-surface p-6 lg:p-8 overflow-y-auto">
          <div className="max-w-[1440px] mx-auto w-full">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
