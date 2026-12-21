import {
  answer,
  detectLanguage,
  toSpeech,
  GREETING,
  STARTERS,
  PITCH,
  PROFILE,
} from './knowledge-engine.js';
import { createSpeech } from './speech.js';

const $ = (sel) => document.querySelector(sel);

const els = {
  avatar: $('#avatar'),
  pitchBtn: $('#pitch-btn'),
  voiceToggle: $('#voice-toggle'),
  voiceState: $('#voice-state'),
  stopBtn: $('#stop-btn'),
  hint: $('#speech-hint'),
  log: $('#chat-log'),
  starters: $('#starters'),
  form: $('#composer'),
  input: $('#chat-input'),
  projects: $('#project-cards'),
  certs: $('#cert-list'),
  skills: $('#skill-tags'),
  source: $('#engine-source'),
};

let msgCounter = 0;
let busy = false;
let backendAvailable = false;
let activeReplayId = null;

// ---------------------------------------------------------------------------
// Voorleesstem
// ---------------------------------------------------------------------------
const speech = createSpeech({ onStateChange: renderSpeechState });

function renderSpeechState({ speaking, enabled, id } = {}) {
  els.avatar.dataset.speaking = speaking ? 'true' : 'false';
  els.stopBtn.hidden = !speaking;
  els.voiceState.textContent = enabled ? 'Aan' : 'Uit';
  els.voiceToggle.setAttribute('aria-pressed', String(enabled));
  els.voiceToggle.classList.toggle('is-off', !enabled);
  els.pitchBtn.classList.toggle('is-active', Boolean(speaking && id === 'pitch'));

  if (activeReplayId) {
    const prev = document.querySelector(`[data-replay="${activeReplayId}"]`);
    if (prev) prev.classList.remove('is-playing');
  }
  activeReplayId = speaking && id ? id : null;
  if (activeReplayId) {
    const btn = document.querySelector(`[data-replay="${activeReplayId}"]`);
    if (btn) btn.classList.add('is-playing');
  }
}

if (!speech.supported) {
  els.hint.textContent = 'Voorlezen wordt niet ondersteund in deze browser. De chat werkt gewoon.';
  els.voiceToggle.disabled = true;
  els.voiceState.textContent = 'n.v.t.';
  els.pitchBtn.querySelector('span').textContent = 'Lees mijn pitch';
}

els.voiceToggle.addEventListener('click', () => {
  const on = speech.toggle();
  els.hint.textContent = on ? 'Voorleesstem staat aan: antwoorden worden hardop voorgelezen.' : 'Voorleesstem staat uit.';
});

els.stopBtn.addEventListener('click', () => speech.stop());

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && speech.speaking) speech.stop();
});

els.pitchBtn.addEventListener('click', () => {
  if (speech.speaking && activeReplayId === 'pitch') {
    speech.stop();
    return;
  }
  if (!document.querySelector('[data-replay="pitch"]') && !els.log.querySelector('.msg--pitch')) {
    addMessage('bot', PITCH.nl, { lang: 'nl', label: 'Pitch', replayId: 'pitch' });
    els.log.lastElementChild.classList.add('msg--pitch');
  }
  if (speech.supported) {
    if (!speech.enabled) speech.setEnabled(true);
    speech.speak(PITCH.nl, { lang: 'nl', id: 'pitch' });
  }
});

function speakReply(text, lang, id) {
  if (!speech.supported || !speech.enabled) return;
  speech.speak(toSpeech(text, lang), { lang, id });
}

// ---------------------------------------------------------------------------
// Chat-rendering (veilig: alles wordt ge-escaped)
// ---------------------------------------------------------------------------
function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
}

function linkify(escaped) {
  return escaped
    .replace(/https?:\/\/[^\s<]+[^\s<.,;:)!?]/g, (url) => {
      const label = url.replace(/^https?:\/\/(www\.)?/, '');
      return `<a href="${url}" target="_blank" rel="noopener">${label}</a>`;
    })
    .replace(/\b([\w.+-]+@[\w-]+\.[\w.]+[a-z])\b/gi, '<a href="mailto:$1">$1</a>')
    .replace(/\+31 6 55 17 77 45/g, '<a href="tel:+31655177745">+31 6 55 17 77 45</a>')
    .replace(/(^|[\s(])(newanna\.nl)\b/g, '$1<a href="https://newanna.nl" target="_blank" rel="noopener">$2</a>');
}

export function formatText(text) {
  const blocks = String(text).trim().split(/\n{2,}/);
  return blocks
    .map((block) => {
      const lines = block.split('\n');
      if (lines.every((l) => /^\s*-\s+/.test(l))) {
        return `<ul>${lines.map((l) => `<li>${linkify(escapeHtml(l.replace(/^\s*-\s+/, '')))}</li>`).join('')}</ul>`;
      }
      return `<p>${lines.map((l) => linkify(escapeHtml(l))).join('<br>')}</p>`;
    })
    .join('');
}

function scrollToEnd() {
  els.log.scrollTo({ top: els.log.scrollHeight, behavior: 'smooth' });
}

function addMessage(role, text, { lang = 'nl', label = '', replayId = null, suggestions = [] } = {}) {
  const id = replayId || `m${++msgCounter}`;
  const wrap = document.createElement('div');
  wrap.className = `msg msg--${role}`;
  wrap.lang = lang;

  const bubble = document.createElement('div');
  bubble.className = 'msg__bubble';
  if (label) {
    const tag = document.createElement('span');
    tag.className = 'msg__tag';
    tag.textContent = label;
    bubble.appendChild(tag);
  }
  const body = document.createElement('div');
  body.className = 'msg__body';
  if (role === 'bot') body.innerHTML = formatText(text);
  else body.textContent = text;
  bubble.appendChild(body);
  wrap.appendChild(bubble);

  if (role === 'bot') {
    const tools = document.createElement('div');
    tools.className = 'msg__tools';
    if (speech.supported) {
      const replay = document.createElement('button');
      replay.type = 'button';
      replay.className = 'icon-btn';
      replay.dataset.replay = id;
      const replayLabel = lang === 'en' ? 'Read this answer aloud' : 'Lees dit antwoord voor';
      replay.setAttribute('aria-label', replayLabel);
      replay.title = replayLabel;
      replay.innerHTML =
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4zm12.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4z" fill="currentColor"/></svg>';
      replay.addEventListener('click', () => {
        if (speech.speaking && activeReplayId === id) {
          speech.stop();
          return;
        }
        speech.speak(id === 'pitch' ? text : toSpeech(text, lang), { lang, id, force: true });
      });
      tools.appendChild(replay);
    }
    for (const s of suggestions) {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'chip chip--small';
      chip.textContent = s.label;
      chip.addEventListener('click', () => ask(s.question, { intentId: s.id, lang }));
      tools.appendChild(chip);
    }
    if (tools.childElementCount) wrap.appendChild(tools);
  }

  els.log.appendChild(wrap);
  scrollToEnd();
  return id;
}

function showTyping() {
  const el = document.createElement('div');
  el.className = 'msg msg--bot msg--typing';
  el.innerHTML = '<div class="msg__bubble"><span class="dots" aria-label="Andres typt"><i></i><i></i><i></i></span></div>';
  els.log.appendChild(el);
  scrollToEnd();
  return el;
}

// ---------------------------------------------------------------------------
// Vragen beantwoorden: optioneel via /api/chat, altijd met lokale fallback
// ---------------------------------------------------------------------------
async function getReply(question, opts) {
  const local = answer(question, opts);
  if (!backendAvailable) return { ...local, source: 'engine' };
  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 22000);
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: question, lang: local.lang, intentId: opts.intentId }),
      signal: ctrl.signal,
    });
    clearTimeout(timer);
    if (!res.ok) throw new Error(String(res.status));
    const data = await res.json();
    if (!data || typeof data.text !== 'string' || !data.text.trim()) throw new Error('empty');
    return { ...local, ...data, suggestions: Array.isArray(data.suggestions) ? data.suggestions : local.suggestions };
  } catch {
    return { ...local, source: 'engine' };
  }
}

async function ask(question, opts = {}) {
  const q = String(question || '').trim();
  if (!q || busy) return;
  busy = true;
  els.form.classList.add('is-busy');
  speech.stop();

  const lang = opts.lang && !opts.intentId ? opts.lang : detectLanguage(q);
  addMessage('user', q, { lang: opts.intentId ? opts.lang || 'nl' : lang });
  const typing = showTyping();

  const started = performance.now();
  const reply = await getReply(q, { intentId: opts.intentId, lang: opts.intentId ? opts.lang : undefined });
  // Korte, natuurlijke pauze (ook bij directe lokale antwoorden).
  const wait = Math.max(0, 380 - (performance.now() - started));
  await new Promise((r) => setTimeout(r, wait));

  typing.remove();
  const id = addMessage('bot', reply.text, { lang: reply.lang, suggestions: reply.suggestions || [] });
  speakReply(reply.text, reply.lang, id);
  if (els.source) els.source.textContent = reply.source === 'anthropic' ? '· Live model + geverifieerde feiten' : '';

  busy = false;
  els.form.classList.remove('is-busy');
}

els.form.addEventListener('submit', (e) => {
  e.preventDefault();
  const q = els.input.value;
  els.input.value = '';
  ask(q);
});

// ---------------------------------------------------------------------------
// Opbouw van de pagina
// ---------------------------------------------------------------------------
function renderStarters() {
  for (const s of STARTERS) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'chip';
    b.textContent = s.label;
    b.addEventListener('click', () => ask(s.label, { intentId: s.id, lang: 'nl' }));
    els.starters.appendChild(b);
  }
}

function renderProof() {
  for (const p of PROFILE.projects) {
    const card = document.createElement(p.url ? 'a' : 'article');
    card.className = 'card' + (p.url ? ' card--link' : '');
    if (p.url) {
      card.href = p.url;
      card.target = '_blank';
      card.rel = 'noopener';
    }
    card.innerHTML =
      `<span class="card__metric">${escapeHtml(p.metric)}</span>` +
      `<h4 class="card__title">${escapeHtml(p.title)}${p.url ? ' <span aria-hidden="true">↗</span>' : ''}</h4>` +
      `<p class="card__text">${escapeHtml(p.text)}</p>`;
    els.projects.appendChild(card);
  }
  for (const c of PROFILE.certificates) {
    const li = document.createElement('li');
    li.innerHTML = `<span class="list__title">${escapeHtml(c.title)}</span><span class="list__meta">${escapeHtml(c.org)} · ${escapeHtml(c.date)}</span>`;
    els.certs.appendChild(li);
  }
  for (const s of PROFILE.skills) {
    const li = document.createElement('li');
    li.textContent = s;
    els.skills.appendChild(li);
  }
}

async function detectBackend() {
  if (location.protocol === 'file:') return;
  try {
    const res = await fetch('/healthz', { cache: 'no-store' });
    if (!res.ok) return;
    const data = await res.json();
    backendAvailable = Boolean(data && data.status === 'ok' && data.llm);
  } catch {
    backendAvailable = false;
  }
}

renderStarters();
renderProof();
addMessage('bot', GREETING.nl, { lang: 'nl' });
detectBackend();
