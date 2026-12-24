(function () {
    const { esc, $, api, apiPatient, confirmDialog, fmtDate } = window.UI;
    const WEEK = 7 * 864e5;
    let data = null, sort = { key: 'createdAt', down: true };
    let items = [], editing = null, before = '';

    function say(text, bad) { const m = $('message'); m.textContent = text; m.hidden = !text; m.classList.toggle('bad', !!bad); if (text) scrollTo(0, 0); }

    // ---------- Users ----------
    const COLS = [['name', 'Name'], ['week', 'Week', 'n'], ['tasks', 'Tasks', 'n'], ['cases', 'Cases', 'n'], ['mocks', 'Interviews', 'n'], ['quiz', 'Quiz answers', 'n'], ['lastActive', 'Last active'], ['createdAt', 'Joined']];
    async function loadUsers() {
        const r = await api('/admin/overview');
        if (!r.ok) { say(r.error, true); return; }
        data = r.data;
        const s = data.stats;
        $('stats').innerHTML = [[s.learners, 'learners', `${s.newThisWeek} joined in the last 7 days`], [s.activeThisWeek, 'active this week', 'Logged in or saved progress'],
        [s.started, 'have started', `${s.learners - s.started} signed up but did nothing yet`], [s.avgTasks, 'tasks done on average', `Of ${data.totalTasks}, among those who started`],
        [s.questions, 'questions', s.missingAnswers ? `${s.missingAnswers} without a model answer` : 'All have a model answer']]
            .map(([n, label, note]) => `<li><b>${Number(n)}</b>${esc(label)}<br><span class="note">${esc(note)}</span></li>`).join('');
        drawUsers();
    }
    const active = u => u.lastActive && Date.now() - new Date(u.lastActive) < WEEK;
    const FILTERS = { all: () => true, active, quiet: u => u.started && !active(u), new: u => u.role === 'learner' && !u.started, admin: u => u.role === 'admin' };
    function drawUsers() {
        const q = $('userSearch').value.trim().toLowerCase();
        const val = u => (['createdAt', 'lastActive'].includes(sort.key) ? +new Date(u[sort.key] || 0) : typeof u[sort.key] === 'string' ? u[sort.key].toLowerCase() : u[sort.key]);
        const rows = data.users.filter(FILTERS[$('userFilter').value]).filter(u => [u.name, u.username, u.email].some(x => x.toLowerCase().includes(q)))
            .sort((a, b) => { const x = val(a), y = val(b); return (x < y ? -1 : x > y ? 1 : 0) * (sort.down ? -1 : 1); });
        $('userHead').innerHTML = COLS.map(([k, label, c]) => `<th class="${c || ''}"><button type="button" class="sort" data-act="sort" data-key="${k}"${sort.key === k ? ` aria-sort="${sort.down ? 'descending' : 'ascending'}"` : ''}>${label}</button></th>`).join('') + '<th><span class="sr">Actions</span></th>';
        $('userRows').innerHTML = rows.map(u => `<tr>
            <td><b>${esc(u.name)}</b>${u.role === 'admin' ? ' <span class="note">Admin</span>' : ''}<br><span class="note">${esc(u.email)}<br>${esc(u.username)}, logs in with ${esc(u.signIn.join(' and ').toLowerCase() || 'nothing yet')}${u.mustChangePassword ? '. Temporary password not changed yet' : ''}</span></td>
            <td class="n">${u.started ? Number(u.week) || '' : ''}</td><td class="n">${Number(u.tasks)}</td><td class="n">${Number(u.cases)}</td><td class="n">${Number(u.mocks)}</td><td class="n">${Number(u.quiz)}</td>
            <td class="when">${fmtDate(u.lastActive)}</td><td class="when">${fmtDate(u.createdAt)}</td>
            <td>${u.isYou ? '<span class="note">You</span>' : `<details class="row-menu"><summary class="btn">Manage</summary><div class="menu-list">
                <button type="button" data-act="resetPw" data-id="${esc(u.id)}">Reset password</button>
                <button type="button" data-act="role" data-id="${esc(u.id)}">${u.role === 'admin' ? 'Remove admin access' : 'Make admin'}</button>
                <button type="button" data-act="deleteUser" data-id="${esc(u.id)}">Delete user</button></div></details>`}</td></tr>`).join('')
            || `<tr><td colspan="${COLS.length + 1}">No users match.</td></tr>`;
        $('userNote').textContent = `Showing ${rows.length} of ${data.users.length}. Cases and interviews count the questions people have ticked. Their notes and answers stay private.`;
    }
    const user = id => data.users.find(u => u.id === id);
    async function change(promise, done) {
        const r = await promise;
        if (r.ok) { await loadUsers(); say(done); } else say(r.error, true);
        return r;
    }

    // ---------- Questions ----------
    const FIELDS = {
        interviews: [['q', 'Question', 'area', 2, 'Learners\' ticks are linked to the first words. If you reword the start, their tick for it is lost.'], ['co', 'Company', 'list'], ['cat', 'Type', 'list'], ['level', 'Difficulty', 'level'], ['role', 'Role', 'list'], ['hint', 'Hint', 'area', 3], ['flow', 'Approach', 'area', 3], ['solution', 'Model answer', 'area', 10, 'Start each step on its own line: 1. Users: who it is for'], ['videoUrl', 'Video link (optional)', 'url']],
        cases: [['title', 'Title', 'text', 0, 'Learners\' ticks are linked to the title. If you rename it, their tick for it is lost.'], ['desc', 'Problem', 'area', 3], ['co', 'Company', 'list'], ['cat', 'Type', 'list'], ['level', 'Difficulty', 'level'], ['hint', 'Hint', 'area', 3], ['solution', 'Model answer', 'area', 10, 'Start each step on its own line: 1. Users: who it is for'], ['videoUrl', 'Video link (optional)', 'url']]
    };
    const REQUIRED = { interviews: ['q', 'co', 'cat', 'level', 'role', 'flow'], cases: ['title', 'desc', 'co', 'cat', 'level'] };
    const kind = () => $('kind').value, label = it => it.q || it.title || '';
    async function loadItems() {
        const r = await api('/api/content/' + kind());
        if (!r.ok) { say(r.error, true); return; }
        items = r.data; drawItems();
    }
    function drawItems() {
        const q = $('qSearch').value.trim().toLowerCase(), lv = $('qLevel').value, miss = $('qMissing').value;
        const rows = items.filter(it => (!q || [label(it), it.co, it.cat, it.desc].some(x => String(x || '').toLowerCase().includes(q))) && (!lv || it.level === lv) && (!miss || !it[miss]));
        $('qRows').innerHTML = rows.map(it => `<tr><td><button type="button" class="link" data-act="edit" data-id="${esc(it._id)}">${esc(label(it))}</button></td><td>${esc(it.co)}</td><td>${esc(it.cat)}</td><td>${esc(it.level)}</td>
            <td>${esc([it.hint && 'Hint', it.solution && 'Answer', it.videoUrl && 'Video'].filter(Boolean).join(', ') || 'Nothing yet')}</td></tr>`).join('') || '<tr><td colspan="5">No questions match.</td></tr>';
        $('qNote').textContent = `Showing ${rows.length} of ${items.length}.`;
    }
    const formState = () => JSON.stringify(Object.fromEntries(new FormData($('editForm'))));
    function openEditor(it) {
        const k = kind();
        editing = it || null;
        $('editTitle').textContent = it ? 'Edit question' : k === 'cases' ? 'Add a case study' : 'Add a mock interview question';
        $('removeBtn').hidden = !it;
        const field = ([name, text, type, rows, help]) => {
            const v = esc(it ? it[name] || '' : ''), req = REQUIRED[k].includes(name) ? ' required' : '';
            const input = type === 'area' ? `<textarea name="${name}" rows="${rows}" maxlength="20000"${req}>${v}</textarea>`
                : type === 'level' ? `<select name="level">${['Easy', 'Medium', 'Hard'].map(l => `<option${it && it.level === l ? ' selected' : ''}>${l}</option>`).join('')}</select>`
                    : type === 'list' ? `<input name="${name}" value="${v}" list="dl-${name}" autocomplete="off"${req}><datalist id="dl-${name}">${[...new Set(items.map(x => x[name]).filter(Boolean))].sort().map(x => `<option value="${esc(x)}">`).join('')}</datalist>`
                        : `<input type="${type}" name="${name}" value="${v}"${req}${type === 'url' ? ' placeholder="https://" pattern="https://.*"' : ''}>`;
            return `<label class="field"><span>${text}</span>${input}${help ? `<small>${esc(help)}</small>` : ''}</label>`;
        };
        const short = f => ['list', 'level'].includes(f[2]), F = FIELDS[k], first = F.findIndex(short);
        $('editFields').innerHTML = F.slice(0, first).map(field).join('') + `<div class="grid2">${F.filter(short).map(field).join('')}</div>` + F.slice(first).filter(f => !short(f)).map(field).join('');
        $('editMessage').hidden = true;
        $('editor').showModal();
        $('editor').scrollTop = 0;
        before = formState();
    }
    async function closeEditor() {
        if (formState() !== before && !await confirmDialog({ title: 'Leave without saving?', text: 'Your changes to this question will be lost.', action: 'Leave without saving' })) return;
        $('editor').close();
    }
    $('editor').addEventListener('cancel', e => { e.preventDefault(); closeEditor(); });
    $('editForm').addEventListener('submit', async e => {
        e.preventDefault();
        const body = Object.fromEntries(new FormData(e.target));
        const r = await api(`/admin/content/${kind()}${editing ? '/' + editing._id : ''}`, { method: editing ? 'PUT' : 'POST', body });
        if (!r.ok) { $('editMessage').textContent = r.error; $('editMessage').hidden = false; return; }
        const added = !editing;
        $('editor').close();
        await loadItems();
        say(added ? 'Question added.' : 'Question saved.');
    });

    // ---------- Page ----------
    const ACTIONS = {
        sort: d => { sort = { key: d.key, down: sort.key === d.key ? !sort.down : d.key !== 'name' }; drawUsers(); },
        resetPw: async d => {
            const u = user(d.id);
            if (!await confirmDialog({ title: `Reset ${u.name}'s password?`, text: 'Their current password stops working and they are signed out everywhere. You get a temporary password to pass on.', action: 'Reset password' })) return;
            const r = await change(api(`/admin/users/${u.id}/reset-password`, { method: 'POST', body: {} }), 'Password reset.');
            if (!r.ok) return;
            const box = document.createElement('dialog');
            box.className = 'dialog';
            box.innerHTML = `<form method="dialog"><h2>Temporary password</h2><p>Send this to ${esc(u.name)} privately. They choose their own password when they log in. It is shown only once.</p><code class="temp">${esc(r.data.temporaryPassword)}</code><div class="actions"><button class="btn primary">Done</button></div></form>`;
            document.body.append(box); box.addEventListener('close', () => box.remove()); box.showModal();
        },
        role: async d => {
            const u = user(d.id), up = u.role !== 'admin';
            if (!await confirmDialog({ title: up ? `Make ${u.name} an admin?` : `Remove admin access from ${u.name}?`, text: up ? 'They will see every user\'s name and email, and can edit questions, reset passwords and delete accounts.' : 'They keep their account and progress as a learner.', action: up ? 'Make admin' : 'Remove access', danger: !up })) return;
            await change(api(`/admin/users/${u.id}/role`, { method: 'PUT', body: { role: up ? 'admin' : 'learner' } }), up ? `${u.name} is now an admin.` : `${u.name} is now a learner.`);
        },
        deleteUser: async d => {
            const u = user(d.id);
            if (!await confirmDialog({ title: `Delete ${u.name}?`, text: 'Their account, progress and notes will be gone for good.', action: 'Delete user', type: u.username })) return;
            await change(api(`/admin/users/${u.id}`, { method: 'DELETE' }), `${u.name} was deleted.`);
        },
        add: () => openEditor(null),
        edit: d => openEditor(items.find(x => x._id === d.id)),
        closeEditor,
        remove: async () => {
            if (!await confirmDialog({ title: 'Delete this question?', text: 'Learners will no longer see it. You cannot undo this.', action: 'Delete question' })) return;
            const r = await api(`/admin/content/${kind()}/${editing._id}`, { method: 'DELETE' });
            if (!r.ok) { $('editMessage').textContent = r.error; $('editMessage').hidden = false; return; }
            $('editor').close(); await loadItems(); say('Question deleted.');
        },
        theme: () => { window.UI.toggleTheme(); themeLabel(); },
        logout: async () => { const r = await window.UI.logout(); if (!r.ok) say(r.error, true); }
    };
    const themeLabel = () => { $('themeToggle').textContent = document.documentElement.dataset.theme === 'dark' ? 'Use light colours' : 'Use dark colours'; };
    document.addEventListener('click', e => {
        document.querySelectorAll('details.menu[open], details.row-menu[open]').forEach(m => { if (!m.contains(e.target) || e.target.closest('[data-act]')) m.open = false; });
        const el = e.target.closest('[data-act]');
        if (el && ACTIONS[el.dataset.act]) { say(''); ACTIONS[el.dataset.act](el.dataset); }
    });
    $('userSearch').addEventListener('input', drawUsers); $('userFilter').addEventListener('change', drawUsers);
    $('kind').addEventListener('change', loadItems);
    ['qSearch', 'qLevel', 'qMissing'].forEach(id => $(id).addEventListener('input', drawItems));

    function show() {
        const v = location.hash === '#content' ? 'content' : 'users';
        ['users', 'content'].forEach(x => { $('view-' + x).hidden = x !== v; });
        document.querySelectorAll('nav [data-view]').forEach(a => { if (a.dataset.view === v) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
        say('');
        if (v === 'content' && !items.length) loadItems();
    }
    addEventListener('hashchange', show);

    (async function boot() {
        const r = await apiPatient('/auth/me', i => { if (i) $('loadingText').textContent = 'The server is waking up. This can take up to a minute.'; });
        if (r.status === 401) { location.replace('/'); return; }
        if (!r.ok) { $('loadingText').textContent = 'We could not reach the server. Reload the page to try again.'; return; }
        const me = r.data.user;
        if (me.mustChangePassword) { location.replace('/account.html'); return; }
        if (me.role !== 'admin') { location.replace('/dashboard.html'); return; }
        $('userName').textContent = me.name;
        $('initials').textContent = me.name.split(/\s+/).map(x => x[0]).join('').slice(0, 2).toUpperCase();
        themeLabel();
        $('loading').hidden = true; $('appRoot').hidden = false;
        show();
        loadUsers();
    })();
})();
