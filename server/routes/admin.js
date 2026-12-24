const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const { isAdmin } = require('../middleware/auth');
const User = require('../models/User');
const Progress = require('../models/Progress');
const Phase = require('../models/Phase');
const MockInterview = require('../models/MockInterview');
const CaseStudy = require('../models/CaseStudy');
const LearnerState = require('../../client/js/state.js');
const contentCache = require('../content/cache');
const { hashPassword, temporaryPassword } = require('../lib/passwords');

router.use(isAdmin);
const WEEK_MS = 7 * 24 * 60 * 60 * 1000;
const on = m => Object.values(m || {}).filter(Boolean).length;
const fail = (res, what, err) => { console.error(`Admin: ${what} failed:`, err.name); res.status(500).json({ error: `Could not ${what}. Try again` }); };
// Who did what, by id only (no names or emails in the logs)
const audit = (req, action, target) => console.log(`Admin action: ${action} target=${target} by=${req.user._id}`);

// ---- Users ----
// Counts only. Decision logs are private notes and are never read here.
const PROGRESS_FIELDS = 'userId startDate weekOffset items casesCompleted mocksDone quizAnswers updatedAt';

router.get('/overview', async (req, res) => {
    try {
        const [users, progress, phases, mocks, cases, noAnswer] = await Promise.all([
            User.find().select('name username email role createdAt lastLoginAt googleId passwordHash mustChangePassword').sort({ createdAt: -1 }).lean(),
            Progress.find().select(PROGRESS_FIELDS).lean(),
            Phase.find().select('weeks.items').lean(),
            MockInterview.countDocuments(), CaseStudy.countDocuments(),
            Promise.all([MockInterview, CaseStudy].map(M => M.countDocuments({ solution: { $in: [null, ''] } })))
        ]);
        const totalTasks = phases.reduce((n, p) => n + p.weeks.reduce((m, w) => m + w.items.length, 0), 0);
        const byUser = new Map(progress.map(p => [String(p.userId), p]));
        const now = Date.now();

        const rows = users.map(u => {
            const p = byUser.get(String(u._id)) || {};
            const tasks = on(p.items), casesDone = on(p.casesCompleted), mocksDone = on(p.mocksDone);
            const quiz = Object.keys(p.quizAnswers || {}).length;
            const started = tasks + casesDone + mocksDone + quiz > 0;
            // updatedAt is also set when the account is created, so it only counts once they start
            const lastActive = [u.lastLoginAt, started ? p.updatedAt : null].filter(Boolean).sort((a, b) => b - a)[0] || null;
            return {
                id: u._id, name: u.name, username: u.username, email: u.email, role: u.role,
                createdAt: u.createdAt, lastActive, started, isYou: String(u._id) === String(req.user._id),
                signIn: [u.passwordHash && 'Password', u.googleId && 'Google'].filter(Boolean),
                mustChangePassword: !!u.mustChangePassword,
                week: LearnerState.currentWeek({ startDate: p.startDate || '', weekOffset: p.weekOffset || 0 }),
                tasks, cases: casesDone, mocks: mocksDone, quiz
            };
        });
        const learners = rows.filter(r => r.role === 'learner');
        const startedRows = learners.filter(r => r.started);
        res.json({
            users: rows, totalTasks,
            stats: {
                learners: learners.length,
                newThisWeek: learners.filter(r => now - new Date(r.createdAt) < WEEK_MS).length,
                activeThisWeek: learners.filter(r => r.lastActive && now - new Date(r.lastActive) < WEEK_MS).length,
                started: startedRows.length,
                avgTasks: startedRows.length ? Math.round(startedRows.reduce((n, r) => n + r.tasks, 0) / startedRows.length) : 0,
                questions: mocks + cases,
                missingAnswers: noAnswer[0] + noAnswer[1]
            }
        });
    } catch (err) { fail(res, 'load users', err); }
});

// Loads the target of a user action. Admins manage themselves on the account page.
router.param('userId', async (req, res, next, id) => {
    try {
        if (!mongoose.isValidObjectId(id)) return res.status(400).json({ error: 'Invalid id' });
        if (String(req.user?._id) === id) return res.status(400).json({ error: 'Use the Account page to change your own account' });
        req.target = await User.findById(id);
        if (!req.target) return res.status(404).json({ error: 'That user no longer exists' });
        next();
    } catch (err) { next(err); }
});

router.put('/users/:userId/role', async (req, res) => {
    try {
        const role = req.body && req.body.role;
        if (!['learner', 'admin'].includes(role)) return res.status(400).json({ error: 'Invalid role' });
        req.target.role = role;
        req.target.sessionVersion = (req.target.sessionVersion || 0) + 1;
        await req.target.save();
        audit(req, `role=${role}`, req.target._id);
        res.json({ success: true });
    } catch (err) { fail(res, 'change the role', err); }
});

// Returns a one-time password to pass on; the user must replace it at the next sign-in
router.post('/users/:userId/reset-password', async (req, res) => {
    try {
        const temp = temporaryPassword();
        req.target.passwordHash = await hashPassword(temp);
        req.target.mustChangePassword = true;
        req.target.sessionVersion = (req.target.sessionVersion || 0) + 1;
        await req.target.save();
        audit(req, 'reset-password', req.target._id);
        res.json({ temporaryPassword: temp });
    } catch (err) { fail(res, 'reset the password', err); }
});

router.delete('/users/:userId', async (req, res) => {
    try {
        await Progress.deleteMany({ userId: req.target._id });
        await User.deleteOne({ _id: req.target._id });
        audit(req, 'delete-user', req.target._id);
        res.json({ success: true });
    } catch (err) { fail(res, 'delete the user', err); }
});

// ---- Content ----
const CONTENT = {
    interviews: { Model: MockInterview, fields: ['q', 'co', 'cat', 'level', 'role', 'flow', 'hint', 'solution', 'videoUrl'] },
    cases: { Model: CaseStudy, fields: ['title', 'desc', 'co', 'cat', 'level', 'hint', 'solution', 'videoUrl'] }
};
const LABELS = { q: 'question', co: 'company', cat: 'category', level: 'difficulty', role: 'role', flow: 'approach', title: 'title', desc: 'description', solution: 'model answer', hint: 'hint', videoUrl: 'video link' };

router.param('type', (req, res, next, type) => {
    if (!Object.prototype.hasOwnProperty.call(CONTENT, type)) return res.status(400).json({ error: 'Invalid content type' });
    req.content = CONTENT[type];
    next();
});

/** Known text fields only; anything else in the body is ignored. */
function readFields(body, fields) {
    const out = {};
    for (const f of fields) {
        const v = body && body[f];
        if (v === undefined) continue;
        if (typeof v !== 'string' || v.length > 20000) return { error: `Check the ${LABELS[f]}` };
        out[f] = v.trim();
    }
    if (out.videoUrl && !/^https:\/\/[^\s"'<>]+$/.test(out.videoUrl)) return { error: 'The video link must start with https://' };
    return { out };
}
function contentError(res, what, err) {
    if (err.name === 'ValidationError') {
        return res.status(400).json({ error: 'Check the ' + Object.keys(err.errors).map(k => LABELS[k] || k).join(', ') });
    }
    fail(res, what, err);
}

router.post('/content/:type', async (req, res) => {
    try {
        const { out, error } = readFields(req.body, req.content.fields);
        if (error) return res.status(400).json({ error });
        const key = req.content.fields[0];
        if (out[key] && await req.content.Model.exists({ [key]: out[key] })) return res.status(400).json({ error: `That ${LABELS[key]} already exists` });
        const item = await req.content.Model.create({ ...out, editedAt: new Date() });
        contentCache.clear();
        audit(req, 'create-content', item._id);
        res.json(item);
    } catch (err) { contentError(res, 'add the question', err); }
});

router.put('/content/:type/:id', async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ error: 'Invalid id' });
        const { out, error } = readFields(req.body, req.content.fields);
        if (error) return res.status(400).json({ error });
        const { Model, fields: [key] } = req.content;
        const before = await Model.findById(req.params.id).select([key, 'was']).lean();
        if (before && out[key] && out[key] !== before[key]) {
            if (await Model.exists({ [key]: out[key] })) return res.status(400).json({ error: `That ${LABELS[key]} already exists` });
            if (!before.was) out.was = before[key];     // learners' ticks are saved under the first wording
        }
        const item = await Model.findByIdAndUpdate(req.params.id, { $set: { ...out, editedAt: new Date() } }, { returnDocument: 'after', runValidators: true });
        if (!item) return res.status(404).json({ error: 'That question no longer exists' });
        contentCache.clear();
        audit(req, 'edit-content', item._id);
        res.json(item);
    } catch (err) { contentError(res, 'save the question', err); }
});

router.delete('/content/:type/:id', async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ error: 'Invalid id' });
        await req.content.Model.deleteOne({ _id: req.params.id });
        contentCache.clear();
        audit(req, 'delete-content', req.params.id);
        res.json({ success: true });
    } catch (err) { fail(res, 'delete the question', err); }
});

module.exports = router;
