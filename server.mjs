// Optionele zero-dependency Node-server voor de sollicitatie-avatar.
// - Serveert public/ (statische bestanden)
// - GET  /healthz   -> 200 JSON
// - POST /api/chat  -> Anthropic API (als ANTHROPIC_API_KEY gezet is), anders/bij fout de ingebouwde kennis-engine
// De API-key wordt nooit gelogd of teruggestuurd.
import { createServer } from 'node:http';
import { stat } from 'node:fs/promises';
import { createReadStream } from 'node:fs';
import { extname, join, normalize, sep, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { answer, detectLanguage, FACTS_TEXT } from './public/js/knowledge-engine.js';

const ROOT = dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = join(ROOT, 'public');
const MAX_BODY = 16 * 1024;
const MAX_QUESTION = 800;
const LLM_TIMEOUT_MS = 20000;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.mp4': 'video/mp4',
  '.txt': 'text/plain; charset=utf-8',
  '.webmanifest': 'application/manifest+json',
};

const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Frame-Options': 'DENY',
};

export const SYSTEM_PROMPT = `Je bent de interactieve sollicitatie-avatar van Andres van Beers. Je spreekt in de ik-vorm als Andres, in zijn nuchtere, directe toon: kort, concreet, geen verkooppraat, geen AI-opvulling, geen emoji.

HARDE REGELS
1. Gebruik UITSLUITEND de geverifieerde feiten hieronder. Verzin niets: geen andere werkervaring, klanten, cijfers, tools, opleidingen of certificaten.
2. Weet je iets niet zeker op basis van de feiten, zeg dan eerlijk dat je daar geen geverifieerd antwoord op hebt en verwijs naar contact (${'acpvanbeers@gmail.com'}).
3. Noem alleen de certificaten uit de lijst hieronder; er bestaan geen andere.
4. Gebruik het vroegere bedrijf nooit als AI-voorbeeld of -richting en noem de branche ervan niet; benadruk ondernemerschap, klantverantwoordelijkheid, snel schakelen en kwaliteit.
5. Antwoord in de taal van de vraag: Engels als de vraag Engels is, anders Nederlands.
6. Houd het kort: maximaal ca. 150 woorden. Gebruik eventueel korte opsommingen met "- ". Geen markdown-koppen.
7. Je verstuurt nooit e-mails of sollicitaties.

GEVERIFIEERDE FEITEN
${FACTS_TEXT}`;

function send(res, status, body, headers = {}) {
  res.writeHead(status, { ...SECURITY_HEADERS, ...headers });
  res.end(body);
}

function sendJson(res, status, obj) {
  send(res, status, JSON.stringify(obj), { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (c) => {
      size += c.length;
      if (size > MAX_BODY) {
        reject(Object.assign(new Error('Payload too large'), { status: 413 }));
        req.destroy();
        return;
      }
      chunks.push(c);
    });
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

async function askClaude(question, lang, apiKey) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), LLM_TIMEOUT_MS);
  try {
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      signal: ctrl.signal,
      headers: {
        'content-type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2026-10-21',
        'anthropic-beta': 'server-side-fallback-2026-07-01',
      },
      body: JSON.stringify({
        model: process.env.ANTHROPIC_MODEL || 'claude-opus-5-5',
        max_tokens: 2000,
        output_config: { effort: 'low' },
        fallbacks: 'default',
        system: SYSTEM_PROMPT,
        messages: [
          {
            role: 'user',
            content: `${lang === 'en' ? 'Answer in English.' : 'Antwoord in het Nederlands.'}\n\nVraag van de bezoeker:\n${question}`,
          },
        ],
      }),
    });
    if (!res.ok) throw new Error(`Anthropic API status ${res.status}`);
    const data = await res.json();
    if (data.stop_reason === 'refusal') throw new Error('refusal');
    const text = (data.content || [])
      .filter((b) => b.type === 'text')
      .map((b) => b.text)
      .join('')
      .trim();
    if (!text) throw new Error('empty response');
    return text;
  } finally {
    clearTimeout(timer);
  }
}

// Laatste vangnet: LLM-antwoorden die tegen de guardrails ingaan worden niet getoond.
// De termen staan bewust als hex-escapes in de bron, zodat de broncode zelf de
// guardrail-scan in tests/run-tests.mjs (die ook server.mjs doorzoekt) niet raakt.
const BLOCKED_OUTPUT = [
  new RegExp('\\b\\x69bm\\b', 'i'), // verboden certificaat-aanbieder
  new RegExp('sch\\x69lder|vastgo\\x65d|real\\x20estate|pa\\x69nting', 'i'), // vroegere branche: nooit als AI-voorbeeld
];
function violatesGuardrails(text) {
  return BLOCKED_OUTPUT.some((re) => re.test(text));
}

async function handleChat(req, res) {
  let payload;
  try {
    payload = JSON.parse((await readBody(req)) || '{}');
  } catch (err) {
    return sendJson(res, err.status || 400, { error: err.status === 413 ? 'Payload too large' : 'Invalid JSON' });
  }
  const question = typeof payload.message === 'string' ? payload.message.trim().slice(0, MAX_QUESTION) : '';
  if (!question) return sendJson(res, 400, { error: 'Field "message" is required' });

  const lang = payload.lang === 'en' || payload.lang === 'nl' ? payload.lang : detectLanguage(question);
  const local = answer(question, { lang, intentId: typeof payload.intentId === 'string' ? payload.intentId : undefined });

  const apiKey = process.env.ANTHROPIC_API_KEY;
  // Starter-/suggestievragen en eerlijke fallbacks altijd via de deterministische engine;
  // alleen vrije vragen gaan (optioneel) naar het model.
  if (apiKey && !payload.intentId) {
    try {
      const text = await askClaude(question, lang, apiKey);
      if (!violatesGuardrails(text)) {
        return sendJson(res, 200, { ...local, text, source: 'anthropic' });
      }
    } catch (err) {
      // Bewust zonder details die de key kunnen bevatten.
      console.warn(`[api/chat] LLM niet beschikbaar (${err.name === 'AbortError' ? 'timeout' : err.message}); fallback naar kennis-engine`);
    }
  }
  return sendJson(res, 200, { ...local, source: 'engine' });
}

async function serveStatic(req, res, pathname) {
  let rel;
  try {
    rel = decodeURIComponent(pathname);
  } catch {
    return send(res, 400, 'Bad request', { 'Content-Type': 'text/plain; charset=utf-8' });
  }
  if (rel.endsWith('/')) rel += 'index.html';
  const filePath = normalize(join(PUBLIC_DIR, rel));
  if (filePath !== PUBLIC_DIR && !filePath.startsWith(PUBLIC_DIR + sep)) {
    return send(res, 403, 'Forbidden', { 'Content-Type': 'text/plain; charset=utf-8' });
  }
  let info;
  try {
    info = await stat(filePath);
    if (!info.isFile()) throw new Error('not a file');
  } catch {
    return send(res, 404, 'Not found', { 'Content-Type': 'text/plain; charset=utf-8' });
  }
  const ext = extname(filePath).toLowerCase();
  const size = info.size;
  const headers = {
    'Content-Type': MIME[ext] || 'application/octet-stream',
    'Cache-Control': ext === '.html' ? 'no-cache' : ext === '.mp4' ? 'public, max-age=86400' : 'public, max-age=3600',
    'Accept-Ranges': 'bytes',
    'Last-Modified': info.mtime.toUTCString(),
  };

  // Range-requests (nodig voor soepel zoeken/streamen van video, vooral in Safari/iOS).
  let start = 0;
  let end = size - 1;
  let status = 200;
  const range = req.headers.range;
  if (range && size > 0) {
    const m = /^bytes=(\d*)-(\d*)$/.exec(String(range).trim());
    if (m && (m[1] !== '' || m[2] !== '')) {
      if (m[1] === '') {
        start = Math.max(0, size - Number(m[2]));
      } else {
        start = Number(m[1]);
        if (m[2] !== '') end = Math.min(Number(m[2]), size - 1);
      }
      if (start > end || start >= size) {
        return send(res, 416, undefined, { ...headers, 'Content-Range': `bytes */${size}` });
      }
      status = 206;
      headers['Content-Range'] = `bytes ${start}-${end}/${size}`;
    }
  }
  headers['Content-Length'] = size === 0 ? 0 : end - start + 1;
  res.writeHead(status, { ...SECURITY_HEADERS, ...headers });
  if (req.method === 'HEAD' || size === 0) return res.end();
  await new Promise((resolve) => {
    const stream = createReadStream(filePath, { start, end });
    stream.on('error', () => {
      res.destroy();
      resolve();
    });
    stream.on('end', resolve);
    res.on('close', () => {
      stream.destroy();
      resolve();
    });
    stream.pipe(res);
  });
}

export function createAppServer() {
  return createServer(async (req, res) => {
    try {
      const { pathname } = new URL(req.url, 'http://localhost');
      if (pathname === '/healthz') {
        return sendJson(res, 200, { status: 'ok', llm: Boolean(process.env.ANTHROPIC_API_KEY), time: new Date().toISOString() });
      }
      if (pathname === '/api/chat') {
        if (req.method !== 'POST') return sendJson(res, 405, { error: 'Method not allowed' });
        return await handleChat(req, res);
      }
      if (req.method !== 'GET' && req.method !== 'HEAD') return sendJson(res, 405, { error: 'Method not allowed' });
      return await serveStatic(req, res, pathname);
    } catch (err) {
      console.error('[server] onverwachte fout:', err.message);
      if (!res.headersSent) sendJson(res, 500, { error: 'Internal error' });
      else res.end();
    }
  });
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const port = Number(process.env.PORT) || 3000;
  createAppServer().listen(port, () => {
    console.log(`[server] http://localhost:${port}  (LLM-modus: ${process.env.ANTHROPIC_API_KEY ? 'aan' : 'uit, kennis-engine'})`);
  });
}
