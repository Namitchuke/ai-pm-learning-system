/**
 * Shape of a learner's saved progress. Shared by the browser and the server
 * (server/routes/progress.js requires this same file), so whatever is imported from a
 * backup or sent to the API is reduced to known fields with known types.
 */
(function (root, factory) {
    if (typeof module === 'object' && module.exports) module.exports = factory();
    else root.LearnerState = factory();
})(typeof self !== 'undefined' ? self : this, function () {
    const TOTAL_WEEKS = 24;
    const DAY = 864e5;
    const MAX_KEYS = 3000;

    const isObj = v => !!v && typeof v === 'object' && !Array.isArray(v);
    const okKey = k => k.length > 0 && k.length <= 200 && !k.startsWith('$') && !['__proto__', 'constructor', 'prototype'].includes(k);
    const count = v => { const n = Math.floor(Number(v)); return Number.isFinite(n) && n > 0 ? Math.min(n, 100000) : 0; };

    function defaults() {
        return {
            startDate: '', weekOffset: 0, learned: {},
            items: {}, artifacts: {}, quizAnswers: {}, skillLevels: {}, skillQuizAnswers: {},
            weeklyMetrics: {}, overallMetrics: { cases: 0, apps: 0, mocks: 0 },
            decisionLogs: [], expanded: {}, casesCompleted: {}, mocksDone: {},
            casesState: { co: 'All', cat: 'All', lv: 'All', status: 'All' },
            mockInterviewsState: { co: 'All', cat: 'All', lv: 'All', role: 'All', status: 'All' },
            prefs: {}
        };
    }

    // { key: true } maps; false entries carry no information and are dropped
    function flags(v) {
        const out = {};
        if (isObj(v)) for (const k of Object.keys(v).slice(0, MAX_KEYS)) if (okKey(k) && v[k] === true) out[k] = true;
        return out;
    }
    // { question: chosen option index }
    function answers(v) {
        const out = {};
        if (isObj(v)) for (const k of Object.keys(v).slice(0, MAX_KEYS)) {
            if (okKey(k) && Number.isInteger(v[k]) && v[k] >= 0 && v[k] <= 20) out[k] = v[k];
        }
        return out;
    }
    function filters(v, base) {
        const out = { ...base };
        if (isObj(v)) for (const k of Object.keys(base)) if (typeof v[k] === 'string' && v[k].length <= 80) out[k] = v[k];
        return out;
    }

    const CLEANERS = {
        startDate: v => (typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v) && !isNaN(Date.parse(v)) ? v : ''),
        weekOffset: v => (Number.isInteger(v) && Math.abs(v) <= 1000 ? v : 0),
        learned: flags, items: flags, artifacts: flags, skillLevels: flags, casesCompleted: flags, mocksDone: flags, expanded: flags,
        quizAnswers: answers, skillQuizAnswers: answers,
        weeklyMetrics: v => {
            const out = {};
            if (isObj(v)) for (const wk of Object.keys(v)) {
                if (!/^w\d{1,2}$/.test(wk) || !isObj(v[wk])) continue;
                out[wk] = { cases: count(v[wk].cases), reading: count(v[wk].reading), mocks: count(v[wk].mocks) };
            }
            return out;
        },
        overallMetrics: v => ({ cases: count(isObj(v) && v.cases), apps: count(isObj(v) && v.apps), mocks: count(isObj(v) && v.mocks) }),
        decisionLogs: v => (Array.isArray(v) ? v.filter(isObj).slice(-500).map(l => ({
            cat: ['Technical', 'Strategy', 'Trade-off'].includes(l.cat) ? l.cat : 'Technical',
            text: String(l.text || '').slice(0, 4000),
            time: String(l.time || '').slice(0, 60)
        })) : []),
        casesState: v => filters(v, defaults().casesState),
        mockInterviewsState: v => filters(v, defaults().mockInterviewsState),
        prefs: v => {
            const out = {};
            if (isObj(v)) for (const k of ['onboarded', 'tourDone', 'startHidden', 'guideSeen', 'tipsOpen']) if (v[k] === true) out[k] = true;
            return out;
        }
    };

    /** Full, safe state from anything (server document, backup file, local copy). */
    function clean(raw) {
        const out = defaults();
        if (isObj(raw)) for (const k of Object.keys(CLEANERS)) if (raw[k] !== undefined && raw[k] !== null) out[k] = CLEANERS[k](raw[k]);
        return out;
    }
    /** Only the known fields present in raw, cleaned. Used for updates. */
    function pick(raw) {
        const out = {};
        if (isObj(raw)) for (const k of Object.keys(CLEANERS)) if (raw[k] !== undefined && raw[k] !== null) out[k] = CLEANERS[k](raw[k]);
        return out;
    }

    // Dates are calendar days in the learner's own time zone, never UTC timestamps
    function toDay(s) { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); }
    function dayString(d) { return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; }
    function daysSince(startDate, now) {
        const today = now || new Date();
        return Math.round((new Date(today.getFullYear(), today.getMonth(), today.getDate()) - toDay(startDate)) / DAY);
    }
    const clampWeek = w => Math.max(1, Math.min(TOTAL_WEEKS, w));

    /** 1-24, or 0 when no start date is set. */
    function currentWeek(state, now) {
        if (!state.startDate) return 0;
        return clampWeek(Math.floor(daysSince(state.startDate, now) / 7) + 1 + (state.weekOffset || 0));
    }
    /** Offset that makes `week` the current week today. */
    function offsetFor(state, week, now) {
        return week - (Math.floor(daysSince(state.startDate, now) / 7) + 1);
    }

    // Keys used since the first release; changing them would lose people's ticks
    // A reworded question keeps its first wording in `was`, so ticks stay with it
    const mockKey = m => 'mock_' + String(m.was || m.q).substring(0, 40).replace(/[^a-zA-Z0-9]/g, '_');
    const caseKey = c => 'case_' + (c.was || c.title);
    const itemKey = (p, w, i) => `p${p}w${w}i${i}`;
    const quizKey = (p, w, i) => `q${p}${w}${i}`;

    return { TOTAL_WEEKS, defaults, clean, pick, currentWeek, offsetFor, daysSince, dayString, clampWeek, mockKey, caseKey, itemKey, quizKey };
});
