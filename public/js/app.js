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
import { CLIPS, CLIP_BY_ID, PITCH_CLIP_ID, clipForQuestion, createVideoAvatar } from './video-avatar.js';

const $ = (sel) => document.querySelector(sel);

const els = {
  avatar: $('#avatar'),
  video: $('#avatar-video'),
  avatarPlay: $('#avatar-play'),
  clipList: $('#clip-list'),
  videoControls: $('#video-controls'),
  videoPlayPause: $('#video-playpause'),
  videoMute: $('#video-mute'),
  videoNow: $('#video-now'),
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
let currentTtsId = null;

// ---------------------------------------------------------------------------
// Voorleesstem + video-avatar. Nooit tegelijk: video start -> TTS stopt, TTS start -> video stopt.
// ---------------------------------------------------------------------------
const speech = createSpeech({ onStateChange: render });
const avatarVideo = createVideoAvatar({ video: els.video, container: els.avatar, onStateChange: onVideoState });

function render() {
  const v = avatarVideo.status;
  const videoActive = v !== 'idle';
  const speaking = speech.speaking || v === 'playing';
  const clip = avatarVideo.clip;

  els.avatar.dataset.speaking = speaking ? 'true' : 'false';
  els.stopBtn.hidden = !(speech.speaking || videoActive);
  els.voiceState.textContent = speech.supported ? (speech.enabled ? 'Aan' : 'Uit') : 'n.v.t.';
  els.voiceToggle.setAttribute('aria-pressed', String(speech.enabled));
  els.voiceToggle.classList.toggle('is-off', !speech.enabled);

  const ttsId = speech.speaking ? currentTtsId : null;
  const videoReplayId = videoActive ? avatarVideo.meta.replayId || null : null;
  els.pitchBtn.classList.toggle('is-active', ttsId === 'pitch' || (videoActive && clip && clip.id === PITCH_CLIP_ID));

  // Video-bediening
  els.videoControls.hidden = !videoActive;
  els.avatarPlay.hidden = !(v === 'blocked' || v === 'paused');
  const isPlaying = v === 'playing' || v === 'loading';
  els.videoPlayPause.classList.toggle('is-paused', !isPlaying);
  const ppLabel = isPlaying ? 'Pauzeer de video' : 'Speel de video verder af';
  els.videoPlayPause.setAttribute('aria-label', ppLabel);
  els.videoPlayPause.title = isPlaying ? 'Pauzeer' : 'Afspelen';
  const muted = avatarVideo.muted;
  els.videoMute.classList.toggle('is-off', muted);
  els.videoMute.setAttribute('aria-pressed', String(muted));
  els.videoMute.setAttribute('aria-label', muted ? 'Zet het geluid van de video aan' : 'Zet het geluid van de video uit');
  els.videoMute.title = muted ? 'Geluid aan' : 'Geluid uit';
  els.videoNow.textContent = videoActive && clip ? (v === 'blocked' ? `${clip.title} · tik op play` : v === 'paused' ? `${clip.title} · gepauzeerd` : clip.title) : '';

  for (const b of els.clipList.querySelectorAll('[data-clip]')) {
    const on = Boolean(videoActive && clip && clip.id === b.dataset.clip);
    b.classList.toggle('is-active', on);
    b.setAttribute('aria-pressed', String(on));
  }

  if (activeReplayId) {
    const prev = document.querySelector(`[data-replay="${activeReplayId}"]`);
    if (prev) prev.classList.remove('is-playing');
  }
  activeReplayId = ttsId || videoReplayId;
  if (activeReplayId) {
    const btn = document.querySelector(`[data-replay="${activeReplayId}"]`);
    if (btn) btn.classList.add('is-playing');
  }
}


/** Enige toegang tot TTS: stopt altijd eerst de video. */
function speakTts(text, { lang = 'nl', id = null, force = false } = {}) {
  if (!speech.supported || (!speech.enabled && !force) || !text) return false;
  avatarVideo.stop();
  currentTtsId = id;
  speech.speak(text, { lang, id, force });
  render();
  return true;
}

/**
 * Speel een clip af. Synchroon aanroepen in het klikpad (geen await ervoor), zodat het geluid mag.
 * meta.fallbackText wordt voorgelezen als de video niet kan laden.
 */
function playClip(id, meta = {}) {
  if (!avatarVideo.supported || !CLIP_BY_ID.has(id)) return false;
  speech.stop();
  currentTtsId = null;
  const ok = avatarVideo.play(id, meta);
  render();
  return ok;
}

function stopAll() {
  speech.stop();
  avatarVideo.stop();
  render();
}

function onVideoState(state = {}) {
  if (state.reason === 'error') {
    const failed = state.failed || {};
    const fb = failed.meta && failed.meta.fallbackText;
    if (fb && speech.supported && (speech.enabled || failed.meta.forceVoice)) {
      els.hint.textContent = 'De video kon niet laden; ik lees het antwoord voor.';
      speakTts(fb, { lang: 'nl', id: failed.meta.replayId || null, force: Boolean(failed.meta.forceVoice) });
      return;
    }
    els.hint.textContent = 'De video kon niet laden. Het antwoord staat in de chat.';
  } else if (state.status === 'blocked') {
    els.hint.textContent = 'Tik op de play-knop in het portret om de video met geluid te starten.';
  } else if (state.status === 'playing' && /video/.test(els.hint.textContent)) {
    els.hint.textContent = '';
  }
  render();
}

if (!speech.supported) {
  els.hint.textContent = 'Voorlezen wordt niet ondersteund in deze browser. De video’s en de chat werken gewoon.';
  els.voiceToggle.disabled = true;
}
if (!avatarVideo.supported) {
  els.clipList.hidden = true;
  if (!speech.supported) els.pitchBtn.querySelector('span').textContent = 'Lees mijn pitch';
}

els.voiceToggle.addEventListener('click', () => {
  const on = speech.toggle();
  if (!on) avatarVideo.stop();
  els.hint.textContent = on
    ? 'Voorleesstem staat aan: antwoorden worden hardop voorgelezen of als video afgespeeld.'
    : 'Voorleesstem staat uit. Video’s kun je nog steeds starten met de clipknoppen.';
  render();
});

els.stopBtn.addEventListener('click', stopAll);

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && (speech.speaking || avatarVideo.active)) stopAll();
});

els.videoPlayPause.addEventListener('click', () => {
  avatarVideo.toggle();
  render();
});
els.avatarPlay.addEventListener('click', () => {
  speech.stop();
  avatarVideo.resume();
  render();
});
els.videoMute.addEventListener('click', () => {
  avatarVideo.toggleMuted();
  render();
});

function ensurePitchMessage() {
  if (!document.querySelector('[data-replay="pitch"]') && !els.log.querySelector('.msg--pitch')) {
    addMessage('bot', PITCH.nl, { lang: 'nl', label: 'Pitch', replayId: 'pitch', clipId: PITCH_CLIP_ID });
    els.log.lastElementChild.classList.add('msg--pitch');
  }
}

els.pitchBtn.addEventListener('click', () => {
  // Al bezig met de pitch? Dan is deze knop een stopknop.
  if ((speech.speaking && currentTtsId === 'pitch') || (avatarVideo.active && avatarVideo.clip && avatarVideo.clip.id === PITCH_CLIP_ID)) {
    stopAll();
    return;
  }
  // Eerst (synchroon) de video starten, daarna pas de DOM bijwerken.
  const started = playClip(PITCH_CLIP_ID, { replayId: 'pitch', fallbackText: PITCH.nl, forceVoice: true });
  ensurePitchMessage();
  if (!started && speech.supported) {
    if (!speech.enabled) speech.setEnabled(true);
    speakTts(PITCH.nl, { lang: 'nl', id: 'pitch' });
  }
});

function speakReply(text, lang, id) {
  speakTts(toSpeech(text, lang), { lang, id });
}

function renderClips() {
  for (const c of CLIPS) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'clip';
    b.dataset.clip = c.id;
    b.setAttribute('aria-pressed', 'false');
    b.setAttribute('aria-label', `Speel videoclip: ${c.title}`);
    b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg>';
    b.append(document.createTextNode(c.label));
    b.addEventListener('click', () => {
      if (avatarVideo.active && avatarVideo.clip && avatarVideo.clip.id === c.id) {
        avatarVideo.toggle();
        render();
        return;
      }
      // Handmatig gekozen: altijd afspelen, ook als de voorleesstem uit staat.
      const replayId = c.id === PITCH_CLIP_ID && document.querySelector('[data-replay="pitch"]') ? 'pitch' : null;
      playClip(c.id, { replayId });
    });
    els.clipList.appendChild(b);
  }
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

function addMessage(role, text, { lang = 'nl', label = '', replayId = null, suggestions = [], clipId = null } = {}) {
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
    const hasClip = Boolean(clipId && avatarVideo.supported);
    if (speech.supported || hasClip) {
      const replay = document.createElement('button');
      replay.type = 'button';
      replay.className = 'icon-btn';
      replay.dataset.replay = id;
      if (hasClip) replay.dataset.clip = clipId;
      const replayLabel = hasClip ? 'Speel de video bij dit antwoord af' : lang === 'en' ? 'Read this answer aloud' : 'Lees dit antwoord voor';
      replay.setAttribute('aria-label', replayLabel);
      replay.title = replayLabel;
      replay.innerHTML =
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4zm12.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4z" fill="currentColor"/></svg>';
      replay.addEventListener('click', () => {
        if (activeReplayId === id && (speech.speaking || avatarVideo.active)) {
          stopAll();
          return;
        }
        if (hasClip) {
          playClip(clipId, { replayId: id, fallbackText: id === 'pitch' ? text : toSpeech(text, lang), forceVoice: true });
          return;
        }
        speakTts(id === 'pitch' ? text : toSpeech(text, lang), { lang, id, force: true });
      });
      tools.appendChild(replay);
    }
    for (const s of suggestions) {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'chip chip--small';
      chip.textContent = s.label;
      chip.addEventListener('click', () => askWithClip(s.question, { intentId: s.id, lang }));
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
  // Een clip die al in het klikpad gestart is, laten we doorspelen; anders alles stoppen.
  if (!opts.clipId) stopAll();

  const lang = opts.lang && !opts.intentId ? opts.lang : detectLanguage(q);
  addMessage('user', q, { lang: opts.intentId ? opts.lang || 'nl' : lang });
  const typing = showTyping();

  const started = performance.now();
  const reply = await getReply(q, { intentId: opts.intentId, lang: opts.intentId ? opts.lang : undefined });
  // Korte, natuurlijke pauze (ook bij directe lokale antwoorden).
  const wait = Math.max(0, 380 - (performance.now() - started));
  await new Promise((r) => setTimeout(r, wait));

  typing.remove();
  const id = addMessage('bot', reply.text, { lang: reply.lang, suggestions: reply.suggestions || [], clipId: opts.clipId || null, replayId: opts.replayId || null });
  if (!opts.clipId) speakReply(reply.text, reply.lang, id);
  if (els.source) els.source.textContent = reply.source === 'anthropic' ? '· Live model + geverifieerde feiten' : '';

  busy = false;
  els.form.classList.remove('is-busy');
}

/**
 * Klikpad voor startvragen, chips en getypte vragen: start de video synchroon (met geluid),
 * en toon daarna het chatantwoord. Zonder clip of met voorleesstem uit: gewone flow (TTS).
 */
function askWithClip(question, opts = {}) {
  if (busy) return;
  const match = speech.enabled && avatarVideo.supported ? clipForQuestion(question, opts) : null;
  if (match) {
    const replayId = `m${++msgCounter}`;
    playClip(match.clip.id, { replayId, fallbackText: toSpeech(match.text, 'nl') });
    ask(question, { intentId: match.intentId, lang: 'nl', clipId: match.clip.id, replayId });
    return;
  }
  ask(question, opts);
}

els.form.addEventListener('submit', (e) => {
  e.preventDefault();
  const q = els.input.value;
  els.input.value = '';
  askWithClip(q);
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
    b.addEventListener('click', () => askWithClip(s.label, { intentId: s.id, lang: 'nl' }));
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
renderClips();
renderProof();
render();
addMessage('bot', GREETING.nl, { lang: 'nl' });
detectBackend();
