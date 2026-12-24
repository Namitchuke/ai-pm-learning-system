/**
 * Runs once each time the server connects to MongoDB, so content changes in the repo
 * reach the live database without a manual `npm run seed`.
 *
 * Safe by design:
 * - Never touches users or progress.
 * - Interviews and cases: the repo's wording replaces the stored one, except where someone
 *   saved the item in the admin page (`editedAt`). Those are left exactly as they are.
 * - An item is found by its question or title, or by its first wording (`was`) if it was reworded.
 * - An item an admin deleted is not added again.
 * - Weeks and skill checks have no editor, so they always follow the repo.
 * - If a collection is empty (fresh database) it is populated from data.js.
 * Nothing is written when nothing changed, so browsers can keep their copy.
 * Set CONTENT_SYNC=off to disable.
 */
const { isDeepStrictEqual } = require('util');
const Phase = require('../models/Phase');
const SkillQuiz = require('../models/SkillQuiz');
const MockInterview = require('../models/MockInterview');
const CaseStudy = require('../models/CaseStudy');
const { loadDataFile, loadAnswers } = require('./loadData');

// Questions removed from data.js that may still exist in older databases
const REMOVED_MOCK_QUESTIONS = ['Design an Airbnb experience for digital nomads.'];

const plain = v => JSON.parse(JSON.stringify(v, (k, x) => (k === '_id' ? undefined : x)));

/** Brings stored questions up to date with the repo. Returns how many changed. */
async function updateItems(Model, keyField, items) {
    const docs = await Model.find().lean();
    const now = new Map(docs.map(d => [d[keyField], d]));
    const first = new Map(docs.filter(d => d.was).map(d => [d.was, d]));
    const writes = [];
    for (const item of items) {
        const old = item.was || item[keyField];
        const doc = now.get(item[keyField]) || now.get(old) || first.get(old);
        if (!doc || doc.editedAt) continue;
        const changed = Object.fromEntries(Object.entries(item).filter(([k, v]) => doc[k] !== v));
        // The filter checks again, in case an admin saves this item at the same moment
        if (Object.keys(changed).length) writes.push({ updateOne: { filter: { _id: doc._id, editedAt: { $exists: false } }, update: { $set: changed } } });
    }
    return writes.length ? (await Model.bulkWrite(writes)).modifiedCount : 0;
}

async function syncContent() {
    if (process.env.CONTENT_SYNC === 'off') return;
    const started = Date.now();
    const data = loadDataFile();
    const answers = loadAnswers();
    const interviews = data.MOCK_INTERVIEWS.map(m => ({ ...m, ...answers.mock[m.q] }));
    const cases = data.MOCK_CASES.map(c => ({ ...c, ...answers.cases[c.title] }));
    const phases = data.PHASES.map((p, i) => ({ name: p.name, weeks: p.weeks.map((w, wi) => ({ ...w, guide: answers.weekGuides[`${i}-${wi}`] })) }));
    const summary = {};

    // Skill checks
    summary.quizzesUpdated = 0;
    for (const s of [...data.CORE_SKILLS, ...data.AI_SKILLS]) {
        const levels = data.SKILL_QUIZZES[s.id];
        const doc = levels && await SkillQuiz.findOne({ skillId: s.id }).lean();
        if (!levels || (doc && doc.skillName === s.name && isDeepStrictEqual(doc.levels, plain(levels)))) continue;
        await SkillQuiz.updateOne({ skillId: s.id }, { $set: { skillName: s.name, levels } }, { upsert: true });
        summary.quizzesUpdated++;
    }

    // Weeks
    summary.phasesUpdated = 0;
    for (let i = 0; i < phases.length; i++) {
        const doc = await Phase.findOne({ phaseIndex: i }).lean();
        if (doc && isDeepStrictEqual(plain({ name: doc.name, weeks: doc.weeks }), plain(phases[i]))) continue;
        await Phase.updateOne({ phaseIndex: i }, { $set: phases[i] }, { upsert: true });
        summary.phasesUpdated++;
    }

    // Interviews and cases
    summary.interviewsRemoved = (await MockInterview.deleteMany({ q: { $in: REMOVED_MOCK_QUESTIONS } })).deletedCount;
    if (await MockInterview.countDocuments()) summary.interviewsUpdated = await updateItems(MockInterview, 'q', interviews);
    else summary.interviewsCreated = (await MockInterview.insertMany(interviews)).length;
    if (await CaseStudy.countDocuments()) summary.casesUpdated = await updateItems(CaseStudy, 'title', cases);
    else summary.casesCreated = (await CaseStudy.insertMany(cases)).length;

    require('./cache').clear();
    console.log(`Content sync done in ${Date.now() - started}ms:`, JSON.stringify(summary));
}

module.exports = { syncContent };
