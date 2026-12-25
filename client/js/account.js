(function () {
    const { $, api, apiPatient, confirmDialog, forgetDevice, fmtDate } = window.UI;
    const say = (id, text, bad = true) => { const m = $(id); m.textContent = text; m.hidden = !text; m.classList.toggle('bad', bad); };
    let me = null;

    function show(user) {
        me = user;
        const admin = me.role === 'admin', home = admin ? '/admin.html' : '/dashboard.html';
        $('home').href = $('back').href = home;
        $('back').textContent = admin ? 'Back to admin' : 'Back to my plan';
        $('who').textContent = `${me.name}, ${me.email}. Member since ${fmtDate(me.createdAt)}.`;
        $('methods').textContent = 'You log in with ' + [me.hasPassword && 'a password', me.hasGoogle && 'Google'].filter(Boolean).join(' or ') + '.';
        // While a new password is due, nothing else on the site works yet
        const due = me.mustChangePassword;
        const min = admin ? 12 : 8;
        $('pwForm').elements.newPassword.minLength = min;
        $('pwHint').textContent = `At least ${min} characters.`;
        $('due').hidden = !due;
        $('back').hidden = due;
        $('details').hidden = $('dataBox').hidden = $('deleteBox').hidden = due;
        $('pwTitle').textContent = due || !me.hasPassword ? 'Choose a password' : 'Change your password';
        $('currentLabel').textContent = due ? 'The temporary password you were given' : 'Current password';
        for (const [box, form] of [['currentBox', 'pwForm'], ['deletePwBox', 'deleteForm']]) {
            $(box).hidden = !me.hasPassword;
            $(form).elements.currentPassword.required = me.hasPassword;
        }
        $('main').hidden = false;
    }

    $('pwForm').addEventListener('submit', async e => {
        e.preventDefault();
        const form = e.target, due = me.mustChangePassword;
        const r = await api('/api/account/password', { method: 'POST', body: Object.fromEntries(new FormData(form)) });
        if (!r.ok) { say('pwMessage', r.error); return; }
        form.reset();
        if (due) { location.replace(me.role === 'admin' ? '/admin.html' : '/dashboard.html'); return; }
        show({ ...me, hasPassword: true });
        say('pwMessage', 'Password saved. Other devices have been signed out.', false);
    });

    $('export').addEventListener('click', async () => {
        const r = await api('/api/account/export');
        if (r.ok) window.UI.download('my-ai-pm-data.json', r.data);
        say('exportMessage', r.ok ? '' : r.error);
    });

    $('deleteForm').addEventListener('submit', async e => {
        e.preventDefault();
        const currentPassword = e.target.elements.currentPassword.value;
        if (!await confirmDialog({ title: 'Delete your account?', text: 'Your account, progress and notes will be gone for good.', action: 'Delete my account', type: 'DELETE' })) return;
        const r = await api('/api/account', { method: 'DELETE', body: { confirm: 'DELETE', currentPassword } });
        if (!r.ok) { say('deleteMessage', r.error); return; }
        forgetDevice();
        location.replace('/?done=account_deleted');
    });

    apiPatient('/auth/me').then(r => { if (r.ok) show(r.data.user); else location.replace('/'); });
})();
