// Voorleesstem via de Web Speech API (window.speechSynthesis).
// Kiest automatisch een Nederlandse of Engelse stem, annuleert eerdere uitingen netjes
// en degradeert zonder fouten als speechSynthesis niet beschikbaar is.

const LANG_PREFS = {
  nl: ['nl-NL', 'nl-BE', 'nl'],
  en: ['en-GB', 'en-US', 'en'],
};

// Voorkeur voor natuurlijk klinkende stemmen als ze er zijn.
const QUALITY_HINTS = /(natural|neural|premium|enhanced|google|microsoft|xander|claire|ellen|fenna|maarten|colette|daniel|serena|samantha)/i;

export function createSpeech({ onStateChange = () => {} } = {}) {
  const synth = typeof window !== 'undefined' && 'speechSynthesis' in window ? window.speechSynthesis : null;
  const Utterance = typeof window !== 'undefined' ? window.SpeechSynthesisUtterance : undefined;
  const supported = Boolean(synth && Utterance);

  let voices = [];
  let enabled = true;
  let speaking = false;
  let currentToken = 0;
  let keepAlive = null;

  function loadVoices() {
    if (!supported) return;
    try {
      voices = synth.getVoices() || [];
    } catch {
      voices = [];
    }
  }

  if (supported) {
    loadVoices();
    try {
      if (typeof synth.addEventListener === 'function') synth.addEventListener('voiceschanged', loadVoices);
      else synth.onvoiceschanged = loadVoices;
    } catch {
      /* negeren */
    }
  }

  function pickVoice(lang) {
    if (!voices.length) loadVoices();
    const prefs = LANG_PREFS[lang] || LANG_PREFS.nl;
    for (const pref of prefs) {
      const p = pref.toLowerCase();
      const matches = voices.filter((v) => {
        const vl = String(v.lang || '').toLowerCase().replace('_', '-');
        return p.length === 2 ? vl.startsWith(p) : vl === p;
      });
      if (matches.length) return matches.find((v) => QUALITY_HINTS.test(v.name)) || matches.find((v) => v.localService) || matches[0];
    }
    return null;
  }

  function setSpeaking(value, meta = {}) {
    speaking = value;
    if (!value && keepAlive) {
      clearInterval(keepAlive);
      keepAlive = null;
    }
    onStateChange({ speaking, enabled, supported, ...meta });
  }

  function stop() {
    currentToken++;
    if (supported) {
      try {
        synth.cancel();
      } catch {
        /* negeren */
      }
    }
    if (speaking) setSpeaking(false, { reason: 'stopped' });
  }

  // Splits lange teksten in zinnen: voorkomt dat Chrome na ~15 s stopt.
  function chunk(text) {
    const parts = String(text).match(/[^.!?;:]+[.!?;:]*\s*/g) || [String(text)];
    const out = [];
    let buf = '';
    for (const p of parts) {
      if ((buf + p).length > 220 && buf) {
        out.push(buf.trim());
        buf = p;
      } else buf += p;
    }
    if (buf.trim()) out.push(buf.trim());
    return out;
  }

  /**
   * Spreek tekst uit. Resolve't wanneer klaar of afgebroken; gooit nooit.
   * @param {string} text
   * @param {{lang?: 'nl'|'en', id?: string, force?: boolean}} [opts]
   */
  function speak(text, { lang = 'nl', id = null, force = false } = {}) {
    return new Promise((resolve) => {
      if (!supported || (!enabled && !force) || !text) return resolve(false);
      stop();
      const token = ++currentToken;
      const voice = pickVoice(lang);
      const chunks = chunk(text);
      let index = 0;

      const next = () => {
        if (token !== currentToken) return resolve(false);
        if (index >= chunks.length) {
          setSpeaking(false, { id, reason: 'ended' });
          return resolve(true);
        }
        let u;
        try {
          u = new Utterance(chunks[index++]);
        } catch {
          setSpeaking(false, { id, reason: 'error' });
          return resolve(false);
        }
        u.lang = voice?.lang || (lang === 'en' ? 'en-GB' : 'nl-NL');
        if (voice) u.voice = voice;
        u.rate = lang === 'en' ? 1.0 : 1.02;
        u.pitch = 1;
        u.volume = 1;
        u.onend = next;
        u.onerror = (e) => {
          if (token !== currentToken) return resolve(false);
          // 'interrupted'/'canceled' horen bij stop(); andere fouten: netjes afronden.
          setSpeaking(false, { id, reason: e && e.error ? e.error : 'error' });
          resolve(false);
        };
        try {
          synth.speak(u);
        } catch {
          setSpeaking(false, { id, reason: 'error' });
          resolve(false);
        }
      };

      setSpeaking(true, { id, lang });
      // Sommige browsers pauzeren lange uitingen; resume houdt ze levend.
      keepAlive = setInterval(() => {
        try {
          if (synth.paused) synth.resume();
        } catch {
          /* negeren */
        }
      }, 5000);
      next();
    });
  }

  function setEnabled(value) {
    enabled = Boolean(value);
    if (!enabled) stop();
    onStateChange({ speaking, enabled, supported });
    return enabled;
  }

  return {
    supported,
    speak,
    stop,
    setEnabled,
    toggle: () => setEnabled(!enabled),
    get enabled() {
      return enabled;
    },
    get speaking() {
      return speaking;
    },
    hasVoiceFor: (lang) => Boolean(pickVoice(lang)),
  };
}
