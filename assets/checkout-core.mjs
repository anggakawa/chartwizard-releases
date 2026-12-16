// The checkout's rules and its calls to the licence server, without the page, so they can be tested with `node --test`.

const ORDER_KEY = 'cw-checkout-order';
const ORDER_TTL_MS = 7 * 86_400_000;
const POLL_MS = 5000;
const POLL_FOR_MS = 10 * 60_000;
/** Longer than the server waits for Sumopod (15 s), so a slow order is not given up on here. */
const ANSWER_WITHIN_MS = 30_000;

/**
 * Whether the page may show QRIS, and so needs to ask the server. `mode` is the site setting `qris_checkout`; `preview` shows
 * QRIS only to someone who opens the page with ?qris=1.
 */
export const asksForQris = (mode, search) =>
  mode === 'on' || (mode === 'preview' && new URLSearchParams(search).get('qris') === '1');

export const offersQris = (mode, search, methods) => methods?.qris === true && asksForQris(mode, search);

export const isEmail = (text) => /^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]+$/.test(text.trim());

/** The six digits of a code typed or pasted with spaces or dashes, or null. */
export function cleanCode(text) {
  const code = text.replace(/[\s-]/g, '');
  return /^\d{6}$/.test(code) ? code : null;
}

const MESSAGE_KEYS = new Map([
  ['invalid_otp', 'code_wrong'],
  ['expired_otp', 'code_expired'],
  ['rate_limited', 'too_many'],
  ['mail_unavailable', 'mail_down'],
  ['payments_not_configured', 'qris_off'],
  ['payment_gateway_error', 'gateway'],
  ['account_suspended', 'suspended'],
  ['offline', 'offline'],
]);

/** Which of the page's messages explains a server error. */
export const messageKey = (code) => MESSAGE_KEYS.get(code) ?? 'generic';

/** `code` is the server's error code, `offline` when nothing answered, or `http_<status>` for a reply that is not ours. */
export class ApiError extends Error {
  constructor(code) {
    super(code);
    this.code = code;
  }
}

export function createApi({ base, fetch, timeoutMs = ANSWER_WITHIN_MS }) {
  async function call(path, init) {
    const signal = AbortSignal.timeout?.(timeoutMs); // Safari before 16 has no timeout() and waits as long as it likes.
    let res;
    try {
      res = await fetch(base + path, { ...init, signal });
    } catch {
      throw new ApiError('offline');
    }
    const body = await res.json().catch(() => null);
    if (body === null && signal?.aborted) throw new ApiError('offline');
    if (!res.ok || body === null) throw new ApiError(typeof body?.error === 'string' ? body.error : `http_${res.status}`);
    return body;
  }
  const post = (path, body) => call(path, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
  return {
    methods: () => call('/v1/payments/methods'),
    sendCode: (email) => post('/v1/auth/otp/start', { email }),
    create: ({ challengeId, code, plan, lang }) => post('/v1/checkout/create', { challengeId, code, plan, lang }),
    status: (orderToken) => call('/v1/checkout/status', { headers: { authorization: `Bearer ${orderToken}` } }),
  };
}

/** Keeps the order for the status page. Storage may be full or blocked; the receipt email still reaches the buyer. */
export function saveOrder(storage, { orderId, orderToken, payUrl }, now) {
  try {
    storage.setItem(ORDER_KEY, JSON.stringify({ orderId, orderToken, payUrl, savedAt: now }));
  } catch {
    // The status page then says it has no order in this browser.
  }
}

export function loadOrder(storage, now) {
  try {
    const saved = JSON.parse(storage.getItem(ORDER_KEY));
    if (typeof saved?.orderToken !== 'string' || typeof saved.savedAt !== 'number') return null;
    if (now - saved.savedAt > ORDER_TTL_MS) {
      storage.removeItem(ORDER_KEY);
      return null;
    }
    const { orderId, orderToken, payUrl } = saved;
    return { orderId, orderToken, payUrl };
  } catch {
    return null;
  }
}

/** How long to wait before asking for the status again, or null once the page should wait for the buyer. */
export const nextPollMs = (startedAt, now) => (now - startedAt < POLL_FOR_MS ? POLL_MS : null);

/** The paid date as the receipt prints it: the day in WIB. */
export const formatPaidUntil = (seconds, lang) =>
  new Intl.DateTimeFormat(lang === 'en' ? 'en-GB' : 'id-ID', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Jakarta' })
    .format(new Date(seconds * 1000));
