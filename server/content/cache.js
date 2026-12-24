/**
 * The whole curriculum as one ready-made JSON string, kept in memory. It is the same for
 * everyone and changes only through the startup sync or the admin editor, which call clear().
 * `version` changes with the text, so browsers can keep their copy until it does.
 */
const crypto = require('crypto');
const Phase = require('../models/Phase');
const SkillQuiz = require('../models/SkillQuiz');
const MockInterview = require('../models/MockInterview');
const CaseStudy = require('../models/CaseStudy');

const MAX_AGE = 10 * 60 * 1000; // in case the database is changed by a script
let entry = null, loadedAt = 0;

async function build() {
    const hide = '-__v -editedAt';
    const [phases, quizzes, interviews, cases] = await Promise.all([
        Phase.find().select('-__v').sort({ phaseIndex: 1 }).lean(), SkillQuiz.find().lean(),
        MockInterview.find().select(hide).lean(), CaseStudy.find().select(hide).lean()
    ]);
    const json = JSON.stringify({ phases, quizzes: Object.fromEntries(quizzes.map(q => [q.skillId, q.levels])), interviews, cases });
    return { json, version: crypto.createHash('sha256').update(json).digest('hex').slice(0, 16) };
}

/** Resolves to { json, version }. Requests that arrive together share one load. */
function get() {
    if (!entry || Date.now() - loadedAt > MAX_AGE) {
        loadedAt = Date.now();
        const mine = entry = build();
        mine.catch(() => { if (entry === mine) entry = null; }); // try again next time
    }
    return entry;
}
const clear = () => { entry = null; };

module.exports = { get, clear };
