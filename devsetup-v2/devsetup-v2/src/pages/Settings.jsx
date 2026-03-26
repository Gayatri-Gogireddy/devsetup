// src/pages/Settings.jsx
import React from "react";

import { useState } from 'react'
import { Save, Shield, Bell, Database, LogOut } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { Button, Input, PageHeader, Card, Divider } from '../components/ui'
import { useNavigate } from 'react-router-dom'

export default function Settings() {
  const { user, logout } = useAuth()
  const { toast }        = useToast()
  const navigate         = useNavigate()

  const [name,  setName]  = useState(user?.name  || '')
  const [email, setEmail] = useState(user?.email || '')
  const [notifications, setNotifications] = useState(true)

  const saveProfile = e => {
    e.preventDefault()
    toast('Profile updated (UI only — wire to /api/users/me)', 'success')
  }

  const handleLogout = () => {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <div className="space-y-6 max-w-2xl">
      <PageHeader title="Settings" subtitle="Manage your account and preferences" />

      {/* Profile */}
      <Card>
        <div className="flex items-center gap-2 mb-5">
          <Shield size={15} className="text-brand-500" />
          <h3 className="font-display font-semibold text-white text-sm tracking-wide">Profile</h3>
        </div>
        <form onSubmit={saveProfile} className="flex flex-col gap-4">
          <Input
            label="Full Name"
            value={name}
            onChange={e => setName(e.target.value)}
          />
          <Input
            label="Email Address"
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            hint="Changing email requires re-verification."
          />
          <div>
            <Button type="submit" icon={<Save size={14} />} size="sm">
              Save Changes
            </Button>
          </div>
        </form>
      </Card>

      {/* Backend Config */}
      <Card>
        <div className="flex items-center gap-2 mb-5">
          <Database size={15} className="text-brand-500" />
          <h3 className="font-display font-semibold text-white text-sm tracking-wide">Backend Configuration</h3>
        </div>
        <div className="space-y-3 font-mono text-xs">
          {[
            ['API Base URL',  '/api  →  http://localhost:8080/api'],
            ['Auth Endpoint', 'POST /auth/login  ·  POST /auth/signup'],
            ['Token Storage', 'localStorage  key: ds_token'],
            ['Token Format',  'Authorization: Bearer <jwt>'],
            ['JWT Expiry',    '7 days (configurable in .env)'],
          ].map(([label, value]) => (
            <div key={label} className="flex items-start gap-4 py-2 border-b border-white/5 last:border-0">
              <span className="text-gray-500 w-36 shrink-0">{label}</span>
              <span className="text-brand-300 break-all">{value}</span>
            </div>
          ))}
        </div>
      </Card>

      {/* Notifications */}
      <Card>
        <div className="flex items-center gap-2 mb-5">
          <Bell size={15} className="text-brand-500" />
          <h3 className="font-display font-semibold text-white text-sm tracking-wide">Notifications</h3>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-200">Toast notifications</p>
            <p className="text-xs text-gray-500 mt-0.5">Show in-app alerts for events</p>
          </div>
          <button
            onClick={() => setNotifications(v => !v)}
            className={`w-10 h-5 rounded-full transition-all duration-200 relative ${notifications ? 'bg-brand-500' : 'bg-surface-600'}`}
          >
            <span className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-all duration-200 ${notifications ? 'left-5' : 'left-0.5'}`} />
          </button>
        </div>
      </Card>

      {/* Danger zone */}
      <Card className="border-red-500/10">
        <div className="flex items-center gap-2 mb-4">
          <LogOut size={15} className="text-red-400" />
          <h3 className="font-display font-semibold text-white text-sm tracking-wide">Session</h3>
        </div>
        <p className="text-xs text-gray-500 mb-4 font-mono">
          Signing out clears your JWT token from localStorage. You will be redirected to the login page.
        </p>
        <Button variant="danger" onClick={handleLogout} icon={<LogOut size={14} />}>
          Sign Out
        </Button>
      </Card>
    </div>
  )
}
