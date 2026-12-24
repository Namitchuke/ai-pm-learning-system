/** First-visit setup, the guided tour, and the help panel. Uses the app through init(). */
(function () {
    const { esc, $ } = window.UI;
    const L = window.LearnerState;
    let app = null;

    function dialog(cls, html) {
        const d = document.createElement('dialog');
        d.className = 'dialog ' + cls;
        d.innerHTML = html;
        document.body.append(d);
        d.addEventListener('close', () => d.remove());
        d.showModal();
        return d;
    }

    // ---------- Setup: when did you, or will you, start? ----------
    function setup(again) {
        const S = app.state(), today = L.dayString(new Date());
        const d = dialog('setup', `<form method="dialog">
            <h2>${again ? 'When did you start?' : `Welcome, ${esc(app.name)}`}</h2>
            ${again ? '' : `<p>This is a 24-week plan for becoming an AI product manager. Every week has four steps:</p>
            <ol class="four"><li><b>Learn</b> the ideas</li><li><b>Do</b> the tasks</li><li><b>Check</b> yourself with a quiz</li><li><b>Practise</b> interview questions</li></ol>`}
            <fieldset class="choices"><legend>${again ? 'This decides which week is your current one.' : 'When do you want to start?'}</legend>
                <label><input type="radio" name="when" value="today"${again ? '' : ' checked'}> Today</label>
                <label><input type="radio" name="when" value="date"${again ? ' checked' : ''}> On another day <input type="date" id="setupDate" aria-label="Start date" value="${esc(S.startDate || today)}"></label>
                <label><input type="radio" name="when" value="week"> I have already started. I am on week <select id="setupWeek" aria-label="Current week">${Array.from({ length: L.TOTAL_WEEKS }, (_, i) => `<option${i + 1 === app.nowWeek() ? ' selected' : ''}>${i + 1}</option>`).join('')}</select></label>
            </fieldset>
            <div class="actions">${again ? '<button class="btn" value="no" formnovalidate>Cancel</button><button class="btn primary" value="save">Save</button>'
                : '<button class="btn" value="save">Start on my own</button><button class="btn primary" value="tour">Show me around</button>'}</div></form>`);
        const radio = v => { d.querySelector(`[name=when][value=${v}]`).checked = true; };
        d.querySelector('#setupDate').addEventListener('input', () => radio('date'));
        d.querySelector('#setupWeek').addEventListener('change', () => radio('week'));
        d.addEventListener('close', () => {
            const how = d.returnValue;
            if (again && how !== 'save') return;
            if (how === 'save' || how === 'tour') {
                const when = d.querySelector('[name=when]:checked').value, date = d.querySelector('#setupDate').value;
                S.weekOffset = 0;
                S.startDate = when === 'date' && date ? date : today;
                if (when === 'week') S.weekOffset = L.offsetFor(S, Number(d.querySelector('#setupWeek').value));
            }
            S.prefs.onboarded = true;       // closing with Escape keeps the sign-up date as the start
            app.showWeek(app.nowWeek());
            app.commit();
            if (how === 'tour') tour();
        });
    }

    // ---------- Tour: points at the real thing on the page ----------
    const STOPS = [
        { view: 'week', sel: '.week-top', title: 'Your plan, week by week', text: 'This page always opens on your current week. Use Previous and Next to look at any other week.' },
        { view: 'week', sel: '#nextCard', title: 'Always know what is next', text: 'This box tells you the next thing to do. Under it are the four steps of the week. Select one to jump to it.' },
        { view: 'week', sel: '#stepLearn', title: 'Learn first', text: 'A short study guide, then a few links. The first three matter most.' },
        { view: 'week', sel: '#stepDo', title: 'Then do the tasks', text: 'Each task explains what it means and when it is done. Tick it off to move your progress.' },
        { view: 'week', sel: '#stepCheck', title: 'Check yourself', text: 'A few quick questions. You see the right answer straight away, and you can try again.' },
        { view: 'week', sel: '.tip-btn', title: 'Not sure what something is?', text: 'Press the question mark next to any heading to see what it is for and how to use it.' },
        { view: 'interviews', sel: '.filters', title: 'Practise for interviews', text: 'Search, or filter by level, company and type. Open a question, try it yourself, then compare with the hint and the model answer.' },
        { view: 'skills', sel: '.skills li', title: 'Test one skill at a time', text: 'Short quizzes at three levels. Every answer comes with a reason, so you learn even when you miss.' },
        { view: 'progress', sel: '.two', title: 'See how far you are', text: 'Your overall progress and a rough guide to how ready you are for interviews.' },
        { view: 'week', sel: '#helpBtn', title: 'Help is always here', text: 'Every explanation, a word list, and this tour. That is everything. Enjoy week 1.' }
    ];
    let stop = -1;
    const shade = document.createElement('div'), ring = document.createElement('div'), card = document.createElement('div');
    shade.className = 'tour-shade'; ring.className = 'tour-ring'; card.className = 'tour-card';
    card.setAttribute('role', 'dialog'); card.setAttribute('aria-modal', 'true'); card.setAttribute('aria-labelledby', 'tourTitle'); card.tabIndex = -1;

    function tour() {
        document.body.append(shade, ring, card);
        $('appRoot').inert = true;
        show(0, 1);
    }
    function end() {
        stop = -1;
        [shade, ring, card].forEach(x => x.remove());
        $('appRoot').inert = false;
        app.state().prefs.tourDone = true;
        app.commit();
        app.visit('week');
        $('helpBtn').focus({ preventScroll: true });
    }
    function show(i, dir) {
        if (i >= STOPS.length) { end(); return; }
        const s = STOPS[i];
        if (s.view === 'week') app.showWeek(app.nowWeek());
        app.visit(s.view);
        stop = i;
        // The new view is drawn by the hash change, just after this
        setTimeout(() => {
            if (stop !== i) return;
            const el = document.querySelector(s.sel);
            if (!el) { show(i + dir, dir); return; }       // a week without a quiz has no Check step
            card.innerHTML = `<p class="note">${i + 1} of ${STOPS.length}</p><h2 id="tourTitle">${esc(s.title)}</h2><p>${esc(s.text)}</p>
                <div class="actions"><button type="button" class="link" data-tour="end">${i === STOPS.length - 1 ? '' : 'Skip the tour'}</button>
                ${i ? '<button type="button" class="btn" data-tour="back">Back</button>' : ''}<button type="button" class="btn primary" data-tour="next">${i === STOPS.length - 1 ? 'Finish' : 'Next'}</button></div>`;
            if (i === STOPS.length - 1) card.querySelector('[data-tour=end]').remove();
            const r0 = el.getBoundingClientRect();
            window.scrollBy(0, r0.top - (r0.height > innerHeight * .5 ? 90 : innerHeight * .25));
            place(el);
            card.focus({ preventScroll: true });
        }, 60);
    }
    function place(el) {
        const r = el.getBoundingClientRect(), pad = 6, gap = 14;
        const height = Math.min(r.height, innerHeight * .45);
        Object.assign(ring.style, { top: `${r.top - pad}px`, left: `${r.left - pad}px`, width: `${r.width + pad * 2}px`, height: `${height + pad * 2}px` });
        const c = card.getBoundingClientRect();
        const below = r.top + height + gap + pad, fits = below + c.height < innerHeight - 10;
        const top = fits ? below : Math.max(10, r.top - gap - pad - c.height);
        Object.assign(card.style, { top: `${Math.min(top, innerHeight - c.height - 10)}px`, left: `${Math.max(12, Math.min(r.left, innerWidth - c.width - 12))}px` });
    }
    const reposition = () => { if (stop >= 0) { const el = document.querySelector(STOPS[stop].sel); if (el) place(el); } };
    addEventListener('resize', reposition);
    addEventListener('scroll', reposition, { passive: true });
    card.addEventListener('click', e => {
        const a = e.target.dataset.tour;
        if (a === 'next') show(stop + 1, 1); else if (a === 'back') show(stop - 1, -1); else if (a === 'end') end();
    });
    document.addEventListener('keydown', e => {
        if (stop < 0) return;
        if (e.key === 'Escape') end();
        else if (e.key === 'ArrowRight') show(stop + 1, 1);
        else if (e.key === 'ArrowLeft' && stop > 0) show(stop - 1, -1);
        else if (e.key === 'Tab') {
            const f = [...card.querySelectorAll('button')], at = f.indexOf(document.activeElement);
            e.preventDefault();
            f[(at + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
        }
    });

    // ---------- Help panel ----------
    const HELP = [['This week', ['plan', 'learn', 'tasks', 'quiz', 'log']], ['Interviews and cases', ['interviews', 'cases']], ['Skills', ['skills', 'portfolio', 'warmup', 'decisions']], ['Progress', ['overall', 'readiness', 'roadmap', 'milestones', 'totals']], ['Library', ['library']]];
    function help() {
        const entry = t => `<details class="fold"><summary>${esc(t.title)}</summary><p>${esc(t.body)}</p>${t.list.length ? `<ul>${t.list.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}</details>`;
        const d = dialog('help-panel', `<div class="head"><h2>Help</h2><button type="button" class="btn push" data-h="close">Close</button></div>
            <button type="button" class="btn" data-h="tour">Take the tour again</button>
            <div class="seg" role="group" aria-label="Help topics"><button type="button" data-h="how" aria-pressed="true">How it works</button><button type="button" data-h="types" aria-pressed="false">Question types</button><button type="button" data-h="words" aria-pressed="false">Word list</button></div>
            <div data-p="how">${HELP.map(([h, ids]) => `<h3>${h}</h3>${ids.map(i => entry(TIPS[i])).join('')}`).join('')}</div>
            <div data-p="types" hidden><p>Interviewers look for different things in each type of question.</p><dl class="words">${Object.entries(CATEGORY_NOTES).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl></div>
            <div data-p="words" hidden><label class="field"><span>Find a word</span><input type="search" id="wordFind" autocomplete="off"></label><dl class="words" id="wordList"></dl><p class="empty" id="noWords" hidden>That word is not in the list.</p></div>`);
        const words = () => {
            const q = d.querySelector('#wordFind').value.trim().toLowerCase();
            // The word itself first, then explanations that mention it as a whole word
            const starts = t => (' ' + t.toLowerCase()).search(new RegExp('[^a-z0-9]' + q.replace(/[^a-z0-9 ]/g, '.'))) >= 0;
            const hit = q ? [...GLOSSARY.filter(([w]) => starts(w)), ...GLOSSARY.filter(([w, m]) => !starts(w) && starts(m))] : GLOSSARY;
            d.querySelector('#wordList').innerHTML = hit.map(([w, m]) => `<div><dt>${esc(w)}</dt><dd>${esc(m)}</dd></div>`).join('');
            d.querySelector('#noWords').hidden = hit.length > 0;
        };
        words();
        d.querySelector('#wordFind').addEventListener('input', words);
        d.addEventListener('click', e => {
            const h = e.target.dataset.h;
            if (e.target === d || h === 'close') d.close();
            else if (h === 'tour') { d.close(); tour(); }
            else if (h) {
                d.querySelectorAll('[data-p]').forEach(p => { p.hidden = p.dataset.p !== h; });
                d.querySelectorAll('.seg button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.h === h)));
            }
        });
    }

    window.Onboarding = { init: a => { app = a; }, setup, tour, help };
})();
