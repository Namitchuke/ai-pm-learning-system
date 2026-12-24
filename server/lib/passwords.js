const bcrypt = require('bcryptjs');
const crypto = require('crypto');

// The seed script used to create the admin with this password, and it is in the public
// git history. It must never work again for an admin account.
const PUBLIC_DEFAULTS = ['admin123'];

const COMMON = new Set(['password', 'password1', 'password123', '12345678', '123456789', '1234567890', 'qwerty123',
    'qwertyuiop', 'iloveyou', 'admin123', 'admin1234', 'welcome1', 'welcome123', 'letmein123', 'abc12345', '11111111', '00000000']);

/** Returns an error message, or '' when the password is acceptable. */
function passwordProblem(pw, { email = '', username = '' } = {}) {
    if (typeof pw !== 'string' || pw.length < 8) return 'Use at least 8 characters for your password';
    // bcrypt ignores everything past 72 bytes
    if (Buffer.byteLength(pw) > 72) return 'Use a password shorter than 72 characters';
    const low = pw.toLowerCase();
    if (COMMON.has(low) || (email && low === email.toLowerCase()) || (username && low === username.toLowerCase())) {
        return 'That password is too easy to guess. Pick a different one';
    }
    return '';
}
const hashPassword = pw => bcrypt.hash(pw, 12);
const temporaryPassword = () => crypto.randomBytes(9).toString('base64url');

module.exports = { PUBLIC_DEFAULTS, passwordProblem, hashPassword, temporaryPassword };
