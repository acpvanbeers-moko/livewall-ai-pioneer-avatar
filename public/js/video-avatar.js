// Video-avatar: speelt Andres' opgenomen clips af in het avatarframe.
// - Portret blijft zichtbaar in rust; video faadt alleen in zolang een clip geladen is of speelt.
// - play() wordt synchroon aangeroepen (in het klikpad), zodat browsers geluid toestaan.
// - Geweigerde autoplay -> gepauzeerde video met zichtbare play-knop; laadfout -> terug naar portret + optionele fallback.

import { answer } from './knowledge-engine.js';

/** Koppeltabel: clip -> bestand, knoplabel en de trigger (pitchknop of intentId van een startvraag). */
export const CLIPS = [
  { id: 'intro', src: 'videos/clip1-intro.mp4', label: 'Intro', title: 'Intro en pitch', trigger: 'pitch', intentId: null },
  { id: 'why_livewall', src: 'videos/clip2-waarom-livewall.mp4', label: 'Waarom Livewall?', title: 'Waarom Livewall?', trigger: 'starter', intentId: 'why_livewall' },
  { id: 'built', src: 'videos/clip3-wat-gebouwd.mp4', label: 'Wat gebouwd?', title: 'Wat heb je al gebouwd?', trigger: 'starter', intentId: 'built' },
  { id: 'entrepreneurship', src: 'videos/clip4-ondernemerschap.mp4', label: 'Ondernemerschap', title: 'Ondernemerschap', trigger: 'starter', intentId: 'entrepreneurship' },
  { id: 'availability', src: 'videos/clip5-beschikbaarheid.mp4', label: 'Beschikbaarheid', title: 'Beschikbaarheid en Tilburg', trigger: 'starter', intentId: 'availability' },
];

export const PITCH_CLIP_ID = 'intro';
export const CLIP_BY_ID = new Map(CLIPS.map((c) => [c.id, c]));
export const CLIP_BY_INTENT = new Map(CLIPS.filter((c) => c.intentId).map((c) => [c.intentId, c]));

/**
 * Bepaal (synchroon) of een vraag een eigen videoclip heeft: alleen Nederlandse antwoorden
 * die exact het standaardantwoord van een van de 4 startintenties zijn. Engels -> null (TTS).
 * @returns {{clip: object, intentId: string, text: string} | null}
 */
export function clipForQuestion(question, opts = {}) {
  const r = answer(question, opts);
  if (r.lang !== 'nl' || r.fallback || r.intents.length !== 1) return null;
  const clip = CLIP_BY_INTENT.get(r.intents[0]);
  if (!clip) return null;
  const canonical = answer(question, { intentId: clip.intentId, lang: 'nl' }).text;
  return r.text === canonical ? { clip, intentId: clip.intentId, text: canonical } : null;
}

/**
 * @param {{video: HTMLVideoElement, container: HTMLElement, onStateChange?: (s: object) => void}} opts
 * status: 'idle' | 'loading' | 'playing' | 'paused' | 'blocked'
 */
export function createVideoAvatar({ video, container, onStateChange = () => {} }) {
  const supported = Boolean(video && typeof video.play === 'function' && video.canPlayType && video.canPlayType('video/mp4') !== '');
  let status = 'idle';
  let clip = null;
  let meta = {};
  let token = 0;
  let resetTimer = null;

  function set(next, extra = {}) {
    status = next;
    container.dataset.video = next;
    onStateChange({ status, clip, meta, ...extra });
  }

  function hide() {
    // Crossfade terug naar het portret; daarna netjes terugspoelen.
    clearTimeout(resetTimer);
    const t = token;
    resetTimer = setTimeout(() => {
      if (t !== token || status !== 'idle') return;
      try {
        video.currentTime = 0;
      } catch {
        /* negeren */
      }
    }, 450);
  }

  /**
   * Start een clip. MOET synchroon vanuit een klik-handler worden aangeroepen voor geluid.
   * @returns {boolean} true als het afspelen is gestart (of wacht op een klik), false als niet ondersteund.
   */
  function play(id, extraMeta = {}) {
    const c = CLIP_BY_ID.get(id);
    if (!supported || !c) return false;
    const t = ++token;
    clearTimeout(resetTimer);
    const same = clip && clip.id === c.id;
    clip = c;
    meta = extraMeta;
    if (!same || !video.currentSrc.endsWith(c.src)) {
      video.src = c.src;
    } else if (video.ended || status === 'idle') {
      try {
        video.currentTime = 0;
      } catch {
        /* negeren */
      }
    }
    video.muted = false;
    set('loading');
    let p;
    try {
      p = video.play();
    } catch (err) {
      handleRejection(err, t);
      return true;
    }
    if (p && typeof p.catch === 'function') p.catch((err) => handleRejection(err, t));
    return true;
  }

  function handleRejection(err, t) {
    if (t !== token || status === 'idle') return;
    const name = err && err.name;
    if (name === 'AbortError') return; // nieuwe bron of stop tijdens het laden
    if (name === 'NotAllowedError') {
      // Geen gebruikersklik: toon de clip gepauzeerd met een duidelijke play-knop.
      set('blocked');
      return;
    }
    fail(name || 'play-failed');
  }

  function fail(reason) {
    const failed = { clip, meta };
    token++;
    clip = null;
    meta = {};
    try {
      video.pause();
    } catch {
      /* negeren */
    }
    set('idle', { reason: 'error', error: reason, failed });
    hide();
  }

  function resume() {
    if (!clip) return false;
    const t = token;
    let p;
    try {
      p = video.play();
    } catch (err) {
      handleRejection(err, t);
      return true;
    }
    if (p && typeof p.catch === 'function') p.catch((err) => handleRejection(err, t));
    return true;
  }

  function pause() {
    if (!clip) return;
    try {
      video.pause();
    } catch {
      /* negeren */
    }
  }

  function toggle() {
    if (!clip) return false;
    if (status === 'playing' || status === 'loading') pause();
    else resume();
    return true;
  }

  function stop(reason = 'stopped') {
    if (!clip && status === 'idle') return;
    token++;
    try {
      video.pause();
    } catch {
      /* negeren */
    }
    const ended = { clip, meta };
    clip = null;
    meta = {};
    set('idle', { reason, ended });
    hide();
  }

  function setMuted(value) {
    video.muted = Boolean(value);
    onStateChange({ status, clip, meta });
    return video.muted;
  }

  video.addEventListener('playing', () => {
    if (clip) set('playing');
  });
  video.addEventListener('pause', () => {
    if (clip && !video.ended && status !== 'blocked') set('paused');
  });
  video.addEventListener('waiting', () => {
    if (clip && status === 'playing') onStateChange({ status, clip, meta, buffering: true });
  });
  video.addEventListener('ended', () => stop('ended'));
  video.addEventListener('volumechange', () => onStateChange({ status, clip, meta }));
  video.addEventListener('error', () => {
    if (clip) fail('media-error');
  });

  container.dataset.video = 'idle';

  return {
    supported,
    play,
    resume,
    pause,
    toggle,
    stop,
    setMuted,
    toggleMuted: () => setMuted(!video.muted),
    get status() {
      return status;
    },
    get clip() {
      return clip;
    },
    get meta() {
      return meta;
    },
    get active() {
      return status !== 'idle';
    },
    get playing() {
      return status === 'playing';
    },
    get muted() {
      return video.muted;
    },
  };
}
