const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const LocalStrategy = require('passport-local').Strategy;
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const { PUBLIC_DEFAULTS } = require('../lib/passwords');

const DUMMY_HASH = bcrypt.hashSync('not-a-real-password', 12);

// The session stores the user id and the session version it was created under. Raising
// user.sessionVersion (password change, reset, role change) ends every older session.
passport.serializeUser((user, done) => done(null, { id: user.id, v: user.sessionVersion || 0 }));

passport.deserializeUser(async (saved, done) => {
    try {
        // Sessions created before versions existed hold just the id
        const { id, v } = typeof saved === 'string' ? { id: saved, v: 0 } : saved;
        const user = await User.findById(id);
        done(null, user && (user.sessionVersion || 0) === v ? user : false);
    } catch (err) {
        done(err, null);
    }
});

// Google OAuth Strategy (only registered when credentials are configured, so a
// missing env var disables Google login instead of crashing the whole server)
const googleEnabled = !!(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET);
if (!googleEnabled) console.warn('GOOGLE_CLIENT_ID/SECRET not set; Google login disabled.');

async function findOrCreateGoogleUser(profile) {
    const gEmail = profile.emails && profile.emails[0];
    const email = gEmail && gEmail.value ? gEmail.value.toLowerCase() : '';
    const verified = !!email && gEmail.verified !== false && (!profile._json || profile._json.email_verified !== false);

    let user = await User.findOne({ googleId: profile.id });
    if (!user) {
        if (!verified) return null;
        user = await User.findOne({ email });
        if (user) {
            // Owning an email address must never be enough to become an admin
            if (user.role === 'admin') return null;
            // Someone may have signed up with this address without owning it. Google has now
            // proved who does, so the old password and any open sessions stop working.
            if (!user.emailVerified) {
                user.passwordHash = undefined;
                user.sessionVersion = (user.sessionVersion || 0) + 1;
            }
            user.googleId = profile.id;
        } else {
            const base = email.split('@')[0].replace(/[^a-z0-9_.-]/g, '').slice(0, 20) || 'learner';
            user = new User({
                googleId: profile.id,
                username: base + '_' + Date.now().toString(36),
                name: String(profile.displayName || base).slice(0, 80),
                email
            });
        }
        user.emailVerified = true;
    }
    if (user.mustChangePassword) {
        // A temporary password passed through other hands. Drop it, and anyone logged in with it.
        user.passwordHash = undefined;
        user.mustChangePassword = false;
        user.sessionVersion = (user.sessionVersion || 0) + 1;
    }
    user.lastLoginAt = new Date();
    return user.save();
}

if (googleEnabled) passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: '/auth/google/callback',
    proxy: true,
    state: true // ties the callback to the browser that started the sign-in
}, (accessToken, refreshToken, profile, done) => {
    findOrCreateGoogleUser(profile).then(user => done(null, user || false), err => done(err));
}));

// Local (Email/Password) Strategy
passport.use(new LocalStrategy({
    usernameField: 'email'
}, async (email, password, done) => {
    try {
        // One generic message for every failure, and a hash comparison even when the
        // account is missing, so responses don't reveal which emails are registered.
        const INVALID = { message: 'Incorrect email or password' };
        const user = await User.findOne({ email: String(email).trim().toLowerCase() });
        const hash = (user && user.passwordHash) || DUMMY_HASH;
        const isMatch = await bcrypt.compare(String(password), hash);
        if (!user || !user.passwordHash || !isMatch) return done(null, false, INVALID);

        if (user.role === 'admin' && PUBLIC_DEFAULTS.includes(password)) {
            return done(null, false, {
                message: 'This admin account still has the default password, which is public, so sign-in is blocked. Set ADMIN_PASSWORD in the Render environment, redeploy, then sign in with it.'
            });
        }

        // Not worth making the person wait for
        User.updateOne({ _id: user._id }, { $set: { lastLoginAt: new Date() } }).catch(err => console.error('Last login not saved:', err.name));
        done(null, user);
    } catch (err) {
        done(err);
    }
}));

passport.googleEnabled = googleEnabled;
passport.findOrCreateGoogleUser = findOrCreateGoogleUser;
module.exports = passport;
