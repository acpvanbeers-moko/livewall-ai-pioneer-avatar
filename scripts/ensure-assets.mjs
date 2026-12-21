// Zorgt dat public/images/andres-portrait.jpg bestaat en exact overeenkomt met
// assets/andres-portrait.jpg.b64. Alleen Node built-ins.
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SRC = join(ROOT, 'assets', 'andres-portrait.jpg.b64');
const DEST = join(ROOT, 'public', 'images', 'andres-portrait.jpg');
const MIN_BYTES = 100 * 1024;

const sha = (buf) => createHash('sha256').update(buf).digest('hex');

export function decodePortrait() {
  const b64 = readFileSync(SRC, 'utf8').replace(/\s+/g, '');
  return Buffer.from(b64, 'base64');
}

export function verifyJpeg(buf, label) {
  if (!(buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff)) throw new Error(`${label}: geen JPEG-header (FF D8 FF)`);
  if (buf.length <= MIN_BYTES) throw new Error(`${label}: te klein (${buf.length} bytes, verwacht > ${MIN_BYTES})`);
}

export function ensureAssets({ log = console.log } = {}) {
  const expected = decodePortrait();
  verifyJpeg(expected, 'assets/andres-portrait.jpg.b64');

  let status = 'ok';
  if (!existsSync(DEST)) status = 'missing';
  else if (sha(readFileSync(DEST)) !== sha(expected)) status = 'mismatch';

  if (status !== 'ok') {
    mkdirSync(dirname(DEST), { recursive: true });
    writeFileSync(DEST, expected);
  }
  const written = readFileSync(DEST);
  verifyJpeg(written, 'public/images/andres-portrait.jpg');
  if (sha(written) !== sha(expected)) throw new Error('public/images/andres-portrait.jpg wijkt af van de bron');
  log(`[ensure-assets] portret ${status === 'ok' ? 'al correct' : status === 'missing' ? 'aangemaakt' : 'hersteld'} (${written.length} bytes, sha256 ${sha(written).slice(0, 12)}…)`);
  return { status, bytes: written.length };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  try {
    ensureAssets();
  } catch (err) {
    console.error(`[ensure-assets] FOUT: ${err.message}`);
    process.exit(1);
  }
}
