// The checkout page's rules without the page: when QRIS shows, how server errors read, and the order the browser keeps.
import assert from 'node:assert/strict';
import test from 'node:test';
import {
  asksForQris, cleanCode, createApi, formatPaidUntil, isEmail, loadOrder, messageKey, nextPollMs, offersQris, saveOrder,
} from '../../assets/checkout-core.mjs';

const DAY = 86_400_000;
const order = { orderId: 'CW-PR-1', orderToken: 'a.b', payUrl: 'https://pay.sumopod.com/link/1' };

function memoryStorage() {
  const items = new Map();
  return { getItem: (k) => items.get(k) ?? null, setItem: (k, v) => items.set(k, String(v)), removeItem: (k) => items.delete(k) };
}
const blocked = () => { throw new Error('SecurityError'); };
const blockedStorage = { getItem: blocked, setItem: blocked, removeItem: blocked };

/** An API whose fetch answers with `status` and `body`, recording the requests. */
function apiWith(status, body) {
  const seen = [];
  const fetch = async (url, init = {}) => {
    seen.push({ url, method: init.method ?? 'GET', headers: init.headers ?? {}, body: init.body === undefined ? undefined : JSON.parse(init.body) });
    return new Response(typeof body === 'string' ? body : JSON.stringify(body), { status });
  };
  return { api: createApi({ base: 'https://licence.test', fetch }), seen };
}

test('QRIS shows only when the site setting and the server both allow it', () => {
  assert.equal(offersQris('on', '', { qris: true }), true);
  assert.equal(offersQris('on', '', { qris: false }), false);
  assert.equal(offersQris('on', '', null), false);
  assert.equal(offersQris('preview', '', { qris: true }), false);
  assert.equal(offersQris('preview', '?plan=yearly&qris=1', { qris: true }), true);
  assert.equal(offersQris('preview', '?qris=1', { qris: false }), false);
  assert.equal(offersQris('off', '?qris=1', { qris: true }), false);
  assert.equal(offersQris(undefined, '?qris=1', { qris: true }), false);
});

test('an email needs a name, an @ and a domain with a dot', () => {
  for (const good of ['a@b.id', '  angga.k+pro@mail.example.com ']) assert.equal(isEmail(good), true, good);
  for (const bad of ['', 'angga', 'a@b', 'a b@c.id', 'a@@c.id', 'a@c.id, b@c.id']) assert.equal(isEmail(bad), false, bad);
});

test('a code is six digits, however it was pasted', () => {
  assert.equal(cleanCode(' 123-456 '), '123456');
  assert.equal(cleanCode('12345'), null);
  assert.equal(cleanCode('1234567'), null);
  assert.equal(cleanCode('12345a'), null);
});

test('every server error has a message, and an unknown one the general message', () => {
  const keys = {
    invalid_otp: 'code_wrong', expired_otp: 'code_expired', rate_limited: 'too_many', mail_unavailable: 'mail_down',
    payments_not_configured: 'qris_off', payment_gateway_error: 'gateway', account_suspended: 'suspended', offline: 'offline',
    something_new: 'generic', toString: 'generic',
  };
  for (const [code, key] of Object.entries(keys)) assert.equal(messageKey(code), key, code);
});

test('the API sends what the server expects', async () => {
  const otp = apiWith(200, { challengeId: 'c1' });
  assert.deepEqual(await otp.api.sendCode('a@b.id'), { challengeId: 'c1' });
  assert.equal(otp.seen[0].url, 'https://licence.test/v1/auth/otp/start');
  assert.deepEqual(otp.seen[0].body, { email: 'a@b.id' });

  const created = apiWith(200, order);
  await created.api.create({ challengeId: 'c1', code: '123456', plan: 'yearly', lang: 'en' });
  assert.equal(created.seen[0].url, 'https://licence.test/v1/checkout/create');
  assert.equal(created.seen[0].method, 'POST');
  assert.deepEqual(created.seen[0].body, { challengeId: 'c1', code: '123456', plan: 'yearly', lang: 'en' });

  const status = apiWith(200, { status: 'pending' });
  await status.api.status('a.b');
  assert.equal(status.seen[0].url, 'https://licence.test/v1/checkout/status');
  assert.equal(status.seen[0].headers.authorization, 'Bearer a.b');
});

test('a failed request carries the server code, or offline when nothing answered', async () => {
  await assert.rejects(apiWith(401, { error: 'invalid_otp' }).api.create({}), { code: 'invalid_otp' });
  await assert.rejects(apiWith(502, '<html>Bad gateway</html>').api.methods(), { code: 'http_502' });
  await assert.rejects(apiWith(200, '<html>not json</html>').api.methods(), { code: 'http_200' });
  const down = createApi({ base: 'https://licence.test', fetch: async () => { throw new TypeError('Failed to fetch'); } });
  await assert.rejects(down.methods(), { code: 'offline' });
});

test('the browser keeps an order for 7 days', () => {
  const storage = memoryStorage();
  saveOrder(storage, order, 1000);
  assert.deepEqual(loadOrder(storage, 1000 + 7 * DAY), order);
  assert.equal(loadOrder(storage, 1001 + 7 * DAY), null);
  assert.equal(storage.getItem('cw-checkout-order'), null);
});

test('a blocked, empty or broken store means no order, never an error', () => {
  assert.doesNotThrow(() => saveOrder(blockedStorage, order, 0));
  assert.equal(loadOrder(blockedStorage, 0), null);
  assert.equal(loadOrder(memoryStorage(), 0), null);
  for (const broken of ['{', 'null', '{"orderId":"x"}', '[]']) {
    const storage = memoryStorage();
    storage.setItem('cw-checkout-order', broken);
    assert.equal(loadOrder(storage, 0), null, broken);
  }
});

test('the status page asks every 5 seconds for 10 minutes, then waits to be asked', () => {
  assert.equal(nextPollMs(0, 0), 5000);
  assert.equal(nextPollMs(0, 599_999), 5000);
  assert.equal(nextPollMs(0, 600_000), null);
});

test('the paid date reads as in the receipt: the day in Jakarta', () => {
  const paidUntil = Date.parse('2026-11-22T17:00:00Z') / 1000; // 23 November, 00:00 WIB
  assert.equal(formatPaidUntil(paidUntil, 'id'), '23 November 2026');
  assert.equal(formatPaidUntil(paidUntil - 1, 'en'), '22 November 2026');
});

test('the page asks the server only when its answer could show QRIS', () => {
  assert.equal(asksForQris('on', ''), true);
  assert.equal(asksForQris('preview', '?qris=1'), true);
  assert.equal(asksForQris('preview', '?plan=yearly'), false);
  assert.equal(asksForQris('off', '?qris=1'), false);
  assert.equal(asksForQris(undefined, '?qris=1'), false);
});

test('a server that never answers, or stops halfway, reads as no connection', { timeout: 1000 }, async () => {
  // The timer stands in for the open connection: a timeout signal alone does not keep Node running.
  const aborted = (signal) => new Promise((_, reject) => {
    const connection = setTimeout(() => {}, 1000);
    signal.addEventListener('abort', () => { clearTimeout(connection); reject(signal.reason); });
  });
  const silent = createApi({ base: '', timeoutMs: 20, fetch: (_url, { signal }) => aborted(signal) });
  await assert.rejects(silent.status('a.b'), { code: 'offline' });
  const halfway = createApi({ base: '', timeoutMs: 20, fetch: async (_url, { signal }) => ({ ok: true, status: 200, json: () => aborted(signal) }) });
  await assert.rejects(halfway.methods(), { code: 'offline' });
});
