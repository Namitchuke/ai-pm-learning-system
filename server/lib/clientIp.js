/**
 * The visitor's address, for rate limiting.
 *
 * On Render every request arrives through Cloudflare and then Render's own proxies, so
 * req.ip is one of a few shared proxy addresses: visitors would share one limit. Cloudflare
 * sets CF-Connecting-IP itself (a client cannot send its own), so it is used there only.
 */
const net = require('net');
const { ipKeyGenerator } = require('express-rate-limit');

function clientIp(req) {
    const cf = process.env.RENDER ? req.get('cf-connecting-ip') : '';
    return ipKeyGenerator(cf && net.isIP(cf.trim()) ? cf.trim() : (req.ip || '0.0.0.0'));
}
module.exports = { clientIp };
