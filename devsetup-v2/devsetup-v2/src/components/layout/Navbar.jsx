// src/components/layout/Navbar.jsx
import React from "react";

import { useState, useCallback } from 'react'
import { Terminal, Bell, Search, ChevronDown, LogOut, User, Settings } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useClickOutside } from '../../hooks'
import { Spinner } from '../ui'

export default function Navbar({ onMenuToggle }) {
  const { user, logout } = useAuth()
  const [open, setOpen]  = useState(false)

  const close = useCallback(() => setOpen(false), [])
  const ref   = useClickOutside(close)

  const initial = user?.name?.[0]?.toUpperCase() || '?'

  return (
    <header className="h-14 border-b border-white/5 glass flex items-center px-4 gap-4 shrink-0 z-30 relative">

      {/* Logo */}
      <div className="flex items-center gap-2.5 mr-2">
        <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-accent-500/40 to-brand-500/40 border border-brand-500/30 flex items-center justify-center animate-glow">
          <Terminal size={14} className="text-brand-400" />
        </div>
        <span className="font-display text-white text-base tracking-widest">DEVSETUP</span>
        <span className="badge-green text-[10px] px-1.5 py-0.5">v2.0</span>
      </div>

      {/* Search */}
      <div className="flex-1 max-w-xs hidden md:block">
        <div className="relative">
          <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-600 pointer-events-none" />
          <input
            type="text"
            placeholder="Search..."
            className="w-full bg-surface-900/60 border border-white/5 rounded-lg pl-8 pr-3 py-1.5
                       text-xs font-mono text-gray-400 placeholder-gray-600
                       focus:outline-none focus:border-brand-500/40 transition-colors duration-200"
          />
        </div>
      </div>

      <div className="flex-1" />

      {/* Notifications */}
      <button className="relative w-8 h-8 rounded-lg flex items-center justify-center text-gray-500 hover:text-gray-200 hover:bg-white/5 transition-all duration-200">
        <Bell size={15} />
        <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-brand-500 rounded-full animate-pulse-dot" />
      </button>

      {/* User dropdown */}
      <div className="relative" ref={ref}>
        <button
          onClick={() => setOpen(v => !v)}
          className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-white/5 transition-all duration-200"
        >
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-accent-500/30 to-brand-500/30 border border-brand-500/30 flex items-center justify-center shrink-0">
            <span className="text-brand-400 text-xs font-bold font-display">{initial}</span>
          </div>
          <span className="text-xs font-sans text-gray-300 hidden sm:block max-w-[120px] truncate">
            {user?.name || 'User'}
          </span>
          <ChevronDown size={12} className={`text-gray-500 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
        </button>

        {open && (
          <div className="absolute right-0 top-full mt-2 w-52 glass-card py-1 shadow-2xl z-50 animate-fade-in">
            <div className="px-3 py-2.5 border-b border-white/5 mb-1">
              <p className="text-xs font-mono text-gray-300 truncate">{user?.name}</p>
              <p className="text-[11px] font-mono text-gray-500 truncate mt-0.5">{user?.email}</p>
            </div>

            {[
              { icon: <User size={13} />, label: 'Profile' },
              { icon: <Settings size={13} />, label: 'Settings' },
            ].map(item => (
              <button
                key={item.label}
                className="w-full flex items-center gap-2.5 px-3 py-2 text-xs text-gray-400 hover:text-gray-100 hover:bg-white/5 transition-all duration-150"
              >
                {item.icon} {item.label}
              </button>
            ))}

            <div className="border-t border-white/5 mt-1 pt-1">
              <button
                onClick={() => { close(); logout() }}
                className="w-full flex items-center gap-2.5 px-3 py-2 text-xs text-red-400 hover:text-red-300 hover:bg-red-500/5 transition-all duration-150"
              >
                <LogOut size={13} /> Sign out
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
