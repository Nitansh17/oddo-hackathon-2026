/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Logo from './Logo';
import {
  LayoutDashboard,
  Store,
  FileQuestion,
  FileText,
  CheckSquare,
  ShoppingCart,
  Receipt,
  BarChart3,
  History,
  LogOut,
  ChevronDown,
  UserCheck,
  ShieldAlert
} from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const { user, allUsers, switchUser, signOut } = useAuth();
  const [showUserDropdown, setShowUserDropdown] = useState(false);

  const navItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Vendors', path: '/vendors', icon: Store },
    { name: 'RFQs', path: '/rfqs', icon: FileQuestion },
    { name: 'Quotations', path: '/quotations', icon: FileText },
    { name: 'Approvals', path: '/approvals', icon: CheckSquare },
    { name: 'Purchase Orders', path: '/purchase-orders', icon: ShoppingCart },
    { name: 'Reports', path: '/reports', icon: BarChart3 },
    { name: 'Activity', path: '/activity', icon: History }
  ];

  if (!user) return null;

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden transition-opacity"
          onClick={onClose}
        />
      )}

      <aside
        id="sidebar"
        className={`fixed top-0 left-0 h-full w-[260px] bg-inverse-surface border-r border-outline-variant/30 text-secondary-fixed-dim z-50 flex flex-col py-6 transition-transform duration-300 transform lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand Header */}
        <div className="px-5 mb-8 flex items-center gap-3">
          <Logo size={42} className="shrink-0 transition-transform duration-300 hover:scale-105" />
          <div>
            <h1 className="text-base font-extrabold text-surface-container-lowest leading-none tracking-tight uppercase">
              VendorBridge
            </h1>
            <p className="text-[9px] font-bold text-primary mt-1 tracking-widest uppercase font-mono">
              PROCURING TRUST //
            </p>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 overflow-y-auto px-3 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.name}
                to={item.path}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-2.5 rounded-lg font-medium text-[13px] tracking-wide transition-all duration-150 ${
                    isActive
                      ? 'bg-primary-container/20 text-primary-fixed border-l-4 border-primary shadow-sm font-semibold'
                      : 'text-secondary-fixed-dim hover:text-white hover:bg-on-secondary-fixed-variant/40'
                  }`
                }
              >
                <Icon size={18} className="shrink-0" />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Bottom Profile / User switching Area */}
        <div className="px-4 mt-auto pt-4 border-t border-outline/20 relative">
          <button
            onClick={() => setShowUserDropdown(!showUserDropdown)}
            className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-on-secondary-fixed-variant/40 transition-all text-left group"
          >
            {user.avatarUrl ? (
              <img
                src={user.avatarUrl}
                alt={user.name}
                className="w-9 h-9 rounded-full border border-primary-container/30 object-cover shrink-0"
              />
            ) : (
              <div className="w-9 h-9 rounded-full bg-primary-container/20 text-primary-fixed flex items-center justify-center font-bold font-mono text-sm shrink-0">
                {user.name.split(' ').map(n=>n[0]).join('')}
              </div>
            )}
            <div className="overflow-hidden flex-1">
              <p className="text-xs font-semibold text-surface-container-lowest truncate leading-tight">
                {user.name}
              </p>
              <p className="text-[10px] text-secondary-fixed-dim/70 truncate mt-0.5 font-medium">
                {user.role}
              </p>
            </div>
            <ChevronDown size={14} className="text-secondary-fixed-dim/60 group-hover:text-white shrink-0" />
          </button>

          {/* Quick Sandbox Role Switcher popover */}
          {showUserDropdown && (
            <div className="absolute bottom-16 left-4 right-4 bg-inverse-surface border border-outline/20 rounded-lg shadow-xl py-2 z-50 animate-in fade-in slide-in-from-bottom-2 duration-200">
              <div className="px-3 py-1 border-b border-outline/10 mb-1">
                <span className="text-[9px] font-bold text-secondary-fixed-dim/50 uppercase tracking-widest block">
                  Quick Role Switcher
                </span>
              </div>
              <div className="max-h-48 overflow-y-auto space-y-0.5">
                {allUsers.map((u) => (
                  <button
                    key={u.name}
                    onClick={() => {
                      switchUser(u.name);
                      setShowUserDropdown(false);
                    }}
                    className={`w-full flex items-center gap-2 px-3 py-1.5 text-xs text-left transition-colors ${
                      user.name === u.name
                        ? 'bg-primary-container/10 text-primary-fixed font-semibold'
                        : 'text-secondary-fixed-dim hover:bg-on-secondary-fixed-variant/30 hover:text-white'
                    }`}
                  >
                    <UserCheck size={12} className={user.name === u.name ? 'text-primary' : 'text-transparent'} />
                    <div className="truncate">
                      <div className="font-medium truncate">{u.name}</div>
                      <div className="text-[9px] text-secondary-fixed-dim/50 truncate">{u.role}</div>
                    </div>
                  </button>
                ))}
              </div>
              <div className="border-t border-outline/10 mt-1.5 pt-1.5 px-1">
                <button
                  onClick={() => {
                    signOut();
                    setShowUserDropdown(false);
                  }}
                  className="w-full flex items-center gap-2 px-3 py-1.5 text-xs text-left text-error hover:bg-error/10 hover:text-white rounded transition-colors"
                >
                  <LogOut size={13} />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </aside>
    </>
  );
}
