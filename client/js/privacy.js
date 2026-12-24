window.UI.api('/auth/config').then(r => {
    if (!r.ok || !r.data.contactEmail) return;
    const a = document.getElementById('contact');
    a.textContent = r.data.contactEmail; a.href = 'mailto:' + r.data.contactEmail;
    document.getElementById('contactLine').hidden = false;
});
