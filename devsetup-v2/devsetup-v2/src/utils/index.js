// src/utils/index.js
import { clsx } from 'clsx'

// ── Class merge ─────────────────────────────────────────────────────────────
export const cn = (...inputs) => clsx(inputs)

// ── Date helpers ────────────────────────────────────────────────────────────
export const formatDate = d => d
  ? new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
  : '—'

export const timeAgo = d => {
  if (!d) return '—'
  const diff = Date.now() - new Date(d)
  const min  = Math.floor(diff / 60_000)
  if (min < 1)  return 'just now'
  if (min < 60) return `${min}m ago`
  const h = Math.floor(min / 60)
  if (h  < 24)  return `${h}h ago`
  return `${Math.floor(h / 24)}d ago`
}

// ── Validation ──────────────────────────────────────────────────────────────
export const isEmail    = v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
export const isStrongPw = v => v.length >= 8

// ── Error extractor ────────────────────────────────────────────────────────
// Works with both axios errors and plain Error objects
export const extractError = err =>
  err?.response?.data?.message || err?.message || 'Something went wrong'

// ── Mock projects (demo fallback when backend is down) ─────────────────────
export const MOCK_PROJECTS = [
  {
    id: '1', name: 'api-gateway',
    stack: 'node', status: 'ready',
    created_at: new Date(Date.now() - 86_400_000 * 2).toISOString(),
  },
  {
    id: '2', name: 'auth-service',
    stack: 'node', status: 'ready',
    created_at: new Date(Date.now() - 86_400_000 * 5).toISOString(),
  },
  {
    id: '3', name: 'data-pipeline',
    stack: 'python', status: 'running',
    created_at: new Date(Date.now() - 3_600_000).toISOString(),
  },
]

export const STATUS_BADGE = {
  ready:   'badge-green',
  running: 'badge-yellow',
  failed:  'badge-red',
  pending: 'badge-gray',
}
