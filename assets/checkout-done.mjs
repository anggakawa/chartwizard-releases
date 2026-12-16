// The page Sumopod sends a QRIS buyer back to. It asks the licence server about the order this browser started, and keeps
// asking until the payment is in; a buyer who returns from their banking app gets a fresh answer at once.
import { createApi, formatPaidUntil, loadOrder, messageKey, nextPollMs } from './checkout-core.mjs';

const root = document.querySelector('[data-pay-status]');
const $ = (selector) => root.querySelector(selector);
const $$ = (selector) => [...root.querySelectorAll(selector)];
const messages = JSON.parse(document.querySelector('[data-checkout-messages]').textContent);
const api = createApi({ base: root.dataset.server, fetch: (...args) => fetch(...args) });

const order = (() => {
  try {
    return loadOrder(window.localStorage, Date.now());
  } catch {
    return null; // The browser blocks storage.
  }
})();
const startedAt = Date.now();
let timer;
let busy = false;
let done = false;

function show(state) {
  $$('[data-state]').forEach((el) => { el.hidden = el.dataset.state !== state; });
}

function showPending(payUrl) {
  if (payUrl) $('[data-pay-again]').href = payUrl;
  const polling = nextPollMs(startedAt, Date.now()) !== null;
  $('[data-polling]').hidden = !polling;
  $$('[data-stopped]').forEach((el) => { el.hidden = polling; });
  show('pending');
}

function showAnswer(answer) {
  if (answer.status === 'pending') return showPending(answer.payUrl);
  done = true;
  if (answer.status !== 'completed') return show('closed');
  $('[data-paid-until]').textContent = formatPaidUntil(answer.paidUntil, document.documentElement.lang);
  show('completed');
}

async function check() {
  if (busy || done) return;
  busy = true;
  clearTimeout(timer);
  $('[data-check]').disabled = true;
  const error = $('[data-status-error]');
  try {
    showAnswer(await api.status(order.orderToken));
    error.hidden = true;
  } catch (e) {
    if (e.code === 'unauthorized') {
      done = true;
      error.hidden = true;
      show('missing');
    } else {
      showPending(order.payUrl);
      error.textContent = messages[messageKey(e.code)];
      error.hidden = false;
    }
  }
  busy = false;
  $('[data-check]').disabled = false;
  const wait = nextPollMs(startedAt, Date.now());
  if (!done && wait !== null) timer = setTimeout(check, wait);
}

if (order === null) show('missing');
else {
  $('[data-order-id]').textContent = order.orderId;
  $('[data-order]').hidden = false;
  $('[data-check]').addEventListener('click', check);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) check(); });
  check();
}
