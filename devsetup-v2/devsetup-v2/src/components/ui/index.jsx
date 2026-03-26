// src/components/ui/index.jsx
import React from "react";

import { forwardRef } from 'react'
import { Loader2 } from 'lucide-react'
import { cn } from '../../utils'

// ── Spinner ──────────────────────────────────────────────────────────────────
export function Spinner({ size = 20, className }) {
  return <Loader2 size={size} className={cn('animate-spin text-brand-500', className)} />
}

// ── Button ───────────────────────────────────────────────────────────────────
export const Button = forwardRef(function Button(
  { children, variant = 'primary', size = 'md', loading, icon, className, ...props }, ref
) {
  const variants = {
    primary: 'btn-primary',
    secondary: 'btn-secondary',
    ghost: 'btn-ghost',
    danger: 'btn-danger',
  }
  const sizes = {
    sm: 'text-sm px-4 py-2 !rounded-lg',
    md: '',
    lg: 'text-lg px-8 py-4',
  }
  return (
    <button
      ref={ref}
      disabled={loading || props.disabled}
      className={cn(variants[variant], sizes[size], 'inline-flex items-center gap-2', className)}
      {...props}
    >
      {loading ? <Spinner size={15} /> : icon}
      {children}
    </button>
  )
})

// ── Input ─────────────────────────────────────────────────────────────────────
export const Input = forwardRef(function Input(
  { label, error, hint, icon, className, ...props }, ref
) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label className="text-xs font-mono font-medium text-gray-400 uppercase tracking-widest">
          {label}
        </label>
      )}
      <div className="relative">
        {icon && (
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none">
            {icon}
          </span>
        )}
        <input
          ref={ref}
          className={cn(
            'input-base',
            icon && 'pl-10',
            error && 'border-red-500/50 focus:border-red-500/60 focus:ring-red-500/20',
            className
          )}
          {...props}
        />
      </div>
      {error && <p className="text-xs text-red-400 font-mono mt-0.5">{error}</p>}
      {hint && !error && <p className="text-xs text-gray-500 mt-0.5">{hint}</p>}
    </div>
  )
})

// ── Card ──────────────────────────────────────────────────────────────────────
export function Card({ children, className, hover, onClick }) {
  return (
    <div
      onClick={onClick}
      className={cn(
        'glass-card p-6',
        hover && 'hover:border-brand-500/20 hover:bg-surface-700/40 transition-all duration-300 cursor-pointer',
        className
      )}
    >
      {children}
    </div>
  )
}

// ── StatCard ──────────────────────────────────────────────────────────────────
export function StatCard({ label, value, icon, color = 'brand', trend }) {
  const colorMap = {
    brand: 'bg-brand-500/10  text-brand-400',
    blue: 'bg-blue-500/10   text-blue-400',
    red: 'bg-red-500/10    text-red-400',
    yellow: 'bg-yellow-500/10 text-yellow-400',
    purple: 'bg-accent-500/10 text-accent-400',
  }
  return (
    <Card className="flex items-start gap-4 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-500/30 to-transparent" />
      <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center shrink-0', colorMap[color])}>
        {icon}
      </div>
      <div>
        <p className="text-2xl font-display font-bold text-white">{value}</p>
        <p className="text-xs text-gray-500 mt-0.5 font-mono">{label}</p>
        {trend && <p className="text-xs text-brand-400 mt-1">{trend}</p>}
      </div>
    </Card>
  )
}

// ── Badge ─────────────────────────────────────────────────────────────────────
export function Badge({ children, variant = 'gray', className }) {
  const variants = { green: 'badge-green', yellow: 'badge-yellow', red: 'badge-red', blue: 'badge-blue', purple: 'badge-purple', gray: 'badge-gray' }
  return <span className={cn(variants[variant] || 'badge-gray', className)}>{children}</span>
}

// ── EmptyState ────────────────────────────────────────────────────────────────
export function EmptyState({ icon, title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-4 text-center">
      <div className="w-16 h-16 rounded-2xl bg-surface-800 border border-white/5 flex items-center justify-center text-gray-500">
        {icon}
      </div>
      <div>
        <p className="font-display font-bold text-gray-300 text-lg">{title}</p>
        {description && <p className="text-gray-500 text-sm mt-1">{description}</p>}
      </div>
      {action}
    </div>
  )
}

// ── Divider ───────────────────────────────────────────────────────────────────
export function Divider({ label, className }) {
  if (!label) return <hr className={cn('border-white/5', className)} />
  return (
    <div className={cn('flex items-center gap-4', className)}>
      <hr className="flex-1 border-white/5" />
      <span className="text-xs text-gray-600 font-mono">{label}</span>
      <hr className="flex-1 border-white/5" />
    </div>
  )
}

// ── PageHeader ────────────────────────────────────────────────────────────────
export function PageHeader({ title, subtitle, actions, badge }) {
  return (
    <div className="flex items-start justify-between gap-4 mb-8">
      <div>
        <div className="flex items-center gap-3">
          <h1 className="section-title">{title}</h1>
          {badge}
        </div>
        {subtitle && <p className="text-gray-400 text-sm mt-1">{subtitle}</p>}
      </div>
      {actions && <div className="flex items-center gap-3 shrink-0">{actions}</div>}
    </div>
  )
}

// ── Token display ─────────────────────────────────────────────────────────────
export function TokenDisplay({ token }) {
  if (!token) return null
  return (
    <div className="glass-card p-5">
      <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest mb-3">
        🔑 Active JWT Token
      </p>
      <p className="font-mono text-xs text-brand-400 break-all leading-relaxed bg-surface-900 border border-white/5 rounded-xl p-3">
        {token.slice(0, 48)}…
      </p>
      <p className="text-[11px] text-gray-600 mt-2 font-mono">
        Sent as <span className="text-gray-400">Authorization: Bearer &lt;token&gt;</span> on every protected request.
      </p>
    </div>
  )
}
