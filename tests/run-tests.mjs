// Geautomatiseerde tests voor de sollicitatie-avatar. Alleen Node built-ins.
// Draai met: npm test
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, dirname, relative, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';

import {
  answer,
  detectLanguage,
  toSpeech,
  STARTERS,
  GREETING,
  PITCH,
  PROFILE,
  CONTACT,
  FALLBACK,
  FACTS_TEXT,
  SIGNOFFLINK_URL,
  SUGGESTION_LABELS,
  SUGGESTION_QUESTIONS,
} from '../public/js/knowledge-engine.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => readFileSync(join(ROOT, p), 'utf8');

// ---------------------------------------------------------------------------
// Mini test-runner
// ---------------------------------------------------------------------------
const tests = [];
const test = (name, fn) => tests.push({ name, fn });
const group = (title, fn) => {
  tests.push({ title });
  fn();
};

// Alles wat de bezoeker kan zien of horen (UI + engine) en wat publiek in de repo staat.
function listFiles(dir, exts) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    const st = statSync(full);
    if (st.isDirectory()) out.push(...listFiles(full, exts));
    else if (exts.includes(extname(name).toLowerCase())) out.push(full);
  }
  return out;
}
const TEXT_EXTS = ['.html', '.css', '.js', '.mjs', '.json', '.md', '.txt', '.svg', '.webmanifest'];
const SCANNED = [...listFiles(join(ROOT, 'public'), TEXT_EXTS), join(ROOT, 'server.mjs'), join(ROOT, 'README.md')];

// Alle antwoorden die de engine kan geven (voor inhoudelijke guardrails).
const ALL_INTENT_IDS = Object.keys(SUGGESTION_LABELS);
function everyEngineText() {
  const texts = [GREETING.nl, GREETING.en, PITCH.nl, PITCH.en, FALLBACK.nl, FALLBACK.en, FACTS_TEXT];
  for (const id of ALL_INTENT_IDS) for (const lang of ['nl', 'en']) texts.push(answer(SUGGESTION_QUESTIONS[id][lang], { intentId: id, lang }).text);
  return texts.join('\n');
}

const has = (text, ...needles) => {
  for (const n of needles) assert.ok(n instanceof RegExp ? n.test(text) : text.includes(n), `verwacht "${n}" in:\n${text}`);
};
const hasNot = (text, ...needles) => {
  for (const n of needles) assert.ok(!(n instanceof RegExp ? n.test(text) : text.includes(n)), `onverwacht "${n}" in:\n${text}`);
};

// ---------------------------------------------------------------------------
// 1. Nederlandse startvragen
// ---------------------------------------------------------------------------
group('NL startvragen', () => {
  test('de 4 startvragen uit de brief bestaan letterlijk', () => {
    assert.deepEqual(
      STARTERS.map((s) => s.label),
      [
        'Waarom pas jij als AI Pioneer bij Livewall?',
        'Wat heb je concreet al gebouwd en getest?',
        'Hoe gebruik je 22+ jaar ondernemerschap in AI-projecten?',
        'Beschikbaarheid, locatie en hoe werken we samen?',
      ],
    );
  });

  for (const s of STARTERS) {
    test(`"${s.label}" -> NL-antwoord via intentId én via vrije tekst`, () => {
      const viaId = answer(s.label, { intentId: s.id, lang: 'nl' });
      const viaText = answer(s.label);
      assert.equal(viaId.lang, 'nl');
      assert.equal(viaText.lang, 'nl');
      assert.equal(viaId.fallback, false);
      assert.deepEqual(viaText.intents, [s.id]);
      assert.equal(viaId.text, viaText.text);
      assert.ok(viaId.text.length > 200, 'antwoord is uitgebreid genoeg');
      assert.ok(viaId.suggestions.length > 0 && viaId.suggestions.length <= 3);
    });
  }

  test('waarom Livewall: ondernemer, bouwer, meetbare kwaliteit', () => {
    has(answer(STARTERS[0].label).text, '22 jaar', 'SignOffLink', '176', '54%', '77%', 'designers, developers en strategen');
  });
  test('gebouwd: alle 8 projecten met cijfers', () => {
    has(answer(STARTERS[1].label).text, '121/121', 'MCP', '357', '42/42', '12/12', 'Lussenburg', '13', '7/7', SIGNOFFLINK_URL, 'newanna.nl');
  });
  test('ondernemerschap: april 2003 – eind 2025 en RGS-inspecteur', () => {
    has(answer(STARTERS[2].label).text, 'april 2003 – eind 2025', 'RGS-inspecteur', 'nov 2025', 'nov 2026', '7/7 en 2/2');
  });
  test('beschikbaarheid: per direct, 32–40 uur, St. Willebrord, hybride/remote', () => {
    has(answer(STARTERS[3].label).text, 'per direct', '32–40 uur', 'St. Willebrord', '30–35 minuten', 'Stationsstraat 5', 'hybride', 'remote', 'Rijbewijs: ja');
  });
});

// ---------------------------------------------------------------------------
// 2. Vrije NL-vragen
// ---------------------------------------------------------------------------
group('Vrije NL-vragen', () => {
  const cases = [
    ['Vertel eens iets over jezelf', 'intro', ['St. Willebrord', '22 jaar']],
    ['Welke opleidingen en certificaten heb je?', 'education', ['Databricks Fundamentals Accreditation', 'School of Data Science', '49 uur', 'Linden-IT', 'Stichting Lowercase / UvA', 'SintLucas (1998)']],
    ['Kun je programmeren in Python?', 'skills', ['pandas', 'matplotlib', 'seaborn', 'scikit-learn', 'basis- en data-analyseniveau']],
    ['Hoe kan ik je bereiken?', 'contact', [CONTACT.email, CONTACT.phone, CONTACT.linkedin]],
    ['Wat is SignOffLink?', 'project_signofflink', [SIGNOFFLINK_URL, 'Postgres-wachtlijst']],
    ['Hoe werkte je RAG-evaluatie?', 'project_rag', ['357', '6 varianten', '26 vragen', 'BM25', '54%', '77%']],
    ['Vertel over de offerte-assistent', 'project_offerte', ['176 tests', '42/42', '12/12', '0 foute offertes', 'MLflow']],
    ['Wat deed je voor Lussenburg?', 'project_lussenburg', ['v2.1', 'v2.7', 'termijnberekening']],
    ['Wat doet je MCP-server?', 'project_mcp', ['3 tools', 'het model redeneert, de code rekent']],
    ['Hoe borg je kwaliteit en voorkom je hallucinaties?', 'quality', ['121/121', '42/42']],
    ['Hoe help je in een pitch bij de klant?', 'pitches', ['prototype', 'gewone taal']],
    ['Wat ga je verdienen, wat is je salaris?', 'salary', ['persoonlijk gesprek']],
    ['Hoe heb je deze app gebouwd?', 'about_app', ['Claude Code', 'Web Speech API']],
    ['Hoi', 'greeting', ['projecten']],
  ];
  for (const [q, intent, needles] of cases) {
    test(`"${q}" -> ${intent}`, () => {
      const r = answer(q);
      assert.equal(r.lang, 'nl', `taal voor "${q}"`);
      assert.equal(r.fallback, false);
      assert.ok(r.intents.includes(intent), `intents ${r.intents.join(',')} bevat ${intent}`);
      has(r.text, ...needles);
    });
  }
});

// ---------------------------------------------------------------------------
// 3. Engels: detectie + antwoorden
// ---------------------------------------------------------------------------
group('EN auto-detectie & antwoorden', () => {
  test('detectLanguage herkent NL en EN', () => {
    for (const q of ['What did you build?', 'Why Livewall?', 'Availability?', 'Tell me about yourself', 'How can I contact you?', "I'm curious about your projects", 'What is your experience with Claude?']) {
      assert.equal(detectLanguage(q), 'en', q);
    }
    for (const q of ['Wat heb je gebouwd?', 'Waarom Livewall?', 'Beschikbaarheid?', 'Vertel over jezelf', 'Hoe kan ik je bereiken?', ...STARTERS.map((s) => s.label)]) {
      assert.equal(detectLanguage(q), 'nl', q);
    }
  });

  const cases = [
    ['What did you build?', 'built', ['Eight projects', '121/121', '54% to 77%', '176 tests', SIGNOFFLINK_URL]],
    ['Why Livewall?', 'why_livewall', ['22+ years', 'SignOffLink', 'designers, developers and strategists']],
    ['Availability?', 'availability', ['immediately', '32–40 hours', 'St. Willebrord', 'hybrid', 'remote']],
    ['Tell me about yourself', 'intro', ['Andres van Beers', 'St. Willebrord']],
    ['How can I contact you?', 'contact', [CONTACT.email, CONTACT.phone, CONTACT.linkedin]],
    ['What certificates do you have?', 'education', ['Databricks Fundamentals Accreditation', 'SintLucas (1998)']],
    ['How do you ensure quality and avoid errors?', 'quality', ['121/121', '42/42', '12/12']],
    ['How does your entrepreneurial background help?', 'entrepreneurship', ['April 2003', 'RGS inspector']],
    ['Tell me about the quote assistant', 'project_offerte', ['176 tests', '42/42', '7/7 and 2/2']],
    ['Hi', 'greeting', ['projects']],
  ];
  for (const [q, intent, needles] of cases) {
    test(`"${q}" -> EN ${intent}`, () => {
      const r = answer(q);
      assert.equal(r.lang, 'en', `taal voor "${q}"`);
      assert.equal(r.fallback, false);
      assert.ok(r.intents.includes(intent), `intents ${r.intents.join(',')} bevat ${intent}`);
      has(r.text, ...needles);
      // Engelse antwoorden bevatten geen typisch Nederlandse zinsdelen.
      hasNot(r.text, /\b(ik|jij|het model redeneert|beschikbaar|ervaring)\b/i); // officiële NL-certificaatnamen blijven onvertaald
      for (const s of r.suggestions) assert.equal(s.label, SUGGESTION_LABELS[s.id].en);
    });
  }

  test('expliciete lang=en overschrijft detectie (suggestie-chips)', () => {
    const r = answer('Wat heb je gebouwd?', { intentId: 'built', lang: 'en' });
    assert.equal(r.lang, 'en');
    has(r.text, 'Eight projects');
  });
  test('EN pitch en greeting bestaan en zijn Engels', () => {
    assert.equal(detectLanguage(PITCH.en), 'en');
    assert.equal(detectLanguage(GREETING.en), 'en');
    assert.equal(detectLanguage(PITCH.nl), 'nl');
  });
});

// ---------------------------------------------------------------------------
// 4. Eerlijke fallback
// ---------------------------------------------------------------------------
group('Eerlijke, gegronde fallback', () => {
  for (const [q, lang] of [
    ['Wat is je favoriete pizza?', 'nl'],
    ['Wie wint het WK voetbal?', 'nl'],
    ['What is the capital of Australia?', 'en'],
    ['What is your favourite movie?', 'en'],
  ]) {
    test(`buiten scope: "${q}"`, () => {
      const r = answer(q);
      assert.equal(r.lang, lang);
      assert.equal(r.fallback, true);
      assert.equal(r.text, FALLBACK[lang]);
      has(r.text, CONTACT.email, CONTACT.phone);
      has(r.text, lang === 'en' ? "won't make one up" : 'ga niets verzinnen');
      assert.equal(r.suggestions.length, 3);
    });
  }
  for (const [q, term] of [
    ['Heb je ervaring met Kubernetes?', 'Kubernetes'],
    ['Do you know PyTorch?', 'Pytorch'],
    ['Have you done fine-tuning of models?', 'Fine-Tuning'],
  ]) {
    test(`niet-geverifieerde techniek: "${q}" -> eerlijk nee`, () => {
      const r = answer(q);
      has(r.text, term);
      has(r.text, r.lang === 'en' ? "don't have demonstrable experience" : 'geen aantoonbare ervaring');
    });
  }
  test('vragen over Livewall-interne feiten -> geen verzinsels', () => {
    const r = answer('Hoeveel medewerkers heeft Livewall?');
    assert.deepEqual(r.intents, ['livewall_facts']);
    has(r.text, 'niets beweren', 'United Playgrounds', '60+ landen');
  });
  test('lege invoer crasht niet', () => {
    const r = answer('');
    assert.equal(r.fallback, true);
  });
});

// ---------------------------------------------------------------------------
// 5. Geverifieerde cijfers & contact
// ---------------------------------------------------------------------------
group('Geverifieerde cijfers & contactgegevens', () => {
  const html = read('public/index.html');
  test('contactgegevens exact', () => {
    assert.equal(CONTACT.email, 'bursie10@icloud.com');
    assert.equal(CONTACT.phone, '+31 6 55 17 77 45');
    assert.equal(CONTACT.phoneHref, 'tel:+31655177745');
    assert.equal(CONTACT.linkedin, 'https://www.linkedin.com/in/andres-van-beers-a277613aa');
    assert.equal(SIGNOFFLINK_URL, 'https://signofflink-demo.onrender.com');
  });
  test('contactknoppen en SignOffLink staan in de HTML', () => {
    has(html, 'href="mailto:bursie10@icloud.com"', 'href="tel:+31655177745"', 'href="https://www.linkedin.com/in/andres-van-beers-a277613aa"', 'href="https://signofflink-demo.onrender.com"');
  });
  test('kerncijfers in de HTML', () => {
    has(html, '121/121', '54% → 77%', '<strong>176</strong>', 'Per direct', '32–40 per week', 'St. Willebrord', 'Hybride richting Tilburg of remote', 'apr 2003 – eind 2025', 'nov 2025 – nov 2026');
  });
  test('alle geverifieerde cijfers in de feitenlijst', () => {
    has(FACTS_TEXT, '12 deterministische checks', '121/121', '3 tools', '357', '6 varianten', '26 vragen', '54%', '77%', '176 tests', '42/42', '12/12', '0 foute offertes', '7/7 en 2/2', 'v2.1-v2.7', '13 herbruikbare', '7/7 tests', 'aug 2025', '22 jaar', 'april 2003', '32-40 uur');
  });
  test('8 projecten en 6 opleidingen, exact uit de brief', () => {
    assert.equal(PROFILE.projects.length, 8);
    assert.deepEqual(
      PROFILE.certificates.map((c) => `${c.title}|${c.org}|${c.date}`),
      [
        'Databricks Fundamentals Accreditation|Databricks Academy|15 dec 2026',
        'BI Data Analist Opleiding (49 uur)|School of Data Science|27 nov 2026',
        'ChatGPT Fundamentals|Linden-IT|8 sep 2026',
        'Basiscursus AI-Geletterdheid|Stichting Lowercase / UvA|8 jan 2026',
        'Online IT-oriëntatie en ontwikkeling|Linden-IT Academy|lopend',
        'Mbo|SintLucas|1998',
      ],
    );
  });
  test('geen verzonnen cijfers: elk percentage/breuk in de engine komt uit de brief', () => {
    const brief = new Set(['121/121', '42/42', '12/12', '7/7', '2/2']);
    const percents = new Set(['54%', '77%']);
    const text = everyEngineText();
    for (const m of text.match(/\b\d+\/\d+\b/g) || []) assert.ok(brief.has(m), `onbekende breuk ${m}`);
    for (const m of text.match(/\b\d+%/g) || []) assert.ok(percents.has(m), `onbekend percentage ${m}`);
  });
  test('pitch noemt kernpunten', () => {
    has(PITCH.nl, 'tweeëntwintig', '176', '54', '77', 'SignOffLink', 'AI Pioneer worden bij Livewall');
  });
  test('voorleestekst: geen URL, wel leesbare getallen', () => {
    const s = toSpeech(answer('Wat is SignOffLink?').text, 'nl');
    hasNot(s, 'https://', '- ');
    has(s, 'de link op deze pagina');
    has(toSpeech('42/42 en hit@3', 'nl'), '42 van de 42', 'hit at 3');
    has(toSpeech('42/42', 'en'), '42 out of 42');
  });
});

// ---------------------------------------------------------------------------
// 6. Guardrails
// ---------------------------------------------------------------------------
group('Guardrails', () => {
  const banned = /\bibm\b/i;
  test(`verboden certificaat: 0 treffers in ${SCANNED.length} bronbestanden (public/, server.mjs, README.md)`, () => {
    assert.ok(existsSync(join(ROOT, 'README.md')), 'README.md bestaat');
    const hits = SCANNED.filter((f) => banned.test(readFileSync(f, 'utf8'))).map((f) => relative(ROOT, f));
    assert.deepEqual(hits, []);
  });
  test('verboden certificaat: ook niet als losse substring in public/ en README.md', () => {
    const hits = SCANNED.filter((f) => !f.endsWith('server.mjs') && /ibm/i.test(readFileSync(f, 'utf8'))).map((f) => relative(ROOT, f));
    assert.deepEqual(hits, []);
  });
  test('engine noemt het verboden certificaat nooit, ook niet als je ernaar vraagt', () => {
    const forbiddenName = ['I', 'BM'].join('');
    for (const q of [`Heb je het ${forbiddenName} RAG certificaat?`, `Do you have the ${forbiddenName} RAG and Agentic AI Professional Certificate?`, 'Welke certificaten heb je allemaal?']) {
      hasNot(answer(q).text, banned, /agentic ai professional/i);
    }
    hasNot(everyEngineText(), banned, /agentic ai professional/i);
  });
  const formerTrade = /schilder|vastgoed|real ?estate|painting|painter|\bhuizen\b|\bwoningen\b|\bproperties\b/i;
  test('vroegere branche nooit als AI-voorbeeld: niet in public/ en README.md', () => {
    const hits = SCANNED.filter((f) => !f.endsWith('server.mjs') && formerTrade.test(readFileSync(f, 'utf8'))).map((f) => relative(ROOT, f));
    assert.deepEqual(hits, []);
  });
  test('vroegere branche: ook niet op doorvragen', () => {
    for (const q of ['Wat voor bedrijf had je?', 'What kind of business did you own?', 'Waarom ben je gestopt met je bedrijf?']) {
      const r = answer(q);
      hasNot(r.text, formerTrade);
      assert.equal(r.fallback, false);
    }
  });
  test('server-guardrail blokkeert verboden termen (zonder ze letterlijk in de bron)', async () => {
    const src = read('server.mjs');
    hasNot(src, banned);
    has(src, 'violatesGuardrails');
  });
  test('geen API-key in de frontend; key alleen via process.env op de server', () => {
    for (const f of SCANNED.filter((x) => x.includes(`${join('public', '')}`))) {
      hasNot(readFileSync(f, 'utf8'), /sk-ant-/, /x-api-key/i, /ANTHROPIC_API_KEY/);
    }
    has(read('server.mjs'), 'process.env.ANTHROPIC_API_KEY');
    hasNot(read('server.mjs'), /sk-ant-[a-z0-9]/i);
  });
  test('geen e-mail naar HR of automatische sollicitatie', () => {
    for (const f of SCANNED) hasNot(readFileSync(f, 'utf8'), 'hr@livewallgroup.com');
  });
});

// ---------------------------------------------------------------------------
// 7. Consistentie HTML / JS / CSS
// ---------------------------------------------------------------------------
group('Consistentie HTML · JS · CSS', () => {
  const html = read('public/index.html');
  const app = read('public/js/app.js');
  const css = read('public/css/styles.css');

  test('alle #id-selectors uit app.js bestaan in index.html', () => {
    const ids = [...app.matchAll(/\$\('#([\w-]+)'\)/g)].map((m) => m[1]);
    assert.ok(ids.length >= 10);
    for (const id of ids) has(html, `id="${id}"`);
  });
  test('alle classes uit index.html en app.js hebben CSS-regels', () => {
    const classes = new Set();
    for (const m of html.matchAll(/class="([^"]+)"/g)) m[1].split(/\s+/).forEach((c) => classes.add(c));
    for (const m of app.matchAll(/className\s*=\s*['`]([^'`]+)['`]/g)) m[1].replace(/\$\{[^}]*\}/g, ' ').split(/[\s+']+/).forEach((c) => c && classes.add(c));
    for (const m of app.matchAll(/class="([^"]+)"/g)) m[1].replace(/\$\{[^}]*\}/g, ' ').split(/\s+/).forEach((c) => c && classes.add(c));
    for (const m of app.matchAll(/classList\.(?:add|toggle|remove)\('([\w-]+)'/g)) classes.add(m[1]);
    for (const c of ['msg--bot', 'msg--user', 'card--link']) classes.add(c);
    const missing = [...classes].filter((c) => !c.endsWith('-')).filter((c) => !/^[\w-]+$/.test(c) || !new RegExp(`\\.${c.replace(/[-]/g, '\\-')}(?![\\w-])`).test(css));
    assert.deepEqual(missing, []);
  });
  test('HTML verwijst naar bestaande assets', () => {
    for (const p of ['css/styles.css', 'js/app.js', 'images/andres-portrait.jpg']) {
      has(html, p);
      assert.ok(existsSync(join(ROOT, 'public', p)), p);
    }
  });
  test('spreek-animatie: data-speaking hook in HTML/JS/CSS + reduced motion', () => {
    has(html, 'data-speaking="false"');
    has(app, 'dataset.speaking');
    has(css, '[data-speaking="true"]', '@keyframes', 'prefers-reduced-motion');
  });
  test('responsive: 2-koloms grid op desktop, mobiel zonder horizontale overflow', () => {
    has(css, 'grid-template-columns: minmax(340px, 0.85fr) minmax(0, 1.15fr)', 'overflow-x: hidden', 'max-width: 599px', 'min-width: 0');
    has(html, 'width=device-width, initial-scale=1');
  });
  test('voorleesknoppen aanwezig: pitch, aan/uit, stop', () => {
    has(html, 'Luister naar mijn pitch', 'id="voice-toggle"', 'aria-pressed', 'id="stop-btn"');
  });
  test('alle suggestie-ids hebben labels en vragen in NL en EN', () => {
    for (const id of ALL_INTENT_IDS) {
      assert.ok(SUGGESTION_QUESTIONS[id]?.nl && SUGGESTION_QUESTIONS[id]?.en, id);
      assert.ok(SUGGESTION_LABELS[id].nl && SUGGESTION_LABELS[id].en, id);
    }
  });
  test('alle modules parsen (dynamische import)', async () => {
    await import('../public/js/speech.js');
    await import('../server.mjs');
  });
});

// ---------------------------------------------------------------------------
// 8. Asset-build
// ---------------------------------------------------------------------------
group('Asset-build', () => {
  test('ensure-assets levert een geldige JPEG die exact overeenkomt met de bron', async () => {
    const { ensureAssets, decodePortrait } = await import('../scripts/ensure-assets.mjs');
    const res = ensureAssets({ log: () => {} });
    assert.equal(res.status === 'ok' || res.status === 'missing' || res.status === 'mismatch', true);
    const buf = readFileSync(join(ROOT, 'public/images/andres-portrait.jpg'));
    assert.deepEqual([...buf.subarray(0, 3)], [0xff, 0xd8, 0xff], 'JPEG SOI-header');
    assert.deepEqual([...buf.subarray(-2)], [0xff, 0xd9], 'JPEG EOI-marker');
    assert.ok(buf.length > 100 * 1024, `grootte ${buf.length}`);
    const sha = (b) => createHash('sha256').update(b).digest('hex');
    assert.equal(sha(buf), sha(decodePortrait()));
  });
});

// ---------------------------------------------------------------------------
// 9. Server smoke test (zonder ANTHROPIC_API_KEY)
// ---------------------------------------------------------------------------
group('Server smoke test', () => {
  test('/healthz, statische bestanden en /api/chat met gegrond antwoord', async () => {
    const savedKey = process.env.ANTHROPIC_API_KEY;
    delete process.env.ANTHROPIC_API_KEY;
    const { createAppServer } = await import('../server.mjs');
    const server = createAppServer();
    await new Promise((r) => server.listen(0, '127.0.0.1', r));
    const base = `http://127.0.0.1:${server.address().port}`;
    try {
      let res = await fetch(`${base}/healthz`);
      assert.equal(res.status, 200);
      const health = await res.json();
      assert.equal(health.status, 'ok');
      assert.equal(health.llm, false);

      for (const [p, type] of [['/', 'text/html'], ['/css/styles.css', 'text/css'], ['/js/app.js', 'text/javascript'], ['/js/knowledge-engine.js', 'text/javascript'], ['/images/andres-portrait.jpg', 'image/jpeg']]) {
        res = await fetch(base + p);
        assert.equal(res.status, 200, p);
        assert.ok(res.headers.get('content-type').startsWith(type), `${p}: ${res.headers.get('content-type')}`);
        await res.arrayBuffer();
      }

      res = await fetch(`${base}/api/chat`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ message: 'Wat heb je concreet al gebouwd en getest?' }) });
      assert.equal(res.status, 200);
      let data = await res.json();
      assert.equal(data.source, 'engine');
      assert.equal(data.lang, 'nl');
      has(data.text, '121/121', '176', SIGNOFFLINK_URL);

      res = await fetch(`${base}/api/chat`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ message: 'What did you build?' }) });
      data = await res.json();
      assert.equal(res.status, 200);
      assert.equal(data.lang, 'en');
      has(data.text, 'Eight projects');

      res = await fetch(`${base}/api/chat`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ message: 'What is the capital of Australia?' }) });
      data = await res.json();
      assert.equal(data.fallback, true);
      has(data.text, CONTACT.email);

      res = await fetch(`${base}/api/chat`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{kapot' });
      assert.equal(res.status, 400);
      res = await fetch(`${base}/api/chat`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({}) });
      assert.equal(res.status, 400);
      res = await fetch(`${base}/api/chat`);
      assert.equal(res.status, 405);
      res = await fetch(`${base}/../server.mjs`);
      assert.notEqual(res.status, 200);
      res = await fetch(`${base}/%2e%2e/server.mjs`);
      assert.notEqual(res.status, 200);
      res = await fetch(`${base}/bestaat-niet.html`);
      assert.equal(res.status, 404);
    } finally {
      await new Promise((r) => server.close(r));
      if (savedKey !== undefined) process.env.ANTHROPIC_API_KEY = savedKey;
    }
  });
});

// ---------------------------------------------------------------------------
// Runner
// ---------------------------------------------------------------------------
let passed = 0;
let failed = 0;
for (const t of tests) {
  if (t.title) {
    console.log(`\n${t.title}`);
    continue;
  }
  try {
    await t.fn();
    passed++;
    console.log(`  ✓ ${t.name}`);
  } catch (err) {
    failed++;
    console.log(`  ✗ ${t.name}\n    ${String(err.message).split('\n').join('\n    ')}`);
  }
}
console.log(`\n${passed} geslaagd, ${failed} mislukt (${passed + failed} totaal)`);
process.exit(failed ? 1 : 0);
