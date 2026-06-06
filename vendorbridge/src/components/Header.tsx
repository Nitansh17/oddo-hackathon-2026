/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Menu, Bell, Settings, UserMinus } from 'lucide-react';

interface HeaderProps {
  title: string;
  onMenuToggle: () => void;
}

export default function Header({ title, onMenuToggle }: HeaderProps) {
  const { user, signOut } = useAuth();
  const [unreadNotifications, setUnreadNotifications] = useState(true);

  if (!user) return null;

  return (
    <header className="h-16 px-6 lg:px-8 flex justify-between items-center bg-surface border-b border-outline-variant/30 sticky top-0 z-40">
      <div className="flex items-center gap-3">
        {/* Toggle Menu Button for Mobile */}
        <button
          onClick={onMenuToggle}
          className="p-1.5 text-on-surface-variant hover:bg-surface-container-low rounded-lg lg:hidden transition-colors outline-none focus:ring-1 focus:ring-primary/20"
          aria-label="Toggle menu"
        >
          <Menu size={20} />
        </button>

        <div>
          <h2 className="font-semibold text-base sm:text-lg text-on-surface leading-tight tracking-tight">
            {title}
          </h2>
        </div>
      </div>

      <div className="flex items-center gap-4">
        {/* Unread Alert Indicator Ring on Bell */}
        <button
          onClick={() => setUnreadNotifications(false)}
          className="p-2 text-on-surface-variant hover:bg-surface-container-low hover:text-primary rounded-full transition-colors relative active:scale-95 outline-none"
          title="Notifications"
        >
          <Bell size={18} />
          {unreadNotifications && (
            <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-error rounded-full border-2 border-white ring-1 ring-error/20" />
          )}
        </button>

        <button
          className="p-2 text-on-surface-variant hover:bg-surface-container-low hover:text-primary rounded-full transition-colors active:scale-95 outline-none"
          title="Settings"
        >
          <Settings size={18} />
        </button>

        <div className="h-8 w-[1px] bg-outline-variant/40 hidden sm:block mx-1"></div>

        {/* User Badge display */}
        <div className="items-center gap-3 hidden sm:flex">
          <div className="text-right">
            <p className="font-semibold text-xs text-on-surface leading-tight">
              {user.name}
            </p>
            <p className="text-[10px] text-on-surface-variant font-medium mt-0.5">
              {user.dept}
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
