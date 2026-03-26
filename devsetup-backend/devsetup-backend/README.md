# DevSetup Backend

Production-ready Express.js REST API for the DevSetup platform — automate development environment setup through a web interface.

---

## Tech Stack

| Layer        | Technology |
|---|---|
| Runtime      | Node.js 20 LTS |
| Framework    | Express 4 |
| Database     | MongoDB 7 + Mongoose 8 |
| Auth         | JWT (jsonwebtoken) + bcryptjs |
| Validation   | express-validator |
| Logging      | Winston + Daily Rotate File |
| Rate Limiting| express-rate-limit |
| Security     | helmet, cors, compression |
| Container    | Docker + Docker Compose |

---

## Quick Start

### Prerequisites

- Node.js 18+
- MongoDB 6+ running locally **or** Docker

### 1. Clone & Install

```bash
cd devsetup-backend
npm install
```

### 2. Configure Environment

```bash
cp .env.example .env
# Edit .env — set MONGODB_URI and JWT_SECRET at minimum
```

**Minimum required variables:**

```env
NODE_ENV=development
PORT=8080
MONGODB_URI=mongodb://localhost:27017/devsetup
JWT_SECRET=a_long_random_string_at_least_64_characters
```

### 3. Run in Development

```bash
npm run dev        # nodemon — auto-restarts on changes
```

### 4. Run in Production

```bash
NODE_ENV=production npm start
```

---

## Docker

### Docker Compose (recommended)

```bash
# Start MongoDB + API
docker compose up -d

# Include Mongo Express UI at http://localhost:8081
docker compose --profile dev up -d

# Stop everything
docker compose down

# Stop and remove volumes (full reset)
docker compose down -v
```

### Build Image Only

```bash
docker build -t devsetup-backend .
docker run -p 8080:8080 --env-file .env devsetup-backend
```

---

## API Reference

### Base URL
```
http://localhost:8080/api
```

### Authentication

All protected endpoints require a `Bearer` token in the `Authorization` header:

```
Authorization: Bearer <jwt_token>
```

---

### Auth Endpoints

#### `POST /api/auth/register`
Create a new account.

```json
// Request
{
  "name":     "Alex Johnson",
  "email":    "alex@example.com",
  "password": "SecurePass1"
}

// Response 201
{
  "success": true,
  "data": {
    "token": "<jwt>",
    "user":  { "id": "...", "name": "...", "email": "...", "role": "user" }
  }
}
```

#### `POST /api/auth/login`
Authenticate and receive a token.

```json
// Request
{ "email": "alex@example.com", "password": "SecurePass1" }

// Response 200
{ "success": true, "data": { "token": "<jwt>", "user": { ... } } }
```

#### `GET /api/auth/me` 🔒
Get the current user.

---

### Project Endpoints

#### `GET /api/projects` 🔒
List all projects for the authenticated user.

Query params: `status`, `page`, `limit`, `sort`

#### `POST /api/projects` 🔒
Create a project.

```json
{
  "name":        "my-api",
  "repoUrl":     "https://github.com/org/my-api.git",
  "projectType": "go",      // auto | go | node | python | rust | java | ruby | php
  "branch":      "main",
  "description": "Optional description"
}
```

#### `GET /api/projects/:id` 🔒
Get project details including recent setup runs.

#### `PATCH /api/projects/:id` 🔒
Update `name`, `description`, or `branch`.

#### `DELETE /api/projects/:id` 🔒
Delete project and all associated setup runs.

---

### Setup Endpoints

#### `POST /api/setup/run` 🔒
Trigger a setup. Returns `202 Accepted` immediately; setup runs in background.

```json
// Request
{ "projectId": "<mongo_id>" }

// Response 202
{ "success": true, "data": { "runId": "<uuid>", "status": "running" } }
```

#### `GET /api/setup/status/:runId` 🔒
Poll run status and step completion.

```json
{
  "run": {
    "runId":  "<uuid>",
    "status": "running",
    "steps": [
      { "id": "clone",   "label": "Cloning Repository", "status": "completed", "durationMs": 2100 },
      { "id": "detect",  "label": "Detecting Tech Stack","status": "running" },
      { "id": "deps",    "label": "Resolving Dependencies", "status": "pending" },
      ...
    ]
  }
}
```

#### `GET /api/setup/logs/:runId?since=N` 🔒
Fetch logs starting from index `N` (use for polling).

```json
{
  "logs":   [{ "level": "info", "message": "$ git clone ...", "timestamp": "..." }],
  "status": "running",
  "total":  42
}
```

#### `GET /api/setup/stream/:runId` 🔒
Server-Sent Events stream — real-time log push.

```js
// Browser
const es = new EventSource(`/api/setup/stream/${runId}`, {
  headers: { Authorization: `Bearer ${token}` }
});
es.onmessage = e => {
  const entry = JSON.parse(e.data);
  if (entry.type === 'done') es.close();
  else console.log(entry.message);
};
```

#### `GET /api/setup/runs/:projectId` 🔒
List setup run history for a project.

---

### Health

#### `GET /api/health`
```json
{
  "success": true,
  "status":  "healthy",
  "uptime":  142,
  "ts":      "2025-03-01T12:00:00.000Z"
}
```

---

## Project Structure

```
devsetup-backend/
├── server.js                    ← Express app entry point
├── src/
│   ├── config/
│   │   ├── database.js          ← Mongoose connection
│   │   └── logger.js            ← Winston logger
│   ├── models/
│   │   ├── User.js              ← User schema + bcrypt hooks
│   │   ├── Project.js           ← Project schema
│   │   └── SetupRun.js          ← Per-run tracking schema
│   ├── controllers/
│   │   ├── authController.js    ← register / login / me
│   │   ├── projectController.js ← CRUD
│   │   └── setupController.js   ← run / status / logs / SSE
│   ├── services/
│   │   ├── setupService.js      ← Async setup orchestration + log streaming
│   │   └── stackDetector.js     ← Tech stack detection
│   ├── routes/
│   │   ├── index.js             ← Root router + /health
│   │   ├── auth.js
│   │   ├── projects.js
│   │   └── setup.js
│   ├── middleware/
│   │   ├── auth.js              ← JWT authenticate + authorize
│   │   ├── errorHandler.js      ← Global error handler
│   │   ├── validate.js          ← express-validator runner
│   │   └── rateLimiter.js       ← api / auth / setup limiters
│   └── utils/
│       ├── AppError.js          ← Operational error class
│       ├── jwt.js               ← sign / verify / buildAuthResponse
│       ├── response.js          ← success() / failure() helpers
│       └── validators.js        ← express-validator rule chains
├── Dockerfile
├── docker-compose.yml
├── mongo-init.js
├── .env.example
└── README.md
```

---

## Security Features

- **Helmet** — sets 11 security-related HTTP headers
- **CORS** — allowlist-based origin control, configurable per environment
- **Rate limiting** — 3 tiers: global API (100/15 min), auth (20/15 min), setup execution (5/min)
- **JWT** — HS256, configurable expiry, token verified on every protected request
- **bcrypt** — cost factor 12 for password hashing
- **Payload limits** — request bodies capped at 10 KB
- **Input validation** — all user inputs validated and sanitised via express-validator
- **Error leakage prevention** — production errors return generic messages; stack traces only in dev

---

## Environment Variables

| Variable | Default | Description |
|---|---|---|
| `NODE_ENV` | `development` | `production` enables prod error handling |
| `PORT` | `8080` | HTTP port |
| `MONGODB_URI` | `mongodb://localhost:27017/devsetup` | MongoDB connection string |
| `JWT_SECRET` | — | **Required.** Min 32 chars |
| `JWT_EXPIRES_IN` | `7d` | Token lifetime |
| `CORS_ORIGINS` | `http://localhost:3000` | Comma-separated allowed origins |
| `RATE_LIMIT_WINDOW_MS` | `900000` | Rate limit window (ms) |
| `RATE_LIMIT_MAX` | `100` | Max requests per window |
| `LOG_LEVEL` | `info` | Winston level: error/warn/info/http/debug |
| `LOG_DIR` | `logs` | Directory for rotating log files |
