const express = require('express');
const router = express.Router();
const passport = require('passport');
const User = require('../models/User');
const Progress = require('../models/Progress');
const { passwordProblem, hashPassword } = require('../lib/passwords');
const publicUser = require('../lib/publicUser');

// Admins can see and change other people's accounts, so their login ends sooner than the usual 14 days
const ADMIN_SESSION = 12 * 60 * 60 * 1000;
const limitSession = (req, user) => { if (user.role === 'admin') req.session.cookie.maxAge = ADMIN_SESSION; };

// What the sign-in page needs to know before anyone is signed in
router.get('/config', (req, res) => {
    res.json({ google: passport.googleEnabled, contactEmail: process.env.CONTACT_EMAIL || '' });
});

// Signup (email/password)
router.post('/signup', async (req, res) => {
    try {
        let { username, name, email, password } = req.body || {};

        if (![username, name, email, password].every(v => typeof v === 'string' && v.trim())) {
            return res.status(400).json({ error: 'Fill in all the fields' });
        }
        username = username.trim();
        name = name.trim();
        email = email.trim().toLowerCase();
        if (!/^[A-Za-z0-9_.-]{3,30}$/.test(username)) {
            return res.status(400).json({ error: 'Use 3 to 30 letters, numbers, dots, dashes or underscores for your username' });
        }
        if (name.length > 80) return res.status(400).json({ error: 'Use a name shorter than 80 characters' });
        if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return res.status(400).json({ error: 'Enter a valid email address' });
        }
        const problem = passwordProblem(password, { email, username, name });
        if (problem) return res.status(400).json({ error: problem });

        if (await User.exists({ email })) return res.status(400).json({ error: 'That email already has an account. Log in instead' });
        if (await User.exists({ username })) return res.status(400).json({ error: 'That username is taken' });

        const user = await User.create({ username, name, email, passwordHash: await hashPassword(password), lastLoginAt: new Date() });
        await Progress.create({ userId: user._id });

        // Auto-login after signup
        req.login(user, (err) => {
            if (err) return res.status(500).json({ error: 'Your account was created. Log in to continue' });
            res.json({ user: publicUser(user) });
        });
    } catch (err) {
        // Two signups at once can pass the checks above; the unique index catches the second
        if (err.code === 11000) return res.status(400).json({ error: 'That email or username is already taken' });
        console.error('Signup error:', err.name, err.code || '');
        res.status(500).json({ error: 'Something went wrong on our side. Try again' });
    }
});

// Login (email/password)
router.post('/login', (req, res, next) => {
    const { email, password } = req.body || {};
    if (typeof email !== 'string' || typeof password !== 'string' || !email || !password || password.length > 128) {
        return res.status(400).json({ error: 'Enter your email and password' });
    }
    passport.authenticate('local', (err, user, info) => {
        if (err) return res.status(500).json({ error: 'Something went wrong on our side. Try again' });
        if (!user) return res.status(401).json({ error: info?.message || 'Incorrect email or password' });

        req.login(user, (err) => {
            if (err) return res.status(500).json({ error: 'Something went wrong on our side. Try again' });
            limitSession(req, user);
            res.json({ user: publicUser(user) });
        });
    })(req, res, next);
});

// Google OAuth
router.get('/google', (req, res, next) => {
    if (!passport.googleEnabled) return res.redirect('/?error=google_not_configured');
    passport.authenticate('google', { scope: ['profile', 'email'] })(req, res, next);
});

router.get('/google/callback', (req, res, next) => {
    if (!passport.googleEnabled) return res.redirect('/?error=google_not_configured');
    passport.authenticate('google', (err, user) => {
        if (err) console.error('Google sign-in error:', err.name, err.code || '');
        if (err || !user) return res.redirect('/?error=google_auth_failed');
        req.login(user, (loginErr) => {
            if (loginErr) return res.redirect('/?error=google_auth_failed');
            limitSession(req, user);
            res.redirect(user.role === 'admin' ? '/admin.html' : '/dashboard.html');
        });
    })(req, res, next);
});

// Logout
router.post('/logout', (req, res) => {
    req.logout((err) => {
        if (err) return res.status(500).json({ error: 'Logout failed' });
        // Destroy the server-side session and drop the cookie, not just the user
        req.session.destroy(() => {
            res.clearCookie('aipm.sid');
            res.json({ message: 'Logged out' });
        });
    });
});

// Get current user
router.get('/me', (req, res) => {
    if (!req.isAuthenticated()) return res.status(401).json({ error: 'Not authenticated' });
    res.json({ user: publicUser(req.user) });
});

module.exports = router;
