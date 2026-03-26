# 🚀 DevSetup v2 — Full-Stack Auth Frontend

A production-grade React frontend for the DevSetup v2 Express + MongoDB + JWT backend.

## ✅ What's Included

| Feature | Detail |
|---|---|
| **React Router v6** | Full multi-page routing with ProtectedRoute + PublicRoute guards |
| **Axios + Interceptors** | Auto-attaches JWT on every request; global 401 → logout |
| **AuthContext** | Persistent auth state, `ag:unauthorized` event listener |
| **ToastContext** | Animated toast notifications (success / error / warning / info) |
| **useForm hook** | Reusable form state with per-field error clearing |
| **Password strength meter** | Visual indicator on Register page |
| **Show/hide password** | Eye toggle on Login + Register |
| **Page transitions** | CSS `page-enter` animation on every route change |
| **Collapsible sidebar** | Smooth width transition, icon-only mode |
| **Demo fill button** | One-click fill demo credentials on Login |
| **CORS-safe Vite proxy** | `/api` → `http://localhost:8080/api` — no CORS issues |
| **Security event listener** | 401s from anywhere trigger clean logout via custom event |
| **Tailwind CSS** | Full utility-first styling with custom design tokens |
| **Full UI Library** | Button, Input, Card, Badge, StatCard, EmptyState, Spinner, PageHeader, TokenDisplay |

---

## 🗂 Folder Structure

```
devsetup-v2/
├── index.html
├── vite.config.js          ← Proxy /api → localhost:8080
├── tailwind.config.js
├── postcss.config.js
├── package.json
└── src/
    ├── main.jsx
    ├── App.jsx              ← Router + guards
    ├── index.css            ← Tailwind + custom classes
    ├── layouts/
    │   ├── AuthLayout.jsx   ← Login/Register wrapper
    │   └── AppLayout.jsx    ← Navbar + Sidebar + page transition
    ├── components/
    │   ├── layout/
    │   │   ├── Navbar.jsx
    │   │   └── Sidebar.jsx
    │   └── ui/
    │       └── index.jsx    ← All reusable UI components
    ├── context/
    │   ├── AuthContext.jsx  ← Global auth + 401 event
    │   └── ToastContext.jsx ← Toast notifications
    ├── hooks/
    │   └── index.js         ← useForm, useProjects, useClickOutside
    ├── pages/
    │   ├── Login.jsx
    │   ├── Register.jsx
    │   ├── Dashboard.jsx
    │   ├── Projects.jsx
    │   ├── Activity.jsx
    │   └── Settings.jsx
    ├── services/
    │   └── api.js           ← Axios instance + all endpoints
    └── utils/
        └── index.js         ← cn, formatDate, timeAgo, validators
```

---

## ⚡ Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Start the frontend
```bash
npm run dev
# → http://localhost:3000
```

### 3. Start your backend (separate terminal)
```bash
cd ../backend
node server.js
# → http://localhost:8080
```

The Vite proxy routes `/api/*` → `http://localhost:8080/api/*` automatically — **no CORS issues**.

---

## 🔐 How Auth Works

```
User submits login form
        ↓
POST /api/auth/login  { email, password }
        ↓
Backend: bcrypt.compare → jwt.sign → { token, user }
        ↓
Axios response interceptor → AuthContext.login()
        ↓
localStorage: ag_token, ag_user
        ↓
All future requests: Authorization: Bearer <token>
        ↓
Backend authenticate middleware → jwt.verify → next()
        ↓
401 received anywhere → ag:unauthorized event → logout() → /login
```

---

## 🛡 Security Features

- **Namespaced storage keys** (`ag_token`, `ag_user`) — no collisions
- **Axios request interceptor** — token attached to every outgoing request
- **Axios response interceptor** — 401 globally clears token + dispatches `ag:unauthorized`
- **Custom DOM event** — logout propagates without prop drilling
- **Input validation** — email format, password min-length, confirm match
- **Password strength meter** — visual feedback on Register
- **Show/hide password** — prevents shoulder-surfing
- **Loading guard** — spinner shown while auth state hydrates from localStorage

---

## 🔧 Backend Requirements

Your Express server needs:

```javascript
// 1. CORS (before routes!)
app.use(cors({ origin: 'http://localhost:3000', credentials: true }))

// 2. JSON parser
app.use(express.json())

// 3. Routes
app.use('/api/auth',      require('./routes/auth'))
app.use('/api/dashboard', authenticate, require('./routes/dashboard'))
app.use('/api/projects',  authenticate, require('./routes/projects'))
```

`.env`:
```
MONGO_URI=mongodb://localhost:27017/devsetup
JWT_SECRET=your_long_random_secret_here
PORT=8080
```

---

## 🧪 PowerShell Testing

```powershell
# Register
$body = '{"name":"Test User","email":"test@example.com","password":"password123"}'
$res  = Invoke-RestMethod -Uri "http://localhost:8080/api/auth/signup" -Method POST -Body $body -ContentType "application/json"

# Login
$body  = '{"email":"test@example.com","password":"password123"}'
$login = Invoke-RestMethod -Uri "http://localhost:8080/api/auth/login" -Method POST -Body $body -ContentType "application/json"
$token = $login.token

# Access protected route
$headers = @{ Authorization = "Bearer $token" }
Invoke-RestMethod -Uri "http://localhost:8080/api/dashboard" -Headers $headers
```
