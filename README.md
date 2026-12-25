# Andres van Beers · AI Pioneer bij Livewall

Interactieve sollicitatie-webapp: een avatar met portretfoto die vragen beantwoordt in het Nederlands (en Engels als je Engels typt), een voorleesstem en een bewijsblok met geverifieerde projecten, cijfers en contactgegevens.

- **Geen runtime-dependencies.** Pure HTML, CSS en JavaScript, en een optionele Node-server die alleen built-ins gebruikt.
- **Werkt zonder API-key.** De ingebouwde kennis-engine (`public/js/knowledge-engine.js`) beantwoordt start- en vrije vragen met alleen geverifieerde feiten. Weet hij het antwoord niet, dan zegt hij dat eerlijk en verwijst hij naar contact.
- **Video-avatar:** 5 opgenomen clips van Andres spelen af in het portretframe (pitch + de 4 startvragen).
- **Voorleesstem** via de Web Speech API voor alle andere antwoorden: een aan/uit-schakelaar en een stopknop. Geluid start pas na een klik, zoals browsers vereisen.

## Structuur

```
public/                 statische site (deploybaar als map)
  index.html
  css/styles.css
  js/knowledge-engine.js  feiten + NL/EN-antwoordengine (browser én Node)
  js/speech.js            voorleesstem (speechSynthesis)
  js/video-avatar.js      clip-koppeltabel + videospeler in het avatarframe
  js/app.js               UI, chat, spreek-animatie
  images/andres-portrait.jpg   (wordt gegenereerd door de build)
  videos/clip1..5-*.mp4        avatarvideo's (hersteld/geverifieerd door de build)
assets/andres-portrait.jpg.b64 bron van het portret
assets/videos/parts/*/*.b64.partNN  bron van de 5 video's (base64, opgedeeld in delen)
scripts/ensure-assets.mjs     build: schrijft en verifieert portret en video's
server.mjs              optionele server: statisch + /healthz + /api/chat
tests/run-tests.mjs     geautomatiseerde tests
```

Vereist Node.js 18 of hoger.

## Video-avatar

In het ronde avatarframe ligt een `<video id="avatar-video">` boven het portret (zelfde framing, `playsinline`, `preload="metadata"`, geen native controls). In rust zie je het portret; tijdens een clip faadt de video in en na afloop, bij stop of bij een fout faadt hij terug naar het portret.

| Trigger | Clip |
| --- | --- |
| Knop "Bekijk mijn pitch" | `videos/clip1-intro.mp4` |
| Startvraag "Waarom pas jij als AI Pioneer bij Livewall?" (`why_livewall`) | `videos/clip2-waarom-livewall.mp4` |
| Startvraag "Wat heb je concreet al gebouwd en getest?" (`built`) | `videos/clip3-wat-gebouwd.mp4` |
| Startvraag "Hoe gebruik je 22+ jaar ondernemerschap in AI-projecten?" (`entrepreneurship`) | `videos/clip4-ondernemerschap.mp4` |
| Startvraag "Beschikbaarheid, locatie en hoe werken we samen?" (`availability`) | `videos/clip5-beschikbaarheid.mp4` |

- Startvragen, NL-suggestiechips en getypte Nederlandse vragen die op een van deze 4 intenties uitkomen, spelen de clip af en tonen het antwoord in de chat. Engelse antwoorden en alle andere vragen gebruiken de voorleesstem (de clips zijn Nederlands).
- `video.play()` wordt synchroon in de klik-handler aangeroepen, met geluid. Weigert de browser dat toch, dan blijft de clip gepauzeerd staan met een play-knop. Kan de video niet laden, dan valt de app terug op het portret en de voorleesstem.
- Video en voorleesstem spelen nooit tegelijk. Stop en Escape stoppen allebei. Met de voorleesstem uit worden antwoorden alleen getoond; de clipknoppen onder de avatar starten een video altijd handmatig.
- De koppeltabel staat in `public/js/video-avatar.js` (`CLIPS`).

**Base64-assets:** de GitHub-repo bewaart binaire bestanden als base64-tekst, net als het portret. `npm run build` voegt de delen `assets/videos/parts/<naam>/<naam>.mp4.b64.partNN` samen (of leest `assets/videos/<naam>.mp4.b64`) en decodeert ze naar `public/videos/<naam>.mp4` als het bestand ontbreekt of de sha256 afwijkt, en controleert de `ftyp`-box en de minimale grootte. Ontbreekt een `.b64`-bron maar staat er een geldige MP4, dan wordt die MP4 geaccepteerd. De MP4's worden nooit opnieuw gecodeerd. `server.mjs` serveert `.mp4` als `video/mp4`, met Range-requests.

## Lokaal draaien

```bash
npm run build    # schrijft/controleert het portret en de 5 video's
npm start        # http://localhost:3000  (PORT=… om te wijzigen)
```

## Statische site

```bash
npm run build
```

Publiceer daarna de map `public/` op een willekeurige statische host, bijvoorbeeld een Render Static Site met build command `npm run build` en publish directory `public`. Zonder server draait de chat volledig in de browser op de kennis-engine.

## Optioneel: servermodus met ANTHROPIC_API_KEY

```bash
ANTHROPIC_API_KEY=… npm start
```

- Vrije vragen gaan naar de Anthropic API (`claude-opus-5-5`, te wijzigen met `ANTHROPIC_MODEL`), met een system prompt die alleen de geverifieerde feiten bevat.
- Startvragen en suggestie-chips blijven deterministisch via de kennis-engine.
- Bij een ontbrekende key, timeout, fout of een antwoord dat de guardrails schendt, valt de server automatisch terug op de kennis-engine. De key blijft op de server: hij wordt nooit gelogd en nooit naar de browser gestuurd.
- Endpoints: `GET /healthz` en `POST /api/chat` met `{ "message": "…" }`.

Op Render: een Web Service met build command `npm run build`, start command `npm start` en optioneel de env var `ANTHROPIC_API_KEY`.

## Tests

```bash
npm test
```

De tests controleren:

- de Nederlandse startvragen en vrije vragen
- Engelse taaldetectie en Engelse antwoorden
- de eerlijke fallback bij vragen buiten het profiel
- de geverifieerde cijfers en contactgegevens
- de guardrails: geen niet-behaalde certificaten, geen verzonnen cijfers, de vroegere branche nooit als AI-voorbeeld en geen API-key in de frontend
- de consistentie tussen HTML, JS en CSS
- de portret-build (geldige JPEG)
- de 5 video's: geldige MP4 (`ftyp`), verwachte grootte en sha256, byte-exact gelijk aan de base64-bron
- de koppeling van de clips aan de pitchknop en de 4 startintenties, `playsinline`/`preload="metadata"`, en TTS en video die elkaar uitsluiten
- een smoke test van de server zonder API-key (incl. `video/mp4` en Range-requests)
