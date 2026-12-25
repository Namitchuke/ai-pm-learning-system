/** Learner app. Views are drawn from `S` (saved progress) and the curriculum in data.js. */
(function () {
    const { esc, safeUrl, $, api, apiPatient, confirmDialog } = window.UI;
    const L = window.LearnerState;
    const VIEWS = ['week', 'interviews', 'cases', 'skills', 'progress', 'library'];
    const LEVEL_NAMES = { 1: 'Basics', 2: 'Applied', 3: 'Advanced' };

    let S = L.defaults();
    let me = null;
    let view = 'week';
    let shownWeek = 1;              // the week on screen; the plan's own week is nowWeek()
    let openSkill = null;           // { id, lv } of the skill check on screen
    const opened = new Set();       // expanded questions and answers, for this visit only
    const PAGE = 20;
    const limit = { interviews: PAGE, cases: PAGE };
    const search = { interviews: '', cases: '' };
    let showFilters = false;        // phones hide the filters until asked
    let target = null;              // element to show once the next view is drawn

    // ---------- Saving ----------
    // Only fields that changed are sent, so a second device does not overwrite the rest.
    const UNSAVED = 'aipm_unsaved';
    let saved = {}, savedAt = 0, timer = null, sending = false;
    const snapshot = () => Object.fromEntries(Object.keys(S).map(k => [k, JSON.stringify(S[k])]));
    function changes() {
        const now = snapshot(), out = {};
        for (const k of Object.keys(now)) if (now[k] !== saved[k]) out[k] = S[k];
        return out;
    }
    function status(text, bad) { const el = $('saveStatus'); el.textContent = text; el.classList.toggle('bad', !!bad); }
    function save() {
        // Kept on this device only until the server has it
        try { localStorage.setItem(UNSAVED, JSON.stringify({ uid: me.id, base: savedAt, state: changes() })); } catch (e) { }
        status('Saving');
        clearTimeout(timer);
        timer = setTimeout(flush, 500);
    }
    async function flush(leaving) {
        const body = changes();
        if (!Object.keys(body).length || (sending && !leaving)) return;
        sending = true;
        const sent = snapshot();
        const r = await api('/api/progress', { method: 'PUT', body, keepalive: !!leaving });
        sending = false;
        clearTimeout(timer);
        if (r.ok) {
            saved = sent; savedAt = r.data.savedAt;
            if (Object.keys(changes()).length) { timer = setTimeout(flush, 500); return; }
            try { localStorage.removeItem(UNSAVED); } catch (e) { }
            status('Saved');
        } else if (r.status === 401) {
            status('Not saved', true);
            location.replace('/?error=signed_out');
        } else if (r.status === 400 || r.status === 413) {
            // Sending the same thing again cannot work. The next change tries once more.
            status('Not saved. Download a backup from the menu, then reload the page', true);
        } else {
            status('Not saved yet. Trying again', true);
            timer = setTimeout(flush, 8000);
        }
    }
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && me) flush(true); });

    // ---------- Numbers ----------
    const count = m => Object.values(m).filter(Boolean).length;
    const pct = (n, of) => (of ? Math.round(n / of * 100) : 0);
    const nowWeek = () => L.currentWeek(S) || 1;
    const at = w => ({ p: Math.floor((w - 1) / 4), w: (w - 1) % 4 });
    const weekOf = w => { const i = at(w); return PHASES[i.p] && PHASES[i.p].weeks[i.w]; };
    function weekTasks(w) {
        const i = at(w), items = weekOf(w).items;
        return { done: items.filter((_, n) => S.items[L.itemKey(i.p, i.w, n)]).length, all: items.length };
    }
    const allWeeks = () => Array.from({ length: L.TOTAL_WEEKS }, (_, i) => i + 1).filter(weekOf);
    function overall() {
        let done = 0, all = 0;
        for (const w of allWeeks()) { const t = weekTasks(w); done += t.done; all += t.all; }
        return { done, all, pct: pct(done, all) };
    }
    function phasePct(p) {
        let done = 0, all = 0;
        for (let w = p * 4 + 1; w <= p * 4 + 4; w++) if (weekOf(w)) { const t = weekTasks(w); done += t.done; all += t.all; }
        return pct(done, all);
    }
    const SKILLS = () => [...CORE_SKILLS, ...AI_SKILLS];
    const levelsOf = id => Object.keys(SKILL_QUIZZES[id] || {}).map(Number).sort();
    const levelKey = (id, lv) => `s2_${id}_${lv}`;     // "s2": the questions were rewritten, so old passes do not carry over
    const skillPct = () => {
        const all = SKILLS().flatMap(s => levelsOf(s.id).map(lv => levelKey(s.id, lv)));
        return pct(all.filter(k => S.skillLevels[k]).length, all.length);
    };
    function quizAverage() {
        let right = 0, answered = 0;
        for (const w of allWeeks()) {
            const i = at(w);
            (weekOf(w).quiz || []).forEach((q, n) => {
                const a = S.quizAnswers[L.quizKey(i.p, i.w, n)];
                if (a !== undefined) { answered++; if (a === q.answer) right++; }
            });
        }
        return answered ? pct(right, answered) : null;
    }
    function readiness() {
        const parts = [
            ['Weekly tasks', overall().pct, .30], ['Skill checks', skillPct(), .25],
            ['Portfolio', pct(count(S.artifacts), ARTIFACTS.length), .15],
            ['Case studies', Math.min(100, pct(S.overallMetrics.cases, 30)), .15],
            ['Interview questions', Math.min(100, pct(S.overallMetrics.mocks, 30)), .15]
        ];
        return { parts, score: Math.round(parts.reduce((n, [, v, k]) => n + v * k, 0)) };
    }

    // ---------- Building blocks ----------
    /** A heading with a "?" that opens its explanation right below. */
    function heading(tag, text, tip, extra = '') {
        const t = TIPS[tip], open = S.prefs.tipsOpen === true;
        return `<div class="head"><${tag}>${esc(text)}</${tag}>${t ? `<button type="button" class="tip-btn" data-act="tip" data-id="${tip}" aria-expanded="${open}" aria-controls="tip-${tip}" aria-label="About ${esc(t.title)}">?</button>` : ''}${extra}</div>
            ${t ? `<div class="tip" id="tip-${tip}"${open ? '' : ' hidden'}>${tipBody(t)}</div>` : ''}`;
    }
    const tipBody = t => `<p>${esc(t.body)}</p>${t.list.length ? `<ul>${t.list.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}`;
    const bar = (value, label) => `<progress max="100" value="${Number(value)}" aria-label="${esc(label)}"></progress>`;
    function links(list) {
        const rows = (list || []).filter(r => safeUrl(r.url)).map(r => {
            const host = new URL(r.url).hostname.replace(/^www\./, '');
            return `<li><a href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">${esc(r.title)}</a> <span class="host">${esc(host)}</span></li>`;
        });
        return rows.length ? `<ul class="links">${rows.join('')}</ul>` : '';
    }
    function guide(g) {
        if (!g || !g.intro) return '';
        return `<p>${esc(g.intro)}</p><ul class="ideas">${(g.keyIdeas || []).map(k => `<li>${esc(k)}</li>`).join('')}</ul>
            ${g.doneWhen ? `<p class="done-when"><b>By the end of the week:</b> ${esc(g.doneWhen)}</p>` : ''}`;
    }
    /** A fold with the meaning of every glossary term that comes up in these texts. */
    const TERMS = GLOSSARY.map(([term, meaning, find]) => {
        const words = find || term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + 's?';
        return { term, meaning, find: new RegExp(`(^|[^A-Za-z0-9])(${words})(?![A-Za-z0-9])`, /^[A-Z]{2,}/.test(term) ? '' : 'i') };
    });
    function wordsUsed(...texts) {
        const all = texts.flat().filter(Boolean).join('\n'), found = TERMS.filter(t => t.find.test(all));
        return found.length ? `<details class="extra words"><summary>Words explained (${found.length})</summary><dl class="glossary">${found.map(t => `<div><dt>${esc(t.term)}</dt><dd>${esc(t.meaning)}</dd></div>`).join('')}</dl></details>` : '';
    }
    /** Same order every time for a question, but not always the author's order. */
    function shuffled(n, seed) {
        let h = 2166136261;
        for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
        const order = Array.from({ length: n }, (_, i) => i);
        for (let i = n - 1; i > 0; i--) {
            h = Math.imul(h ^ (h >>> 15), 2246822507) + i | 0;
            const j = (h >>> 0) % (i + 1);
            [order[i], order[j]] = [order[j], order[i]];
        }
        return order;
    }
    /** One multiple-choice question. Locked once answered; the right answer is then marked. */
    function question(q, n, key, chosen, act) {
        const done = chosen !== undefined;
        return `<fieldset class="mcq" id="f-${key}" tabindex="-1"><legend>${n + 1}. ${esc(q.q)}</legend>
            ${shuffled(q.options.length, key + q.q).map(i => {
            const right = done && i === q.answer, wrong = done && i === chosen && i !== q.answer;
            return `<button type="button" id="${key}-${i}" class="opt${right ? ' right' : ''}${wrong ? ' wrong' : ''}" data-act="${act}" data-key="${key}" data-i="${i}"${done ? ' disabled' : ''}>${esc(q.options[i])}${right ? '<span class="mark">Right answer</span>' : ''}${wrong ? '<span class="mark">Your answer</span>' : ''}</button>`;
        }).join('')}
            ${done && q.why ? `<p class="why">${esc(q.why)}</p>` : ''}</fieldset>`;
    }
    /** "1. One. 2. Two." on a single line becomes one line for each number. */
    function numbered(line) {
        const out = [];
        for (let n = 2, i; line.startsWith(`${n - 1}. `) && (i = line.indexOf(` ${n}. `)) > 0; n++) { out.push(line.slice(0, i)); line = line.slice(i + 1); }
        return [...out, line];
    }
    /** "1. Users: ..." lines become a numbered list with the label in bold. */
    function answerText(text) {
        const out = []; let list = [];
        const close = () => { if (list.length) out.push(`<ol>${list.join('')}</ol>`); list = []; };
        for (const line of String(text).split('\n').flatMap(numbered).map(x => x.trim()).filter(Boolean)) {
            const m = line.match(/^\d+\.\s+(.*)$/);
            if (!m) { close(); out.push(`<p>${esc(line)}</p>`); continue; }
            const l = m[1].match(/^([^:.]{2,45}):\s+(.*)$/);
            list.push(`<li>${l ? `<b>${esc(l[1])}:</b> ${esc(l[2])}` : esc(m[1])}</li>`);
        }
        close();
        return out.join('');
    }

    // ---------- This week ----------
    /** Two interview questions and one case for each week, picked once. No question comes up twice. */
    let plan = null;
    function picks(w) {
        if (!plan) {
            const used = new Set(), levels = ['Easy', 'Medium', 'Hard'];
            const take = (id, cat, week, n) => {
                const want = week <= 8 ? 0 : week <= 16 ? 1 : 2, b = BANKS[id];
                const far = m => Math.abs(rank(levels, m.level) - want) + (m.cat === cat ? 0 : 10);
                return b.items().filter(m => !used.has(b.key(m))).sort((x, y) => far(x) - far(y)).slice(0, n)
                    .map(m => { used.add(b.key(m)); return { id, m, key: b.key(m) }; });
            };
            plan = WEEK_PRACTICE.map((p, i) => [...take('interviews', p.mock, i + 1, 2), ...take('cases', p.case, i + 1, 1)]);
        }
        return plan[w - 1] || [];
    }
    const pickDone = x => !!BANKS[x.id].done()[x.key];
    const pickRow = x => `<li class="${pickDone(x) ? 'done' : ''}"><button type="button" class="pick" data-act="openItem" data-bank="${x.id}" data-key="${esc(x.key)}">
        <span class="pick-title">${esc(BANKS[x.id].title(x.m))}</span><span class="meta">${x.id === 'cases' ? 'Case study' : 'Interview question'}, ${esc(x.m.cat)}, ${esc(x.m.level)}</span></button><span class="state">${pickDone(x) ? 'Done' : ''}</span></li>`;

    /** Where someone is in a week. Starting the tasks or the quiz counts as having read the guide. */
    function progressOf(w) {
        const i = at(w), quiz = weekOf(w).quiz || [], t = weekTasks(w), p = picks(w);
        const answered = quiz.filter((_, n) => S.quizAnswers[L.quizKey(i.p, i.w, n)] !== undefined).length;
        return [
            { id: 'stepLearn', name: 'Learn', done: S.learned['w' + w] || t.done || answered ? 1 : 0, all: 1 },
            { id: 'stepDo', name: 'Do', done: t.done, all: t.all },
            { id: 'stepCheck', name: 'Check', done: answered, all: quiz.length },
            { id: 'stepPractise', name: 'Practise', done: p.filter(pickDone).length, all: p.length }
        ].filter(x => x.all);
    }
    function nextUp(w) {
        const i = at(w), next = progressOf(w).find(x => x.done < x.all);
        const button = (text, attrs) => `<button type="button" class="btn primary" id="nextBtn" ${attrs}>${text}</button>`;
        if (!next) return w < L.TOTAL_WEEKS ? [`You have finished week ${w}`, button(`Go to week ${w + 1}`, `data-act="week" data-w="${w + 1}"`)] : ['You have finished the plan', button('See your progress', 'data-act="go" data-to="progress"')];
        if (next.id === 'stepLearn') return ['Read this week\'s study guide', button('Start reading', 'data-act="jump" data-to="stepLearn"')];
        if (next.id === 'stepDo') {
            const n = weekOf(w).items.findIndex((_, k) => !S.items[L.itemKey(i.p, i.w, k)]);
            return [weekOf(w).items[n].text, button('Go to this task', `data-act="jump" data-to="task-${n}"`)];
        }
        if (next.id === 'stepCheck') return [next.done ? 'Finish the quiz' : 'Take the quiz', button('Go to the quiz', 'data-act="jump" data-to="stepCheck"')];
        const x = picks(w).find(y => !pickDone(y));
        return [`Practise: ${BANKS[x.id].title(x.m)}`, button(x.id === 'cases' ? 'Open the case' : 'Open the question', `data-act="openItem" data-bank="${x.id}" data-key="${esc(x.key)}"`)];
    }
    function nextCard(w) {
        const [text, button] = nextUp(w), steps = progressOf(w), cur = steps.findIndex(x => x.done < x.all);
        return `<section class="next" id="nextCard"><div class="next-row"><div><h2 class="note">Your next step</h2><p class="next-text"><span>${esc(text)}</span></p></div>${button}</div>
            <ol class="stepper">${steps.map((x, n) => `<li class="${x.done >= x.all ? 'done' : n === cur ? 'cur' : ''}"><button type="button" data-act="jump" data-to="${x.id}"><b>${n + 1}. ${x.name}</b>
                <span>${x.id === 'stepLearn' ? (x.done ? 'Read' : 'Not read yet') : `${x.done} of ${x.all} done`}</span></button></li>`).join('')}</ol></section>`;
    }

    function viewWeek() {
        const w = shownWeek, now = nowWeek(), i = at(w), week = weekOf(w);
        const key = n => L.itemKey(i.p, i.w, n);
        const quiz = week.quiz || [], qk = n => L.quizKey(i.p, i.w, n);
        const answered = quiz.filter((_, n) => S.quizAnswers[qk(n)] !== undefined).length;
        const right = quiz.filter((q, n) => S.quizAnswers[qk(n)] === q.answer).length;
        const early = S.startDate && L.daysSince(S.startDate) < 0;
        const read = progressOf(w)[0].done, first = (week.resources || []).slice(0, 3), more = (week.resources || []).slice(3);
        const check = WEEK_PRACTICE[w - 1], skill = SKILLS().find(s => s.id === check.skill);

        return `<div class="week-top">
            <div><p class="crumb">Phase ${i.p + 1} of ${PHASES.length}: ${esc(PHASES[i.p].name)}</p>${heading('h1', `Week ${w}: ${week.focus}`, 'plan')}</div>
            <div class="week-nav"><button type="button" class="btn" id="prevWeek" data-act="week" data-w="${w - 1}"${w === 1 ? ' disabled' : ''}>Previous</button>
                <label class="sr" for="weekPick">Go to week</label>
                <select id="weekPick" data-change="week">${allWeeks().map(n => `<option value="${n}"${n === w ? ' selected' : ''}>Week ${n}${n === now ? ' (now)' : ''}</option>`).join('')}</select>
                <button type="button" class="btn" id="nextWeek" data-act="week" data-w="${w + 1}"${w === L.TOTAL_WEEKS ? ' disabled' : ''}>Next</button></div>
        </div>
        ${w !== now ? `<div class="notice"><p>You are looking at week ${w}. Your plan is on week ${now}.</p><div><button type="button" class="btn" data-act="week" data-w="${now}">Back to week ${now}</button> <button type="button" class="btn" data-act="setNow" data-w="${w}">Make this my current week</button></div></div>` : ''}
        ${early ? `<div class="notice"><p>Your plan starts on ${esc(window.UI.fmtDate(S.startDate + 'T00:00'))}. You can look around or start early.</p></div>` : ''}
        ${nextCard(w)}

        <section class="step" id="stepLearn"><div class="num" aria-hidden="true">1</div><div class="step-body">
            ${heading('h2', 'Learn', 'learn')}
            ${guide(week.guide)}
            ${first.length ? `<h3>Start with these</h3>${links(first)}` : ''}
            ${more.length ? `<details class="extra"><summary>If you have more time (${more.length})</summary>${links(more)}</details>` : ''}
            ${week.guide ? wordsUsed(week.guide.intro, week.guide.keyIdeas, week.guide.doneWhen) : ''}
            <div class="step-end">${read ? '<p class="state">You have read this</p>' : `<button type="button" class="btn" id="readBtn" data-act="learned" data-w="${w}">I have read this</button>`}</div>
        </div></section>

        <section class="step" id="stepDo"><div class="num" aria-hidden="true">2</div><div class="step-body">
            ${heading('h2', 'Do', 'tasks')}
            <p>Tick each task when it is finished.</p>
            <ul class="tasks">${week.items.map((it, n) => {
            const done = !!S.items[key(n)];
            return `<li class="${done ? 'done' : ''}" id="task-${n}"><input type="checkbox" id="t-${key(n)}" data-change="task" data-key="${key(n)}"${done ? ' checked' : ''}>
                <div><label for="t-${key(n)}">${esc(it.text)}</label>${done ? '' : `<p>${esc(it.detail)}</p><p class="done-when"><b>Done when:</b> ${esc(it.done_when)}</p>`}</div></li>`;
        }).join('')}</ul>
            ${wordsUsed(week.items.flatMap(it => [it.text, it.detail, it.done_when]))}
        </div></section>

        ${quiz.length ? `<section class="step" id="stepCheck"><div class="num" aria-hidden="true">3</div><div class="step-body">
            ${heading('h2', 'Check', 'quiz')}
            ${quiz.map((q, n) => question(q, n, qk(n), S.quizAnswers[qk(n)], 'quiz')).join('')}
            ${answered ? `<div class="result"><p>${answered < quiz.length ? `${right} right so far, ${quiz.length - answered} to go.` : `You got ${right} of ${quiz.length}. ${right === quiz.length ? 'All correct.' : 'Go back to the study guide for the ones you missed.'}`}</p>
                <button type="button" class="btn" data-act="quizReset">Clear answers</button></div>` : ''}
        </div></section>` : ''}

        <section class="step" id="stepPractise"><div class="num" aria-hidden="true">${quiz.length ? 4 : 3}</div><div class="step-body">
            ${heading('h2', 'Practise', 'log')}
            <p>Two interview questions and one case that fit this week. Each one has a hint and a model answer.</p>
            <ul class="picks">${picks(w).map(pickRow).join('')}</ul>
            <p>Want more? See all <a href="#interviews">interview questions</a> and <a href="#cases">cases</a>${skill ? `, or take the skill check <button type="button" class="link" data-act="openSkill" data-id="${skill.id}" data-lv="${check.level}">${esc(skill.name)}, ${LEVEL_NAMES[check.level]}</button>` : ''}.</p>
            <h3>Your practice this week</h3>
            <p class="note">Questions and cases are counted when you tick them. Use + for practice you did somewhere else.</p>
            <ul class="counters">${WEEKLY_METRICS.map(m => counter(`wk-${m.key}`, m.label, weekly(w, m.key), 'weekly', m.key, `Goal: ${m.target} a week`)).join('')}</ul>
        </div></section>`;
    }
    const weekly = (w, k) => ((S.weeklyMetrics['w' + w] || {})[k]) || 0;
    const counter = (id, label, value, act, key, note) => `<li><span class="c-label">${esc(label)}</span>
        <span class="c-row"><button type="button" class="btn sq" id="${id}-m" data-act="${act}" data-key="${key}" data-d="-1" aria-label="One less: ${esc(label)}"${value ? '' : ' disabled'}>&minus;</button>
        <b>${Number(value)}</b><button type="button" class="btn sq" id="${id}-p" data-act="${act}" data-key="${key}" data-d="1" aria-label="One more: ${esc(label)}">+</button></span>
        ${note ? `<span class="note">${esc(note)}</span>` : ''}</li>`;

    // ---------- Interviews and cases ----------
    const BANKS = {
        interviews: {
            id: 'interviews', items: () => MOCK_INTERVIEWS, filters: () => S.mockInterviewsState, done: () => S.mocksDone, metric: 'mocks',
            key: L.mockKey, title: m => m.q, selects: [['co', 'Company'], ['cat', 'Type'], ['role', 'Role']], tip: 'interviews',
            name: 'Interview questions', one: 'question', verb: 'practised', meta: m => [m.co, m.cat, m.role]
        },
        cases: {
            id: 'cases', items: () => MOCK_CASES, filters: () => S.casesState, done: () => S.casesCompleted, metric: 'cases',
            key: L.caseKey, title: c => c.title, body: c => c.desc, selects: [['co', 'Company'], ['cat', 'Type']], tip: 'cases',
            name: 'Case studies', one: 'case', verb: 'solved', meta: c => [c.co, c.cat]
        }
    };
    const ROLES = ['APM', 'Product Analytics', 'PM', 'Senior PM', 'Director'];
    const rank = (list, v) => { const i = list.indexOf(v); return i < 0 ? 99 : i; };
    function matching(b) {
        const f = b.filters(), done = b.done(), words = search[b.id].toLowerCase().split(/\s+/).filter(Boolean);
        const found = m => { const text = [b.title(m), b.body && b.body(m), m.co, m.cat, m.role].join(' ').toLowerCase(); return words.every(x => text.includes(x)); };
        return b.items().filter(m => found(m) && (f.co === 'All' || m.co === f.co) && (f.cat === 'All' || m.cat === f.cat) && (f.lv === 'All' || m.level === f.lv)
            && (!f.role || f.role === 'All' || m.role === f.role)
            && (f.status === 'All' || (f.status === 'Done') === !!done[b.key(m)]))
            .sort((a, z) => rank(ROLES, a.role) - rank(ROLES, z.role) || rank(['Easy', 'Medium', 'Hard'], a.level) - rank(['Easy', 'Medium', 'Hard'], z.level));
    }
    const filterCount = b => Object.entries(b.filters()).filter(([k, v]) => k !== 'lv' && v !== 'All').length;
    function viewBank(id) {
        const b = BANKS[id], f = b.filters(), doneCount = b.items().filter(m => b.done()[b.key(m)]).length, n = filterCount(b);
        const values = k => ['All', ...new Set(b.items().map(m => m[k]).filter(Boolean))].sort((a, z) => (a === 'All' ? -1 : z === 'All' ? 1 : a.localeCompare(z)));
        return `${heading('h1', b.name, b.tip, `<span class="note push">${doneCount} of ${b.items().length} ${b.verb}</span>`)}
        <div class="filters">
            <label class="find"><span>Search</span><input type="search" id="${id}-search" data-input="search" value="${esc(search[id])}" placeholder="A company or a word" autocomplete="off"></label>
            <div class="seg" role="group" aria-label="Difficulty">${['All', 'Easy', 'Medium', 'Hard'].map(l => `<button type="button" id="${id}-lv-${l}" data-act="level" data-v="${l}" aria-pressed="${f.lv === l}">${l}</button>`).join('')}</div>
            <button type="button" class="btn only-phone" id="filterBtn" data-act="filters" aria-expanded="${showFilters}" aria-controls="selects">Filters${n ? ` (${n})` : ''}</button>
            <div class="selects${showFilters ? ' open' : ''}" id="selects">
            ${b.selects.map(([k, label]) => `<label><span>${label}</span><select id="${id}-${k}" data-change="filter" data-k="${k}">${values(k).map(v => `<option${f[k] === v ? ' selected' : ''}>${esc(v)}</option>`).join('')}</select></label>`).join('')}
            <label><span>Status</span><select id="${id}-status" data-change="filter" data-k="status"><option value="All">All</option><option value="Not Done"${f.status === 'Not Done' ? ' selected' : ''}>To do</option><option value="Done"${f.status === 'Done' ? ' selected' : ''}>Done</option></select></label>
            </div>
        </div>
        ${CATEGORY_NOTES[f.cat] ? `<div class="tip"><p><b>How to answer ${esc(f.cat)} questions.</b> ${esc(CATEGORY_NOTES[f.cat])}</p></div>` : ''}
        <div id="bankList">${bankList(id)}</div>`;
    }
    function bankList(id) {
        const b = BANKS[id], list = matching(b), now = nowWeek();
        const filtered = search[id].trim() || Object.values(b.filters()).some(v => v !== 'All');
        const todo = filtered ? [] : picks(now).filter(x => x.id === id && !pickDone(x));
        return `${todo.length ? `<section class="suggested"><h2>Suggested for week ${now}</h2><ul class="picks">${todo.map(pickRow).join('')}</ul></section>` : ''}
        <div class="list-top"><p role="status">${list.length} ${b.one}${list.length === 1 ? '' : 's'}${filtered ? ' <button type="button" class="link" data-act="clearFilters">Clear search and filters</button>' : ''}</p>
            <button type="button" class="btn" data-act="pick"${list.length ? '' : ' disabled'}>Pick one for me</button></div>
        ${list.length ? `<ul class="bank">${list.slice(0, limit[id]).map(m => bankItem(b, m)).join('')}</ul>` : `<p class="empty">Nothing matches. Try another word or clear the filters.</p>`}
        ${list.length > limit[id] ? `<button type="button" class="btn more" data-act="more">Show ${Math.min(PAGE, list.length - limit[id])} more</button>` : ''}`;
    }
    const safeId = key => key.replace(/[^a-zA-Z0-9_]/g, '_');
    function bankItem(b, m) {
        const key = b.key(m), id = safeId(key), done = !!b.done()[key], isOpen = opened.has(key);
        const helps = [['hint', 'Hint', m.hint], ['flow', 'Approach', m.flow], ['solution', 'Model answer', m.solution]].filter(h => h[2]);
        const video = safeUrl(m.videoUrl);
        return `<li class="${done ? 'done' : ''}${isOpen ? ' open' : ''}" id="q-${id}"><input type="checkbox" id="c-${id}" data-change="bankDone" data-key="${esc(key)}"${done ? ' checked' : ''} aria-label="Done: ${esc(b.title(m))}">
            <div><button type="button" class="q-title" id="o-${id}" data-act="openQ" data-key="${esc(key)}" aria-expanded="${isOpen}"><span>${esc(b.title(m))}</span><span class="cue">${isOpen ? 'Close' : 'Open'}</span></button>
            ${b.body ? `<p>${esc(b.body(m))}</p>` : ''}
            <p class="meta"><span class="lv ${esc(String(m.level).toLowerCase())}">${esc(m.level)}</span> ${b.meta(m).filter(Boolean).map(esc).join(', ')}</p>
            ${isOpen ? `<div class="help">
                <p class="note">Try it yourself first. Then open these one at a time.</p>
                <div class="btns">${helps.map(([k, label], n) => `<button type="button" class="btn" id="h-${id}-${k}" data-act="help" data-key="${esc(key)}" data-k="${k}" aria-expanded="${opened.has(key + k)}">${n + 1}. ${label}</button>`).join('')}
                ${video ? `<a class="btn" href="${esc(video)}" target="_blank" rel="noopener noreferrer">Watch a walkthrough</a>` : ''}</div>
                ${helps.filter(([k]) => opened.has(key + k)).map(([, label, text]) => `<div class="answer"><h3>${label}</h3>${answerText(text)}</div>`).join('')}
                ${wordsUsed(b.title(m), b.body && b.body(m), helps.filter(([k]) => opened.has(key + k)).map(h => h[2]))}
                ${!helps.length && !video ? '<p>There is no written help for this one yet.</p>' : ''}
                <button type="button" class="btn${done ? '' : ' primary'} mark-done" id="d-${id}" data-act="markDone" data-key="${esc(key)}">${done ? 'Mark as not done' : `Mark as ${b.verb}`}</button>
            </div>` : ''}</div></li>`;
    }

    // ---------- Skills ----------
    function viewSkills() {
        const next = nextSkill(), nextName = next && SKILLS().find(s => s.id === next.id).name;
        const group = (title, skills) => `<h2>${title}</h2><ul class="skills">${skills.map(s => {
            const lvs = levelsOf(s.id), on = openSkill && openSkill.id === s.id;
            return `<li id="sk-${s.id}"><div class="sk-row"><div><h3>${esc(s.name)}</h3><p>${esc(SKILL_NOTES[s.id] || '')}</p></div>
                <div class="seg" role="group" aria-label="${esc(s.name)} levels">${lvs.map(lv => { const ok = S.skillLevels[levelKey(s.id, lv)]; return `<button type="button" id="lv-${s.id}-${lv}" data-act="skill" data-id="${s.id}" data-lv="${lv}" aria-pressed="${!!(on && openSkill.lv === lv)}" class="${ok ? 'passed' : ''}">${LEVEL_NAMES[lv] || 'Level ' + lv}${ok ? '<span class="tick" aria-label="passed"></span>' : ''}</button>`; }).join('')}</div></div>
                ${on ? skillQuiz(s, openSkill.lv) : ''}</li>`;
        }).join('')}</ul>`;
        return `${heading('h1', 'Skills', 'skills', `<span class="note push">${SKILLS().reduce((n, s) => n + levelsOf(s.id).filter(lv => S.skillLevels[levelKey(s.id, lv)]).length, 0)} levels passed</span>`)}
            ${next ? `<section class="next"><div class="next-row"><div><h2 class="note">Suggested next</h2><p class="next-text"><span>${esc(nextName)}, ${LEVEL_NAMES[next.lv]}</span></p><p class="note">4 questions, about 3 minutes</p></div><button type="button" class="btn primary" data-act="openSkill" data-id="${next.id}" data-lv="${next.lv}">Start</button></div></section>` : ''}
            ${group('Product skills', CORE_SKILLS)}${group('AI skills', AI_SKILLS)}
            <section>${heading('h2', 'Portfolio', 'portfolio')}<ul class="tasks">${ARTIFACTS.map(a => `<li class="${S.artifacts[a.key] ? 'done' : ''}"><input type="checkbox" id="a-${a.key}" data-change="artifact" data-key="${a.key}"${S.artifacts[a.key] ? ' checked' : ''}><div><label for="a-${a.key}">${esc(a.label)}</label><p>${esc(ARTIFACT_NOTES[a.key] || '')}</p></div></li>`).join('')}</ul></section>
            <section>${heading('h2', 'Warm-up questions', 'warmup')}${INTERVIEW_BANK.map(q => `<details class="fold"><summary>${esc(q.q)} <span class="note">${esc(q.cat)}</span></summary><p>${esc(q.hint)}</p></details>`).join('')}</section>
            <section>${heading('h2', 'Decision log', 'decisions')}
                <form id="logForm" class="log-form"><label><span>Kind</span><select id="logCat"><option>Technical</option><option>Strategy</option><option>Trade-off</option></select></label>
                <label class="grow"><span>What did you decide, and why?</span><textarea id="logText" rows="3" maxlength="4000" required></textarea></label><button class="btn primary">Add to log</button></form>
                ${S.decisionLogs.length ? `<ul class="logs">${S.decisionLogs.map((l, i) => [l, i]).reverse().map(([l, i]) => `<li><p class="meta">${esc(l.cat)}, ${esc(l.time)} <button type="button" class="link" data-act="delLog" data-i="${i}">Delete</button></p><p>${esc(l.text)}</p></li>`).join('')}</ul>` : '<p class="empty">Nothing here yet. Add the first decision from a case study you solved.</p>'}</section>`;
    }
    /** The checks from the weeks so far come first, then the rest of the plan, then higher levels. */
    function nextSkill() {
        const open = x => !S.skillLevels[levelKey(x.id, x.lv)] && levelsOf(x.id).includes(x.lv);
        const planned = WEEK_PRACTICE.map(p => ({ id: p.skill, lv: p.level }));
        const rest = [1, 2, 3].flatMap(lv => SKILLS().map(s => ({ id: s.id, lv })));
        return [...planned, ...rest].find(open);
    }
    function skillQuiz(s, lv) {
        const qs = SKILL_QUIZZES[s.id][lv], k = n => `${levelKey(s.id, lv)}_${n}`;
        const answered = qs.filter((_, n) => S.skillQuizAnswers[k(n)] !== undefined).length;
        const right = qs.filter((q, n) => S.skillQuizAnswers[k(n)] === q.answer).length;
        const complete = answered === qs.length, passed = complete && pct(right, qs.length) >= 70;
        return `<div class="sk-quiz">${qs.map((q, n) => question(q, n, k(n), S.skillQuizAnswers[k(n)], 'skillAnswer')).join('')}
            ${complete ? `<div class="result"><p><b>${passed ? 'Passed.' : 'Not passed yet.'}</b> You got ${right} of ${qs.length}. ${passed ? '' : 'You need 70%. Read the explanations, then take it again.'}</p>
            ${passed && levelsOf(s.id).includes(lv + 1) ? `<button type="button" class="btn primary" data-act="openSkill" data-id="${s.id}" data-lv="${lv + 1}">Next: ${LEVEL_NAMES[lv + 1]}</button>` : ''}
            <button type="button" class="btn" data-act="skillReset">Take it again</button></div>${passed ? '' : links(SKILL_RESOURCES[s.id])}` : ''}
            <button type="button" class="link" data-act="skillClose">Close</button></div>`;
    }

    // ---------- Progress ----------
    function viewProgress() {
        const o = overall(), r = readiness(), now = nowWeek(), avg = quizAverage();
        const word = r.score >= 80 ? 'Strong. Apply to the roles you want most.' : r.score >= 60 ? 'Ready to start applying.' : r.score >= 30 ? 'Getting there. Keep up the weekly practice.' : 'Early days. Focus on this week.';
        const mocks = count(S.mocksDone), cases = count(S.casesCompleted);
        const miles = [['First case solved', cases >= 1, '1 case study'], ['First interview question', mocks >= 1, '1 question'], ['PRD written', !!S.artifacts.prd, 'The PRD in your portfolio'],
        ['Phase 1 finished', phasePct(0) === 100, 'All tasks in weeks 1 to 4'], ['10 cases solved', cases >= 10, `${Math.min(cases, 10)} of 10`], ['10 interview questions', mocks >= 10, `${Math.min(mocks, 10)} of 10`],
        ['Halfway', [0, 1, 2].every(p => phasePct(p) === 100), 'All tasks in weeks 1 to 12'], ['20 interview questions', mocks >= 20, `${Math.min(mocks, 20)} of 20`]];
        return `<h1>Progress</h1>
        <div class="two"><section>${heading('h2', 'Overall', 'overall')}<p class="big">${o.pct}%</p>${bar(o.pct, 'Overall progress')}<p class="note">${o.done} of ${o.all} tasks done. You are on week ${now} of ${L.TOTAL_WEEKS}.</p></section>
        <section>${heading('h2', 'Interview readiness', 'readiness')}<p class="big">${r.score}%</p><p class="note">${word}</p>
            <dl class="parts">${r.parts.map(([n, v]) => `<div><dt>${n}</dt><dd>${bar(v, n)}<span>${v}%</span></dd></div>`).join('')}</dl></section></div>
        <section>${heading('h2', 'Roadmap', 'roadmap')}<ul class="road">${PHASES.map((ph, p) => `<li><h3>${p + 1}. ${esc(ph.name)} <span class="note">${phasePct(p)}%</span></h3><div class="weeks">${ph.weeks.map((wk, i) => { const w = p * 4 + i + 1, t = weekTasks(w), v = pct(t.done, t.all); return `<button type="button" data-act="openWeek" data-w="${w}" class="${w === now ? 'now' : ''}${v === 100 ? ' full' : ''}"><b>Week ${w}${w === now ? ', now' : ''}</b><span>${esc(wk.focus)}</span>${bar(v, `Week ${w}`)}</button>`; }).join('')}</div></li>`).join('')}</ul></section>
        <section>${heading('h2', 'Milestones', 'milestones')}<ul class="miles">${miles.map(([t, ok, note]) => `<li class="${ok ? 'done' : ''}"><b>${t}</b><span class="note">${ok ? 'Done' : esc(note)}</span></li>`).join('')}</ul></section>
        <section>${heading('h2', 'Totals', 'totals')}<ul class="counters">${counter('tot-cases', 'Cases solved', S.overallMetrics.cases, 'total', 'cases')}${counter('tot-mocks', 'Interview questions', S.overallMetrics.mocks, 'total', 'mocks')}${counter('tot-apps', 'Job applications', S.overallMetrics.apps, 'total', 'apps')}
            <li><span class="c-label">Quiz average</span><span class="c-row"><b>${avg === null ? 'None yet' : avg + '%'}</b></span></li></ul></section>
        <section class="danger-zone"><h2>Start again</h2><p>Clears your tasks, quizzes, practice, notes and portfolio, and sets your start date to today.</p><button type="button" class="btn danger" data-act="reset">Clear all my progress</button></section>`;
    }

    // ---------- Library ----------
    function viewLibrary() {
        return `${heading('h1', 'Library', 'library')}
        <section><h2>Every week, in one place</h2>${PHASES.map((ph, p) => `<details class="fold"${p === at(nowWeek()).p ? ' open' : ''}><summary>Phase ${p + 1}: ${esc(ph.name)} <span class="note">Weeks ${p * 4 + 1} to ${p * 4 + 4}</span></summary>${ph.weeks.map((w, i) => `<div class="lib-week"><h3>Week ${p * 4 + i + 1}: ${esc(w.focus)}</h3>${guide(w.guide)}${links(w.resources)}</div>`).join('')}</details>`).join('')}</section>
        <section><h2>Case study archives</h2>${links([{ title: 'Growth.Design: illustrated product psychology cases', url: 'https://growth.design/case-studies' }, { title: 'The Product Folks: teardowns of Indian startups', url: 'https://www.theproductfolks.com/product-teardowns' }, { title: 'Aced (formerly Exponent): interview question database', url: 'https://www.aced.io/questions' }])}</section>
        <section><h2>Books, channels and tools</h2><ul class="books">${RECOMMENDED_BOOKS.filter(b => safeUrl(b.url)).map(b => { const free = b.title.startsWith('[Free] '); return `<li><a href="${esc(b.url)}" target="_blank" rel="noopener noreferrer">${esc(b.title.replace('[Free] ', ''))}</a>${free ? ' <span class="note">Free</span>' : ''}<p class="note">${esc(b.author)}</p><p>${esc(b.desc)}</p></li>`; }).join('')}</ul></section>`;
    }

    // ---------- Drawing ----------
    const DRAW = { week: viewWeek, interviews: () => viewBank('interviews'), cases: () => viewBank('cases'), skills: viewSkills, progress: viewProgress, library: viewLibrary };
    /** A fold is known by where it is and what it says, because the number of folds on a page changes. */
    const foldKey = d => { const box = d.closest('[id]'); return (view === 'week' ? shownWeek : '') + (box ? box.id : '') + d.querySelector('summary').textContent; };
    function render() {
        const focus = document.activeElement && document.activeElement.id;
        const folds = new Map([...document.querySelectorAll('#view details')].map(d => [foldKey(d), d.open]));
        const tips = [...document.querySelectorAll('#view .tip[id]')].map(t => [t.id, t.hidden]);
        $('view').innerHTML = DRAW[view]();
        document.querySelectorAll('#view details').forEach(d => { if (folds.has(foldKey(d))) d.open = folds.get(foldKey(d)); });
        tips.forEach(([id, hidden]) => { const t = $(id); if (t) setTip(t, !hidden); });
        document.querySelectorAll('nav [data-view]').forEach(a => { if (a.dataset.view === view) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
        const el = focus && $(focus);
        if (el) (el.disabled ? el.closest('fieldset, li, section') || el : el).focus({ preventScroll: true });
    }
    function setTip(el, show) {
        el.hidden = !show;
        const b = document.querySelector(`[aria-controls="${el.id}"]`);
        if (b) b.setAttribute('aria-expanded', String(show));
    }
    function go(to, keepScroll) {
        view = VIEWS.includes(to) ? to : 'week';
        $('view').innerHTML = '';           // a new view starts with its own folds and tips
        render();
        if (!keepScroll) window.scrollTo(0, 0);
        if (target) {
            const { show, focus } = target; target = null;
            if ($(show)) { $(show).scrollIntoView({ block: 'start' }); $(focus).focus({ preventScroll: true }); }
        }
        document.title = { week: 'This week', interviews: 'Interview questions', cases: 'Case studies', skills: 'Skills', progress: 'Progress', library: 'Library' }[view] + ' | AI PM Learning System';
    }
    window.addEventListener('hashchange', () => me && go(location.hash.slice(1)));
    function visit(to) { if (location.hash.slice(1) === to) go(to); else location.hash = to; }
    function jump(id) { const el = $(id); if (el) el.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }

    // ---------- Actions ----------
    const commit = () => { save(); render(); };
    function logPractice(metric, d, w = nowWeek()) {
        const wk = S.weeklyMetrics['w' + w] || (S.weeklyMetrics['w' + w] = { cases: 0, reading: 0, mocks: 0 });
        const next = Math.max(0, (wk[metric] || 0) + d);
        wk[metric] = next;
        if (metric in S.overallMetrics) S.overallMetrics[metric] = Math.max(0, S.overallMetrics[metric] + d);
    }
    const bank = () => BANKS[view];
    function setDone(key, on) { const m = bank().done(); if (on) m[key] = true; else delete m[key]; logPractice(bank().metric, on ? 1 : -1); }
    function clearFilters(id) { const f = BANKS[id].filters(); Object.keys(f).forEach(k => { f[k] = 'All'; }); search[id] = ''; limit[id] = PAGE; }
    const ACTIONS = {
        tip: d => { const t = $('tip-' + d.id); setTip(t, t.hidden); },
        week: d => { shownWeek = L.clampWeek(Number(d.w)); render(); },
        openWeek: d => { shownWeek = L.clampWeek(Number(d.w)); visit('week'); },
        setNow: d => { if (!S.startDate) S.startDate = L.dayString(new Date()); S.weekOffset = L.offsetFor(S, Number(d.w)); commit(); },
        quiz: d => { S.quizAnswers[d.key] = Number(d.i); commit(); },
        quizReset: () => { const i = at(shownWeek); weekOf(shownWeek).quiz.forEach((_, n) => delete S.quizAnswers[L.quizKey(i.p, i.w, n)]); commit(); },
        weekly: d => { logPractice(d.key, Number(d.d), shownWeek); commit(); },
        total: d => { S.overallMetrics[d.key] = Math.max(0, S.overallMetrics[d.key] + Number(d.d)); commit(); },
        jump: d => jump(d.to),
        go: d => visit(d.to),
        learned: d => { S.learned['w' + d.w] = true; commit(); $('stepLearn').querySelector('.step-end').scrollIntoView({ block: 'nearest' }); },
        level: d => { bank().filters().lv = d.v; limit[view] = PAGE; commit(); },
        filters: () => { showFilters = !showFilters; render(); },
        clearFilters: () => { clearFilters(view); commit(); },
        more: () => { limit[view] += PAGE; render(); },
        openQ: d => { opened.has(d.key) ? opened.delete(d.key) : opened.add(d.key); render(); },
        help: d => {
            const k = d.key + d.k; opened.has(k) ? opened.delete(k) : opened.add(k); render();
        },
        pick: () => {
            const b = bank(), list = matching(b), todo = list.filter(m => !b.done()[b.key(m)]), from = todo.length ? todo : list;
            const m = from[Math.floor(Math.random() * from.length)], key = b.key(m);
            limit[view] = Math.max(limit[view], list.indexOf(m) + 1);
            opened.add(key); render();
            jump('q-' + safeId(key)); $('o-' + safeId(key)).focus({ preventScroll: true });
        },
        markDone: d => { setDone(d.key, !bank().done()[d.key]); commit(); },
        /** Opens one question from another page, even when saved filters would hide it. */
        openItem: d => {
            const b = BANKS[d.bank], place = () => matching(b).findIndex(m => b.key(m) === d.key);
            if (place() < 0) { clearFilters(d.bank); save(); }
            limit[d.bank] = Math.max(limit[d.bank], place() + 1);
            opened.add(d.key);
            target = { show: 'q-' + safeId(d.key), focus: 'o-' + safeId(d.key) };
            visit(d.bank);
        },
        openSkill: d => { openSkill = { id: d.id, lv: Number(d.lv) }; target = { show: 'sk-' + d.id, focus: `lv-${d.id}-${d.lv}` }; visit('skills'); },
        skill: d => { const same = openSkill && openSkill.id === d.id && openSkill.lv === Number(d.lv); openSkill = same ? null : { id: d.id, lv: Number(d.lv) }; render(); },
        skillClose: () => { openSkill = null; render(); },
        skillAnswer: d => {
            S.skillQuizAnswers[d.key] = Number(d.i);
            const { id, lv } = openSkill, qs = SKILL_QUIZZES[id][lv], k = levelKey(id, lv);
            if (qs.every((_, n) => S.skillQuizAnswers[`${k}_${n}`] !== undefined)) {
                const ok = pct(qs.filter((q, n) => S.skillQuizAnswers[`${k}_${n}`] === q.answer).length, qs.length) >= 70;
                if (ok) S.skillLevels[k] = true;
            }
            commit();
        },
        // A pass is kept: taking the quiz again is for practice
        skillReset: () => { const { id, lv } = openSkill; SKILL_QUIZZES[id][lv].forEach((_, n) => delete S.skillQuizAnswers[`${levelKey(id, lv)}_${n}`]); commit(); },
        delLog: async d => { if (await confirmDialog({ title: 'Delete this note?', text: 'You cannot get it back.', action: 'Delete note' })) { S.decisionLogs.splice(Number(d.i), 1); commit(); } },
        reset: async () => {
            if (!await confirmDialog({ title: 'Clear all your progress?', text: 'Your tasks, quizzes, practice, notes and portfolio will be removed for good. Download a backup from the menu first if you might want them.', action: 'Clear my progress', type: 'CLEAR' })) return;
            const prefs = S.prefs;
            S = { ...L.defaults(), prefs, startDate: L.dayString(new Date()) };
            shownWeek = 1; opened.clear(); openSkill = null; commit(); visit('week');
        },
        // Menu and header
        help_: () => window.Onboarding.help(),
        tour: () => { closeMenu(); window.Onboarding.tour(); },
        startDate: () => { closeMenu(); window.Onboarding.setup(true); },
        tips: () => { S.prefs.tipsOpen = !S.prefs.tipsOpen; if (!S.prefs.tipsOpen) delete S.prefs.tipsOpen; closeMenu(); menuLabels(); save(); go(view, true); },
        theme: () => { window.UI.toggleTheme(); menuLabels(); },
        backup: () => { closeMenu(); window.UI.download(`ai-pm-progress-${L.dayString(new Date())}.json`, S); },
        restore: () => { closeMenu(); $('restoreFile').click(); },
        logout: async () => { await flush(); const r = await window.UI.logout(); if (!r.ok) status(r.error, true); }
    };
    const CHANGES = {
        week: el => { shownWeek = L.clampWeek(Number(el.value)); render(); },
        task: el => { if (el.checked) S.items[el.dataset.key] = true; else delete S.items[el.dataset.key]; commit(); },
        artifact: el => { if (el.checked) S.artifacts[el.dataset.key] = true; else delete S.artifacts[el.dataset.key]; commit(); },
        filter: el => { bank().filters()[el.dataset.k] = el.value; limit[view] = PAGE; commit(); },
        bankDone: el => { setDone(el.dataset.key, el.checked); commit(); }
    };
    document.addEventListener('click', e => {
        const el = e.target.closest('[data-act]');
        if (el && me && ACTIONS[el.dataset.act]) { ACTIONS[el.dataset.act](el.dataset); return; }
        if (!e.target.closest('.menu')) closeMenu();
    });
    document.addEventListener('change', e => { const f = e.target.dataset && CHANGES[e.target.dataset.change]; if (f && me) f(e.target); });
    document.addEventListener('input', e => {
        if (!me || e.target.dataset.input !== 'search') return;
        // Only the list is redrawn, so typing is not interrupted
        search[view] = e.target.value; limit[view] = PAGE; $('bankList').innerHTML = bankList(view);
    });
    document.addEventListener('submit', e => {
        if (e.target.id !== 'logForm') return;
        e.preventDefault();
        const text = $('logText').value.trim();
        if (!text) return;
        S.decisionLogs.push({ cat: $('logCat').value, text, time: new Date().toLocaleString() });
        if (S.decisionLogs.length > 500) S.decisionLogs.shift();
        commit();
    });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
    function closeMenu() { $('menu').open = false; }
    function menuLabels() {
        $('tipsToggle').textContent = S.prefs.tipsOpen ? 'Hide the tips' : 'Show every tip';
        $('themeToggle').textContent = document.documentElement.dataset.theme === 'dark' ? 'Use light colours' : 'Use dark colours';
    }

    $('restoreFile').addEventListener('change', async e => {
        const file = e.target.files[0]; e.target.value = '';
        if (!file) return;
        let raw = null;
        try { if (file.size <= 2e6) raw = JSON.parse(await file.text()); } catch (err) { }
        if (raw && raw.progress) raw = raw.progress;       // the account page's "my data" file works too
        if (!raw || typeof raw !== 'object' || !raw.items) { status('That file is not a backup from this site', true); return; }
        if (!await confirmDialog({ title: 'Restore this backup?', text: 'It replaces the progress you have now.', action: 'Restore backup', danger: false })) return;
        const prefs = S.prefs;
        S = L.clean(raw); S.prefs = { ...S.prefs, ...prefs };   // clean() keeps only known fields and types
        shownWeek = nowWeek(); commit();
    });

    // ---------- Start ----------
    function replace(list, data) { if (Array.isArray(data) && data.length) list.splice(0, list.length, ...data); }
    /**
     * Changes from this account on this device that never reached the server. If anything was
     * saved since (this tab's last request, or another device), the server's copy is newer.
     */
    function lostUnsaved(uid) {
        let out = {};
        try {
            const u = JSON.parse(localStorage.getItem(UNSAVED) || 'null');
            if (u && u.uid === uid && u.base === savedAt) out = L.pick(u.state);
            localStorage.removeItem(UNSAVED);
        } catch (e) { }
        return out;
    }
    async function boot() {
        const waiting = i => { $('loadingText').textContent = i < 1 ? 'Loading your plan' : 'The server is waking up. This can take up to a minute.'; };
        const start = await apiPatient('/api/start', waiting);
        if (start.status === 401) { location.replace('/'); return; }
        if (start.data.code === 'PASSWORD_CHANGE_REQUIRED') return;     // api() is already going there
        if (!start.ok) { $('loadingText').textContent = 'We could not load your plan. Reload the page to try again.'; return; }
        // The browser keeps this copy until the version changes
        const content = await apiPatient('/api/content/all?v=' + start.data.contentVersion, waiting);
        if (content.ok) {
            replace(PHASES, content.data.phases); replace(MOCK_INTERVIEWS, content.data.interviews); replace(MOCK_CASES, content.data.cases);
            Object.assign(SKILL_QUIZZES, content.data.quizzes);
        }

        me = start.data.user;
        S = L.clean(start.data.progress);
        savedAt = start.data.progress.savedAt;
        saved = snapshot();
        Object.assign(S, lostUnsaved(me.id));
        // Older versions kept a full copy of everyone's progress in the browser for good
        try { ['aipm_v2', 'aipm_uid', 'aipm_onboarded'].forEach(k => localStorage.removeItem(k)); } catch (e) { }

        const started = count(S.items) + Object.keys(S.quizAnswers).length + count(S.mocksDone) + count(S.casesCompleted) > 0;
        if (!S.startDate) S.startDate = L.dayString(new Date(me.createdAt));
        if (started && !S.prefs.onboarded) S.prefs.onboarded = true;   // already knows the place
        shownWeek = nowWeek();

        $('userName').textContent = me.name;
        $('initials').textContent = me.name.split(/\s+/).map(x => x[0]).join('').slice(0, 2).toUpperCase();
        $('adminLink').hidden = me.role !== 'admin';
        menuLabels();
        $('loading').hidden = true; $('appRoot').hidden = false;
        go(location.hash.slice(1) || 'week');
        status('Saved');
        if (Object.keys(changes()).length) save();
        window.Onboarding.init({
            name: me.name.split(/\s+/)[0], state: () => S, commit, visit, render,
            showWeek: w => { shownWeek = w; }, nowWeek
        });
        if (!S.prefs.onboarded) window.Onboarding.setup(false);
    }
    boot();
})();
