# Portal Panel v3 — Dependency Map

Cloned from: https://github.com/welthguild/Portal-panelv3

---

## Runtime (Server-Side) Dependencies

| Package | Version | Purpose |
|---|---|---|
| `express` | ^4.19.2 | HTTP server & routing |
| `cors` | ^2.8.5 | Cross-origin request handling |
| `knex` | ^3.2.10 | SQL query builder (used with SQLite) |
| `sqlite3` | ^6.0.1 | Local SQLite database (dev.sqlite3) |
| `@supabase/supabase-js` | ^2.43.0 | Supabase client — auth, OTP, user management |
| `winston` | ^3.19.0 | Structured server-side logging |
| `@sentry/node` | ^10.58.0 | Error tracking / diagnostics (optional, needs SENTRY_DSN) |

## Build / Frontend (Dev Dependencies)

| Package | Version | Purpose |
|---|---|---|
| `vite` | ^5.3.1 | Frontend build tool & dev server (embedded in server.js) |
| `@vitejs/plugin-react` | ^4.3.1 | React JSX transform for Vite |
| `tailwindcss` | ^4.3.1 | Utility-first CSS framework |
| `@tailwindcss/vite` | ^4.3.1 | Tailwind v4 Vite plugin |

## External Services / Integrations

| Service | Env Variable(s) | Purpose |
|---|---|---|
| Supabase | `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` | Auth, OTP verification, user management |
| Resend | `RESEND_API_KEY` | Transactional email (OTP codes) |
| Sentry | `SENTRY_DSN`, `VITE_SENTRY_DSN` | Error monitoring (optional) |

## Frontend Libs (used in JS/HTML pages — loaded via CDN or bundled)

These are imported directly in the HTML island scripts, not via npm:
- `@supabase/supabase-js` — also used in browser via `VITE_SUPABASE_URL` / `VITE_SUPABASE_ANON_KEY`

## Environment Variables Required

```
# Supabase
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
SUPABASE_URL=
SUPABASE_SERVICE_ROLE_KEY=
SUPABASE_ANON_KEY=

# Resend Email
RESEND_API_KEY=

# App Config
PORT=3000
SITE_URL=http://localhost:3000
NODE_ENV=development

# Admin
ADMIN_ACCESS_KEY=

# Optional
SENTRY_DSN=
VITE_SENTRY_DSN=
```

## Database Schema (SQLite via Knex)

Migrations in `server/db/migrations/`:
| File | Table Created |
|---|---|
| `001_users.js` | `users` |
| `002_upgrade_requests.js` | `upgrade_requests` |
| `003_payment_history.js` | `payment_history` |
| `004_notifications.js` | `notifications` |
| `005_workflow_logs.js` | `workflow_logs` |

Run migrations: `npx knex migrate:latest --knexfile server/db/knex.js`

---

## Replit vs Localhost Differences

| Setting | Replit | Localhost |
|---|---|---|
| `PORT` | Set automatically by platform | Set manually (default: 3000) |
| Package manager | `pnpm` (workspace) | `npm` (standalone) |
| Package name | `@workspace/portal-panelv3` | `@workspace/portal` |
| `allowedHosts` | `true` (required for proxy) | `true` or omit |
| Env vars | Set in Replit Secrets panel | Set in `.env` file |
