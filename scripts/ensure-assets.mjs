// Zorgt dat public/images/andres-portrait.jpg en de 5 avatarvideo's in public/videos/
// bestaan en exact overeenkomen met hun base64-bron in assets/. Alleen Node built-ins.
// De MP4's worden nooit opnieuw gecodeerd: alleen 1-op-1 gedecodeerd en geverifieerd.
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SRC = join(ROOT, 'assets', 'andres-portrait.jpg.b64');
const DEST = join(ROOT, 'public', 'images', 'andres-portrait.jpg');
const MIN_BYTES = 100 * 1024;
const VIDEO_SRC_DIR = join(ROOT, 'assets', 'videos');
const VIDEO_DEST_DIR = join(ROOT, 'public', 'videos');
export const MIN_VIDEO_BYTES = 1024 * 1024;
export const VIDEO_FILES = [
  'clip1-intro.mp4',
  'clip2-waarom-livewall.mp4',
  'clip3-wat-gebouwd.mp4',
  'clip4-ondernemerschap.mp4',
  'clip5-beschikbaarheid.mp4',
];

const sha = (buf) => createHash('sha256').update(buf).digest('hex');

export function decodePortrait() {
  const b64 = readFileSync(SRC, 'utf8').replace(/\s+/g, '');
  return Buffer.from(b64, 'base64');
}

export function verifyJpeg(buf, label) {
  if (!(buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff)) throw new Error(`${label}: geen JPEG-header (FF D8 FF)`);
  if (buf.length <= MIN_BYTES) throw new Error(`${label}: te klein (${buf.length} bytes, verwacht > ${MIN_BYTES})`);
}

export function decodeVideo(name) {
  const b64 = readFileSync(join(VIDEO_SRC_DIR, `${name}.b64`), 'utf8').replace(/\s+/g, '');
  return Buffer.from(b64, 'base64');
}

export function verifyMp4(buf, label) {
  if (buf.length < 12 || buf.subarray(4, 8).toString('latin1') !== 'ftyp') throw new Error(`${label}: geen MP4 ('ftyp'-box op bytes 4..8 ontbreekt)`);
  if (buf.length < MIN_VIDEO_BYTES) throw new Error(`${label}: te klein (${buf.length} bytes, verwacht >= ${MIN_VIDEO_BYTES})`);
}

export function ensureVideos({ log = console.log } = {}) {
  const results = [];
  for (const name of VIDEO_FILES) {
    const src = join(VIDEO_SRC_DIR, `${name}.b64`);
    const dest = join(VIDEO_DEST_DIR, name);
    const destLabel = `public/videos/${name}`;
    let status;
    if (!existsSync(src)) {
      // Geen base64-bron: accepteer een bestaande, geldige MP4.
      if (!existsSync(dest)) throw new Error(`${destLabel} ontbreekt en assets/videos/${name}.b64 bestaat niet`);
      verifyMp4(readFileSync(dest), destLabel);
      status = 'no-source';
    } else {
      const expected = decodeVideo(name);
      verifyMp4(expected, `assets/videos/${name}.b64`);
      status = 'ok';
      if (!existsSync(dest)) status = 'missing';
      else if (sha(readFileSync(dest)) !== sha(expected)) status = 'mismatch';
      if (status !== 'ok') {
        mkdirSync(VIDEO_DEST_DIR, { recursive: true });
        writeFileSync(dest, expected);
      }
      if (sha(readFileSync(dest)) !== sha(expected)) throw new Error(`${destLabel} wijkt af van de bron`);
    }
    const written = readFileSync(dest);
    verifyMp4(written, destLabel);
    const label = { ok: 'al correct', missing: 'aangemaakt', mismatch: 'hersteld', 'no-source': 'geaccepteerd (geen .b64-bron)' }[status];
    log(`[ensure-assets] video ${name} ${label} (${written.length} bytes, sha256 ${sha(written).slice(0, 12)}…)`);
    results.push({ name, status, bytes: written.length });
  }
  return results;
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
  const videos = ensureVideos({ log });
  return { status, bytes: written.length, videos };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  try {
    ensureAssets();
  } catch (err) {
    console.error(`[ensure-assets] FOUT: ${err.message}`);
    process.exit(1);
  }
}
