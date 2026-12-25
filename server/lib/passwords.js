const bcrypt = require('bcryptjs');
const crypto = require('crypto');

// The seed script used to create the admin with this password, and it is in the public
// git history. It must never work again for an admin account.
const PUBLIC_DEFAULTS = ['admin123'];

// Words that start most leaked passwords. "P@ssw0rd2026!" counts as "password".
const COMMON = new Set(('password passwort passcode pass admin administrator root user guest login welcome letmein changeme secret master default test testing temp ' +
    'qwerty qwertyuiop qwert qazwsx asdf asdfgh asdfghjkl zxcv zxcvbn zxcvbnm abc abcd abcde abcdef abcdefg abcdefgh iloveyou love lovely sunshine princess ' +
    'monkey dragon football cricket baseball superman batman pokemon computer internet google facebook whatsapp samsung india bharat krishna ganesh sairam ' +
    'jaihind mumbai delhi bangalore hello freedom whatever trustno flower shadow summer winter spring aipm aipmlearning learning learner product productmanager').split(' '));
const LOOKALIKES = { 0: 'o', 1: 'l', 3: 'e', 4: 'a', 5: 's', 7: 't', '@': 'a', $: 's', '!': 'i' };
/** The word inside a password: no digits or symbols around it, and look-alikes turned back into letters. */
const core = s => String(s || '').toLowerCase().replace(/^[^a-z]+|[^a-z]+$/g, '').replace(/[013457@$!]/g, c => LOOKALIKES[c]);

/** Returns an error message, or '' when the password is acceptable. */
function passwordProblem(pw, { email = '', username = '', name = '', role = '' } = {}) {
    const min = role === 'admin' ? 12 : 8;
    if (typeof pw !== 'string' || pw.length < min) return `Use at least ${min} characters for your password`;
    // bcrypt ignores everything past 72 bytes
    if (Buffer.byteLength(pw) > 72) return 'Use a password shorter than 72 characters';
    const word = core(pw), own = [email, email.split('@')[0], username, name, ...name.split(/\s+/)].map(core).filter(x => x.length > 1);
    if (!/[a-z]/i.test(pw) && !/[^\x00-\x7f]/.test(pw)) return 'Use some letters too. Numbers alone are easy to guess';
    if (new Set(pw).size < 5 || COMMON.has(word) || own.includes(word)) return 'That password is too easy to guess. Pick a different one';
    return '';
}
const hashPassword = pw => bcrypt.hash(pw, 12);
const temporaryPassword = () => crypto.randomBytes(9).toString('base64url');

module.exports = { PUBLIC_DEFAULTS, passwordProblem, hashPassword, temporaryPassword };
