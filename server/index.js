require('dotenv').config();
const express = require('express');
const session = require('express-session');
const { MongoStore } = require('connect-mongo');
const crypto = require('crypto');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const path = require('path');
const mongoose = require('mongoose');
const { connectDB, dbState } = require('./config/db');
const passport = require('./config/passport');
const { clientIp } = require('./lib/clientIp');

const app = express();
const PORT = process.env.PORT || 5000;

// Trust Render's reverse proxy (needed for secure cookies)
if (process.env.NODE_ENV === 'production' || process.env.RENDER) {
    app.set('trust proxy', 1);
}

app.disable('x-powered-by');
app.set('query parser', 'simple'); // ?a[b]=c stays plain text, never an object

// Security headers. Every script, style and font is a file on this site: no inline code,
// no third-party hosts, so injected markup has nothing it can run or load.
app.use(helmet({
    contentSecurityPolicy: {
        useDefaults: false,
        directives: {
            defaultSrc: ["'none'"],
            scriptSrc: ["'self'"],
            styleSrc: ["'self'"],
            fontSrc: ["'self'"],
            imgSrc: ["'self'", 'data:'],
            connectSrc: ["'self'"],
            baseUri: ["'none'"],
            formAction: ["'self'"],
            frameAncestors: ["'none'"]
        }
    },
    xFrameOptions: { action: 'deny' }
}));
app.use((req, res, next) => {
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=(), usb=()');
    // Personal data must not be kept by browsers or proxies
    if (/^\/(api|auth|admin)\//i.test(req.path)) res.setHeader('Cache-Control', 'no-store');
    next();
});

// Health/keep-alive endpoints. Registered FIRST so they never depend on the DB,
// sessions or auth. Used by Render's health check and the keep-alive cron.
app.get(['/api/ping', '/healthz'], (req, res) => {
    res.json({ status: 'ok', uptime: Math.round(process.uptime()), db: dbState() });
});

// Connect to MongoDB (retries in the background; never kills the process)
connectDB();

// Pages, scripts and styles are the same for everyone, so they need no login and no database
app.use(express.static(path.join(__dirname, '../client'), { dotfiles: 'ignore', index: 'index.html' }));

// ---- Limits. The general one runs before anything is read from the request ----
const limiter = (minutes, limit, error, extra) => rateLimit({
    windowMs: minutes * 60 * 1000, limit, standardHeaders: true, legacyHeaders: false,
    keyGenerator: clientIp, message: { error }, ...extra
});
const TOO_MANY = 'Too many attempts. Wait 15 minutes and try again';
app.use(['/api', '/auth', '/admin'], limiter(1, 240, 'Too many requests. Wait a minute and try again'));

// Only saving progress and editing questions send more than a few lines
app.use(['/api/progress', '/admin/content'], express.json({ limit: '1mb' }));
app.use(express.json({ limit: '20kb' }));

// Reject Mongo operator / prototype-pollution keys anywhere in a JSON body
// (blocks NoSQL injection such as {"email": {"$ne": null}}).
function hasBadKey(v, depth = 0) {
    if (!v || typeof v !== 'object') return false;
    if (depth > 12) return true;
    for (const k of Object.keys(v)) {
        if (k.startsWith('$') || k === '__proto__' || k === 'constructor' || k === 'prototype') return true;
        if (hasBadKey(v[k], depth + 1)) return true;
    }
    return false;
}
app.use((req, res, next) => {
    if (hasBadKey(req.body) || hasBadKey(req.query)) return res.status(400).json({ error: 'Invalid request' });
    next();
});

// Everything that checks a password shares one count for each visitor
const passwordTries = limiter(15, 20, TOO_MANY);
app.use(['/auth/login', '/auth/signup', '/api/account/password'], passwordTries);
app.delete('/api/account', passwordTries);
// Per account as well, against guesses spread over many addresses. Far above what one address
// may send, so nobody can lock another person out by typing wrong passwords.
app.use('/auth/login', limiter(15, 100, TOO_MANY, {
    skipSuccessfulRequests: true,
    keyGenerator: req => 'email:' + String((req.body && req.body.email) || '').trim().toLowerCase().slice(0, 254)
}));

// CSRF defence in depth (cookies are already SameSite=Lax): state-changing
// requests must come from our own origin when the browser says where they came from.
app.use((req, res, next) => {
    if (['GET', 'HEAD', 'OPTIONS'].includes(req.method)) return next();
    const origin = req.get('origin');
    if (!origin) return next();
    try {
        if (new URL(origin).host === req.get('host')) return next();
    } catch (e) { /* fall through */ }
    res.status(403).json({ error: 'Cross-site request blocked' });
});

// API calls need the DB; fail fast with 503 instead of hanging while Mongo (re)connects
app.use(['/api', '/auth', '/admin'], (req, res, next) => {
    if (dbState() === 'connected') return next();
    res.status(503).json({ error: 'Service starting up, please retry in a moment' });
});

// Sessions (stored in MongoDB)
// No hardcoded fallback: without SESSION_SECRET we use a random per-boot secret
// (sessions reset on restart, but cookies can never be forged with a known key).
const sessionSecret = process.env.SESSION_SECRET || crypto.randomBytes(48).toString('hex');
if (!process.env.SESSION_SECRET) {
    console.warn('SESSION_SECRET is not set; using a random per-boot secret. Set it so logins survive restarts.');
}
app.use(session({
    secret: sessionSecret,
    name: 'aipm.sid',
    resave: false,
    saveUninitialized: false,
    store: process.env.MONGODB_URI ? MongoStore.create({
        // Shares the app's own connection, which retries. A second one would crash the server
        // if the database could not be reached at startup.
        clientPromise: new Promise(ok => mongoose.connection.once('connected', () => ok(mongoose.connection.getClient()))),
        ttl: 14 * 24 * 60 * 60, // 14 days
        touchAfter: 24 * 60 * 60 // extend a session at most once a day, not on every request
    }) : undefined,
    cookie: {
        maxAge: 14 * 24 * 60 * 60 * 1000,
        httpOnly: true,
        secure: 'auto', // honours trust proxy / X-Forwarded-Proto
        sameSite: 'lax'
    }
}));

// Passport
app.use(passport.initialize());
app.use(passport.session());

// API Routes
app.use('/auth', require('./routes/auth'));
app.use('/api/start', require('./routes/start'));
app.use('/api/progress', require('./routes/progress'));
app.use('/api/content', require('./routes/content'));
app.use('/api/account', require('./routes/account'));
app.use('/admin', require('./routes/admin'));

// Unknown addresses. A mistyped page goes to the start page; missing files and hidden names such as /.env are errors.
app.use((req, res) => {
    if (/^\/(auth|api|admin)(\/|$)/i.test(req.path) || !['GET', 'HEAD'].includes(req.method)) return res.status(404).json({ error: 'Not found' });
    if (path.extname(req.path) || /\/\.|%2e/i.test(req.path)) return res.status(404).type('txt').send('Not found');
    res.redirect('/');
});

// Last-resort error handler: never leak stack traces to clients
app.use((err, req, res, next) => {
    if (res.headersSent) return next(err);
    const status = err.status || err.statusCode || 500;
    if (status >= 500) console.error('Unhandled error:', err.stack || err);
    res.status(status).json({ error: status >= 500 ? 'Server error' : 'Invalid request' });
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});
