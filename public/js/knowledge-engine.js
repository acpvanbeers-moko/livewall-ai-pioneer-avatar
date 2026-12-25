// Kennis-engine voor de sollicitatie-avatar van Andres van Beers.
// Bevat UITSLUITEND geverifieerde feiten uit de opdrachtbrief.
// Pure ES-module: draait in de browser (statische site) én in Node (server + tests).

export const CONTACT = Object.freeze({
  email: 'acpvanbeers@gmail.com',
  phone: '+31 6 55 17 77 45',
  phoneHref: 'tel:+31655177745',
  linkedin: 'https://www.linkedin.com/in/andres-van-beers-a277613aa',
});

export const SIGNOFFLINK_URL = 'https://signofflink-demo.onrender.com';
export const VACANCY_URL = 'https://www.livewall.nl/careers/ai-pioneer';

export const PROFILE = Object.freeze({
  name: 'Andres van Beers',
  role: 'AI Pioneer',
  company: 'Livewall',
  location: 'St. Willebrord (Noord-Brabant)',
  commute: 'ca. 30–35 min rijden naar Tilburg (Stationsstraat 5)',
  availability: 'Per direct beschikbaar · 32–40 uur per week · hybride richting Tilburg of remote',
  languages: 'Nederlands (goed) · Engels (goed)',
  license: 'Rijbewijs: ja',
  summary:
    'Ca. 2 jaar hands-on met taalmodellen (Claude, ChatGPT, DeepSeek) en de Anthropic API / OpenAI API. ' +
    'Ik bouw en test AI-toepassingen en analyseer data, met focus op aantoonbare kwaliteit via checks en evaluaties. ' +
    'Daarvoor ruim 22 jaar mede-eigenaar van een bedrijf.',
  projects: [
    {
      id: 'eval',
      title: 'AI-evaluatieframework & datakwaliteit',
      metric: '121/121 checks',
      text: 'Gouden testset + 12 deterministische checks die elke uitkomst toetsen aan brondata (CI-geschikt) + optionele LLM-jury met rubric. Elke bewust geplante fout wordt gevonden.',
    },
    {
      id: 'mcp',
      title: 'MCP-server',
      metric: '3 tools',
      text: 'Deterministische berekeningen als 3 tools voor elk model of elke agent: "het model redeneert, de code rekent". End-to-end test slaagt.',
    },
    {
      id: 'rag',
      title: 'RAG-retrievalevaluatie',
      metric: 'hit@3: 54% → 77%',
      text: '357 openbare wetsartikelen, 6 varianten, gouden set van 26 vragen. hit@3 verhoogd van 54% (BM25-basislijn) naar 77%.',
    },
    {
      id: 'offerte',
      title: 'Offerte-assistent voor MKB-dienstverlener',
      metric: '176 tests · 42/42 eval',
      text: 'Klantaanvraag → geprijsde offerte-PDF. ETL naar SQLite/PostgreSQL, RAG-productzoeken, ML-model met MLflow, API, Docker, CI, dashboards. 12/12 op holdout, 0 foute offertes zonder waarschuwing, onduidelijke aanvragen 7/7 en 2/2 naar een mens.',
    },
    {
      id: 'lussenburg',
      title: 'AI-assistent transportschade',
      metric: 'pilot · v2.1–v2.7',
      text: 'Pilot voor Lussenburg Advies: prompts v2.1–v2.7, met termijnberekening in deterministische code.',
    },
    {
      id: 'prompts',
      title: 'Promptbibliotheek',
      metric: '13 blokken · 7/7 tests',
      text: '13 herbruikbare, geversioneerde promptblokken (NL + EN) met composer & linter.',
    },
    {
      id: 'signofflink',
      title: 'SignOffLink',
      metric: 'live demo',
      text: 'Live micro-SaaS-demo (dec 2026): klikbare goedkeuringsflow met Postgres-wachtlijst.',
      url: SIGNOFFLINK_URL,
    },
    {
      id: 'react',
      title: 'Prompttooling, koppelingen & websites',
      metric: 'sinds aug 2025',
      text: 'React-prototype voor promptgeneratie/-analyse met AI-ondersteuning, Claude/Anthropic API, experimenten met webdashboard & WhatsApp-koppeling, en meegeholpen aan newanna.nl.',
    },
  ],
  certificates: [
    { title: 'Databricks Fundamentals Accreditation', org: 'Databricks Academy', date: '15 dec 2026' },
    { title: 'BI Data Analist Opleiding (49 uur)', org: 'School of Data Science', date: '27 nov 2026' },
    { title: 'ChatGPT Fundamentals', org: 'Linden-IT', date: '8 sep 2026' },
    { title: 'Basiscursus AI-Geletterdheid', org: 'Stichting Lowercase / UvA', date: '8 jan 2026' },
    { title: 'Online IT-oriëntatie en ontwikkeling', org: 'Linden-IT Academy', date: 'lopend' },
    { title: 'Mbo', org: 'SintLucas', date: '1998' },
  ],
  skills: [
    'Claude · ChatGPT · DeepSeek',
    'Anthropic API · OpenAI API',
    'Evals, gouden testsets, deterministische checks',
    'RAG & retrievalevaluatie',
    'MCP-tools',
    'Python: pandas, matplotlib, seaborn, intro scikit-learn',
    'SQLite / PostgreSQL · Docker · CI',
    'Power BI · MLflow',
    'Vibe coding + geautomatiseerde tests',
  ],
});

export const GREETING = {
  nl: 'Hoi, ik ben Andres. Ik solliciteer als AI Pioneer bij Livewall. Deze pagina heb ik zelf gebouwd als werkend bewijs. Stel gerust een vraag, of kies er hieronder een.',
  en: "Hi, I'm Andres. I'm applying for the AI Pioneer role at Livewall, and I built this page myself as working proof. Ask me anything, or pick a question below.",
};

export const STARTERS = [
  { id: 'why_livewall', label: 'Waarom pas jij als AI Pioneer bij Livewall?' },
  { id: 'built', label: 'Wat heb je concreet al gebouwd en getest?' },
  { id: 'entrepreneurship', label: 'Hoe gebruik je 22+ jaar ondernemerschap in AI-projecten?' },
  { id: 'availability', label: 'Beschikbaarheid, locatie en hoe werken we samen?' },
];

export const PITCH = {
  nl:
    'Hoi, ik ben Andres van Beers. Ruim tweeëntwintig jaar was ik ondernemer, direct verantwoordelijk voor klanten, planning en kwaliteit. ' +
    'De afgelopen twee jaar bouw en test ik AI-toepassingen met Claude en ChatGPT. ' +
    'Een offerte-assistent met 176 geslaagde tests. Een RAG-evaluatie die de trefkans van 54 naar 77 procent bracht. En SignOffLink, live online. ' +
    'Ik maak van een vaag idee snel iets dat werkt, en ik meet of het klopt. Daarom wil ik AI Pioneer worden bij Livewall.',
  en:
    "Hi, I'm Andres van Beers. For more than twenty-two years I was an entrepreneur, directly responsible for clients, planning and quality. " +
    'For the past two years I have been building and testing AI applications with Claude and ChatGPT. ' +
    'A quote assistant with 176 passing tests. A RAG evaluation that lifted hit rate from 54 to 77 percent. And SignOffLink, live online. ' +
    'I turn a vague idea into something that works, fast, and I measure whether it holds up. That is why I want to be AI Pioneer at Livewall.',
};

// ---------------------------------------------------------------------------
// Compacte feitenlijst (gebruikt als system prompt voor de optionele LLM-route)
// ---------------------------------------------------------------------------
export const FACTS_TEXT = `
Naam: Andres van Beers. Solliciteert als AI Pioneer bij Livewall (Tilburg, Stationsstraat 5).
Woonplaats: St. Willebrord (Noord-Brabant), ca. 30-35 minuten rijden van Tilburg. Rijbewijs: ja.
Beschikbaarheid: per direct, 32-40 uur per week, hybride richting Tilburg of remote.
Talen: Nederlands (goed), Engels (goed).
Contact: ${CONTACT.email} | ${CONTACT.phone} | ${CONTACT.linkedin}
Profiel: ca. 2 jaar hands-on ervaring met taalmodellen (Claude, ChatGPT, DeepSeek) en de Anthropic API / OpenAI API. Bouwt en test AI-toepassingen en analyseert data, met focus op aantoonbare kwaliteit via checks en evaluaties. Python op basis- en data-analyseniveau (pandas, matplotlib, seaborn, intro scikit-learn). Bouwt met AI-ondersteund programmeren (vibe coding) en verifieert met geautomatiseerde tests.
Ondernemerschap: ruim 22 jaar mede-eigenaar van een bedrijf (april 2003 - eind 2025), direct verantwoordelijk voor klanten, opdrachten, planning, kwaliteit en administratie. Daarna nov 2025 - nov 2026 RGS-inspecteur (digitale inspecties en rapportages).
Projecten (2025-2026):
1. AI-evaluatieframework & datakwaliteit: gouden testset + 12 deterministische checks die elke uitkomst toetsen aan brondata (CI-geschikt) + optionele LLM-jury met rubric. Referentieset haalt 121/121 checks; elke bewust geplante fout wordt gevonden.
2. MCP-server: deterministische berekeningen als 3 tools voor elk model of elke agent ("het model redeneert, de code rekent"); end-to-end test slaagt.
3. RAG-retrievalevaluatie: 357 openbare wetsartikelen, 6 varianten, gouden set van 26 vragen; hit@3 verhoogd van 54% (BM25-basislijn) naar 77%.
4. Offerte-assistent voor MKB-dienstverlener (portfolio): Nederlandse klantaanvraag -> geprijsde offerte-PDF met ETL naar SQLite/PostgreSQL, RAG-productzoeken, ML-model met MLflow, API, Docker, CI en dashboards. 176 tests geslaagd; met Claude-route 42/42 op evalset, 12/12 op holdout, 0 foute offertes zonder waarschuwing, onduidelijke aanvragen 7/7 en 2/2 naar een mens.
5. AI-assistent transportschade (pilot voor Lussenburg Advies): prompts v2.1-v2.7 met termijnberekening in deterministische code.
6. Promptbibliotheek: 13 herbruikbare geversioneerde promptblokken (NL + EN) met composer & linter (7/7 tests geslaagd).
7. SignOffLink (live micro-SaaS demo, dec 2026): klikbare goedkeurings-demo met Postgres-wachtlijst, live op ${SIGNOFFLINK_URL}.
8. Prompttooling, koppelingen & websites (sinds aug 2025): React-prototype voor promptgeneratie/-analyse met AI-ondersteuning, Claude/Anthropic API, experimenten met webdashboard & WhatsApp-koppeling, en meegeholpen aan newanna.nl voor zijn dochter Anna.
Opleidingen & certificaten (volledige lijst, niets anders):
- Databricks Fundamentals Accreditation - Databricks Academy (15 december 2026, introductie-accreditatie)
- BI Data Analist Opleiding - School of Data Science (27 november 2026, 49 uur: Python, data-analyse, Power BI, OpenAI API, vibe coding)
- ChatGPT Fundamentals - Linden-IT (8 september 2026)
- Basiscursus AI-Geletterdheid - Stichting Lowercase / UvA (8 januari 2026)
- Online IT-oriëntatie en ontwikkeling - Linden-IT Academy (lopend)
- Mbo - SintLucas (1998)
Over deze app: zelf gebouwd met Claude Code als werkend prototype; pure HTML/CSS/JavaScript zonder runtime-dependencies, eigen kennis-engine met alleen geverifieerde feiten, voorleesstem via de Web Speech API, optionele Node-server met Anthropic API en automatische terugval op de ingebouwde engine, en geautomatiseerde tests.
Livewall-context: creatief digitaal bureau op het snijvlak van tech, marketing en creativiteit; de rol draait om AI-toepassingen bedenken voor echte klantvraagstukken, meedenken in pitches, en samen met designers, developers en strategen snel prototypes bouwen en leren van wat nog niet werkt.
`.trim();

// ---------------------------------------------------------------------------
// Taal-detectie
// ---------------------------------------------------------------------------
const EN_WORDS = new Set(
  ('the what why how who you your are is do does did have has can could would which where when about ' +
    'experience built build tell me and with work working available availability hello hi hey thanks thank please ' +
    'projects project skills education certificates degree salary hire should we our of to in for it this that ' +
    'yourself background english speak languages live located location remote job role team clients client fit good ' +
    'tested test show any much many years since start hours week contact reach email phone app made ' +
    'certificate certified course courses training learn learned weakness weaknesses strength strengths company business')
    .split(' '),
);
const NL_WORDS = new Set(
  ('de het een wat waarom hoe wie jij je jou jouw ben bent heb hebt kun kan kunt welke waar wanneer over ervaring ' +
    'gebouwd bouwen vertel mij en met werk werken beschikbaar beschikbaarheid hoi hallo dank bedankt alsjeblieft ' +
    'projecten vaardigheden opleiding opleidingen certificaten salaris wij we ons onze van naar in voor dit dat die ' +
    'jezelf achtergrond nederlands spreek talen woon woont locatie baan rol klanten klant goed getest laat zien ' +
    'veel jaar sinds uur per week bereiken mail telefoon gemaakt niet ook nog al zijn bij heeft hebben zou zouden ' +
    'concreet waarom samen samenwerken cursus geleerd zwakte sterk bedrijf ondernemer ondernemerschap')
    .split(' '),
);

export function normalize(text) {
  return String(text || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[’`]/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

export function detectLanguage(text) {
  const words = normalize(text).match(/[a-z']+/g) || [];
  let en = 0;
  let nl = 0;
  for (const w of words) {
    if (EN_WORDS.has(w)) en++;
    if (NL_WORDS.has(w)) nl++;
  }
  if (/\b(i'm|i am|you're|what's|don't|can't|isn't)\b/.test(normalize(text))) en += 2;
  return en > nl ? 'en' : 'nl';
}

// ---------------------------------------------------------------------------
// Intenties: patronen (op genormaliseerde tekst) + antwoorden NL/EN
// ---------------------------------------------------------------------------
const P = (s) => new RegExp(s);

const INTENTS = [
  {
    id: 'why_livewall',
    patterns: [
      P('waarom (pas|past|ben|zou).*(jij|je|u)'), P('\\bpassen?\\b.*livewall'), P('(waarom|why).*livewall'), P('livewall.*(passen|past|fit|waarom|why)'), P('ai pioneer'),
      P('waarom (jou|jij|andres)'), P('why (you|should|would|are you|do you)'), P('\\bfit\\b'), P('\\bhire\\b'),
      P('aannemen'), P('motivatie'), P('motivation'), P('waarom (wil|solliciteer)'), P('why (this|the) (role|job)'),
    ],
    nl:
      'Omdat de rol vraagt wat ik al jaren doe: van een vaag idee iets concreets maken, en dat helder uitleggen.\n\n' +
      '- Ondernemer: ruim 22 jaar mede-eigenaar, direct verantwoordelijk voor klanten, opdrachten, planning en kwaliteit. Zelf dingen oppakken is voor mij normaal.\n' +
      '- Bouwer: ca. 2 jaar hands-on met Claude, ChatGPT, DeepSeek en de Anthropic/OpenAI API. Ik bouw prototypes die echt draaien, zoals SignOffLink (live).\n' +
      '- Kwaliteit aantoonbaar: ik meet met evalsets en tests. Mijn offerte-assistent haalt 176 geslaagde tests en 42/42 op de evalset; mijn RAG-evaluatie bracht hit@3 van 54% naar 77%.\n\n' +
      'Livewall zoekt iemand die zelf dingen oppakt, zonder corporate bureaucratie. Ik wil daar AI-ideeën voor echte klantvraagstukken omzetten in werkende prototypes, samen met designers, developers en strategen.',
    en:
      'Because the role asks for what I have been doing for years: turning a vague idea into something concrete, and explaining it clearly.\n\n' +
      '- Entrepreneur: 22+ years as co-owner of a company, directly responsible for clients, assignments, planning and quality. Picking things up myself is normal to me.\n' +
      '- Builder: about 2 years hands-on with Claude, ChatGPT, DeepSeek and the Anthropic/OpenAI APIs. I build prototypes that actually run, like SignOffLink (live).\n' +
      '- Measurable quality: I test with eval sets and automated tests. My quote assistant passes 176 tests and scores 42/42 on its eval set; my RAG evaluation lifted hit@3 from 54% to 77%.\n\n' +
      'Livewall is looking for someone who picks things up without corporate bureaucracy. I want to turn AI ideas for real client challenges into working prototypes there, together with designers, developers and strategists.',
    suggest: ['built', 'pitches', 'availability'],
  },
  {
    id: 'built',
    patterns: [
      P('gebouwd'), P('getest'), P('projecten'), P('portfolio'), P('wat heb je.*(gemaakt|gedaan)'), P('laat.*zien'),
      P('voorbeelden'), P('\\bbuilt\\b'), P('\\bprojects?\\b'), P('what have you (made|done|created)'), P('examples?'),
      P('bewijs'), P('proof'), P('concreet'), P('track record'), P('show me'),
      P('what (did|do|can) you (build|make|create)'), P('worked on'), P('wat (bouw|maak) je'), P('waar (heb je|werk je) aan'),
    ],
    nl:
      'Acht projecten uit 2025–2026, allemaal met meetbare uitkomsten:\n\n' +
      '- AI-evaluatieframework: gouden testset + 12 deterministische checks; 121/121 checks op de referentieset, elke geplante fout gevonden.\n' +
      '- MCP-server: 3 tools met deterministische berekeningen. "Het model redeneert, de code rekent."\n' +
      '- RAG-retrievalevaluatie: 357 wetsartikelen, 26 gouden vragen, hit@3 van 54% naar 77%.\n' +
      '- Offerte-assistent (portfolio): 176 tests, 42/42 eval, 12/12 holdout, 0 foute offertes zonder waarschuwing.\n' +
      '- AI-assistent transportschade: pilot voor Lussenburg Advies, prompts v2.1–v2.7.\n' +
      '- Promptbibliotheek: 13 geversioneerde blokken (NL + EN), 7/7 tests.\n' +
      `- SignOffLink: live micro-SaaS-demo, ${SIGNOFFLINK_URL}\n` +
      '- Prompttooling: React-prototype, Claude/Anthropic API, en meegeholpen aan newanna.nl.\n\n' +
      'Vraag gerust door op een van deze projecten.',
    en:
      'Eight projects from 2025–2026, all with measurable results:\n\n' +
      '- AI evaluation framework: golden test set + 12 deterministic checks; 121/121 checks on the reference set, every planted error caught.\n' +
      '- MCP server: 3 tools with deterministic calculations. "The model reasons, the code calculates."\n' +
      '- RAG retrieval evaluation: 357 law articles, 26 golden questions, hit@3 from 54% to 77%.\n' +
      '- Quote assistant (portfolio): 176 tests, 42/42 eval, 12/12 holdout, 0 wrong quotes without a warning.\n' +
      '- Transport damage AI assistant: pilot for Lussenburg Advies, prompts v2.1–v2.7.\n' +
      '- Prompt library: 13 versioned blocks (Dutch + English), 7/7 tests.\n' +
      `- SignOffLink: live micro-SaaS demo, ${SIGNOFFLINK_URL}\n` +
      '- Prompt tooling: React prototype, Claude/Anthropic API, and helped build newanna.nl.\n\n' +
      'Feel free to ask about any of these.',
    suggest: ['project_offerte', 'project_rag', 'project_signofflink'],
  },
  {
    id: 'entrepreneurship',
    patterns: [
      P('ondernem'), P('22\\+? ?jaar'), P('eigen bedrijf'), P('mede-?eigenaar'), P('entrepreneur'), P('22\\+? years'),
      P('co-?owner'), P('own (company|business)'), P('business experience'), P('achtergrond'), P('background'),
      P('werkervaring'), P('work experience'), P('carriere'), P('career'),
    ],
    nl:
      'Ruim 22 jaar (april 2003 – eind 2025) was ik mede-eigenaar van een bedrijf. Ik was direct verantwoordelijk voor klanten, opdrachten, planning, kwaliteit en administratie. Daarna was ik van nov 2025 tot nov 2026 RGS-inspecteur: digitale inspecties en rapportages.\n\n' +
      'Wat ik daaruit meeneem naar AI-projecten:\n\n' +
      '- Klantverantwoordelijkheid: ik begin bij het echte probleem van de klant, niet bij de techniek.\n' +
      '- Snel schakelen: klein beginnen, iets werkends neerzetten, bijsturen op wat de klant ziet.\n' +
      '- Kwaliteit: een belofte aan een klant moet kloppen. Daarom toets ik AI-uitkomsten met tests en evalsets, en laat ik rekenwerk door code doen in plaats van door het model.\n' +
      '- Weten wanneer een mens moet beslissen: in mijn offerte-assistent gaan onduidelijke aanvragen 7/7 en 2/2 naar een mens.',
    en:
      'For more than 22 years (April 2003 – end of 2025) I was co-owner of a company, directly responsible for clients, assignments, planning, quality and administration. After that, from Nov 2025 to Nov 2026, I worked as an RGS inspector: digital inspections and reports.\n\n' +
      'What I bring from that into AI projects:\n\n' +
      "- Client ownership: I start from the client's real problem, not from the technology.\n" +
      '- Moving fast: start small, ship something that works, adjust based on what the client sees.\n' +
      '- Quality: a promise to a client has to hold. That is why I test AI output with eval sets and automated tests, and let code do the calculations instead of the model.\n' +
      '- Knowing when a human should decide: in my quote assistant, unclear requests go to a person 7/7 and 2/2.',
    suggest: ['why_livewall', 'quality', 'availability'],
  },
  {
    id: 'availability',
    patterns: [
      P('beschikba'), P('wanneer.*(beginnen|starten)'), P('per direct'), P('uren'), P('uur per week'), P('locatie'),
      P('woon'), P('reistijd'), P('afstand'), P('hybride'), P('remote'), P('thuiswerk'), P('kantoor'),
      P('availab'), P('when can you start'), P('start date'), P('hours'), P('location'), P('where (do )?you live'),
      P('based'), P('commute'), P('hybrid'), P('office'), P('tilburg'), P('willebrord'), P('rijbewijs'),
      P('driv(ing|er)'), P('samenwerk'), P('hoe werken we'), P('werken we samen'), P('work together'), P('collaborat'),
    ],
    nl:
      '- Beschikbaar: per direct, 32–40 uur per week.\n' +
      '- Locatie: ik woon in St. Willebrord, ca. 30–35 minuten rijden naar jullie kantoor aan de Stationsstraat 5 in Tilburg. Rijbewijs: ja.\n' +
      '- Werkvorm: hybride richting Tilburg, of remote. Wat het beste werkt voor het team, stemmen we samen af.\n' +
      '- Talen: Nederlands en Engels, allebei goed.\n\n' +
      'Samenwerken doe ik het liefst kort-cyclisch: samen het klantprobleem scherp krijgen, snel een eerste prototype, testen met echte voorbeelden en dan bijsturen met designers, developers en strategen.',
    en:
      '- Available: immediately, 32–40 hours per week.\n' +
      '- Location: I live in St. Willebrord, about 30–35 minutes by car from your office at Stationsstraat 5 in Tilburg. Driving licence: yes.\n' +
      '- Way of working: hybrid in Tilburg, or remote. We can agree together on what works best for the team.\n' +
      '- Languages: Dutch and English, both good.\n\n' +
      "I prefer short cycles: sharpen the client's problem together, build a first prototype fast, test it with real examples, then iterate with designers, developers and strategists.",
    suggest: ['contact', 'why_livewall', 'built'],
  },
  {
    id: 'project_eval',
    patterns: [
      P('evaluatieframework'), P('evaluation framework'), P('121'), P('gouden testset'), P('golden (test )?set'),
      P('llm-?jury'), P('llm judge'), P('datakwaliteit'), P('data quality'), P('deterministische checks'),
      P('deterministic checks'), P('\\bevals?\\b'),
    ],
    nl:
      'Het AI-evaluatieframework toetst of AI-uitkomsten kloppen met de brondata.\n\n' +
      '- Een gouden testset met verwachte uitkomsten.\n' +
      '- 12 deterministische checks die elke uitkomst controleren tegen de brondata; geschikt om in CI te draaien.\n' +
      '- Optioneel een LLM-jury met rubric voor wat niet hard te checken is.\n\n' +
      'Resultaat: de referentieset haalt 121/121 checks, en elke fout die ik er bewust in plantte wordt gevonden. Zo weet je vóór livegang of iets betrouwbaar is.',
    en:
      'The AI evaluation framework checks whether AI output matches the source data.\n\n' +
      '- A golden test set with expected outcomes.\n' +
      '- 12 deterministic checks that verify every output against the source data; CI-ready.\n' +
      '- An optional LLM jury with a rubric for what cannot be checked strictly.\n\n' +
      'Result: the reference set passes 121/121 checks, and every error I deliberately planted is caught. That way you know before launch whether something is reliable.',
    suggest: ['project_rag', 'quality', 'built'],
  },
  {
    id: 'project_mcp',
    patterns: [P('\\bmcp\\b'), P('model context protocol'), P('redeneert'), P('code rekent'), P('agent tools?'), P('\\btools?\\b.*agent')],
    nl:
      'Ik bouwde een MCP-server die deterministische berekeningen aanbiedt als 3 tools, bruikbaar voor elk model of elke agent.\n\n' +
      'Het principe: "het model redeneert, de code rekent". Een taalmodel is goed in begrijpen en formuleren, maar rekenwerk wil je exact en herhaalbaar. De end-to-end test slaagt.',
    en:
      'I built an MCP server that exposes deterministic calculations as 3 tools, usable by any model or agent.\n\n' +
      'The principle: "the model reasons, the code calculates". A language model is good at understanding and phrasing, but calculations should be exact and repeatable. The end-to-end test passes.',
    suggest: ['project_eval', 'project_lussenburg', 'skills'],
  },
  {
    id: 'project_rag',
    patterns: [
      P('\\brag\\b'), P('retrieval'), P('wetsartikel'), P('law articles?'), P('hit@?3'), P('bm25'), P('357'),
      P('zoeken in documenten'), P('search'), P('embedding'),
    ],
    nl:
      'Bij de RAG-retrievalevaluatie testte ik hoe goed een systeem de juiste bron vindt.\n\n' +
      '- Corpus: 357 openbare wetsartikelen.\n' +
      '- 6 varianten vergeleken tegen een gouden set van 26 vragen.\n' +
      '- hit@3 (staat het juiste artikel in de top 3?) ging van 54% bij de BM25-basislijn naar 77%.\n\n' +
      'Het punt: eerst meten, dan verbeteren. Zonder gouden set weet je niet of een wijziging helpt.',
    en:
      'In the RAG retrieval evaluation I tested how well a system finds the right source.\n\n' +
      '- Corpus: 357 public law articles.\n' +
      '- 6 variants compared against a golden set of 26 questions.\n' +
      '- hit@3 (is the right article in the top 3?) went from 54% for the BM25 baseline to 77%.\n\n' +
      "The point: measure first, then improve. Without a golden set you don't know whether a change helps.",
    suggest: ['project_eval', 'project_offerte', 'learning'],
  },
  {
    id: 'project_offerte',
    patterns: [
      P('offerte'), P('quote'), P('quotation'), P('176'), P('mlflow'), P('holdout'), P('42/42'), P('mkb'), P('\\bsme\\b'),
      P('etl'), P('pdf'),
    ],
    nl:
      'De offerte-assistent (portfolioproject voor een MKB-dienstverlener) zet een Nederlandse klantaanvraag om in een geprijsde offerte-PDF.\n\n' +
      '- Onder de motorkap: ETL naar SQLite/PostgreSQL, RAG-productzoeken, een ML-model met MLflow, een API, Docker, CI en dashboards.\n' +
      '- 176 tests geslaagd.\n' +
      '- Met de Claude-route: 42/42 op de evalset en 12/12 op de holdout.\n' +
      '- 0 foute offertes zonder waarschuwing.\n' +
      '- Onduidelijke aanvragen gaan naar een mens: 7/7 en 2/2.\n\n' +
      'Dat laatste vind ik het belangrijkst: het systeem weet wanneer het níet zelf moet beslissen.',
    en:
      'The quote assistant (a portfolio project for an SME service provider) turns a Dutch client request into a priced quote PDF.\n\n' +
      '- Under the hood: ETL into SQLite/PostgreSQL, RAG product search, an ML model with MLflow, an API, Docker, CI and dashboards.\n' +
      '- 176 tests passing.\n' +
      '- With the Claude route: 42/42 on the eval set and 12/12 on the holdout.\n' +
      '- 0 wrong quotes without a warning.\n' +
      '- Unclear requests are routed to a human: 7/7 and 2/2.\n\n' +
      'That last part matters most to me: the system knows when it should not decide on its own.',
    suggest: ['project_rag', 'quality', 'skills'],
  },
  {
    id: 'project_lussenburg',
    patterns: [P('lussenburg'), P('transportschade'), P('transport damage'), P('\\bpilot\\b'), P('termijn'), P('v2\\.[1-7]')],
    nl:
      'Voor Lussenburg Advies bouwde ik als pilot een AI-assistent voor transportschade.\n\n' +
      '- De prompts heb ik iteratief verbeterd van v2.1 tot v2.7.\n' +
      '- De termijnberekening zit in deterministische code, niet in het model. Een termijn moet gewoon kloppen.\n\n' +
      'Een echte opdrachtgever, een echt vraagstuk, en stap voor stap beter: zo werk ik graag.',
    en:
      'For Lussenburg Advies I built a pilot AI assistant for transport damage cases.\n\n' +
      '- I improved the prompts iteratively from v2.1 to v2.7.\n' +
      '- Deadline calculations live in deterministic code, not in the model. A deadline simply has to be right.\n\n' +
      'A real client, a real problem, and step-by-step improvement: that is how I like to work.',
    suggest: ['project_mcp', 'learning', 'built'],
  },
  {
    id: 'project_prompts',
    patterns: [P('promptbibliotheek'), P('prompt library'), P('promptblok'), P('prompt blocks?'), P('composer'), P('linter'), P('13 blok')],
    nl:
      'Mijn promptbibliotheek bestaat uit 13 herbruikbare, geversioneerde promptblokken in het Nederlands en Engels, met een composer om blokken te combineren en een linter die ze controleert. 7/7 tests geslaagd.\n\n' +
      'Zo worden prompts geen losse tekstjes maar onderhoudbare bouwstenen, net als code.',
    en:
      'My prompt library has 13 reusable, versioned prompt blocks in Dutch and English, with a composer to combine blocks and a linter to check them. 7/7 tests passing.\n\n' +
      'That way prompts become maintainable building blocks, just like code.',
    suggest: ['project_react', 'skills', 'built'],
  },
  {
    id: 'project_signofflink',
    patterns: [P('signofflink'), P('sign-?off'), P('saas'), P('live demo'), P('goedkeuring'), P('approval'), P('wachtlijst'), P('waitlist'), P('demo')],
    nl:
      `SignOffLink is mijn live micro-SaaS-demo (december 2026): een klikbare goedkeuringsflow met een Postgres-wachtlijst. Je kunt hem zelf proberen: ${SIGNOFFLINK_URL}\n\n` +
      'Een klein, concreet product: van idee naar iets wat je echt kunt aanklikken.',
    en:
      `SignOffLink is my live micro-SaaS demo (December 2026): a clickable approval flow with a Postgres waitlist. You can try it yourself: ${SIGNOFFLINK_URL}\n\n` +
      'A small, concrete product: from idea to something you can actually click.',
    suggest: ['about_app', 'built', 'contact'],
  },
  {
    id: 'project_react',
    patterns: [P('react'), P('prompttooling'), P('prompt tooling'), P('whatsapp'), P('newanna'), P('website'), P('dashboard'), P('koppeling'), P('integration')],
    nl:
      'Sinds augustus 2025 werk ik aan prompttooling, koppelingen en websites:\n\n' +
      '- Een React-prototype voor promptgeneratie en -analyse met AI-ondersteuning, op de Claude/Anthropic API.\n' +
      '- Experimenten met een webdashboard en een WhatsApp-koppeling.\n' +
      '- Meegeholpen aan newanna.nl, de website van mijn dochter Anna.',
    en:
      'Since August 2025 I have been working on prompt tooling, integrations and websites:\n\n' +
      '- A React prototype for AI-assisted prompt generation and analysis, on the Claude/Anthropic API.\n' +
      '- Experiments with a web dashboard and a WhatsApp integration.\n' +
      "- Helped build newanna.nl, my daughter Anna's website.",
    suggest: ['project_prompts', 'skills', 'built'],
  },
  {
    id: 'skills',
    patterns: [
      P('vaardighed'), P('skills?'), P('tech ?stack'), P('techniek'), P('tools'), P('python'), P('pandas'), P('programmeer'),
      P('programm'), P('coding'), P('vibe'), P('docker'), P('postgres'), P('sqlite'), P('power ?bi'), P('\\bapi\\b'),
      P('claude'), P('chatgpt'), P('openai'), P('anthropic'), P('deepseek'), P('taalmodel'), P('language models?'), P('\\bllms?\\b'),
      P('scikit'), P('machine learning'), P('\\bml\\b'), P('data-?analy'), P('technical'), P('technisch'), P('kun je (coden|programmeren)'),
    ],
    nl:
      'Mijn gereedschap, eerlijk ingeschat:\n\n' +
      '- Taalmodellen: ca. 2 jaar hands-on met Claude, ChatGPT en DeepSeek, en met de Anthropic API en OpenAI API.\n' +
      '- Kwaliteit: evalsets, gouden testsets, deterministische checks, LLM-jury met rubric.\n' +
      '- Bouwen: RAG, MCP-tools, API\'s, SQLite/PostgreSQL, Docker, CI, MLflow, React-prototypes.\n' +
      '- Data: Python op basis- en data-analyseniveau (pandas, matplotlib, seaborn, intro scikit-learn) en Power BI.\n' +
      '- Werkwijze: ik bouw met AI-ondersteund programmeren (vibe coding) en verifieer met geautomatiseerde tests.\n\n' +
      'Eerlijk gezegd: mijn Python zit op basis- en data-analyseniveau. Mijn kracht zit in snel iets werkends neerzetten en met tests aantonen dat het klopt.',
    en:
      'My toolkit, honestly assessed:\n\n' +
      '- Language models: about 2 years hands-on with Claude, ChatGPT and DeepSeek, and with the Anthropic API and OpenAI API.\n' +
      '- Quality: eval sets, golden test sets, deterministic checks, LLM jury with a rubric.\n' +
      '- Building: RAG, MCP tools, APIs, SQLite/PostgreSQL, Docker, CI, MLflow, React prototypes.\n' +
      '- Data: Python at a basic and data-analysis level (pandas, matplotlib, seaborn, intro scikit-learn) and Power BI.\n' +
      '- Approach: I build with AI-assisted programming (vibe coding) and verify with automated tests.\n\n' +
      'To be honest: my Python is at a basic and data-analysis level. My strength is shipping something that works quickly and proving with tests that it holds up.',
    suggest: ['built', 'education', 'quality'],
  },
  {
    id: 'education',
    patterns: [
      P('opleiding'), P('certificat'), P('certificaat'), P('diploma'), P('cursus'), P('training'), P('studie'), P('gestudeerd'),
      P('education'), P('certif'), P('degree'), P('course'), P('studied'), P('school'), P('databricks'), P('accreditat'), P('mbo'),
      P('universiteit'), P('university'), P('\\bhbo\\b'), P('\\bwo\\b'), P('bachelor'), P('master'),
    ],
    nl:
      'Mijn opleidingen en certificaten:\n\n' +
      '- Databricks Fundamentals Accreditation – Databricks Academy (15 december 2026, introductie-accreditatie)\n' +
      '- BI Data Analist Opleiding – School of Data Science (27 november 2026, 49 uur: Python, data-analyse, Power BI, OpenAI API, vibe coding)\n' +
      '- ChatGPT Fundamentals – Linden-IT (8 september 2026)\n' +
      '- Basiscursus AI-Geletterdheid – Stichting Lowercase / UvA (8 januari 2026)\n' +
      '- Online IT-oriëntatie en ontwikkeling – Linden-IT Academy (lopend)\n' +
      '- Mbo – SintLucas (1998)\n\n' +
      'Dat is de volledige lijst. Het meeste heb ik geleerd door te bouwen en te testen.',
    en:
      'My education and certificates:\n\n' +
      '- Databricks Fundamentals Accreditation – Databricks Academy (15 December 2026, introductory accreditation)\n' +
      '- BI Data Analist Opleiding – School of Data Science (27 November 2026, 49 hours: Python, data analysis, Power BI, OpenAI API, vibe coding)\n' +
      '- ChatGPT Fundamentals – Linden-IT (8 September 2026)\n' +
      '- Basiscursus AI-Geletterdheid (basic AI literacy) – Stichting Lowercase / UvA (8 January 2026)\n' +
      '- Online IT-oriëntatie en ontwikkeling (IT orientation & development) – Linden-IT Academy (ongoing)\n' +
      '- Mbo (Dutch vocational education) – SintLucas (1998)\n\n' +
      'That is the complete list. Most of what I know I learned by building and testing.',
    suggest: ['skills', 'built', 'contact'],
  },
  {
    id: 'contact',
    patterns: [
      P('contact'), P('e-?mail'), P('\\bmail'), P('telefoon'), P('bellen'), P('nummer'), P('linkedin'), P('bereik'),
      P('phone'), P('\\bcall'), P('reach'), P('\\bcv\\b'), P('resume'), P('gesprek'), P('interview'), P('afspraak'),
    ],
    nl:
      `Je bereikt me direct:\n\n- E-mail: ${CONTACT.email}\n- Telefoon: ${CONTACT.phone}\n- LinkedIn: ${CONTACT.linkedin}\n\n` +
      'Een kennismakingsgesprek in Tilburg plan ik graag in.',
    en:
      `You can reach me directly:\n\n- Email: ${CONTACT.email}\n- Phone: ${CONTACT.phone}\n- LinkedIn: ${CONTACT.linkedin}\n\n` +
      "I'd be glad to come to Tilburg for an introductory meeting.",
    suggest: ['availability', 'why_livewall', 'built'],
  },
  {
    id: 'languages',
    patterns: [P('\\btalen\\b'), P('engels'), P('spreek je'), P('languages?'), P('english'), P('dutch'), P('speak')],
    nl: 'Ik spreek Nederlands en Engels, allebei goed. Deze chat werkt ook in het Engels: typ gewoon een Engelse vraag.',
    en: 'I speak Dutch and English, both well. This chat answers in English automatically when you type in English.',
    suggest: ['availability', 'contact'],
  },
  {
    id: 'about_app',
    patterns: [
      P('deze (app|site|pagina|website|avatar)'), P('hoe (heb je )?(dit|deze).*(gebouwd|gemaakt)'), P('this (app|site|page|website|avatar)'),
      P('how (did you|was this) (build|built|make|made)'), P('avatar'), P('claude code'), P('web speech'), P('voorleesstem'),
      P('hoe werkt (dit|deze)'), P('how does this work'),
    ],
    nl:
      'Deze app heb ik met Claude Code gebouwd als werkend prototype, precies zoals ik bij Livewall zou werken:\n\n' +
      '- Pure HTML, CSS en JavaScript zonder runtime-dependencies: snel en robuust, ook als statische site.\n' +
      '- Een eigen kennis-engine die alleen geverifieerde feiten over mij gebruikt, in het Nederlands en Engels.\n' +
      '- Een voorleesstem via de Web Speech API, met Nederlandse of Engelse stem afhankelijk van het antwoord.\n' +
      '- Optioneel een Node-server met de Anthropic API, die automatisch terugvalt op de ingebouwde engine.\n' +
      '- Geautomatiseerde tests die onder meer de cijfers, de taalherkenning en de grenzen van wat de avatar mag zeggen controleren.',
    en:
      'I built this app with Claude Code as a working prototype, the same way I would work at Livewall:\n\n' +
      '- Plain HTML, CSS and JavaScript with no runtime dependencies: fast and robust, even as a static site.\n' +
      '- A custom knowledge engine that only uses verified facts about me, in Dutch and English.\n' +
      '- A read-aloud voice via the Web Speech API, picking a Dutch or English voice to match the answer.\n' +
      '- An optional Node server with the Anthropic API that automatically falls back to the built-in engine.\n' +
      '- Automated tests that check, among other things, the metrics, language detection and the boundaries of what the avatar may say.',
    suggest: ['project_signofflink', 'quality', 'built'],
  },
  {
    id: 'pitches',
    patterns: [
      P('pitch'), P('klant(en)? overtuig'), P('overtuigen'), P('voorstel'), P('klantwaarde'), P('waarde voor (de )?klant'),
      P('convinc'), P('proposal'), P('client value'), P('value for (the )?client'), P('klantvraag'), P('ideeen'), P('ideas?'),
      P('welke ai'), P('what ai'), P('use cases?'), P('toepassing'), P('trends?'),
    ],
    nl:
      'In een pitch wil een klant geen AI-verhaal, maar zien dat het werkt voor zijn probleem. Mijn aanpak:\n\n' +
      '- Begin bij het klantvraagstuk en maak het klein en concreet.\n' +
      '- Bouw snel een prototype dat de klant zelf kan aanklikken, zoals SignOffLink of deze avatar.\n' +
      '- Laat met een evalset zien hoe vaak het goed gaat, en wat er gebeurt als het misgaat.\n' +
      '- Leg het uit in gewone taal: wat doet het model, wat doet de code, en wanneer beslist een mens.\n\n' +
      'Welke AI-toepassing past bij een specifieke Livewall-klant bedenk ik het liefst samen met het team, op basis van de echte briefing.',
    en:
      "In a pitch, a client doesn't want an AI story; they want to see it work for their problem. My approach:\n\n" +
      "- Start from the client's question and make it small and concrete.\n" +
      '- Build a prototype the client can click through, like SignOffLink or this avatar.\n' +
      '- Show with an eval set how often it gets things right, and what happens when it goes wrong.\n' +
      '- Explain it in plain language: what the model does, what the code does, and when a human decides.\n\n' +
      'Which AI application fits a specific Livewall client is something I would rather work out with the team, based on the real brief.',
    suggest: ['teamwork', 'built', 'why_livewall'],
  },
  {
    id: 'teamwork',
    patterns: [
      P('designer'), P('developer'), P('strateg'), P('\\bteam'), P('collega'), P('colleague'), P('samen bouwen'),
      P('build together'), P('werkwijze'), P('how do you work'), P('way of working'),
    ],
    nl:
      'Met designers, developers en strategen werk ik graag kort-cyclisch:\n\n' +
      '- Strategen helpen me het klantvraagstuk scherp te krijgen.\n' +
      '- Ik lever snel een werkend AI-prototype en een eerlijke meting van hoe goed het is.\n' +
      '- Designers maken het begrijpelijk en mooi; developers maken het productierijp.\n\n' +
      'Ik vind het prima als iets in eerste instantie niet werkt. Dan meten we waarom en verbeteren we het, zoals mijn RAG-evaluatie van 54% naar 77% hit@3 ging.',
    en:
      'With designers, developers and strategists I like to work in short cycles:\n\n' +
      "- Strategists help me sharpen the client's problem.\n" +
      '- I deliver a working AI prototype quickly, plus an honest measurement of how good it is.\n' +
      '- Designers make it clear and good-looking; developers make it production-ready.\n\n' +
      "I'm fine with things not working at first. Then we measure why and improve, the way my RAG evaluation went from 54% to 77% hit@3.",
    suggest: ['pitches', 'availability', 'learning'],
  },
  {
    id: 'quality',
    patterns: [
      P('kwaliteit'), P('quality'), P('\\btest(en|s|ing)?\\b'), P('hallucin'), P('betrouwba'), P('reliab'), P('fout(en)?'),
      P('errors?'), P('mistakes?'), P('verifi'), P('controle'), P('nauwkeur'), P('accura'),
    ],
    nl:
      'Kwaliteit is bij mij aantoonbaar, niet beloofd:\n\n' +
      '- Gouden testsets en evalsets: de offerte-assistent haalt 42/42 op de evalset en 12/12 op de holdout.\n' +
      '- Deterministische checks tegen brondata: 121/121 op de referentieset van mijn evaluatieframework.\n' +
      '- Rekenwerk in code, niet in het model: "het model redeneert, de code rekent".\n' +
      '- Een mens beslist bij twijfel: 0 foute offertes zonder waarschuwing, onduidelijke aanvragen 7/7 en 2/2 naar een mens.\n' +
      '- Geautomatiseerde tests: bijvoorbeeld 176 tests bij de offerte-assistent.',
    en:
      'For me, quality is demonstrated, not promised:\n\n' +
      '- Golden test sets and eval sets: the quote assistant scores 42/42 on its eval set and 12/12 on the holdout.\n' +
      '- Deterministic checks against source data: 121/121 on the reference set of my evaluation framework.\n' +
      '- Calculations in code, not in the model: "the model reasons, the code calculates".\n' +
      '- A human decides when in doubt: 0 wrong quotes without a warning, unclear requests sent to a person 7/7 and 2/2.\n' +
      '- Automated tests: for example 176 tests for the quote assistant.',
    suggest: ['project_eval', 'project_offerte', 'built'],
  },
  {
    id: 'learning',
    patterns: [
      P('niet werkt'), P('mislukt'), P('fail'), P('geleerd'), P('learn'), P('zwakte'), P('weakness'), P('verbeterpunt'),
      P('improve'), P('iterat'), P('lastig'), P('difficult'), P('challeng'), P('uitdaging'),
    ],
    nl:
      'Leren van wat niet werkt zit in al mijn projecten:\n\n' +
      '- Mijn RAG-evaluatie startte op 54% hit@3 met de BM25-basislijn. Na 6 varianten en meten tegen 26 gouden vragen kwam ik op 77%.\n' +
      '- De prompts voor de transportschade-assistent gingen van v2.1 tot v2.7, en de termijnberekening heb ik bewust uit het model gehaald en in code gezet.\n\n' +
      'Eerlijk over mijn niveau: Python op basis- en data-analyseniveau. Daarom bouw ik met AI-ondersteuning en verifieer ik alles met geautomatiseerde tests en metingen.',
    en:
      'Learning from what does not work runs through all my projects:\n\n' +
      '- My RAG evaluation started at 54% hit@3 with the BM25 baseline. After 6 variants and measuring against 26 golden questions I reached 77%.\n' +
      '- The prompts for the transport damage assistant went from v2.1 to v2.7, and I deliberately moved the deadline calculation out of the model and into code.\n\n' +
      'Honest about my level: Python at a basic and data-analysis level. That is why I build with AI assistance and verify everything with automated tests and measurements.',
    suggest: ['quality', 'skills', 'teamwork'],
  },
  {
    id: 'rgs',
    patterns: [P('\\brgs\\b'), P('inspecteur'), P('inspector'), P('inspecties'), P('inspections?'), P('rapportage'), P('reports?')],
    nl:
      'Van november 2025 tot november 2026 was ik RGS-inspecteur: digitale inspecties en rapportages. Dat vroeg om nauwkeurig vastleggen en heldere verslaglegging, iets wat ik ook in AI-projecten belangrijk vind.',
    en:
      'From November 2025 to November 2026 I worked as an RGS inspector: digital inspections and reports. That required precise recording and clear reporting, which I also value in AI projects.',
    suggest: ['entrepreneurship', 'quality'],
  },
  {
    id: 'company_type',
    patterns: [P('wat voor (een )?bedrijf'), P('welk bedrijf'), P('what (kind|type) of (company|business)'), P('which company'), P('in welke branche'), P('sector'), P('industry')],
    nl:
      'Ik was ruim 22 jaar mede-eigenaar van een bedrijf, met directe verantwoordelijkheid voor klanten, opdrachten, planning, kwaliteit en administratie. Voor deze rol is vooral relevant wat ik daar leerde: klanten centraal zetten, snel schakelen en kwaliteit leveren die klopt.',
    en:
      'For more than 22 years I was co-owner of a company, directly responsible for clients, assignments, planning, quality and administration. What matters for this role is what I learned there: putting clients first, moving fast and delivering quality that holds up.',
    suggest: ['entrepreneurship', 'why_livewall'],
  },
  {
    id: 'why_stopped',
    patterns: [P('waarom (ben je )?gestopt'), P('gestopt met'), P('why did you (stop|leave|quit)'), P('why (stop|leave)'), P('overstap'), P('switch(ed)? to ai'), P('waarom ai')],
    nl:
      'Na ruim 22 jaar als mede-eigenaar (april 2003 – eind 2025) was ik van nov 2025 tot nov 2026 RGS-inspecteur. In 2025–2026 bouwde en testte ik daarnaast mijn AI-projecten: van een evaluatieframework tot SignOffLink. Dat werk wil ik nu als AI Pioneer voortzetten. Het hele verhaal vertel ik graag in een gesprek.',
    en:
      'After 22+ years as co-owner (April 2003 – end of 2025) I worked as an RGS inspector from Nov 2025 to Nov 2026. In 2025–2026 I also built and tested my AI projects: from an evaluation framework to SignOffLink. That is the work I want to continue as AI Pioneer. I am happy to tell the full story in person.',
    suggest: ['built', 'why_livewall'],
  },
  {
    id: 'livewall_facts',
    patterns: [
      P('(ceo|directeur|directie|eigenaar|oprichter|founder|owner|omzet|revenue|medewerkers|employees|werknemers|hoeveel mensen|how many people|opgericht|founded|cultuur|culture).*livewall'),
      P('livewall.*(ceo|directeur|directie|eigenaar|oprichter|founder|owner|omzet|revenue|medewerkers|employees|werknemers|opgericht|founded)'),
      P('wat (weet je|doet) (over |van )?livewall'), P('what (do you know about|does) livewall'),
    ],
    nl:
      'Over Livewall zelf ga ik niets beweren wat ik niet zeker weet. Wat ik uit de vacature weet: Livewall is een creatief digitaal bureau op het snijvlak van tech, marketing en creativiteit, onderdeel van United Playgrounds, met projecten in 60+ landen en een kantoor aan de Stationsstraat 5 in Tilburg. ' +
      'De rest leer ik graag van jullie in een gesprek.',
    en:
      "I won't claim anything about Livewall itself that I'm not sure of. What I know from the vacancy: Livewall is a creative digital agency at the intersection of tech, marketing and creativity, part of United Playgrounds, with projects in 60+ countries and an office at Stationsstraat 5 in Tilburg. " +
      "I'd love to learn the rest from you in person.",
    suggest: ['why_livewall', 'pitches', 'contact'],
    exclusive: true,
  },
  {
    id: 'salary',
    patterns: [P('salaris'), P('salary'), P('loon'), P('verdien'), P('\\bpay\\b'), P('compensation'), P('vergoeding'), P('wage')],
    nl: 'Salaris bespreek ik graag in een persoonlijk gesprek. Voor mij staat voorop dat de rol en het team passen.',
    en: "I'd prefer to discuss salary in a personal conversation. What matters most to me is that the role and the team are a good fit.",
    suggest: ['availability', 'contact'],
  },
  {
    id: 'intro',
    patterns: [
      P('wie ben (je|jij)'), P('vertel (eens )?(iets )?over (jezelf|jou)'), P('stel (je|jezelf) voor'), P('who are you'),
      P('tell me about yourself'), P('introduce yourself'), P('about you'), P('wie is andres'), P('who is andres'), P('samenvatting'), P('summary'),
    ],
    nl:
      'Ik ben Andres van Beers, ik woon in St. Willebrord. Ruim 22 jaar was ik ondernemer: mede-eigenaar, verantwoordelijk voor klanten, opdrachten, planning en kwaliteit. ' +
      'De laatste ca. 2 jaar bouw en test ik AI-toepassingen met Claude, ChatGPT en DeepSeek, met focus op aantoonbare kwaliteit via checks en evaluaties. ' +
      'Ik ben per direct beschikbaar en wil dat als AI Pioneer bij Livewall inzetten.',
    en:
      "I'm Andres van Beers and I live in St. Willebrord. For more than 22 years I was an entrepreneur: co-owner, responsible for clients, assignments, planning and quality. " +
      'For the last two years or so I have been building and testing AI applications with Claude, ChatGPT and DeepSeek, focusing on demonstrable quality through checks and evaluations. ' +
      "I'm available immediately and want to put that to work as AI Pioneer at Livewall.",
    suggest: ['built', 'why_livewall', 'availability'],
  },
  {
    id: 'greeting',
    patterns: [P('^(hoi|hallo|hey|hi|hello|goedemorgen|goedemiddag|goedenavond|good (morning|afternoon|evening)|yo)\\b[!. ]*$')],
    nl: 'Hoi! Fijn dat je kijkt. Waar ben je benieuwd naar: mijn projecten, mijn ondernemersachtergrond, of beschikbaarheid?',
    en: 'Hi! Thanks for stopping by. What would you like to know: my projects, my entrepreneurial background, or availability?',
    suggest: ['built', 'entrepreneurship', 'availability'],
    exclusive: true,
  },
  {
    id: 'thanks',
    patterns: [P('^(dank( je| u)?( wel)?|bedankt|thanks|thank you|top|super|mooi|cool|great|nice)\\b[!. ]*$')],
    nl: `Graag gedaan. Als je verder wilt praten: ${CONTACT.email} of ${CONTACT.phone}.`,
    en: `You're welcome. If you'd like to talk further: ${CONTACT.email} or ${CONTACT.phone}.`,
    suggest: ['contact'],
    exclusive: true,
  },
];

// Technologieën die NIET in het geverifieerde profiel staan -> eerlijk antwoord.
const UNVERIFIED_TECH = /\b(kubernetes|k8s|aws|azure|gcp|google cloud|java\b|rust|golang|c\+\+|c#|\.net|tensorflow|pytorch|keras|langchain|llamaindex|hugging ?face|spark|hadoop|terraform|swift|kotlin|flutter|unity|unreal|php|ruby|scala|snowflake|tableau|sap|salesforce|figma|blender|midjourney|stable diffusion|computer vision|fine-?tun\w*)\b/;

const UNVERIFIED_TECH_ANSWER = {
  nl: (term) =>
    `Met ${term} heb ik geen aantoonbare ervaring, dus daar ga ik niets over beweren. ` +
    'Wat ik wél aantoonbaar gebruik: Claude, ChatGPT, DeepSeek, de Anthropic API en OpenAI API, RAG, MCP-tools, Python (pandas, matplotlib, seaborn, intro scikit-learn), SQLite/PostgreSQL, Docker, CI, MLflow en Power BI. ' +
    'Nieuwe tools leer ik snel door er iets mee te bouwen en te testen.',
  en: (term) =>
    `I don't have demonstrable experience with ${term}, so I won't claim any. ` +
    'What I do use, with proof: Claude, ChatGPT, DeepSeek, the Anthropic API and OpenAI API, RAG, MCP tools, Python (pandas, matplotlib, seaborn, intro scikit-learn), SQLite/PostgreSQL, Docker, CI, MLflow and Power BI. ' +
    'I pick up new tools quickly by building and testing something with them.',
};

export const FALLBACK = {
  nl:
    'Daar heb ik geen geverifieerd antwoord op, en ik ga niets verzinnen. ' +
    'Ik vertel je graag over mijn projecten, mijn ondernemersachtergrond, mijn opleidingen of hoe ik bij Livewall zou werken. ' +
    `Of vraag het me direct: ${CONTACT.email} of ${CONTACT.phone}.`,
  en:
    "I don't have a verified answer to that, and I won't make one up. " +
    "I'm happy to tell you about my projects, my entrepreneurial background, my training, or how I would work at Livewall. " +
    `Or ask me directly: ${CONTACT.email} or ${CONTACT.phone}.`,
};

const INTENT_BY_ID = new Map(INTENTS.map((i) => [i.id, i]));

export const SUGGESTION_LABELS = {
  why_livewall: { nl: 'Waarom Livewall?', en: 'Why Livewall?' },
  built: { nl: 'Wat heb je gebouwd?', en: 'What have you built?' },
  entrepreneurship: { nl: 'Ondernemerschap', en: 'Entrepreneurship' },
  availability: { nl: 'Beschikbaarheid', en: 'Availability' },
  project_eval: { nl: 'Evaluatieframework', en: 'Evaluation framework' },
  project_mcp: { nl: 'MCP-server', en: 'MCP server' },
  project_rag: { nl: 'RAG-evaluatie', en: 'RAG evaluation' },
  project_offerte: { nl: 'Offerte-assistent', en: 'Quote assistant' },
  project_lussenburg: { nl: 'Transportschade-pilot', en: 'Transport damage pilot' },
  project_prompts: { nl: 'Promptbibliotheek', en: 'Prompt library' },
  project_signofflink: { nl: 'SignOffLink', en: 'SignOffLink' },
  project_react: { nl: 'Prompttooling', en: 'Prompt tooling' },
  skills: { nl: 'Tech stack', en: 'Tech stack' },
  education: { nl: 'Opleidingen', en: 'Education' },
  contact: { nl: 'Contact', en: 'Contact' },
  about_app: { nl: 'Hoe is deze app gebouwd?', en: 'How was this app built?' },
  pitches: { nl: 'Pitches & klantwaarde', en: 'Pitches & client value' },
  teamwork: { nl: 'Samenwerken', en: 'Teamwork' },
  quality: { nl: 'Kwaliteit & tests', en: 'Quality & testing' },
  learning: { nl: 'Leren van fouten', en: 'Learning from failure' },
};

// Vragen die horen bij een suggestie-chip (worden als gebruikersvraag getoond).
export const SUGGESTION_QUESTIONS = {
  why_livewall: { nl: 'Waarom pas jij als AI Pioneer bij Livewall?', en: 'Why are you a good fit for AI Pioneer at Livewall?' },
  built: { nl: 'Wat heb je concreet al gebouwd en getest?', en: 'What have you actually built and tested?' },
  entrepreneurship: { nl: 'Hoe gebruik je 22+ jaar ondernemerschap in AI-projecten?', en: 'How do you use 22+ years of entrepreneurship in AI projects?' },
  availability: { nl: 'Beschikbaarheid, locatie en hoe werken we samen?', en: 'What is your availability, location and way of working?' },
  project_eval: { nl: 'Vertel meer over je AI-evaluatieframework.', en: 'Tell me more about your AI evaluation framework.' },
  project_mcp: { nl: 'Wat doet je MCP-server?', en: 'What does your MCP server do?' },
  project_rag: { nl: 'Hoe zat je RAG-evaluatie in elkaar?', en: 'How did your RAG evaluation work?' },
  project_offerte: { nl: 'Vertel over de offerte-assistent.', en: 'Tell me about the quote assistant.' },
  project_lussenburg: { nl: 'Wat deed je voor Lussenburg Advies?', en: 'What did you do for Lussenburg Advies?' },
  project_prompts: { nl: 'Wat is je promptbibliotheek?', en: 'What is your prompt library?' },
  project_signofflink: { nl: 'Wat is SignOffLink?', en: 'What is SignOffLink?' },
  project_react: { nl: 'Welke prompttooling heb je gebouwd?', en: 'What prompt tooling have you built?' },
  skills: { nl: 'Welke tools en technieken beheers je?', en: 'Which tools and technologies do you use?' },
  education: { nl: 'Welke opleidingen en certificaten heb je?', en: 'What education and certificates do you have?' },
  contact: { nl: 'Hoe kan ik contact met je opnemen?', en: 'How can I contact you?' },
  about_app: { nl: 'Hoe heb je deze app gebouwd?', en: 'How did you build this app?' },
  pitches: { nl: 'Hoe help je in pitches en klantvoorstellen?', en: 'How do you contribute to pitches and proposals?' },
  teamwork: { nl: 'Hoe werk je samen met designers en developers?', en: 'How do you work with designers and developers?' },
  quality: { nl: 'Hoe borg je kwaliteit bij AI?', en: 'How do you ensure quality in AI?' },
  learning: { nl: 'Wat heb je geleerd van dingen die niet werkten?', en: 'What did you learn from things that did not work?' },
};

function scoreIntents(norm) {
  const scored = [];
  for (const intent of INTENTS) {
    let score = 0;
    for (const re of intent.patterns) if (re.test(norm)) score++;
    if (score > 0) scored.push({ intent, score });
  }
  scored.sort((a, b) => b.score - a.score);
  return scored;
}

const PROJECT_IDS = new Set(['project_eval', 'project_mcp', 'project_rag', 'project_offerte', 'project_lussenburg', 'project_prompts', 'project_signofflink', 'project_react']);

/**
 * Beantwoord een vraag met alleen geverifieerde feiten.
 * @param {string} question
 * @param {{lang?: 'nl'|'en', intentId?: string}} [opts]
 * @returns {{lang:'nl'|'en', text:string, intents:string[], suggestions:{id:string,label:string,question:string}[], fallback:boolean}}
 */
export function answer(question, opts = {}) {
  const lang = opts.lang === 'en' || opts.lang === 'nl' ? opts.lang : detectLanguage(question);
  const norm = normalize(question);
  let picked = [];

  if (opts.intentId && INTENT_BY_ID.has(opts.intentId)) {
    picked = [INTENT_BY_ID.get(opts.intentId)];
  } else {
    const starter = STARTERS.find((s) => normalize(s.label) === norm);
    if (starter) picked = [INTENT_BY_ID.get(starter.id)];
  }

  let unverifiedTerm = null;
  if (!picked.length) {
    const scored = scoreIntents(norm);
    const exclusive = scored.find((s) => s.intent.exclusive);
    if (exclusive) {
      picked = [exclusive.intent];
    } else if (scored.length) {
      const top = scored[0].score;
      // Multi-intent: neem intenties die minstens de helft van de topscore halen (max 3).
      picked = scored.filter((s) => s.score >= Math.max(1, Math.ceil(top / 2))).slice(0, 3).map((s) => s.intent);
      // Specifiek project gevraagd? Dan niet ook het algemene overzicht.
      if (picked.some((i) => PROJECT_IDS.has(i.id))) {
        const broad = /\b(alle|all|overzicht|overview)\b/.test(norm);
        if (!broad) picked = picked.filter((i) => i.id !== 'built' && i.id !== 'skills' && i.id !== 'quality');
      }
      // 'Waarom ben je gestopt' hoort niet tegelijk 'why_livewall' te triggeren.
      if (picked.some((i) => i.id === 'why_stopped')) picked = picked.filter((i) => i.id !== 'why_livewall');
      if (picked.some((i) => i.id === 'company_type')) picked = picked.filter((i) => i.id !== 'entrepreneurship');
    }
    const tech = norm.match(UNVERIFIED_TECH);
    if (tech) unverifiedTerm = tech[1];
  }

  let text;
  let fallback = false;
  if (unverifiedTerm) {
    const pretty = unverifiedTerm.replace(/\b\w/g, (c) => c.toUpperCase());
    text = UNVERIFIED_TECH_ANSWER[lang](pretty);
    picked = picked.filter((i) => !['skills', 'quality', 'learning'].includes(i.id)).slice(0, 1);
    if (picked.length) text += '\n\n' + picked[0][lang];
  } else if (picked.length) {
    text = picked.map((i) => i[lang]).join('\n\n');
  } else {
    text = FALLBACK[lang];
    fallback = true;
  }

  const used = new Set(picked.map((i) => i.id));
  const suggestIds = [];
  const base = picked.length ? picked.flatMap((i) => i.suggest || []) : ['built', 'why_livewall', 'availability'];
  for (const id of base) if (!used.has(id) && !suggestIds.includes(id) && SUGGESTION_LABELS[id]) suggestIds.push(id);

  return {
    lang,
    text,
    intents: picked.map((i) => i.id),
    fallback,
    suggestions: suggestIds.slice(0, 3).map((id) => ({
      id,
      label: SUGGESTION_LABELS[id][lang],
      question: SUGGESTION_QUESTIONS[id][lang],
    })),
  };
}

export function suggestionsFor(ids, lang = 'nl') {
  return ids
    .filter((id) => SUGGESTION_LABELS[id])
    .map((id) => ({ id, label: SUGGESTION_LABELS[id][lang], question: SUGGESTION_QUESTIONS[id][lang] }));
}

// Maak tekst geschikt om voor te lezen (geen URL's, geen opsommingstekens).
export function toSpeech(text, lang = 'nl') {
  return String(text)
    .replace(/https?:\/\/(www\.)?signofflink-demo\.onrender\.com\S*/g, lang === 'en' ? 'the link on this page' : 'de link op deze pagina')
    .replace(/https?:\/\/\S+/g, lang === 'en' ? 'the link on this page' : 'de link op deze pagina')
    .replace(/hit@3/g, 'hit at 3')
    .replace(/\+31 6 55 17 77 45/g, '06 55 17 77 45')
    .replace(/(\d+)\/(\d+)/g, lang === 'en' ? '$1 out of $2' : '$1 van de $2')
    .replace(/→/g, lang === 'en' ? 'to' : 'naar')
    .replace(/(\d)\s*–\s*(\d|eind|end)/g, lang === 'en' ? '$1 to $2' : '$1 tot $2')
    .replace(/\s*–\s*/g, ', ')
    .replace(/^\s*-\s+/gm, '')
    .replace(/[*_#`]/g, '')
    .replace(/\s*\n+\s*/g, '. ')
    .replace(/\.\s*\./g, '.')
    .replace(/:\./g, ':')
    .trim();
}
