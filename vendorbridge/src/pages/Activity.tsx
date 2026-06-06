/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { initialActivities } from '../data/mockData';
import { History, Shield, Clock, Search, HelpCircle, CheckCircle } from 'lucide-react';

export default function Activity() {
  const [activities] = useState(initialActivities);
  const [search, setSearch] = useState('');

  const filtered = activities.filter((act) =>
    act.action.toLowerCase().includes(search.toLowerCase()) ||
    act.user.toLowerCase().includes(search.toLowerCase()) ||
    act.status.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Search Audit trails */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-surface-container-low/20 p-4 border border-outline-variant/30 rounded-xl">
        <div className="relative w-full sm:w-80">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" />
          <input
            type="text"
            placeholder="Search audit trail logs..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-white border border-outline-variant/40 rounded-lg outline-none focus:ring-2 focus:ring-primary-container/20 text-xs font-semibold"
          />
        </div>

        <div className="flex items-center gap-2 text-[11px] font-bold text-secondary font-mono bg-surface-container-low px-3 py-1.5 rounded-lg border border-outline-variant/10">
          <Shield size={13} className="text-primary-container shrink-0" />
          <span>PORTAL SECURE SYSTEM // DB_LIVE</span>
        </div>
      </div>

      {/* Main timeline visual layout list */}
      <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-xl p-6 lg:p-8 shadow-sm">
        <h4 className="font-bold text-xs text-on-surface pb-3 border-b border-outline-variant/15 flex items-center gap-2 mb-6 block uppercase">
          <History size={16} className="text-primary" />
          <span>Chronological Security Logs</span>
        </h4>

        <div className="relative border-l border-outline-variant/40 ml-2 pl-6 space-y-8">
          {filtered.map((act) => (
            <div key={act.id} className="relative group">
              {/* Radial bullet */}
              <div className="absolute -left-[31px] top-1 w-3 h-3 rounded-full bg-surface-container-high border-2 border-primary-container bg-white box-content shrink-0" />

              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-bold text-on-surface hover:text-primary leading-tight">
                      {act.action}
                    </span>
                    <span className={`px-1.5 py-0.5 rounded text-[8px] font-bold uppercase tracking-wider ${
                      act.status === 'ACTIVE'
                        ? 'bg-primary-container/10 text-primary-container'
                        : act.status === 'COMPLETED'
                        ? 'bg-secondary-container text-on-secondary-container'
                        : act.status === 'UPDATE'
                        ? 'bg-tertiary-container/30 text-secondary'
                        : 'bg-error-container/25 text-error'
                    }`}>
                      {act.status}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-[10px] text-on-surface-variant font-medium mt-1 leading-none">
                    <span>Initiated by: {act.user}</span>
                    <span className="text-outline-variant/60">•</span>
                    <span className="font-mono text-secondary">Ref: {act.id}</span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 text-[10px] text-secondary font-mono tracking-wide shrink-0">
                  <Clock size={11} />
                  <span>{act.date}</span>
                </div>
              </div>
            </div>
          ))}
          {filtered.length === 0 && (
            <div className="text-center text-xs text-on-surface-variant font-medium py-10">
              No matching activity occurrences in active cache buffer directories.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
