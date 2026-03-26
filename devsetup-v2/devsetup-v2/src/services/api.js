import axios from 'axios'

// ── Storage keys ─────────────────────────────────────
const TOKEN_KEY = 'ds_token'
const USER_KEY  = 'ds_user'

// ── Token helpers ────────────────────────────────────
export const getToken  = () => localStorage.getItem(TOKEN_KEY)
export const setToken  = t  => localStorage.setItem(TOKEN_KEY, t)
export const clearAuth = () => {
  localStorage.removeItem(TOKEN_KEY)
  localStorage.removeItem(USER_KEY)
}

export const getStoredUser = () => {
  try { return JSON.parse(localStorage.getItem(USER_KEY)) } catch { return null }
}
export const storeUser = u => localStorage.setItem(USER_KEY, JSON.stringify(u))

// ── Axios instance ───────────────────────────────────
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL, // e.g. http://localhost:5000/api
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
})

// ── Attach token ─────────────────────────────────────
api.interceptors.request.use(config => {
  const token = getToken()
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// ── Handle 401 globally ──────────────────────────────
api.interceptors.response.use(
  res => res,
  err => {
    if (err.response?.status === 401) {
      clearAuth()
      window.dispatchEvent(new Event('ds:unauthorized'))
    }
    return Promise.reject(err)
  }
)

// ── Auth APIs (FIXED) ────────────────────────────────
export const authService = {
  login: ({ email, password }) =>
    api.post('/auth/login', { email, password }),

  // ✅ FIXED: signup → register
  signup: ({ name, email, password }) =>
    api.post('/auth/register', { name, email, password }),
}

// ── Other APIs ───────────────────────────────────────
export const dashboardService = {
  getSummary: () => api.get('/dashboard'),
}

export const projectService = {
  list:    ()   => api.get('/projects'),
  getById: id   => api.get(`/projects/${id}`),
  create:  data => api.post('/projects', data),
  remove:  id   => api.delete(`/projects/${id}`),
}

export default api