import React from 'react'
import { CheckCircle, LogIn, UserPlus, Shield, AlertTriangle, Zap } from 'lucide-react'
import { PageHeader, Card } from '../components/ui'
import { useAuth } from '../context/AuthContext'
import { timeAgo } from '../utils'

// ── Event icons ───────────────────────────────────────────────────────────
const EVENT_ICONS = {
  login:   <LogIn size={13} />,
  signup:  <UserPlus size={13} />,
  auth:    <Shield size={13} />,
  success: <CheckCircle size={13} />,
  warning: <AlertTriangle size={13} />,
}

// ── Event colors ──────────────────────────────────────────────────────────
const EVENT_COLORS = {
  login:   'text-brand-400  bg-brand-500/10  border-brand-500/20',
  signup:  'text-accent-400 bg-accent-500/10 border-accent-500/20',
  auth:    'text-blue-400   bg-blue-500/10   border-blue-500/20',
  success: 'text-brand-400  bg-brand-500/10  border-brand-500/20',
  warning: 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20',
}

// ── Mock data ─────────────────────────────────────────────────────────────
const MOCK_EVENTS = [
  { id: 1, type: 'login',   title: 'Successful login',         detail: 'JWT issued · 7d expiry', ts: Date.now() - 60_000 },
  { id: 2, type: 'auth',    title: 'Protected route accessed', detail: 'GET /api/dashboard',     ts: Date.now() - 180_000 },
  { id: 3, type: 'auth',    title: 'Protected route accessed', detail: 'GET /api/projects',      ts: Date.now() - 360_000 },
  { id: 4, type: 'warning', title: '401 Unauthorized attempt', detail: 'Missing Bearer token',   ts: Date.now() - 3_600_000 },
  { id: 5, type: 'signup',  title: 'Account created',          detail: 'Welcome to DevSetup v2', ts: Date.now() - 86_400_000 },
]

// ── Component ─────────────────────────────────────────────────────────────
export default function Activity() {
  const { user } = useAuth()

  return (
    <div className="space-y-6">
      <PageHeader
        title="Activity"
        subtitle="Recent authentication and API events"
      />

      {/* Activity Log */}
      <Card>
        <div className="flex items-center gap-2 mb-5">
          <Zap size={14} className="text-brand-500" />
          <span className="text-xs font-mono text-gray-400 uppercase tracking-widest">
            Event Log
          </span>
          <span className="ml-auto text-[10px] font-mono text-gray-600">
            Simulated — connect /api/activity
          </span>
        </div>

        <div className="space-y-3">
          {MOCK_EVENTS.map((ev, i) => (
            <div
              key={ev.id}
              className="flex items-start gap-3 p-3 rounded-xl bg-surface-900/60 border border-white/5
                         hover:border-brand-500/10 transition-all duration-200"
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              {/* Icon */}
              <div
                className={`w-7 h-7 rounded-lg border flex items-center justify-center shrink-0 ${
                  EVENT_COLORS[ev.type] || ''
                }`}
              >
                {EVENT_ICONS[ev.type] || null}
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <p className="text-sm text-gray-200 font-medium leading-tight">
                  {ev.title}
                </p>
                <p className="text-xs font-mono text-gray-500 mt-0.5 truncate">
                  {ev.detail}
                </p>
              </div>

              {/* Timestamp */}
              <p className="text-[11px] font-mono text-gray-600 shrink-0">
                {timeAgo ? timeAgo(ev.ts) : ''}
              </p>
            </div>
          ))}
        </div>
      </Card>

      {/* Current Session */}
      <Card className="border-accent-500/10">
        <p className="text-xs font-mono text-gray-500 uppercase tracking-widest mb-3">
          Current Session
        </p>

        <div className="grid grid-cols-2 gap-3 text-xs font-mono">
          <div className="bg-surface-900/60 p-3 rounded-xl border border-white/5">
            <p className="text-gray-500 mb-1">User</p>
            <p className="text-gray-200">{user?.name || '—'}</p>
          </div>

          <div className="bg-surface-900/60 p-3 rounded-xl border border-white/5">
            <p className="text-gray-500 mb-1">Status</p>
            <p className="text-brand-400">● Active</p>
          </div>
        </div>
      </Card>
    </div>
  )
}