# Andres van Beers · AI Pioneer bij Livewall

Interactieve sollicitatie-webapp: een avatar met portretfoto die vragen beantwoordt in het Nederlands (en Engels als je Engels typt), een voorleesstem en een bewijsblok met geverifieerde projecten, cijfers en contactgegevens.

- **Geen runtime-dependencies.** Pure HTML, CSS en JavaScript, en een optionele Node-server die alleen built-ins gebruikt.
- **Werkt zonder API-key.** De ingebouwde kennis-engine (`public/js/knowledge-engine.js`) beantwoordt start- en vrije vragen met alleen geverifieerde feiten. Weet hij het antwoord niet, dan zegt hij dat eerlijk en verwijst hij naar contact.
- **Voorleesstem** via de Web Speech API: de knop "Luister naar mijn pitch", een aan/uit-schakelaar en een stopknop. Spreken start pas na een klik, zoals browsers vereisen.

## Structuur

```
public/                 statische site (deploybaar als map)
  index.html
  css/styles.css
  js/knowledge-engine.js  feiten + NL/EN-antwoordengine (browser én Node)
  js/speech.js            voorleesstem (speechSynthesis)
  js/app.js               UI, chat, spreek-animatie
  images/andres-portrait.jpg   (wordt gegenereerd door de build)
assets/andres-portrait.jpg.b64 bron van het portret
scripts/ensure-assets.mjs     build: schrijft en verifieert het portret
server.mjs              optionele server: statisch + /healthz + /api/chat
tests/run-tests.mjs     geautomatiseerde tests
```

Vereist Node.js 18 of hoger.

## Lokaal draaien

```bash
npm run build    # schrijft/controleert public/images/andres-portrait.jpg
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
- een smoke test van de server zonder API-key
