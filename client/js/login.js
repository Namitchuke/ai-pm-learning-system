(function () {
    const { $, api, apiPatient } = window.UI;
    const home = u => (u.mustChangePassword ? '/account.html' : u.role === 'admin' ? '/admin.html' : '/dashboard.html');
    const ERRORS = {
        google_not_configured: 'Google sign-in is not available right now. Use your email and password.',
        google_auth_failed: 'Google sign-in did not finish. Try again, or use your email and password.',
        signed_out: 'You were signed out. Log in to continue.',
        account_deleted: 'Your account and all its data have been deleted.'
    };

    function say(text, bad = true) {
        const m = $('message');
        m.textContent = text; m.hidden = !text; m.classList.toggle('bad', bad);
    }
    function mode(signup) {
        $('loginForm').hidden = signup; $('signupForm').hidden = !signup;
        $('tabLogin').setAttribute('aria-pressed', String(!signup)); $('tabSignup').setAttribute('aria-pressed', String(signup));
        $('title').textContent = signup ? 'Create your account' : 'Log in';
        say('');
    }
    $('tabLogin').addEventListener('click', () => mode(false));
    $('tabSignup').addEventListener('click', () => mode(true));
    document.querySelectorAll('.showpw').forEach(b => b.addEventListener('click', () => {
        const input = b.previousElementSibling, show = input.type === 'password';
        input.type = show ? 'text' : 'password';
        b.textContent = show ? 'Hide' : 'Show';
        b.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
    }));

    async function submit(e, path) {
        e.preventDefault();
        const form = e.target, button = form.querySelector('.btn.primary');
        say(''); button.disabled = true;
        const body = Object.fromEntries(new FormData(form));
        let r = await api(path, { method: 'POST', body });
        // A sleeping server answers 503 for a moment while the database connects
        for (let i = 0; r.status === 503 && i < 15; i++) {
            say('The server is waking up. This can take up to a minute.', false);
            await new Promise(ok => setTimeout(ok, 4000));
            r = await api(path, { method: 'POST', body });
        }
        if (r.ok) { location.replace(home(r.data.user)); return; }
        button.disabled = false;
        say(r.error);
    }
    $('loginForm').addEventListener('submit', e => submit(e, '/auth/login'));
    $('signupForm').addEventListener('submit', e => submit(e, '/auth/signup'));

    const why = new URLSearchParams(location.search).get('error') || new URLSearchParams(location.search).get('done');
    if (why && Object.prototype.hasOwnProperty.call(ERRORS, why)) say(ERRORS[why], why !== 'account_deleted');
    if (location.search) history.replaceState(null, '', '/');

    apiPatient('/auth/config').then(r => {
        if (!r.ok) return;
        $('googleBox').hidden = !r.data.google;
        if (r.data.contactEmail) $('contact').textContent = ` at ${r.data.contactEmail}`;
    });
    if (!why) apiPatient('/auth/me').then(r => { if (r.ok) location.replace(home(r.data.user)); });
})();
