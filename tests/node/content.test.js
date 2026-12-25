/** Checks the curriculum itself: client/data.js and server/content/answers.json. No database needed. */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { loadDataFile, loadAnswers } = require('../../server/content/loadData');
const L = require('../../client/js/state.js');

const d = loadDataFile(), a = loadAnswers();
const weeks = d.PHASES.flatMap((p, i) => p.weeks.map((w, j) => ({ ...w, key: `${i}-${j}` })));
const everything = JSON.stringify([d, a]);

test('24 weeks, each with tasks, links, a study guide and a fair quiz', () => {
    assert.equal(weeks.length, L.TOTAL_WEEKS);
    for (const w of weeks) {
        assert.ok(w.items.length >= 3 && w.items.every(t => t.text && t.detail && t.done_when), `tasks ${w.key}`);
        assert.ok(w.resources.length >= 2, `links ${w.key}`);
        const g = a.weekGuides[w.key]; assert.ok(g && g.intro && g.keyIdeas.length && g.doneWhen, `guide ${w.key}`);
        assert.ok(w.quiz.length >= 3, `quiz ${w.key}`);
        for (const q of w.quiz) {
            assert.equal(new Set(q.options).size, 4, q.q); assert.ok(q.options[q.answer] && q.why, q.q);
        }
    }
});
test('every question and case has a hint and a model answer, and no answer is left over', () => {
    assert.deepEqual(Object.keys(a.mock).sort(), d.MOCK_INTERVIEWS.map(m => m.q).sort());
    assert.deepEqual(Object.keys(a.cases).sort(), d.MOCK_CASES.map(c => c.title).sort());
    for (const x of [...Object.values(a.mock), ...Object.values(a.cases)]) assert.ok(x.hint && x.solution);
});
test('ticks: every question has its own key, also after rewording', () => {
    for (const [list, key] of [[d.MOCK_INTERVIEWS, L.mockKey], [d.MOCK_CASES, L.caseKey]]) assert.equal(new Set(list.map(key)).size, list.length);
    assert.equal(L.mockKey({ q: 'New words', was: 'Old words' }), L.mockKey({ q: 'Old words' }));
});
test('the practice plan names real question types and skill checks', () => {
    assert.equal(d.WEEK_PRACTICE.length, L.TOTAL_WEEKS);
    for (const p of d.WEEK_PRACTICE) {
        assert.ok(d.MOCK_INTERVIEWS.some(m => m.cat === p.mock), p.mock); assert.ok(d.MOCK_CASES.some(c => c.cat === p.case), p.case);
        assert.ok(d.SKILL_QUIZZES[p.skill][p.level], p.skill);
    }
});
test('links are https and nothing names a model version or price that will go out of date', () => {
    for (const w of weeks) for (const r of w.resources) assert.match(r.url, /^https:\/\/[^\s]+$/, r.title);
    assert.doesNotMatch(everything, /GPT-\d|Claude \d|Llama \d|Gemini \d|Dunzo|Uber Pass|—/);
});
test('the sign-in page states the real number of questions and the real phases', () => {
    const page = fs.readFileSync(path.join(__dirname, '../../client/index.html'), 'utf8');
    assert.ok(page.includes(`${d.MOCK_INTERVIEWS.length} interview questions and ${d.MOCK_CASES.length} case studies`));
    for (const p of d.PHASES) assert.ok(page.includes(`<td>${p.name}</td>`), p.name);
});
