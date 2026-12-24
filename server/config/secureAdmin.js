/**
 * Runs when the database connects. An admin account that still has the default password
 * from the public repository gets ADMIN_PASSWORD if it is set; either way every session
 * opened with the default password ends. Sign-in with it is refused in config/passport.js.
 */
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const { PUBLIC_DEFAULTS, passwordProblem, hashPassword } = require('../lib/passwords');

async function secureAdmin() {
    // Older versions stored the Google profile picture link, which nothing used
    await User.collection.updateMany({ avatar: { $exists: true } }, { $unset: { avatar: '' } });

    const admins = await User.find({ role: 'admin', passwordHash: { $exists: true } });
    for (const user of admins) {
        const checks = await Promise.all(PUBLIC_DEFAULTS.map(p => bcrypt.compare(p, user.passwordHash)));
        if (!checks.some(Boolean)) continue;
        const next = process.env.ADMIN_PASSWORD || '';
        const problem = next ? passwordProblem(next, user) : 'ADMIN_PASSWORD is not set';
        if (!problem) {
            user.passwordHash = await hashPassword(next);
            console.log('An admin account had the public default password; it now uses ADMIN_PASSWORD.');
        } else {
            console.error(`SECURITY: an admin account has the public default password and cannot sign in (${problem}). Set ADMIN_PASSWORD and redeploy.`);
        }
        user.sessionVersion = (user.sessionVersion || 0) + 1;
        await user.save();
    }
}
module.exports = { secureAdmin };
