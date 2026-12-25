/**
 * API security and privacy checks. Needs a throwaway MongoDB:
 *   TEST_MONGODB_URI=mongodb://127.0.0.1:27017 npm test
 * Uses (and drops) a database called aipm_test.
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const path = require('node:path');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const BASE = process.env.TEST_MONGODB_URI;
const PORT = 5077, URL_ = `http://127.0.0.1:${PORT}`;
const uri = BASE && BASE.replace(/\/+$/, '') + '/aipm_test';
let child, db, log = '';

class Client {
    constructor() { this.cookie = ''; this.ip = `10.0.${Math.floor(Math.random() * 250)}.${Math.floor(Math.random() * 250)}`; }
    async call(method, url, body, headers = {}) {
        const res = await fetch(URL_ + url, {
            method, redirect: 'manual',
            headers: { cookie: this.cookie, 'cf-connecting-ip': this.ip, ...(body === undefined ? {} : { 'content-type': 'application/json' }), ...headers },
            body: body === undefined ? undefined : typeof body === 'string' ? body : JSON.stringify(body)
        });
        const set = res.headers.getSetCookie().find(c => c.startsWith('aipm.sid='));
        if (set) this.cookie = set.split(';')[0];
        const text = await res.text();
        let data = text; try { data = JSON.parse(text); } catch (e) { }
        return { status: res.status, data, headers: res.headers };
    }
    login(email, password) { return this.call('POST', '/auth/login', { email, password }); }
}
let n = 0;
async function learner() {
    const c = new Client(), id = ++n;
    c.email = `learner${id}@test.local`; c.password = 'correct horse 1';
    const r = await c.call('POST', '/auth/signup', { username: `learner${id}`, name: `Learner ${id}`, email: c.email, password: c.password, role: 'admin' });
    assert.equal(r.status, 200, JSON.stringify(r.data)); assert.equal(r.data.user.role, 'learner');
    c.id = r.data.user.id; return c;
}
async function start(env = {}) {
    log = '';
    child = spawn('node', [path.join(__dirname, '../../server/index.js')], { env: { ...process.env, MONGODB_URI: uri, SESSION_SECRET: 'test', PORT: String(PORT), RENDER: 'true', ADMIN_PASSWORD: '', GOOGLE_CLIENT_ID: 'x', GOOGLE_CLIENT_SECRET: 'y', ...env } });
    child.stdout.on('data', d => { log += d; }); child.stderr.on('data', d => { log += d; });
    for (let i = 0; i < 100 && child.exitCode === null; i++) { if (/Content sync (done|failed)/.test(log)) return; await new Promise(r => setTimeout(r, 200)); }
    throw new Error('server did not start:\n' + log);
}
const stop = () => new Promise(r => { if (!child || child.exitCode !== null) return r(); child.once('exit', r); child.kill(); });

test('api', { skip: !BASE && 'TEST_MONGODB_URI is not set' }, async t => {
    db = await mongoose.createConnection(uri).asPromise();
    await db.dropDatabase();
    const users = db.collection('users');
    const admin = async (username, password) => users.insertOne({ username, name: username, email: `${username}@test.local`, role: 'admin', passwordHash: await bcrypt.hash(password, 4), avatar: 'https://example.com/a.png', createdAt: new Date() });
    await admin('defaultadmin', 'admin123'); await admin('boss', 'a good admin password');
    t.after(async () => { await stop(); await db.dropDatabase(); await db.close(); });
    await start();
    const boss = new Client(); assert.equal((await boss.login('boss@test.local', 'a good admin password')).status, 200);

    await t.test('default admin password is refused, then replaced by ADMIN_PASSWORD', async () => {
        const r = await new Client().login('defaultadmin@test.local', 'admin123');
        assert.equal(r.status, 401); assert.match(r.data.error, /default password/);
        assert.match(log, /SECURITY/);
        await stop(); await start({ ADMIN_PASSWORD: 'fresh admin password' });
        assert.equal((await new Client().login('defaultadmin@test.local', 'admin123')).status, 401);
        assert.equal((await new Client().login('defaultadmin@test.local', 'fresh admin password')).status, 200);
    });
    await t.test('security headers allow no inline or third-party code', async () => {
        const h = (await new Client().call('GET', '/')).headers, csp = h.get('content-security-policy');
        assert.doesNotMatch(csp, /unsafe|https:|\*/); assert.equal(h.get('x-frame-options'), 'DENY');
        assert.equal((await new Client().call('GET', '/auth/config')).headers.get('cache-control'), 'no-store');
    });
    await t.test('signed-out visitors and learners cannot reach protected routes', async () => {
        const out = new Client(), l = await learner();
        for (const p of ['/api/progress', '/api/content/cases', '/api/account/export', '/admin/overview']) assert.equal((await out.call('GET', p)).status, 401, p);
        assert.equal((await l.call('GET', '/admin/overview')).status, 403);
        assert.equal((await l.call('PUT', `/admin/users/${l.id}/role`, { role: 'admin' })).status, 403);
        assert.equal((await l.call('POST', '/admin/content/cases', {})).status, 403);
        assert.equal((await l.call('DELETE', `/admin/users/${boss.id || l.id}`)).status, 403);
    });
    await t.test('injection, cross-site and malformed requests are rejected', async () => {
        const c = new Client(), l = await learner();
        assert.equal((await c.call('POST', '/auth/login', { email: { $ne: null }, password: { $ne: null } })).status, 400);
        assert.equal((await l.call('PUT', '/api/progress', { startDate: '2026-01-01' }, { origin: 'https://evil.example' })).status, 403);
        assert.equal((await l.call('PUT', '/api/progress', '{bad')).status, 400);
        assert.equal((await l.call('PUT', '/api/progress', '{"items":{"__proto__":{"x":1}}}')).status, 400);
    });
    await t.test('hidden files, oversized requests and wrong addresses', async () => {
        const c = new Client();
        for (const p of ['/.env', '/.git/config', '/js/.hidden', '/%2eenv', '/package.json', '/nothing.php']) assert.equal((await c.call('GET', p)).status, 404, p);
        const lost = await c.call('GET', '/some/old/page'); assert.equal(lost.status, 302); assert.equal(lost.headers.get('location'), '/');
        assert.equal((await c.call('POST', '/auth/login', { email: 'a'.repeat(30000), password: 'x' })).status, 413);
    });
    await t.test('admin logins end within 12 hours', async () => {
        const c = new Client(), r = await c.login('boss@test.local', 'a good admin password');
        const hours = (new Date(r.headers.getSetCookie()[0].match(/Expires=([^;]+)/)[1]) - Date.now()) / 36e5;
        assert.ok(hours > 11 && hours <= 12, String(hours));
    });
    await t.test('weak and duplicate sign-ups are refused', async () => {
        const c = new Client(), l = await learner(), base = { username: 'newbie', name: 'N', email: 'newbie@test.local' };
        for (const password of ['short', 'password123', 'P@ssw0rd2026!', 'qwerty12345', 'aaaaaaaa', '19901225', 'abcd1234', 'newbie@test.local', 'Newbie#99', 'x'.repeat(73)]) assert.equal((await c.call('POST', '/auth/signup', { ...base, password })).status, 400, password);
        assert.equal((await c.call('POST', '/auth/signup', { ...base, email: l.email, password: 'a fine password' })).status, 400);
    });
    await t.test('progress keeps known fields and types only, and is private to its owner', async () => {
        const a = await learner(), b = await learner();
        await a.call('PUT', '/api/progress', { userId: b.id, learned: { w1: true, w2: 1 }, items: { p0w0i0: true, p0w0i1: 'yes' }, weeklyMetrics: { w1: { cases: '<img src=x onerror=alert(1)>', reading: 2 } }, overallMetrics: { cases: 3 }, decisionLogs: [{ cat: '<b>', text: 'note' }], mocksDone: { mock_a: true }, hack: 1 });
        const p = (await a.call('GET', '/api/progress')).data;
        assert.deepEqual(p.items, { p0w0i0: true }); assert.deepEqual(p.learned, { w1: true }); assert.deepEqual(p.weeklyMetrics.w1, { cases: 0, reading: 2, mocks: 0 });
        assert.equal(p.decisionLogs[0].cat, 'Technical'); assert.equal(p.hack, undefined);
        await a.call('PUT', '/api/progress', { startDate: '2026-01-05' });
        assert.deepEqual((await a.call('GET', '/api/progress')).data.mocksDone, { mock_a: true }, 'a partial save must not clear other fields');
        await a.call('PUT', '/api/progress', { mocksDone: {} });
        assert.deepEqual((await a.call('GET', '/api/progress')).data.mocksDone, {}, 'reset must clear');
        assert.deepEqual((await b.call('GET', '/api/progress')).data.items, {});
    });
    await t.test('changing the password checks the old one and ends other sessions', async () => {
        const a = await learner(), phone = new Client();
        await phone.login(a.email, a.password);
        assert.equal((await a.call('POST', '/api/account/password', { currentPassword: 'wrong', newPassword: 'another good one' })).status, 400);
        assert.equal((await a.call('POST', '/api/account/password', { currentPassword: a.password, newPassword: 'another good one' })).status, 200);
        assert.equal((await a.call('GET', '/auth/me')).status, 200); assert.equal((await phone.call('GET', '/auth/me')).status, 401);
        assert.equal((await new Client().login(a.email, a.password)).status, 401);
    });
    await t.test('people can export and delete their own data', async () => {
        const a = await learner(), phone = new Client(); await phone.login(a.email, a.password);
        await a.call('PUT', '/api/progress', { items: { p0w0i0: true } });
        const text = JSON.stringify((await a.call('GET', '/api/account/export')).data);
        assert.match(text, new RegExp(a.email)); assert.match(text, /p0w0i0/); assert.doesNotMatch(text, /passwordHash|\$2[aby]\$/);
        assert.equal((await a.call('DELETE', '/api/account', { confirm: 'DELETE', currentPassword: 'nope' })).status, 400);
        assert.equal((await a.call('DELETE', '/api/account', { confirm: 'DELETE', currentPassword: a.password })).status, 200);
        assert.equal(await users.countDocuments({ email: a.email }), 0);
        assert.equal(await db.collection('progresses').countDocuments({ userId: new mongoose.Types.ObjectId(a.id) }), 0);
        assert.equal((await phone.call('GET', '/auth/me')).status, 401);
    });
    await t.test('admin overview counts real practice and leaks nothing private', async () => {
        const a = await learner();
        await a.call('PUT', '/api/progress', { casesCompleted: { 'case_One': true, 'case_Two': true }, mocksDone: { m: true }, decisionLogs: [{ cat: 'Strategy', text: 'my private note' }] });
        const r = (await boss.call('GET', '/admin/overview')).data, row = r.users.find(u => u.email === a.email);
        assert.equal(row.cases, 2); assert.equal(row.mocks, 1);
        assert.doesNotMatch(JSON.stringify(r), /private note|\$2[aby]\$|googleId|passwordHash/);
        assert.equal(await users.countDocuments({ avatar: { $exists: true } }), 0, 'unused avatar links are removed');
    });
    await t.test('admin password reset forces a change before anything else works', async () => {
        const a = await learner();
        const temp = (await boss.call('POST', `/admin/users/${a.id}/reset-password`, {})).data.temporaryPassword;
        assert.equal((await a.call('GET', '/auth/me')).status, 401, 'old session ends');
        const c = new Client(); assert.equal((await c.login(a.email, temp)).data.user.mustChangePassword, true);
        assert.equal((await c.call('GET', '/api/progress')).status, 403);
        assert.equal((await c.call('POST', '/api/account/password', { currentPassword: temp, newPassword: 'my very own one' })).status, 200);
        assert.equal((await c.call('GET', '/api/progress')).status, 200);
    });
    await t.test('admin roles, deletion and self-protection', async () => {
        const a = await learner(), me = (await boss.call('GET', '/auth/me')).data.user.id;
        assert.equal((await boss.call('DELETE', `/admin/users/${me}`)).status, 400);
        assert.equal((await boss.call('PUT', `/admin/users/${a.id}/role`, { role: 'owner' })).status, 400);
        assert.equal((await boss.call('PUT', `/admin/users/${a.id}/role`, { role: 'admin' })).status, 200);
        await a.login(a.email, a.password); assert.equal((await a.call('GET', '/admin/overview')).status, 200);
        await boss.call('PUT', `/admin/users/${a.id}/role`, { role: 'learner' });
        assert.equal((await a.call('GET', '/admin/overview')).status, 401, 'losing the role ends the session');
        assert.equal((await boss.call('DELETE', `/admin/users/${a.id}`)).status, 200); assert.equal((await new Client().login(a.email, a.password)).status, 401);
    });
    await t.test('the app opens with one request, and the browser keeps the curriculum until it changes', async () => {
        const l = await learner(), out = new Client();
        assert.equal((await out.call('GET', '/api/start')).status, 401); assert.equal((await out.call('GET', '/api/content/all')).status, 401);
        const s = (await l.call('GET', '/api/start')).data, url = v => '/api/content/all?v=' + v;
        assert.equal(s.user.email, l.email); assert.deepEqual(s.progress.items, {}); assert.doesNotMatch(JSON.stringify(s), /passwordHash|\$2[aby]\$/);
        const all = await l.call('GET', url(s.contentVersion));
        assert.match(all.headers.get('cache-control'), /private.*immutable/); assert.equal(all.data.cases.length, 68); assert.equal(Object.keys(all.data.quizzes).length, 16);
        assert.equal((await l.call('GET', url('old'))).headers.get('cache-control'), 'no-store');
        assert.equal((await l.call('GET', '/api/start')).headers.get('cache-control'), 'no-store');
        const one = all.data.cases[1], was = one.hint;
        await boss.call('PUT', `/admin/content/cases/${one._id}`, { hint: 'changed' });
        const v2 = (await l.call('GET', '/api/start')).data.contentVersion; assert.notEqual(v2, s.contentVersion, 'an admin edit reaches learners');
        assert.equal((await l.call('GET', url(v2))).data.cases.find(c => c._id === one._id).hint, 'changed');
        await boss.call('PUT', `/admin/content/cases/${one._id}`, { hint: was });
    });
    await t.test('admin content: add, validate, edit, clear, delete', async () => {
        const good = { title: 'T1', desc: 'd', co: 'C', cat: 'Strategy', level: 'Easy', solution: 's', extra: 'x', _id: 'zzz' };
        assert.equal((await boss.call('POST', '/admin/content/cases', { ...good, level: 'Impossible' })).status, 400);
        assert.equal((await boss.call('POST', '/admin/content/cases', { ...good, videoUrl: 'javascript:alert(1)' })).status, 400);
        assert.equal((await boss.call('POST', '/admin/content/__proto__', good)).status, 400);
        const it = (await boss.call('POST', '/admin/content/cases', good)).data; assert.equal(it.extra, undefined);
        assert.equal((await boss.call('POST', '/admin/content/cases', good)).status, 400, 'duplicate');
        assert.equal((await boss.call('PUT', `/admin/content/cases/${it._id}`, { solution: '' })).data.solution, '');
        assert.equal((await boss.call('DELETE', `/admin/content/cases/${it._id}`)).status, 200);
        const cs = db.collection('casestudies'), one = await cs.findOne({});
        await boss.call('PUT', `/admin/content/cases/${one._id}`, { hint: '' });
        await db.collection('skillquizzes').updateOne({ skillId: 'rag' }, { $set: { levels: { 1: [{ q: 'filler' }] } } });
        await stop(); await start();
        assert.equal((await cs.findOne({ _id: one._id })).hint, '', 'the startup sync keeps an edited item as it is');
        assert.equal(Object.keys((await db.collection('skillquizzes').findOne({ skillId: 'rag' })).levels).length, 3, 'old quizzes are replaced');
    });
    await t.test('new wording in the repo reaches the database; admin edits, deletions and ticks are safe', async () => {
        const ms = db.collection('mockinterviews'), l = await learner(), v = async () => (await l.call('GET', '/api/start')).data.contentVersion;
        const reworded = await ms.findOne({ was: { $exists: true } }), [edited, gone, renamed] = await ms.find({ was: { $exists: false } }).limit(3).toArray();
        const count = await ms.countDocuments();
        // As an older version of the site left it
        await ms.updateOne({ _id: reworded._id }, { $set: { q: reworded.was, solution: 'old answer', flow: 'old' }, $unset: { was: '' } });
        await db.collection('phases').updateOne({ phaseIndex: 0 }, { $set: { name: 'old name', 'weeks.0.items.0.text': 'old task' } });
        await boss.call('PUT', `/admin/content/interviews/${edited._id}`, { solution: 'my own answer' });
        const r = (await boss.call('PUT', `/admin/content/interviews/${renamed._id}`, { q: 'A new name' })).data;
        assert.equal(r.was, renamed.q, 'the first wording is kept, because ticks are saved under it');
        assert.equal((await boss.call('PUT', `/admin/content/interviews/${renamed._id}`, { q: edited.q })).status, 400, 'two questions cannot share a name');
        await boss.call('DELETE', `/admin/content/interviews/${gone._id}`);
        await stop(); await start();
        const now = await ms.findOne({ _id: reworded._id });
        assert.deepEqual([now.q, now.was, now.solution, now.flow], [reworded.q, reworded.was, reworded.solution, reworded.flow]);
        assert.equal((await ms.findOne({ _id: edited._id })).solution, 'my own answer');
        assert.equal((await ms.findOne({ _id: renamed._id })).q, 'A new name');
        assert.equal(await ms.countDocuments(), count - 1, 'nothing comes back or is added twice');
        const p = await db.collection('phases').findOne({ phaseIndex: 0 });
        assert.notEqual(p.name, 'old name'); assert.notEqual(p.weeks[0].items[0].text, 'old task'); assert.ok(p.weeks[0].quiz[0].why);
        const before = await v(); await stop(); await start();
        assert.equal(await v(), before, 'a restart alone does not make every browser download it all again');
    });
    await t.test('Google sign-in cannot be used to keep a planted password', async () => {
        const squatter = await learner();
        process.env.GOOGLE_CLIENT_ID = 'x'; process.env.GOOGLE_CLIENT_SECRET = 'y';
        const passport = require('../../server/config/passport');
        await mongoose.connect(uri);
        const profile = v => ({ id: 'g1', displayName: 'Owner', emails: [{ value: squatter.email, verified: v }], _json: { email_verified: v } });
        assert.equal(await passport.findOrCreateGoogleUser(profile(false)), null);
        const u = await passport.findOrCreateGoogleUser(profile(true));
        assert.equal(String(u._id), squatter.id); assert.equal(u.passwordHash, undefined);
        await mongoose.connection.close();
        assert.equal((await squatter.call('GET', '/auth/me')).status, 401); assert.equal((await new Client().login(squatter.email, squatter.password)).status, 401);
        // A temporary password, and whoever is logged in with it, stop working at the first Google login
        await mongoose.connect(uri);
        const helped = await learner();
        await users.updateOne({ email: helped.email }, { $set: { googleId: 'g2', emailVerified: true, mustChangePassword: true } });
        const h = await passport.findOrCreateGoogleUser({ id: 'g2', emails: [{ value: helped.email, verified: true }] });
        assert.equal(h.passwordHash, undefined); assert.equal(h.mustChangePassword, false);
        // Owning an admin's email address does not open the admin account
        assert.equal(await passport.findOrCreateGoogleUser({ id: 'g3', emails: [{ value: 'boss@test.local', verified: true }] }), null);
        await mongoose.connection.close();
        assert.equal((await helped.call('GET', '/auth/me')).status, 401); assert.equal((await new Client().login(helped.email, helped.password)).status, 401);
        const go = await new Client().call('GET', '/auth/google'); assert.equal(go.status, 302); assert.match(go.headers.get('location'), /[?&]state=/);
        assert.match((await new Client().call('GET', '/auth/google/callback?code=x&state=forged')).headers.get('location'), /google_auth_failed/);
    });
    await t.test('login limits follow the visitor and the account, not the proxy', async () => {
        const a = await learner(), bad = new Client(); let last;
        for (let i = 0; i < 21; i++) last = await bad.login(`nobody${i}@test.local`, 'wrong password');
        assert.equal(last.status, 429, 'one address');
        assert.equal((await new Client().login(a.email, a.password)).status, 200, 'other visitors are not affected');
        for (let i = 0; i < 25; i++) await bad.login('boss@test.local', 'wrong password');
        assert.equal((await new Client().login('boss@test.local', 'a good admin password')).status, 200, 'one address cannot lock someone out');
        const tries = await Promise.all(Array.from({ length: 101 }, () => new Client().login('boss@test.local', 'wrong password')));
        assert.ok(tries.some(r => r.status === 429), 'one account from many addresses');
        const thief = await learner();
        for (let i = 0; i < 21; i++) last = await thief.call('DELETE', '/api/account', { confirm: 'DELETE', currentPassword: 'guess ' + i });
        assert.equal(last.status, 429, 'the delete form cannot be used to guess a password');
    });
    await t.test('the server stays up, and pages open, while the database is unreachable', async () => {
        await stop();
        child = spawn('node', [path.join(__dirname, '../../server/index.js')], { env: { ...process.env, MONGODB_URI: 'mongodb://127.0.0.1:1/x?serverSelectionTimeoutMS=500', SESSION_SECRET: 'test', PORT: String(PORT), RENDER: 'true' } });
        await new Promise(r => setTimeout(r, 4000));
        assert.equal(child.exitCode, null, 'still running');
        const c = new Client(); c.cookie = 'aipm.sid=s%3Aanything.sig';
        assert.equal((await c.call('GET', '/dashboard.html')).status, 200);
        assert.equal((await c.call('GET', '/auth/me')).status, 503);
    });
    await t.test('no personal data in the logs', () => { assert.doesNotMatch(log, /@test\.local|Learner \d/); });
});
