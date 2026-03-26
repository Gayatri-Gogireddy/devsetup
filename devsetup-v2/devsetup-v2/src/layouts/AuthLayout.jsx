// src/layouts/AuthLayout.jsx

import React from "react"; // ✅ CRITICAL FIX
import { Outlet } from "react-router-dom";
import { Terminal, Zap } from "lucide-react";

export default function AuthLayout() {
  return (
    <div className="min-h-screen bg-surface-950 flex items-center justify-center px-4 relative overflow-hidden">

      {/* Animated grid */}
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,229,255,.04) 1px,transparent 1px),linear-gradient(90deg,rgba(0,229,255,.04) 1px,transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* Glow radial */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 55% at 50% 0%, rgba(123,47,255,.18) 0%, transparent 70%)",
        }}
      />

      {/* Floating orbs */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-brand-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-56 h-56 bg-accent-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Card */}
      <div className="relative w-full max-w-sm animate-slide-up z-10">

        {/* Logo */}
        <div className="flex flex-col items-center gap-3 mb-8">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-accent-500/20 to-brand-500/20 border border-brand-500/30 flex items-center justify-center animate-glow">
            <Terminal size={26} className="text-brand-400" />
          </div>

          <div className="text-center">
            <h1 className="font-display text-3xl text-white tracking-widest">
              DEVSETUP v2
            </h1>
            <p className="text-gray-500 text-xs mt-1 font-mono tracking-widest">
              FULL-STACK AUTH SYSTEM
            </p>
          </div>
        </div>

        {/* Form card */}
        <div className="glass-card p-8 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-500/50 to-transparent" />
          <Outlet />
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-gray-700 mt-6 font-mono">
          © {new Date().getFullYear()} DevSetup v2 — Built for developers
          <Zap size={10} className="inline ml-1 text-brand-700" />
        </p>

      </div>
    </div>
  );
}