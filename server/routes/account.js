/** Things people can do with their own account and data. */
const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const { isSignedIn } = require('../middleware/auth');
const User = require('../models/User');
const Progress = require('../models/Progress');
const LearnerState = require('../../client/js/state.js');
const { passwordProblem, hashPassword } = require('../lib/passwords');

router.use(isSignedIn);

// Everything stored about the signed-in person, as a file
router.get('/export', async (req, res) => {
    try {
        const u = req.user;
        const progress = await Progress.findOne({ userId: u._id }).lean();
        res.setHeader('Content-Disposition', 'attachment; filename="my-ai-pm-data.json"');
        res.json({
            exportedAt: new Date().toISOString(),
            account: {
                name: u.name, username: u.username, email: u.email, role: u.role,
                createdAt: u.createdAt, lastLoginAt: u.lastLoginAt,
                signInMethods: [u.passwordHash && 'password', u.googleId && 'google'].filter(Boolean),
                googleAccountId: u.googleId || null
            },
            progress: { ...LearnerState.clean(progress), lastSavedAt: progress ? progress.updatedAt : null }
        });
    } catch (err) {
        console.error('Export error:', err.name);
        res.status(500).json({ error: 'Could not prepare your data. Try again' });
    }
});

async function confirmsIdentity(user, body) {
    if (user.passwordHash) {
        const pw = body && body.currentPassword;
        return typeof pw === 'string' && pw.length <= 128 && bcrypt.compare(pw, user.passwordHash);
    }
    return true; // Google-only accounts have no password to check
}

// Set or change the password. Signs out every other device.
router.post('/password', async (req, res) => {
    try {
        const user = req.user;
        const next = req.body && req.body.newPassword;
        if (!await confirmsIdentity(user, req.body)) return res.status(400).json({ error: 'Your current password is not right' });
        const problem = passwordProblem(next, user);
        if (problem) return res.status(400).json({ error: problem });
        if (user.passwordHash && await bcrypt.compare(next, user.passwordHash)) {
            return res.status(400).json({ error: 'Pick a password you are not already using' });
        }
        user.passwordHash = await hashPassword(next);
        user.mustChangePassword = false;
        user.sessionVersion = (user.sessionVersion || 0) + 1;
        await user.save();
        // Keep this browser signed in under the new session version
        const { maxAge } = req.session.cookie;
        req.login(user, err => {
            if (err) return res.status(500).json({ error: 'Password changed. Log in again to continue' });
            req.session.cookie.maxAge = maxAge;
            res.json({ success: true });
        });
    } catch (err) {
        console.error('Password change error:', err.name);
        res.status(500).json({ error: 'Could not change your password. Try again' });
    }
});

// Permanently delete the account and its progress
router.delete('/', async (req, res) => {
    try {
        const user = req.user;
        if (!req.body || req.body.confirm !== 'DELETE') return res.status(400).json({ error: 'Type DELETE to confirm' });
        if (!await confirmsIdentity(user, req.body)) return res.status(400).json({ error: 'Your current password is not right' });
        if (user.role === 'admin' && await User.countDocuments({ role: 'admin' }) <= 1) {
            return res.status(400).json({ error: 'You are the only admin. Make someone else an admin first' });
        }
        await Progress.deleteMany({ userId: user._id });
        await User.deleteOne({ _id: user._id });
        // Other sessions die on their next request because the user no longer exists
        req.logout(() => req.session.destroy(() => {
            res.clearCookie('aipm.sid');
            res.json({ success: true });
        }));
    } catch (err) {
        console.error('Account delete error:', err.name);
        res.status(500).json({ error: 'Could not delete your account. Try again' });
    }
});

module.exports = router;
