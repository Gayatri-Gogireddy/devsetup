// src/pages/Register.jsx
import React from "react";

import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Mail, Lock, User, ArrowRight, Check, Eye, EyeOff } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { useForm } from '../hooks'
import { Button, Input } from '../components/ui'
import { isEmail, extractError } from '../utils'
import { cn } from '../utils'

const PERKS = [
  'No credit card required',
  'JWT-secured from day one',
  'Connect to your Express backend',
]

function PasswordStrength({ password }) {
  const score = [
    password.length >= 8,
    /[A-Z]/.test(password),
    /[0-9]/.test(password),
    /[^A-Za-z0-9]/.test(password),
  ].filter(Boolean).length

  const colors = ['bg-red-500', 'bg-orange-500', 'bg-yellow-500', 'bg-brand-500']
  const labels = ['Weak', 'Fair', 'Good', 'Strong']

  if (!password) return null

  return (
    <div className="flex items-center gap-2 mt-1.5">
      <div className="flex gap-1 flex-1">
        {[0, 1, 2, 3].map(i => (
          <div
            key={i}
            className={cn(
              'h-1 flex-1 rounded-full transition-all duration-300',
              i < score ? colors[score - 1] : 'bg-white/10'
            )}
          />
        ))}
      </div>
      <span className={cn('text-[10px] font-mono', score > 0 ? colors[score - 1].replace('bg-', 'text-') : 'text-gray-500')}>
        {labels[score - 1] || ''}
      </span>
    </div>
  )
}

export default function Register() {
  const { signup } = useAuth()
  const { toast } = useToast()
  const navigate = useNavigate()
  const { values, errors, setErrors, handleChange } = useForm({ name: '', email: '', password: '', confirm: '' })
  const [loading, setLoading] = useState(false)
  const [showPw, setShowPw] = useState(false)

  const validate = () => {
    const e = {}
    if (!values.name) e.name = 'Full name is required'
    if (!values.email) e.email = 'Email is required'
    else if (!isEmail(values.email)) e.email = 'Invalid email address'
    if (values.password.length < 8) e.password = 'Minimum 8 characters'
    if (values.password !== values.confirm) e.confirm = 'Passwords do not match'
    setErrors(e)
    return !Object.keys(e).length
  }

  const submit = async ev => {
    ev.preventDefault()
    if (!validate()) return
    setLoading(true)
    try {
      await signup(values.name, values.email, values.password)
      toast('Account created! Welcome to DevSetup v2.', 'success')
      navigate('/dashboard', { replace: true })
    } catch (err) {
      toast(extractError(err), 'error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <div className="mb-6">
        <h2 className="font-display font-bold text-2xl text-white mb-1 tracking-wide">CREATE ACCOUNT</h2>
        <p className="text-sm text-gray-500 font-mono">Get started in seconds</p>
      </div>

      {/* Perks */}
      <div className="flex flex-col gap-1.5 mb-5 p-3 bg-brand-500/5 border border-brand-500/15 rounded-xl">
        {PERKS.map(p => (
          <div key={p} className="flex items-center gap-2">
            <Check size={11} className="text-brand-500 shrink-0" />
            <span className="text-xs text-gray-400 font-mono">{p}</span>
          </div>
        ))}
      </div>

      <form onSubmit={submit} className="flex flex-col gap-4" noValidate>
        <Input
          label="Full Name"
          name="name"
          placeholder="Alex Johnson"
          value={values.name}
          onChange={handleChange}
          error={errors.name}
          icon={<User size={14} />}
          autoComplete="name"
        />
        <Input
          label="Email"
          name="email"
          type="email"
          placeholder="you@domain.com"
          value={values.email}
          onChange={handleChange}
          error={errors.email}
          icon={<Mail size={14} />}
          autoComplete="email"
        />

        <div>
          <div className="relative">
            <Input
              label="Password"
              name="password"
              type={showPw ? 'text' : 'password'}
              placeholder="Min. 8 characters"
              value={values.password}
              onChange={handleChange}
              error={errors.password}
              icon={<Lock size={14} />}
              autoComplete="new-password"
            />
            <button
              type="button"
              onClick={() => setShowPw(v => !v)}
              className="absolute right-3 top-[38px] text-gray-500 hover:text-gray-300 transition-colors"
              tabIndex={-1}
            >
              {showPw ? <EyeOff size={14} /> : <Eye size={14} />}
            </button>
          </div>
          <PasswordStrength password={values.password} />
        </div>

        <Input
          label="Confirm Password"
          name="confirm"
          type="password"
          placeholder="Repeat password"
          value={values.confirm}
          onChange={handleChange}
          error={errors.confirm}
          icon={<Lock size={14} />}
          autoComplete="new-password"
        />

        <Button type="submit" loading={loading} className="w-full justify-center mt-1">
          Create Account <ArrowRight size={14} />
        </Button>
      </form>

      <p className="text-center text-xs text-gray-500 mt-5">
        Already have an account?{' '}
        <Link to="/login" className="text-brand-500 hover:text-brand-400 font-medium transition-colors duration-200">
          Sign in
        </Link>
      </p>
    </>
  )
}
