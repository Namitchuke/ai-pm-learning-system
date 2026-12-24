/** Everything the app needs to open, in one request. */
const express = require('express');
const router = express.Router();
const { isAuthenticated } = require('../middleware/auth');
const Progress = require('../models/Progress');
const LearnerState = require('../../client/js/state.js');
const contentCache = require('../content/cache');
const publicUser = require('../lib/publicUser');

router.get('/', isAuthenticated, async (req, res) => {
    try {
        const [doc, content] = await Promise.all([Progress.findOne({ userId: req.user._id }).lean(), contentCache.get()]);
        res.json({
            user: publicUser(req.user),
            progress: { ...LearnerState.clean(doc), savedAt: doc ? +doc.updatedAt : 0 },
            contentVersion: content.version
        });
    } catch (err) {
        console.error('Start error:', err.name);
        res.status(500).json({ error: 'Could not load your plan' });
    }
});

module.exports = router;
