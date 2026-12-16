// The checkout page: plan, payment method, agreement, then Lynk.id or a QRIS order on the licence server. QRIS starts out as
// "coming soon" and turns on only when the site setting and the server both allow it.
import { asksForQris, cleanCode, createApi, isEmail, messageKey, offersQris, saveOrder } from './checkout-core.mjs';

const RESEND_AFTER_S = 60;

const form = document.querySelector('[data-checkout]');
const $ = (selector) => form.querySelector(selector);
const $$ = (selector) => [...form.querySelectorAll(selector)];
const messages = JSON.parse(document.querySelector('[data-checkout-messages]').textContent);
const api = createApi({ base: form.dataset.server, fetch: (...args) => fetch(...args) });
const lang = document.documentElement.lang === 'en' ? 'en' : 'id';

const plans = $$('input[name="plan"]');
const methods = $$('input[name="method"]');
const agree = $('input[name="agree"]');
const email = $('[data-email]');
const code = $('[data-code]');
const send = $('[data-send]');
const pay = $('[data-pay]');
const sendLabel = send.textContent;

const plan = () => plans.find((input) => input.checked) ?? plans[0];
const method = () => methods.find((input) => input.checked)?.value ?? 'lynk';

/** Shows `text` in an error line, or hides the line for null; `field` is the input it is about. */
function showError(line, text, field) {
  line.hidden = text === null;
  if (text !== null && line !== $('[data-error]')) line.textContent = text;
  field?.setAttribute('aria-invalid', String(text !== null));
  if (text !== null) field?.focus();
}
const emailError = (text) => showError($('[data-email-error]'), text, email);
const codeError = (text) => showError($('[data-code-error]'), text, code);
const payError = (text) => showError($('[data-pay-error]'), text);
const agreeError = (text) => showError($('[data-error]'), text, agree);

function showChoices() {
  const { dataset } = plan();
  $$('[data-out]').forEach((el) => { el.textContent = dataset[el.dataset.out]; });
  $$('[data-for]').forEach((el) => { el.hidden = el.dataset.for !== method(); });
}

// The emailed code --------------------------------------------------------------

/** The code request that is open: which email it went to, and the server's id for it. */
let challenge = null;
let cooldown;

/** Forgets the code, so one sent to an earlier email can never pay for the email now in the field. */
function resetCode() {
  challenge = null;
  clearInterval(cooldown);
  send.disabled = false;
  send.textContent = sendLabel;
  code.value = '';
  $('[data-code-sent]').hidden = true;
  codeError(null);
}

function startCooldown() {
  let left = RESEND_AFTER_S;
  const show = () => {
    send.disabled = left > 0;
    send.textContent = left > 0 ? `${send.dataset.resend} (${left})` : send.dataset.resend;
    if (left-- <= 0) clearInterval(cooldown);
  };
  clearInterval(cooldown);
  cooldown = setInterval(show, 1000);
  show();
}

async function sendCode() {
  if (send.disabled) return;
  const address = email.value.trim();
  if (!isEmail(address)) return emailError(messages.email_bad);
  // The last code stays usable until a new one is on its way: its email may only be slow.
  codeError(null);
  emailError(null);
  payError(null);
  send.disabled = true;
  try {
    const { challengeId } = await api.sendCode(address);
    if (email.value.trim() !== address) return; // The email changed meanwhile; the change already reset the button.
    challenge = { id: challengeId, address };
    code.value = '';
    $('[data-code-sent]').hidden = false;
    startCooldown();
    code.focus();
  } catch (e) {
    if (email.value.trim() !== address) return;
    send.disabled = false;
    emailError(messages[messageKey(e.code)]);
  }
}

send.addEventListener('click', sendCode);
email.addEventListener('keydown', (event) => {
  if (event.key !== 'Enter') return;
  event.preventDefault();
  sendCode();
});
email.addEventListener('input', () => {
  emailError(null);
  resetCode();
});
code.addEventListener('input', () => codeError(null));

// Paying --------------------------------------------------------------------------

async function payQris() {
  const address = email.value.trim();
  if (!isEmail(address)) return emailError(messages.email_bad);
  const digits = cleanCode(code.value);
  if (challenge?.address !== address || digits === null) return codeError(messages.code_needed);

  pay.disabled = true;
  try {
    const order = await api.create({ challengeId: challenge.id, code: digits, plan: plan().value, lang });
    saveOrder(localStorageOrNull(), order, Date.now());
    window.location.assign(order.payUrl);
    // The button stays off while the browser leaves; `pageshow` turns it on again for a buyer who comes back.
  } catch (e) {
    pay.disabled = false;
    const key = messageKey(e.code);
    if (key === 'code_wrong' || key === 'code_expired') codeError(messages[key]);
    else payError(messages[key]);
  }
}

/** Reading `localStorage` itself throws when the browser blocks it. */
function localStorageOrNull() {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (pay.disabled) return;
  payError(null);
  if (!agree.checked) return agreeError('');
  if (method() === 'qris') payQris();
  else window.location.assign(plan().dataset.url);
});
agree.addEventListener('change', () => agreeError(null));
[...plans, ...methods].forEach((input) => input.addEventListener('change', () => {
  payError(null);
  showChoices();
}));

// The price cards link here with ?plan=monthly or ?plan=yearly.
const wanted = new URLSearchParams(window.location.search).get('plan');
const match = plans.find((input) => input.value === wanted);
if (match) match.checked = true;
showChoices();
window.addEventListener('pageshow', (event) => {
  if (event.persisted) {
    pay.disabled = false;
    resetCode(); // The code paid for the order the buyer just came back from.
  }
  showChoices();
});

const { qris: mode } = form.dataset;
if (asksForQris(mode, window.location.search)) {
  api.methods().then((answer) => {
    if (!offersQris(mode, window.location.search, answer)) return;
    methods.find((input) => input.value === 'qris').disabled = false;
    $('[data-qris-choice]').classList.remove('is-disabled');
    $$('[data-qris-off]').forEach((el) => { el.hidden = true; });
    $$('[data-qris-on]').forEach((el) => { el.hidden = false; });
  }, () => {}); // No answer: QRIS stays "coming soon" and Lynk.id works as ever.
}
