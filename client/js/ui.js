/** Helpers shared by every page. */
(function () {
    const esc = v => String(v == null ? '' : v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const safeUrl = u => (/^https?:\/\//i.test(String(u || '')) ? String(u) : '');
    const $ = id => document.getElementById(id);

    /** Calls the API. Never throws: status 0 means the server could not be reached. */
    async function api(path, { method = 'GET', body, keepalive } = {}) {
        let res;
        try {
            res = await fetch(path, {
                method, keepalive,
                headers: body === undefined ? undefined : { 'Content-Type': 'application/json' },
                body: body === undefined ? undefined : JSON.stringify(body)
            });
        } catch (e) {
            return { ok: false, status: 0, data: {}, error: 'Could not reach the server. Check your connection and try again' };
        }
        const data = await res.json().catch(() => ({}));
        if (data && data.code === 'PASSWORD_CHANGE_REQUIRED' && !location.pathname.startsWith('/account')) location.replace('/account.html');
        return { ok: res.ok, status: res.status, data, error: res.ok ? '' : (data && data.error) || 'Something went wrong. Try again' };
    }

    /** Same, but waits out a sleeping or restarting server (it can take a minute to wake). */
    async function apiPatient(path, onWait) {
        for (let i = 0; ; i++) {
            const r = await api(path);
            if ((r.status !== 0 && r.status < 500) || i >= 20) return r;
            if (onWait) onWait(i);
            await new Promise(ok => setTimeout(ok, 4000));
        }
    }

    /** Asks before something that cannot be undone. `type` is a word the person must type. */
    function confirmDialog({ title, text, action, danger = true, type = '' }) {
        return new Promise(resolve => {
            const d = document.createElement('dialog');
            d.className = 'dialog';
            d.innerHTML = `<form method="dialog"><h2>${esc(title)}</h2><p>${esc(text)}</p>
                ${type ? `<label class="field"><span>Type <b>${esc(type)}</b> to confirm</span><input name="word" autocomplete="off" autocapitalize="off" spellcheck="false"></label>` : ''}
                <div class="actions"><button class="btn" value="no" formnovalidate>Cancel</button>
                <button class="btn ${danger ? 'danger' : 'primary'}" value="yes">${esc(action)}</button></div></form>`;
            document.body.append(d);
            const yes = d.querySelector('[value=yes]'), word = d.querySelector('[name=word]');
            if (word) { yes.disabled = true; word.addEventListener('input', () => { yes.disabled = word.value.trim() !== type; }); }
            d.addEventListener('close', () => { d.remove(); resolve(d.returnValue === 'yes'); });
            d.showModal();
        });
    }

    function toggleTheme() {
        const dark = document.documentElement.dataset.theme !== 'dark';
        if (dark) document.documentElement.dataset.theme = 'dark'; else delete document.documentElement.dataset.theme;
        try { localStorage.setItem('aipm_light_mode', String(!dark)); } catch (e) { }
        return dark;
    }

    // The Back button can bring back a whole page from memory, even after logging out
    addEventListener('pageshow', e => { if (e.persisted) location.reload(); });

    /** Signs out and leaves nothing about the person on this device. */
    async function logout() {
        const r = await api('/auth/logout', { method: 'POST' });
        if (!r.ok && r.status !== 401) return r;
        forgetDevice();
        location.replace('/');
        return r;
    }
    function forgetDevice() {
        try { ['aipm_v2', 'aipm_uid', 'aipm_onboarded', 'aipm_unsaved'].forEach(k => localStorage.removeItem(k)); } catch (e) { }
    }

    function download(name, data) {
        const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }));
        const a = document.createElement('a');
        a.href = url; a.download = name; a.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
    }

    const fmtDate = d => (d ? new Date(d).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' }) : 'Never');

    window.UI = { esc, safeUrl, $, api, apiPatient, confirmDialog, toggleTheme, logout, forgetDevice, download, fmtDate };
})();
