#!/usr/bin/env bash
# ─────────────────────────────────────────────────────────────────────────────
# restore-for-localhost.sh
#
# Run this script when you want to take the portal-panelv3 project OUT of the
# Replit monorepo and run it standalone on your local machine.
#
# What it does:
#   1. Restores the original package.json (npm-compatible, standalone name)
#   2. Creates a .env file with localhost defaults (if one doesn't exist)
#   3. Removes the pnpm lockfile / node_modules
#   4. Runs `npm install`
#   5. Runs database migrations
#   6. Prints next steps
#
# Usage:
#   cd artifacts/portal-panelv3
#   chmod +x restore-for-localhost.sh
#   ./restore-for-localhost.sh
# ─────────────────────────────────────────────────────────────────────────────

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"

echo ""
echo "╔══════════════════════════════════════════════╗"
echo "║   Portal Panel v3 — Localhost Restore        ║"
echo "╚══════════════════════════════════════════════╝"
echo ""

# ── Step 1: Restore original package.json ─────────────────────────────────────
echo "→ Restoring package.json for standalone npm use..."
cat > package.json << 'PKGJSON'
{
  "name": "@workspace/portal",
  "version": "0.0.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "node server.js",
    "build": "vite build --config vite.config.ts",
    "start": "node server.js",
    "serve": "NODE_ENV=production node server.js",
    "test": "node --test tests/*.test.js",
    "typecheck": "echo 'portal uses plain JS — no typecheck'"
  },
  "dependencies": {
    "@sentry/node": "^10.58.0",
    "@supabase/supabase-js": "^2.43.0",
    "cors": "^2.8.5",
    "express": "^4.19.2",
    "knex": "^3.2.10",
    "sqlite3": "^6.0.1",
    "winston": "^3.19.0"
  },
  "devDependencies": {
    "@tailwindcss/vite": "^4.3.1",
    "@vitejs/plugin-react": "^4.3.1",
    "tailwindcss": "^4.3.1",
    "vite": "^5.3.1"
  }
}
PKGJSON
echo "   ✓ package.json restored"

# ── Step 2: Restore original vite.config.ts (no Replit plugins) ───────────────
echo "→ Restoring vite.config.ts for standalone use..."
cat > vite.config.ts << 'VITECONFIG'
import { defineConfig } from "vite";
import path from "path";

const port = Number(process.env.PORT) || 3000;

export default defineConfig({
  root: path.resolve(import.meta.dirname),
  appType: "mpa",
  build: {
    outDir: path.resolve(import.meta.dirname, "dist"),
    emptyOutDir: true,
    rollupOptions: {
      input: {
        index: path.resolve(import.meta.dirname, "index.html"),
        login: path.resolve(import.meta.dirname, "pages/login.html"),
        user: path.resolve(import.meta.dirname, "pages/user.html"),
        notifications: path.resolve(import.meta.dirname, "pages/notifications.html"),
        admin: path.resolve(import.meta.dirname, "pages/hq-control-7x9k.html"),
        adminNotifications: path.resolve(import.meta.dirname, "pages/admin-notifications.html"),
      },
    },
  },
  server: {
    port,
    host: "0.0.0.0",
    allowedHosts: true,
  },
  preview: {
    port,
    host: "0.0.0.0",
    allowedHosts: true,
  },
});
VITECONFIG
echo "   ✓ vite.config.ts restored"

# ── Step 3: Create .env file if it doesn't exist ─────────────────────────────
if [ ! -f ".env" ]; then
  echo "→ Creating .env file with localhost defaults..."
  cat > .env << 'ENVFILE'
# ── Supabase ──────────────────────────────────────────────────────────────────
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
SUPABASE_URL=
SUPABASE_SERVICE_ROLE_KEY=
SUPABASE_ANON_KEY=

# ── Email (Resend) ────────────────────────────────────────────────────────────
RESEND_API_KEY=

# ── Admin ─────────────────────────────────────────────────────────────────────
ADMIN_ACCESS_KEY=change-me-before-running

# ── App Config ────────────────────────────────────────────────────────────────
PORT=3000
SITE_URL=http://localhost:3000
NODE_ENV=development

# ── Optional Monitoring ───────────────────────────────────────────────────────
SENTRY_DSN=
VITE_SENTRY_DSN=

# ── Database (SQLite is used locally — no DATABASE_URL needed) ────────────────
DB_CLIENT=sqlite3
DB_FILENAME=./server/db/dev.sqlite3
ENVFILE
  echo "   ✓ .env created — fill in your Supabase + Resend credentials before starting"
else
  echo "   → .env already exists, skipping"
fi

# ── Step 4: Clean up pnpm artifacts ───────────────────────────────────────────
echo "→ Removing pnpm-related files..."
rm -f pnpm-lock.yaml 2>/dev/null || true
rm -rf node_modules 2>/dev/null || true
echo "   ✓ Cleaned"

# ── Step 5: Install with npm ──────────────────────────────────────────────────
echo "→ Running npm install..."
npm install
echo "   ✓ Dependencies installed"

# ── Step 6: Run database migrations ───────────────────────────────────────────
echo "→ Running database migrations..."
npx knex migrate:latest --knexfile server/db/knex.js 2>/dev/null && echo "   ✓ Migrations complete" || echo "   ⚠ Migration step skipped (run manually if needed)"

# ── Done ──────────────────────────────────────────────────────────────────────
echo ""
echo "╔══════════════════════════════════════════════╗"
echo "║   ✅  Ready for localhost!                   ║"
echo "╚══════════════════════════════════════════════╝"
echo ""
echo "  Next steps:"
echo "  1. Fill in .env with your Supabase + Resend API keys"
echo "  2. npm run dev"
echo "  3. Open http://localhost:3000"
echo ""
