import * as Sentry from '@sentry/node';
// Initialize Sentry before other modules if tracking key is configured
if (process.env.SENTRY_DSN) {
  Sentry.init({
    dsn: process.env.SENTRY_DSN,
    tracesSampleRate: 1.0,
  });
  console.log('[Diagnostics] Sentry diagnostics tracker initialized');
}

import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

// Import our modern controllers and middlewares
import { logger } from './server/services/logService.js';
import authGuard from './server/guards/authGuard.js';
import authHandler from './server/api/auth.js';
import upgradeHandler from './server/api/upgrade.js';
import historyHandler from './server/api/history.js';
import notificationsHandler from './server/api/notifications.js';
import memberHandler from './server/api/member.js';
import membersHandler from './server/api/members.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = process.env.PORT || 3000;

// Locked down CORS setup
app.use(cors({
  origin: process.env.SITE_URL || 'http://localhost:5173',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
}));

app.use(express.json());

// ── Unified Modular Controllers ──────────────────────────────────────────────
app.all('/api/auth(/*)?', async (req, res) => {
    return authHandler(req, res);
});

// Guarded upgrade route
app.all('/api/upgrade(/*)?', authGuard, async (req, res) => {
    return upgradeHandler(req, res);
});

// Guarded billing history route
app.all('/api/history(/*)?', authGuard, async (req, res) => {
    return historyHandler(req, res);
});

// ── Legacy Routes Mapped to New Controllers ────────────────────────────────━━
app.post('/api/otp/send', async (req, res) => {
    req.body = { ...req.body, action: 'otp_send' };
    return authHandler(req, res);
});

app.post('/api/otp/verify', async (req, res) => {
    req.body = { ...req.body, action: 'otp_verify' };
    return authHandler(req, res);
});

app.post('/api/auth/link', async (req, res) => {
    req.body = { ...req.body, action: 'link_account' };
    return authHandler(req, res);
});

app.post('/api/manage-supabase-user', async (req, res) => {
    const { action, email, name, tier } = req.body;
    req.body = { action: 'manage_user', subAction: action, email, name, tier };
    return authHandler(req, res);
});

app.all('/api/upgrade-requests', authGuard, async (req, res) => {
    return upgradeHandler(req, res);
});

app.all('/api/notifications', authGuard, async (req, res) => {
    return notificationsHandler(req, res);
});

// ── API: GET /api/member ──────────────────────────────────────────────────────
app.get('/api/member', memberHandler);

// ── API: /api/members (all methods) ──────────────────────────────────────────
app.all('/api/members', membersHandler);

// ── Static / Vite ─────────────────────────────────────────────────────────────
if (process.env.NODE_ENV === 'production') {
    app.use(express.static(path.join(__dirname, 'dist')));
    app.get('*', (req, res) => {
        const reqPath = req.path.endsWith('.html') ? req.path : req.path + '.html';
        const filePath = path.join(__dirname, 'dist', reqPath);
        if (fs.existsSync(filePath)) {
            return res.sendFile(filePath);
        }
        res.sendFile(path.join(__dirname, 'dist', 'index.html'));
    });
} else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
        configFile: path.join(__dirname, 'vite.config.ts'),
        server: { middlewareMode: true },
        appType: 'mpa',
    });
    app.use(vite.middlewares);
}

app.listen(Number(port), '0.0.0.0', () => {
    logger.info(`[Portal] Server running on http://0.0.0.0:${port}`);
});
