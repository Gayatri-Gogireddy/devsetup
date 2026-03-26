// src/pages/Login.jsx
import React from "react";

import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Mail, Lock, ArrowRight, Eye, EyeOff } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { useForm } from '../hooks'
import { Button, Input, Divider } from '../components/ui'
import { isEmail, extractError } from '../utils'

export default function Login() {
  const { login }  = useAuth()
  const { toast }  = useToast()
  const navigate   = useNavigate()
  const { values, errors, setErrors, handleChange } = useForm({ email: '', password: '' })
  const [loading, setLoading]   = useState(false)
  const [showPw,  setShowPw]    = useState(false)

  const validate = () => {
    const e = {}
    if (!values.email)         e.email    = 'Email is required'
    else if (!isEmail(values.email)) e.email = 'Invalid email address'
    if (!values.password)      e.password = 'Password is required'
    setErrors(e)
    return !Object.keys(e).length
  }

  const submit = async ev => {
    ev.preventDefault()
    if (!validate()) return
    setLoading(true)
    try {
      await login(values.email, values.password)
      toast('Welcome back!', 'success')
      navigate('/dashboard', { replace: true })
    } catch (err) {
      toast(extractError(err), 'error')
    } finally {
      setLoading(false)
    }
  }

  const fillDemo = () => {
    handleChange({ target: { name: 'email',    value: 'demo@devsetup.dev' } })
    handleChange({ target: { name: 'password', value: 'demo1234' } })
  }

  return (
    <>
      <div className="mb-6">
        <h2 className="font-display font-bold text-2xl text-white mb-1 tracking-wide">SIGN IN</h2>
        <p className="text-sm text-gray-500 font-mono">Access your workspace</p>
      </div>

      <form onSubmit={submit} className="flex flex-col gap-4" noValidate>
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

        <div className="relative">
          <Input
            label="Password"
            name="password"
            type={showPw ? 'text' : 'password'}
            placeholder="••••••••"
            value={values.password}
            onChange={handleChange}
            error={errors.password}
            icon={<Lock size={14} />}
            autoComplete="current-password"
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

        <Button type="submit" loading={loading} className="w-full justify-center mt-1">
          Sign In <ArrowRight size={14} />
        </Button>
      </form>

      <Divider label="or" className="my-5" />

      <button
        type="button"
        onClick={fillDemo}
        className="w-full text-xs font-mono text-gray-500 hover:text-brand-400 py-2.5
                   border border-dashed border-white/10 hover:border-brand-500/30
                   rounded-xl transition-all duration-200"
      >
        ⚡ Fill demo credentials
      </button>

      <p className="text-center text-xs text-gray-500 mt-5">
        No account?{' '}
        <Link to="/register" className="text-brand-500 hover:text-brand-400 font-medium transition-colors duration-200">
          Create one
        </Link>
      </p>
    </>
  )
}
