const signedIn = req => req.isAuthenticated() && req.user;

/** Signed in, even if a password change is still due. Only for the account routes. */
function isSignedIn(req, res, next) {
    if (signedIn(req)) return next();
    res.status(401).json({ error: 'Not authenticated' });
}

function passwordDue(req, res) {
    if (!req.user.mustChangePassword) return false;
    res.status(403).json({ error: 'Choose a new password to continue', code: 'PASSWORD_CHANGE_REQUIRED' });
    return true;
}

function isAuthenticated(req, res, next) {
    if (!signedIn(req)) return res.status(401).json({ error: 'Not authenticated' });
    if (!passwordDue(req, res)) next();
}

function isAdmin(req, res, next) {
    if (!signedIn(req)) return res.status(401).json({ error: 'Not authenticated' });
    if (req.user.role !== 'admin') return res.status(403).json({ error: 'Admin access required' });
    if (!passwordDue(req, res)) next();
}

module.exports = { isSignedIn, isAuthenticated, isAdmin };
