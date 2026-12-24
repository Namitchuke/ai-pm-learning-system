// Runs in <head> so the saved theme applies before the page is drawn
try {
    if (localStorage.getItem('aipm_light_mode') === 'false') document.documentElement.dataset.theme = 'dark';
} catch (e) { /* storage blocked: stay on the light theme */ }
