// src/hooks/index.js
import { useState, useEffect, useCallback, useRef } from 'react'
import { projectService } from '../services/api'

// ── useForm ────────────────────────────────────────────────────────────────
export function useForm(initial) {
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState({})

  const handleChange = e => {
    const { name, value } = e.target
    setValues(v => ({ ...v, [name]: value }))
    // Clear error on change
    if (errors[name]) setErrors(er => ({ ...er, [name]: '' }))
  }

  const setField = (name, value) => setValues(v => ({ ...v, [name]: value }))
  const reset    = () => { setValues(initial); setErrors({}) }

  return { values, errors, setErrors, handleChange, setField, reset }
}

// ── useProjects ────────────────────────────────────────────────────────────
export function useProjects() {
  const [projects, setProjects] = useState([])
  const [loading,  setLoading]  = useState(true)
  const [error,    setError]    = useState(null)

  const load = useCallback(async () => {
    setLoading(true); setError(null)
    try {
      const res = await projectService.list()
      setProjects(res.data?.projects ?? res.data ?? [])
    } catch (e) {
      setError(e.response?.data?.message || 'Failed to load projects')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { load() }, [load])

  return { projects, loading, error, refetch: load }
}

// ── useClickOutside ────────────────────────────────────────────────────────
export function useClickOutside(callback) {
  const ref = useRef(null)
  useEffect(() => {
    const handler = e => { if (ref.current && !ref.current.contains(e.target)) callback() }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [callback])
  return ref
}
