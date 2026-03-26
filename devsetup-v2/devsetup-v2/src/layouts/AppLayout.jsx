// src/layouts/AppLayout.jsx
import React from "react";

import { Outlet, useLocation } from 'react-router-dom'
import { useState, useEffect, useRef } from 'react'
import Navbar from '../components/layout/Navbar'
import Sidebar from '../components/layout/Sidebar'

export default function AppLayout() {
  const [collapsed, setCollapsed] = useState(false)
  const location = useLocation()
  const prevPath = useRef(location.pathname)

  // Re-trigger page animation on route change
  const [pageKey, setPageKey] = useState(0)
  useEffect(() => {
    if (location.pathname !== prevPath.current) {
      prevPath.current = location.pathname
      setPageKey(k => k + 1)
    }
  }, [location.pathname])

  return (
    <div className="min-h-screen flex flex-col bg-surface-950">
      {/* Subtle global grid */}
      <div
        className="fixed inset-0 pointer-events-none opacity-40 z-0"
        style={{
          backgroundImage:
            'linear-gradient(rgba(0,229,255,.03) 1px,transparent 1px),linear-gradient(90deg,rgba(0,229,255,.03) 1px,transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <Navbar onMenuToggle={() => setCollapsed(v => !v)} />

      <div className="flex flex-1 overflow-hidden relative z-10">
        <Sidebar collapsed={collapsed} />

        <main className="flex-1 overflow-y-auto">
          <div
            key={pageKey}
            className="max-w-6xl mx-auto px-6 py-8 page-enter"
          >
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}
