const express = require('express');
const router = express.Router();
const { isAuthenticated } = require('../middleware/auth');
const Progress = require('../models/Progress');
const LearnerState = require('../../client/js/state.js');

// Get user's progress
router.get('/', isAuthenticated, async (req, res) => {
    try {
        const doc = await Progress.findOne({ userId: req.user._id }).lean();
        // savedAt tells the browser whether a copy it kept is older than what is stored
        res.json({ ...LearnerState.clean(doc), savedAt: doc ? +doc.updatedAt : 0 });
    } catch (err) {
        console.error('Progress GET error:', err.name);
        res.status(500).json({ error: 'Failed to load progress' });
    }
});

// Save user's progress. Only known fields, reduced to known types, are stored.
router.put('/', isAuthenticated, async (req, res) => {
    try {
        const update = LearnerState.pick(req.body);
        if (!Object.keys(update).length) return res.status(400).json({ error: 'Nothing to save' });
        update.updatedAt = new Date();
        await Progress.updateOne({ userId: req.user._id }, { $set: update }, { upsert: true });
        res.json({ success: true, savedAt: +update.updatedAt });
    } catch (err) {
        console.error('Progress PUT error:', err.name);
        res.status(500).json({ error: 'Failed to save progress' });
    }
});

module.exports = router;
