// Date și configurație integrală iTitularizare (slug-uri curate, fără t2012-)
const READ_DURATION_SEC = 30 * 60;
const PROGRESS_KEY = "itit_read_progress_v1";
const LAST_SLUG_KEY = "itit_last_slug_v1";
const VIP_KEY = "itit_vip_unlocked_v1";

const LIVE_CONFIG = {
  supabaseUrl: "https://xtwpjebcjozmeiblslqg.supabase.co",
  supabaseAnonKey: "sb_publishable_J0f2sqUScruEQmcnPqWAXA_ZjW_pVID",
  paypalClientId: "BAAscZxwUAo2UC7iDcDk-iYvz3RRPmF0bHTwFBQI-pLgLaddEu8az46uNlUJtEQvM_i5dwMqZ_LJm4Zax8",
  paypalPlanId: "P-8C4006598W3929547NMZZIBQ",
  currency: "EUR"
};

const VIP_OWNER_EMAIL = "onisss03@gmail.com";
const VIP_OWNER_CUSTOM_ID = "vip-owner-onisss03-gmail-com";
function isOwnerEmail(email) { return String(email || "").trim().toLowerCase() === VIP_OWNER_EMAIL; }
function buildPayPalCustomId(userId, email) { return isOwnerEmail(email) ? VIP_OWNER_CUSTOM_ID : (userId || email || "guest"); }

const FREE_SLUGS = new Set(["concepte-legaturi","notiuni-fundamentale","calitati-motrice","calitati-motrice-general","cm-viteza","cm-indemanarea","cm-rezistenta","cm-forta","cm-supletea","cm-jocuri-miscare","lectia-efs","atletism-lungime","sablon-lectie","mre"]);

const CUPRINS = [
  {"slug": "concepte-legaturi", "num": "0", "title": "Concepte & legături", "group": "Start", "status": "ready"},
  {"slug": "notiuni-fundamentale", "num": "1", "title": "Noțiuni fundamentale în EFS", "group": "TEFS", "status": "draft"},
  {"slug": "ideal-functii-obiective", "num": "2–4", "title": "Ideal, funcții, concepții și obiective", "group": "TEFS", "status": "draft"},
  {"slug": "subsisteme-organizare", "num": "5–6", "title": "Subsisteme și forme de organizare", "group": "TEFS", "status": "draft"},
  {"slug": "varste-invatare", "num": "7–8", "title": "Vârstele școlare și învățarea motrică", "group": "TEFS", "status": "draft"},
  {"slug": "deprinderi-priceperi", "num": "9–10", "title": "Cunoștințe, deprinderi și priceperi", "group": "TEFS", "status": "draft"},
  {"slug": "calitati-motrice", "num": "11", "title": "Calități motrice", "group": "TEFS", "status": "ready", "pages": [
    {"slug": "calitati-motrice-general", "num": "11.0", "title": "Generalități", "status": "ready"},
    {"slug": "cm-viteza", "num": "11.1", "title": "Viteza", "status": "ready"},
    {"slug": "cm-indemanarea", "num": "11.2", "title": "Îndemânarea", "status": "ready"},
    {"slug": "cm-rezistenta", "num": "11.3", "title": "Rezistența", "status": "ready"},
    {"slug": "cm-forta", "num": "11.4", "title": "Forța", "status": "ready"},
    {"slug": "cm-supletea", "num": "11.5", "title": "Suplețea", "status": "ready"},
    {"slug": "cm-jocuri-miscare", "num": "11.6", "title": "Jocuri de mișcare", "status": "ready"}
  ]},
  {"slug": "mijloace-efort", "num": "12–13", "title": "Exercițiul fizic, mijloace și efort", "group": "TEFS", "status": "draft"},
  {"slug": "profesor-lectie", "num": "14–15", "title": "Profesorul și lecția de EFS", "group": "Didactică", "status": "draft"},
  {"slug": "lectia-efs", "num": "15+", "title": "Lecția de educație fizică (pagină dedicată)", "group": "Didactică", "status": "ready"},
  {"slug": "organizare-principii-metode", "num": "16–17", "title": "Organizare, principii și metode", "group": "Didactică", "status": "draft"},
  {"slug": "proiectare-evidenta-evaluare", "num": "18–20", "title": "Proiectare, evidență și evaluare", "group": "Didactică", "status": "draft"},
  {"slug": "curriculum-cds", "num": "21–24", "title": "Curriculum național și CDS", "group": "Didactică", "status": "draft"},
  {"slug": "metodica-ramuri", "num": "25–34", "title": "Metodica ramurilor și gimnastică/atletism", "group": "Ramuri", "status": "draft"},
  {"slug": "atletism-lungime", "num": "34+", "title": "Atletism — Lungime (1 ½ pași)", "group": "Ramuri", "status": "ready"}
];
const CHAPTERS_MAP = {
  "concepte-legaturi": {
    slug: "concepte-legaturi",
    title: "Concepte & legături (start)",
    sub: "Pilonul 1 • TEFS — Punct de plecare și harta calităților motrice",
    theorySections: [
      {heading: "Clasificare generală și legături", paragraphs: ["Calitățile motrice se împart în calități motrice de bază (viteza, îndemânarea, rezistența, forța, suplețea) și calități motrice specifice unor ramuri și probe sportive."], bullets: ["Viteza", "Îndemânarea", "Rezistența", "Forța", "Suplețea", "Jocuri de mișcare"]}
    ],
    flashcards: [{q: "Care sunt cele 5 calități motrice de bază?", a: "Viteza, îndemânarea, rezistența, forța și suplețea."}],
    cloze: {segments: ["Calitățile motrice sunt de două feluri: de ", {answer: "bază", hint: "5 calități"}, " și ", {answer: "specifice", hint: "ramuri/probe"}, "."]},
    quiz: [{q: "Care sunt cele două categorii generale?", opts: ["De bază și specifice", "Aerobe și anaerobe"], ans: 0}],
    cards: [{id: "1", title: "Clasificare: de bază vs. specifice", focus: "Fundament teoretic"}],
    errors: [{err: "Separarea teoriei de practica lecției", fix: "Leagă fiecare calitate de procedeele metodice."}],
    barem: ["Clasificare", "Enumerare", "Relația cu acțiunile motrice"]
  },
  "notiuni-fundamentale": {
    slug: "notiuni-fundamentale",
    title: "1. Noțiuni fundamentale în EFS",
    sub: "1.1 Educația fizică, 1.2 Sportul, 1.3 Antrenamentul, 1.4 Dezvoltarea fizică",
    theorySections: [
      {heading: "1. Delimitări conceptuale de bază (EFS)", paragraphs: ["Educația fizică și sportul (EFS) reunește ansamblul activităților corporale organizate cu finalități formative, igienice, recreative și competitive."], bullets: ["Actul motric", "Acțiunea motrică", "Activitatea motrică"]},
      {heading: "2. Dezvoltarea fizică și capacitatea motrică", paragraphs: ["Dezvoltarea fizică vizează modificările morfologice și funcționale, iar capacitatea motrică sintetizează potențialul de mișcare."]}
    ],
    flashcards: [{q: "Ce este actul motric?", a: "Componenta elementară a mișcării."}],
    cloze: {segments: ["Ansamblul activităților corporale organizate este ", {answer: "EFS", hint: "acronim"}, "."]},
    quiz: [{q: "Ce vizează dezvoltarea fizică?", opts: ["Modificări morfologice și funcționale", "Doar arbitraj"], ans: 0}],
    cards: [{id: "1", title: "Definire și delimitare conceptuală", focus: "Etapa 1"}],
    errors: [{err: "Confundarea actului cu activitatea motrică", fix: "Delimitează clar scara act → acțiune → activitate."}],
    barem: ["Definire", "Clasificare", "Aplicații în EFS"]
  },
  "calitati-motrice": {
    slug: "calitati-motrice",
    title: "11. Calități motrice",
    sub: "11.0 Generalități • 11.1 Viteza • 11.2 Îndemânarea • 11.3 Rezistența • 11.4 Forța • 11.5 Suplețea • 11.6 Jocuri de mișcare",
    theorySections: [
      {heading: "1. Clasificarea generală", paragraphs: ["Calitățile motrice se împart în calități motrice de bază și calități motrice specifice ramurilor/probelor sportive."], bullets: ["Viteza", "Îndemânarea", "Rezistența", "Forța", "Suplețea", "Jocuri de mișcare"]}
    ],
    flashcards: [{q: "Care sunt cele 5 calități motrice de bază?", a: "Viteza, îndemânarea, rezistența, forța și suplețea."}],
    cloze: {segments: ["Calitățile motrice de ", {answer: "bază", hint: "5 calități"}, " stau la baza acțiunilor motrice."]},
    quiz: [{q: "Care NU este calitate motrică de bază?", opts: ["Arbitrajul", "Viteza"], ans: 0}],
    cards: [{id: "1", title: "Clasificare: de bază vs. specifice", focus: "Cap. 11"}],
    errors: [{err: "Ignorarea pauzelor de refacere", fix: "Adaptează pauzele la tipul de efort."}],
    barem: ["Clasificare", "Forme de manifestare", "Procedee metodice"]
  },
  "calitati-motrice-general": {
    slug: "calitati-motrice-general",
    title: "Calități motrice — Generalități",
    sub: "Pilonul 1 • TEFS — Clasificare, delimitări și harta capitolelor",
    theorySections: [{heading: "Clasificare", paragraphs: ["Calități motrice de bază și calități motrice specifice."]}],
    flashcards: [{q: "Care sunt cele două categorii?", a: "De bază și specifice."}],
    cloze: {segments: ["Calitățile motrice sunt de ", {answer: "bază", hint: "categorie"}, " și specifice."]},
    quiz: [{q: "Câte calități de bază există?", opts: ["5", "2"], ans: 0}],
    cards: [{id: "1", title: "Generalități", focus: "11.0"}],
    errors: [], barem: ["Clasificare"]
  },
  "cm-viteza": {
    slug: "cm-viteza",
    title: "Viteza — Teorie completă",
    sub: "11.1 • Definiții, forme de manifestare, factori și tempouri metodice",
    theorySections: [{heading: "Forme și procedee", paragraphs: ["Reacție, execuție, repetiție, deplasare; tempouri maximale, supramaximale, submaximale, alternative."]}],
    flashcards: [{q: "Care sunt tempourile la viteză?", a: "Maximale, supramaximale, submaximale, alternative."}],
    cloze: {segments: ["Viteza de ", {answer: "reacție", hint: "semnal"}, " depinde de SNC."]},
    quiz: [{q: "Ce pauze se folosesc la viteză?", opts: ["Complete", "Inexistente"], ans: 0}],
    cards: [{id: "1", title: "Reacție", focus: "11.1"}],
    errors: [], barem: ["Definiții", "Forme", "Procedee"]
  },
  "cm-indemanarea": {
    slug: "cm-indemanarea",
    title: "Îndemânarea — Teorie completă",
    sub: "11.2 • Definiții, forme, analizatori și procedee metodice",
    theorySections: [{heading: "Procedee", paragraphs: ["Condiții constante, complexe și variabile."]}],
    flashcards: [{q: "Care sunt cele 3 categorii de procedee?", a: "Constante, complexe, variabile."}],
    cloze: {segments: ["Îndemânarea se dezvoltă în condiții ", {answer: "variabile", hint: "adaptare"}, "."]},
    quiz: [{q: "Ce analizator este esențial la echilibru?", opts: ["Vestibular", "Olfactiv"], ans: 0}],
    cards: [{id: "1", title: "Condiții constante", focus: "11.2"}],
    errors: [], barem: ["Definiții", "Procedee"]
  },
  "cm-rezistenta": {
    slug: "cm-rezistenta",
    title: "Rezistența — Teorie completă",
    sub: "11.3 • Definiții, forme (aerobă/anaerobă), factori și intervale",
    theorySections: [{heading: "Forme și procedee", paragraphs: ["Generală (~70% masă musculară), specifică; variația volumului, intensității și intervale."]}],
    flashcards: [{q: "Ce procent angrenează rezistența generală?", a: "Aproximativ 70% din masa musculară."}],
    cloze: {segments: ["Procedeul cu ", {answer: "intervale", hint: "pauze"}, " controlează efortul."]},
    quiz: [{q: "Efortul aerob depășește:", opts: ["2 minute", "10 secunde"], ans: 0}],
    cards: [{id: "1", title: "Efort uniform", focus: "11.3"}],
    errors: [], barem: ["Definiții", "Forme", "Procedee"]
  },
  "cm-forta": {
    slug: "cm-forta",
    title: "Forța — Teorie completă",
    sub: "11.4 • Definiții, forme, factori și circuite",
    theorySections: [{heading: "Circuite", paragraphs: ["Circuit scurt (4–6), mediu (8–9), lung (10–12 exerciții)."]}],
    flashcards: [{q: "Câte exerciții are un circuit lung?", a: "10–12 exerciții."}],
    cloze: {segments: ["Circuitul mediu are ", {answer: "8–9", hint: "stații"}, " exerciții."]},
    quiz: [{q: "Forța statică este:", opts: ["Izometrică", "Alergare"], ans: 0}],
    cards: [{id: "1", title: "Circuit scurt", focus: "11.4"}],
    errors: [], barem: ["Definiții", "Circuite"]
  },
  "cm-supletea": {
    slug: "cm-supletea",
    title: "Suplețea — Teorie completă",
    sub: "11.5 • Definiție, forme și factori de condiționare",
    theorySections: [{heading: "Forme", paragraphs: ["Generală, specifică, activă, pasivă, mixtă."]}],
    flashcards: [{q: "Care sunt formele supleței?", a: "Activă, pasivă, mixtă."}],
    cloze: {segments: ["Suplețea vizează ", {answer: "amplitudinea", hint: "articulară"}, " mișcărilor."]},
    quiz: [{q: "Suplețea pasivă folosește:", opts: ["Ajutor extern", "Doar sprint"], ans: 0}],
    cards: [{id: "1", title: "Mobilitate activă", focus: "11.5"}],
    errors: [], barem: ["Definiție", "Forme"]
  },
  "cm-jocuri-miscare": {
    slug: "cm-jocuri-miscare",
    title: "Jocuri de mișcare — Teorie completă",
    sub: "11.6 • «Prinde bastonul» și «Comoara ascunsă»",
    theorySections: [{heading: "Jocuri", paragraphs: ["Prinde bastonul (cerc ~1,5 m) și Comoara ascunsă (2–3 reprize)."]}],
    flashcards: [{q: "Ce dezvoltă «Prinde bastonul»?", a: "Viteza de reacție și orientarea spațială."}],
    cloze: {segments: ["La «Comoara ascunsă» fiecare obiect valorează ", {answer: "un", hint: "punct"}, " punct."]},
    quiz: [{q: "Ce variantă păstrează densitatea?", opts: ["Fără eliminare", "Eliminare imediată"], ans: 0}],
    cards: [{id: "1", title: "Organizare", focus: "11.6"}],
    errors: [], barem: ["Reguli", "Variante"]
  },
  "lectia-efs": {
    slug: "lectia-efs",
    title: "Lecția de educație fizică și sport",
    sub: "Pilonul 2 • Didactica și metodica predării",
    theorySections: [{heading: "Verigi permanente și variabile", paragraphs: ["Organizare, încălzire, influențare selectivă, tema lecției, liniștire, aprecieri."]}],
    flashcards: [{q: "Care sunt cele 3 densități?", a: "Motrică, pedagogică, fiziologică."}],
    cloze: {segments: ["Evaluarea folosește probe din ", {answer: "S.N.Ș.E.", hint: "acronim"}, "."]},
    quiz: [{q: "Frecvența obișnuită este:", opts: ["2–3 ore/săptămână", "1 oră/lună"], ans: 0}],
    cards: [{id: "1", title: "Organizarea colectivului", focus: "Permanentă"}],
    errors: [], barem: ["Verigi", "Dozare", "Evaluare"]
  },
  "atletism-lungime": {
    slug: "atletism-lungime",
    title: "Săritura în lungime cu elan (1 ½ pași)",
    sub: "Pilonul 3 • Metodica disciplinelor și ramurilor sportive — Atletism",
    theorySections: [{heading: "Repere tehnico-metodice", bullets: ["Elan (etalonare 20–30 m)", "Bătaie-desprindere", "Zbor (1 ½ pași)", "Aterizare"]}],
    flashcards: [{q: "Etalonarea elanului?", a: "20–30 m."}],
    cloze: {segments: ["Etalonarea se face pe ", {answer: "20–30", hint: "metri"}, " m."]},
    quiz: [{q: "Greșeală de evitat la aterizare:", opts: ["Căderea înapoi", "Amortizarea"], ans: 0}],
    cards: [{id: "1", title: "Aterizarea și echilibrul", focus: "Etapa 1"}],
    errors: [], barem: ["Succesiune metodică", "Etalonare"]
  }
};


window.ITIT_CUPRINS_DATA = {
  "stage": "cuprins_complet_1_1_1_23_cap2_cap3_6",
  "source_cuprins": "cuprins-fara-pagini.docx",
  "source_content": "notiuni-fundamentale i titu.docx",
  "cuprins": [
    {
      "id": "cap-00",
      "title": "Cuprins",
      "items": [
        {
          "id": "cap-00-sub-001",
          "title": "Titularizare 2012CUPRINS",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        }
      ]
    },
    {
      "id": "cap-02",
      "title": "1. NOȚIUNILE FUNDAMENTALE ÎN EDUCAȚIE FIZICĂ ȘI SPORT (CONCEPTE)",
      "items": [
        {
          "id": "cap-02-sub-001",
          "title": "1.1 Educația fizică",
          "code": "1.1",
          "status": "disponibil",
          "lesson_code": "1.1"
        },
        {
          "id": "cap-02-sub-006",
          "title": "1.2. Sportul",
          "code": "1.2",
          "status": "disponibil",
          "lesson_code": "1.2"
        },
        {
          "id": "cap-02-sub-009",
          "title": "1.3. Antrenamentul Sportiv",
          "code": "1.3",
          "status": "disponibil",
          "lesson_code": "1.3"
        },
        {
          "id": "cap-02-sub-010",
          "title": "1.4. Dezvoltarea fizică",
          "code": "1.4",
          "status": "disponibil",
          "lesson_code": "1.4",
          "theory_only_ref": "1.4"
        },
        {
          "id": "cap-02-sub-013",
          "title": "1.5. Capacitatea motrică",
          "code": "1.5",
          "status": "disponibil",
          "lesson_code": "1.5"
        },
        {
          "id": "cap-02-sub-014",
          "title": "1.6. Deprinderile motrice",
          "code": "1.6",
          "status": "disponibil",
          "lesson_code": "1.6"
        },
        {
          "id": "cap-02-sub-015",
          "title": "1.7. Priceperile motrice",
          "code": "1.7",
          "status": "disponibil",
          "lesson_code": "1.7"
        },
        {
          "id": "cap-02-sub-016",
          "title": "1.8. Calitățile motrice",
          "code": "1.8",
          "status": "disponibil",
          "lesson_code": "1.8"
        },
        {
          "id": "cap-02-sub-017",
          "title": "1.9. Exercițiul fizic",
          "code": "1.9",
          "status": "disponibil",
          "lesson_code": "1.9"
        },
        {
          "id": "cap-02-sub-018",
          "title": "1.10. Mișcarea omului (motricitatea)",
          "code": "1.10",
          "status": "disponibil",
          "lesson_code": "1.10"
        },
        {
          "id": "cap-02-sub-019",
          "title": "1.11. Cultura fizică",
          "code": "1.11",
          "status": "disponibil",
          "lesson_code": "1.11"
        },
        {
          "id": "cap-02-sub-020",
          "title": "1.12. Efort fizic",
          "code": "1.12",
          "status": "disponibil",
          "lesson_code": "1.12"
        },
        {
          "id": "cap-02-sub-021",
          "title": "1.13. Act motric",
          "code": "1.13",
          "status": "disponibil",
          "lesson_code": "1.13"
        },
        {
          "id": "cap-02-sub-022",
          "title": "1.14. Acțiunea motrica",
          "code": "1.14",
          "status": "disponibil",
          "lesson_code": "1.14"
        },
        {
          "id": "cap-02-sub-023",
          "title": "1.15. Activitatea motrica",
          "code": "1.15",
          "status": "disponibil",
          "lesson_code": "1.15"
        },
        {
          "id": "cap-02-sub-024",
          "title": "1.16. Psihomotricitatea",
          "code": "1.16",
          "status": "disponibil",
          "lesson_code": "1.16"
        },
        {
          "id": "cap-02-sub-025",
          "title": "1.17. Performanta",
          "code": "1.17",
          "status": "disponibil",
          "lesson_code": "1.17"
        },
        {
          "id": "cap-02-sub-026",
          "title": "1.18. Capacitatea de performanta",
          "code": "1.18",
          "status": "disponibil",
          "lesson_code": "1.18"
        },
        {
          "id": "cap-02-sub-027",
          "title": "1.19. Competiția sportiva",
          "code": "1.19",
          "status": "disponibil",
          "lesson_code": "1.19"
        },
        {
          "id": "cap-02-sub-028",
          "title": "1.20 Aptitudinile",
          "code": "1.20",
          "status": "disponibil",
          "lesson_code": "1.20"
        },
        {
          "id": "cap-02-sub-029",
          "title": "1.21 Antrenamentul sportiv",
          "code": "1.21",
          "status": "disponibil",
          "lesson_code": "1.21"
        },
        {
          "id": "cap-02-sub-030",
          "title": "1.22 DEPRINDERILE MOTRICE",
          "code": "1.22",
          "status": "disponibil",
          "lesson_code": "1.22"
        },
        {
          "id": "cap-02-sub-031",
          "title": "1.23. Relația educației fizice cu celelalte arii curriculare",
          "code": "1.23",
          "status": "disponibil",
          "lesson_code": "1.23"
        }
      ]
    },
    {
      "id": "cap-03",
      "title": "2. IDEALUL ȘI FUNCȚIILE EDUCAȚIEI FIZICE ȘI SPORTULUI",
      "items": [
        {
          "id": "cap-03-sub-001",
          "title": "Idealul educației fizice",
          "code": "2",
          "status": "disponibil",
          "lesson_code": "2"
        },
        {
          "id": "cap-03-sub-002",
          "title": "Idei fundamentale care definesc concepția pe plan național",
          "code": "2",
          "status": "disponibil",
          "lesson_code": "2"
        },
        {
          "id": "cap-03-sub-003",
          "title": "Funcțiile educației fizice",
          "code": "2",
          "status": "disponibil",
          "lesson_code": "2"
        },
        {
          "id": "cap-03-sub-004",
          "title": "ȘCOLI DE GÂNDIRE care au influențat evoluția educației fizice",
          "code": "2. Școli de gândire",
          "status": "disponibil",
          "lesson_code": "2. Școli de gândire"
        }
      ]
    },
    {
      "id": "cap-04",
      "title": "3. CONCEPȚII ACTUALE DESPRE EDUCAȚIE FIZICĂ ȘI SPORT ȘCOLAR",
      "items": [
        {
          "id": "cap-04-sub-001",
          "title": "Concepția de bază a educației fizice școlare",
          "code": "3",
          "status": "disponibil",
          "lesson_code": "3"
        }
      ]
    },
    {
      "id": "cap-05",
      "title": "4. OBIECTIVELE EDUCAȚIEI FIZICĂ ȘI SPORTULUI",
      "items": [
        {
          "id": "cap-05-sub-001",
          "title": "clasificare a obiectivelor",
          "code": "4",
          "status": "disponibil",
          "lesson_code": "4"
        },
        {
          "id": "cap-05-sub-002",
          "title": "A. DUPĂ GRADUL DE GENERALITATE",
          "code": "4",
          "status": "disponibil",
          "lesson_code": "4"
        },
        {
          "id": "cap-05-sub-003",
          "title": "A1. OBIECTIVE GENERALE",
          "code": "4",
          "status": "disponibil",
          "lesson_code": "4"
        },
        {
          "id": "cap-05-sub-004",
          "title": "A2. OBIECTIVE SPECIFICE(DE REFERINTA)",
          "code": "4",
          "status": "disponibil",
          "lesson_code": "4"
        },
        {
          "id": "cap-05-sub-005",
          "title": "A3. OBIECTIVE OPERAȚIONALE",
          "code": "4",
          "status": "disponibil",
          "lesson_code": "4"
        },
        {
          "id": "cap-05-sub-006",
          "title": "B. DUPĂ SFERA DE INFLUENȚĂ ȘI TIPUL DE COMPORTAMENT VIZAT",
          "code": "4",
          "status": "disponibil",
          "lesson_code": "4"
        },
        {
          "id": "cap-05-sub-007",
          "title": "B1. OBIECTIVE DE DEZVOLTARE STRUCTURAL-FUNCȚIONALĂ A ORGANISMULUI",
          "code": "4",
          "status": "disponibil",
          "lesson_code": "4"
        },
        {
          "id": "cap-05-sub-008",
          "title": "B2. OBIECTIVE ÎN PLAN MOTRIC",
          "code": "4",
          "status": "disponibil",
          "lesson_code": "4"
        },
        {
          "id": "cap-05-sub-009",
          "title": "B3. OBIECTIVE PSIHOMOTORII",
          "code": "4",
          "status": "disponibil",
          "lesson_code": "4"
        },
        {
          "id": "cap-05-sub-010",
          "title": "B4. OBIECTIVE COGNITIVE",
          "code": "4",
          "status": "disponibil",
          "lesson_code": "4"
        },
        {
          "id": "cap-05-sub-011",
          "title": "B5. OBIECTIVE ÎN PLAN MOTIVAȚIONAL ȘI AFECTIV-VOLITIV",
          "code": "4",
          "status": "disponibil",
          "lesson_code": "4"
        }
      ]
    },
    {
      "id": "cap-06",
      "title": "5. SUBSISTEMELE EDUCAȚIEI FIZICE",
      "items": [
        {
          "id": "cap-06-sub-001",
          "title": "A) Subsistemul educației fizice a generației tinere",
          "code": "5",
          "status": "disponibil",
          "lesson_code": "5"
        },
        {
          "id": "cap-06-sub-002",
          "title": "obiective",
          "code": "5",
          "status": "disponibil",
          "lesson_code": "5"
        },
        {
          "id": "cap-06-sub-003",
          "title": "b) Subsistemul educației fizice profesionale",
          "code": "5",
          "status": "disponibil",
          "lesson_code": "5"
        },
        {
          "id": "cap-06-sub-004",
          "title": "obiective",
          "code": "5",
          "status": "disponibil",
          "lesson_code": "5"
        },
        {
          "id": "cap-06-sub-005",
          "title": "c) Subsistemul educației fizice militare",
          "code": "5",
          "status": "disponibil",
          "lesson_code": "5"
        },
        {
          "id": "cap-06-sub-006",
          "title": "obiective",
          "code": "5",
          "status": "disponibil",
          "lesson_code": "5"
        },
        {
          "id": "cap-06-sub-007",
          "title": "d) Subsistemului educației fizice a vârstnicilor",
          "code": "5",
          "status": "disponibil",
          "lesson_code": "5"
        },
        {
          "id": "cap-06-sub-008",
          "title": "obiective",
          "code": "5",
          "status": "disponibil",
          "lesson_code": "5"
        },
        {
          "id": "cap-06-sub-009",
          "title": "e) Subsistemul activităților fizice independente (autoeducației fizice)",
          "code": "5",
          "status": "disponibil",
          "lesson_code": "5"
        },
        {
          "id": "cap-06-sub-010",
          "title": "obiective",
          "code": "5",
          "status": "disponibil",
          "lesson_code": "5"
        }
      ]
    },
    {
      "id": "cap-07",
      "title": "6. FORMELE DE ORGANIZARE A EDUCAȚIEI FIZICE ȘI SPORTULUI ȘCOLAR",
      "items": [
        {
          "id": "cap-07-sub-001",
          "title": "Formele de organizare a activității de educatie fizica in ciclul primar",
          "code": "6",
          "status": "disponibil",
          "lesson_code": "6"
        },
        {
          "id": "cap-07-sub-002",
          "title": "FORME DE ORGANIZARE a activității de educatie fizica ÎN ÎNVĂȚĂMÂNTUL GIMNAZIAL",
          "code": "6",
          "status": "disponibil",
          "lesson_code": "6"
        },
        {
          "id": "cap-07-sub-003",
          "title": "FORME DE ORGANIZARE a activității de educatie fizica ÎN ÎNVĂȚĂMÂNTUL LICEAL",
          "code": "6",
          "status": "disponibil",
          "lesson_code": "6"
        }
      ]
    },
    {
      "id": "cap-08",
      "title": "7. CARACTERISTICILE MOTRICITĂȚII LA VÂRSTELE ȘCOLARITĂȚII",
      "items": [
        {
          "id": "cap-08-sub-001",
          "title": "1. Vârsta antepubertară (școlară mică-clasele I-V; 6-11 ani)",
          "code": "7",
          "status": "disponibil",
          "lesson_code": "7"
        },
        {
          "id": "cap-08-sub-002",
          "title": "1.1. Particularități morfologice (somatice)",
          "code": "7",
          "status": "disponibil",
          "lesson_code": "7"
        },
        {
          "id": "cap-08-sub-003",
          "title": "1.2. Particularități funcționale",
          "code": "7",
          "status": "disponibil",
          "lesson_code": "7"
        },
        {
          "id": "cap-08-sub-004",
          "title": "1.3. Particularități psihice",
          "code": "7",
          "status": "disponibil",
          "lesson_code": "7"
        },
        {
          "id": "cap-08-sub-005",
          "title": "1.4. Particularități motrice",
          "code": "7",
          "status": "disponibil",
          "lesson_code": "7"
        },
        {
          "id": "cap-08-sub-006",
          "title": "Aplicatii practice",
          "code": "7",
          "status": "disponibil",
          "lesson_code": "7"
        },
        {
          "id": "cap-08-sub-007",
          "title": "2. Vârsta pubertară (școlară mijlocie-clasele V-IX; 11-14 ani)",
          "code": "7",
          "status": "disponibil",
          "lesson_code": "7"
        },
        {
          "id": "cap-08-sub-008",
          "title": "2.1. Particularități morfologice (somatice)",
          "code": "7",
          "status": "disponibil",
          "lesson_code": "7"
        },
        {
          "id": "cap-08-sub-009",
          "title": "2.2. Particularități funcționale",
          "code": "7",
          "status": "disponibil",
          "lesson_code": "7"
        },
        {
          "id": "cap-08-sub-010",
          "title": "2.3. Particularități psihice",
          "code": "7",
          "status": "disponibil",
          "lesson_code": "7"
        },
        {
          "id": "cap-08-sub-011",
          "title": "2.4. Particularități motrice",
          "code": "7",
          "status": "disponibil",
          "lesson_code": "7"
        },
        {
          "id": "cap-08-sub-012",
          "title": "Aplicatii practice",
          "code": "7",
          "status": "disponibil",
          "lesson_code": "7"
        },
        {
          "id": "cap-08-sub-013",
          "title": "3. Vârsta postpubertară (școlară mare-clasele IX-XII; 14-18)",
          "code": "7",
          "status": "disponibil",
          "lesson_code": "7"
        },
        {
          "id": "cap-08-sub-014",
          "title": "3.1. Particularități morfologice (somatice)",
          "code": "7",
          "status": "disponibil",
          "lesson_code": "7"
        },
        {
          "id": "cap-08-sub-015",
          "title": "3.2. Particularități funcționale",
          "code": "7",
          "status": "disponibil",
          "lesson_code": "7"
        },
        {
          "id": "cap-08-sub-016",
          "title": "2.3. Particularități psihice",
          "code": "7",
          "status": "disponibil",
          "lesson_code": "7"
        },
        {
          "id": "cap-08-sub-017",
          "title": "2.4. Particularități motrice",
          "code": "7",
          "status": "disponibil",
          "lesson_code": "7"
        },
        {
          "id": "cap-08-sub-018",
          "title": "Aplicatii practice",
          "code": "7",
          "status": "disponibil",
          "lesson_code": "7"
        }
      ]
    },
    {
      "id": "cap-09",
      "title": "8. ÎNVĂȚAREA MOTRICĂ (FORMAREA DEPRINDERILOR MOTRICE)",
      "items": [
        {
          "id": "cap-09-sub-001",
          "title": "Definitie",
          "code": "8",
          "status": "disponibil",
          "lesson_code": "8"
        },
        {
          "id": "cap-09-sub-002",
          "title": "sarcini formative concrete ale învățării motrice",
          "code": "8",
          "status": "disponibil",
          "lesson_code": "8"
        },
        {
          "id": "cap-09-sub-003",
          "title": "tipuri de învățare motrică",
          "code": "8",
          "status": "disponibil",
          "lesson_code": "8"
        },
        {
          "id": "cap-09-sub-004",
          "title": "a) După modul în care se administrează \"experiența umană\" care urmează să fie însușită",
          "code": "8",
          "status": "disponibil",
          "lesson_code": "8"
        },
        {
          "id": "cap-09-sub-005",
          "title": "b) După modul de abordare a deprinderilor motrice",
          "code": "8",
          "status": "disponibil",
          "lesson_code": "8"
        },
        {
          "id": "cap-09-sub-006",
          "title": "c) După tipul de învățare a deprinderilor motrice",
          "code": "8",
          "status": "disponibil",
          "lesson_code": "8"
        },
        {
          "id": "cap-09-sub-007",
          "title": "etape in formarea deprinderilor motrice",
          "code": "8",
          "status": "disponibil",
          "lesson_code": "8"
        },
        {
          "id": "cap-09-sub-008",
          "title": "1. ETAPA INITIERII",
          "code": "8",
          "status": "disponibil",
          "lesson_code": "8"
        },
        {
          "id": "cap-09-sub-009",
          "title": "2. ETAPA CONSOLIDĂRII DEPRINDERILOR MOTRICE",
          "code": "8",
          "status": "disponibil",
          "lesson_code": "8"
        },
        {
          "id": "cap-09-sub-010",
          "title": "3. ETAPA PERFECȚIONĂRII DEPRINDERILOR MOTRICE",
          "code": "8",
          "status": "disponibil",
          "lesson_code": "8"
        },
        {
          "id": "cap-09-sub-011",
          "title": "Transferul și interferenta în învățarea motrică",
          "code": "8",
          "status": "disponibil",
          "lesson_code": "8"
        }
      ]
    },
    {
      "id": "cap-10",
      "title": "9. CUNOȘTINȚELE DE SPECIALITATE",
      "items": [
        {
          "id": "cap-10-sub-001",
          "title": "Definiție",
          "code": "9",
          "status": "disponibil",
          "lesson_code": "9"
        },
        {
          "id": "cap-10-sub-002",
          "title": "Tipuri (categorii) de cunoștințe teoretice care pot fi transmise in procesul practicării exercițiilor fizice",
          "code": "9",
          "status": "disponibil",
          "lesson_code": "9"
        },
        {
          "id": "cap-10-sub-003",
          "title": "Metodologia formarii cunoștințelor de specialitate",
          "code": "9",
          "status": "disponibil",
          "lesson_code": "9"
        },
        {
          "id": "cap-10-sub-004",
          "title": "Metode",
          "code": "9",
          "status": "disponibil",
          "lesson_code": "9"
        },
        {
          "id": "cap-10-sub-005",
          "title": "Cerințe",
          "code": "9",
          "status": "disponibil",
          "lesson_code": "9"
        }
      ]
    },
    {
      "id": "cap-11",
      "title": "10. DEPRINDERILE ȘI PRICEPERILE MOTRICE",
      "items": [
        {
          "id": "cap-11-sub-001",
          "title": "10.1. Deprinderile motrice",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-11-sub-002",
          "title": "DEFINITIE",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-11-sub-003",
          "title": "Caracteristici",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-11-sub-004",
          "title": "Etapele formării deprinderilor motrice, principalele lor obiective SI Caracteristici ale exersării (metodele de instruire) (Gh.Cârstea,2000)",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-11-sub-005",
          "title": "1. Etapa inițierii în bazele tehnice de execuție a deprinderii motrice",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-11-sub-006",
          "title": "2. Etapa consolidării deprinderii motric",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-11-sub-007",
          "title": "3. Etapa perfecționării deprinderii motrice",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-11-sub-008",
          "title": "Tipurile sau categoriile de deprinderi motrice - se pot stabili după mai multe criterii",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-11-sub-009",
          "title": "După nivelul automatizării",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-11-sub-010",
          "title": "După finalitatea folosirii",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-11-sub-011",
          "title": "După nivelul participării sistemului nervos la formarea și valorificarea deprinderilor",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-11-sub-012",
          "title": "Transferul și interferența în procesul de formare a deprinderilor",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-11-sub-013",
          "title": "Transfer, influența pozitivă a deprinderii vechi asupra celei noi",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-11-sub-014",
          "title": "Interferență, influența negativă, când procesul nou este împiedicat de cel vechi",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-11-sub-015",
          "title": "Slăbirea și stingerea deprinderilor motrice",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-11-sub-016",
          "title": "DEPRINDERI MOTRICE DE BAZĂ",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-11-sub-017",
          "title": "MERSUL",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-11-sub-018",
          "title": "ALERGAREA",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-11-sub-019",
          "title": "SĂRITURA",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-11-sub-020",
          "title": "ARUNCAREA ȘI PRINDEREA",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-11-sub-021",
          "title": "DEPRINDERI MOTRICE APLICATIV-UTILITARE",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-11-sub-022",
          "title": "TÂRÂREA",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-11-sub-023",
          "title": "CĂȚĂRARE/ESCALADARE",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-11-sub-024",
          "title": "TRACȚIUNE-ÎMPINGERE",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-11-sub-025",
          "title": "RIDICARE ȘI TRANSPORT DE GREUTĂȚI",
          "code": "10. Ridicare și transport",
          "status": "disponibil",
          "lesson_code": "10. Ridicare și transport"
        },
        {
          "id": "cap-11-sub-026",
          "title": "ECHILIBRUL",
          "code": "10. Echilibrul",
          "status": "disponibil",
          "lesson_code": "10. Echilibrul"
        },
        {
          "id": "cap-11-sub-027",
          "title": "PARCURSURILE APLICATIV- UTILITARE",
          "code": "10. Parcursuri aplicative",
          "status": "disponibil",
          "lesson_code": "10. Parcursuri aplicative"
        },
        {
          "id": "cap-11-sub-028",
          "title": "DEFINIȚIE",
          "code": "10. Parcursuri aplicative",
          "status": "disponibil",
          "lesson_code": "10. Parcursuri aplicative"
        },
        {
          "id": "cap-11-sub-029",
          "title": "CARACTERISTICI",
          "code": "10. Parcursuri aplicative",
          "status": "disponibil",
          "lesson_code": "10. Parcursuri aplicative"
        },
        {
          "id": "cap-11-sub-030",
          "title": "CERINȚE ORGANIZATORICE",
          "code": "10. Parcursuri aplicative",
          "status": "disponibil",
          "lesson_code": "10. Parcursuri aplicative"
        },
        {
          "id": "cap-11-sub-031",
          "title": "CERINȚE METODICE",
          "code": "10. Parcursuri aplicative",
          "status": "disponibil",
          "lesson_code": "10. Parcursuri aplicative"
        },
        {
          "id": "cap-11-sub-032",
          "title": "POSIBILITĂȚI DE DOZARE PRIN REGLAREA",
          "code": "10. Parcursuri aplicative",
          "status": "disponibil",
          "lesson_code": "10. Parcursuri aplicative"
        },
        {
          "id": "cap-11-sub-033",
          "title": "PROCEDEELE DE ORGANIZARE A PARCURSURILOR",
          "code": "10. Parcursuri aplicative",
          "status": "disponibil",
          "lesson_code": "10. Parcursuri aplicative"
        },
        {
          "id": "cap-11-sub-034",
          "title": "LOCUL PARCURSURILOR APLICATIVE ÎN LECȚIA DE EDUCAȚIE FIZICĂ",
          "code": "10. Parcursuri aplicative",
          "status": "disponibil",
          "lesson_code": "10. Parcursuri aplicative"
        },
        {
          "id": "cap-11-sub-035",
          "title": "Relatia intre priceperi motrice elementare, deprinderi motrice si priceperi motrice complexe",
          "code": "10. Relație priceperi–deprinderi",
          "status": "disponibil",
          "lesson_code": "10. Relație priceperi–deprinderi"
        },
        {
          "id": "cap-11-sub-036",
          "title": "10.2. PRICEPERILE motrice",
          "code": "10.2",
          "status": "disponibil",
          "lesson_code": "10.2"
        },
        {
          "id": "cap-11-sub-037",
          "title": "DEFINITIE",
          "code": "10.2",
          "status": "disponibil",
          "lesson_code": "10.2"
        },
        {
          "id": "cap-11-sub-038",
          "title": "Caracteristici",
          "code": "10.2",
          "status": "disponibil",
          "lesson_code": "10.2"
        },
        {
          "id": "cap-11-sub-039",
          "title": "Clasificare",
          "code": "10.2",
          "status": "disponibil",
          "lesson_code": "10.2"
        },
        {
          "id": "cap-11-sub-040",
          "title": "factori",
          "code": "10.2",
          "status": "disponibil",
          "lesson_code": "10.2"
        }
      ]
    },
    {
      "id": "cap-12",
      "title": "11. APTITUDINILE/ CALITĂȚILE MOTRICE",
      "items": [
        {
          "id": "cap-12-sub-001",
          "title": "DEFINITIE",
          "code": "11",
          "status": "disponibil",
          "lesson_code": "11"
        },
        {
          "id": "cap-12-sub-002",
          "title": "Dezvoltarea calităților motrice – rol și importanță",
          "code": "11",
          "status": "disponibil",
          "lesson_code": "11"
        },
        {
          "id": "cap-12-sub-003",
          "title": "11.1. VITEZA",
          "code": "11.1",
          "status": "disponibil",
          "lesson_code": "11.1"
        },
        {
          "id": "cap-12-sub-004",
          "title": "Definiție",
          "code": "11.1",
          "status": "disponibil",
          "lesson_code": "11.1"
        },
        {
          "id": "cap-12-sub-005",
          "title": "Forme de manifestare",
          "code": "11.1",
          "status": "disponibil",
          "lesson_code": "11.1"
        },
        {
          "id": "cap-12-sub-006",
          "title": "a) Viteza de reacție",
          "code": "11.1",
          "status": "disponibil",
          "lesson_code": "11.1"
        },
        {
          "id": "cap-12-sub-007",
          "title": "b) Viteza de execuție",
          "code": "11.1",
          "status": "disponibil",
          "lesson_code": "11.1"
        },
        {
          "id": "cap-12-sub-008",
          "title": "c) Viteza de repetiție(frecvența mișcărilor)",
          "code": "11.1",
          "status": "disponibil",
          "lesson_code": "11.1"
        },
        {
          "id": "cap-12-sub-009",
          "title": "d) Viteza de deplasare",
          "code": "11.1",
          "status": "disponibil",
          "lesson_code": "11.1"
        },
        {
          "id": "cap-12-sub-010",
          "title": "e) Viteza de accelerare",
          "code": "11.1",
          "status": "disponibil",
          "lesson_code": "11.1"
        },
        {
          "id": "cap-12-sub-011",
          "title": "f) Viteza in regimul altor calități motrice",
          "code": "11.1",
          "status": "disponibil",
          "lesson_code": "11.1"
        },
        {
          "id": "cap-12-sub-012",
          "title": "Factori ce condiționează viteza",
          "code": "11.1",
          "status": "disponibil",
          "lesson_code": "11.1"
        },
        {
          "id": "cap-12-sub-013",
          "title": "Factorul nervos",
          "code": "11.1",
          "status": "disponibil",
          "lesson_code": "11.1"
        },
        {
          "id": "cap-12-sub-014",
          "title": "Factorul muscular",
          "code": "11.1",
          "status": "disponibil",
          "lesson_code": "11.1"
        },
        {
          "id": "cap-12-sub-015",
          "title": "Factor osos",
          "code": "11.1",
          "status": "disponibil",
          "lesson_code": "11.1"
        },
        {
          "id": "cap-12-sub-016",
          "title": "Factorul psihic",
          "code": "11.1",
          "status": "disponibil",
          "lesson_code": "11.1"
        },
        {
          "id": "cap-12-sub-017",
          "title": "Factorul motric",
          "code": "11.1",
          "status": "disponibil",
          "lesson_code": "11.1"
        },
        {
          "id": "cap-12-sub-018",
          "title": "Procedee metodice de dezvoltare – educare a vitezei",
          "code": "11.1",
          "status": "disponibil",
          "lesson_code": "11.1"
        },
        {
          "id": "cap-12-sub-019",
          "title": "EXEMPLE DE EXERCIȚII SI PROCEDEUL METODIC APLICAT IN DEZV V.",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-12-sub-020",
          "title": "Cerințe în instruire",
          "code": "11.1",
          "status": "disponibil",
          "lesson_code": "11.1"
        },
        {
          "id": "cap-12-sub-021",
          "title": "11.2. CAPACITĂȚILE COORDINATIVE (ÎNDEMÂNAREA)",
          "code": "11.2",
          "status": "disponibil",
          "lesson_code": "11.2"
        },
        {
          "id": "cap-12-sub-022",
          "title": "Definiție",
          "code": "11.2",
          "status": "disponibil",
          "lesson_code": "11.2"
        },
        {
          "id": "cap-12-sub-023",
          "title": "elemente componente",
          "code": "11.2",
          "status": "disponibil",
          "lesson_code": "11.2"
        },
        {
          "id": "cap-12-sub-024",
          "title": "Forme de manifestare a capacităților coordinative",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-12-sub-025",
          "title": "Factorii de condiționare a capacităților coordinaative",
          "code": "11.2",
          "status": "disponibil",
          "lesson_code": "11.2"
        },
        {
          "id": "cap-12-sub-026",
          "title": "Procedee metodice de dezvoltare-educare a indemanarii",
          "code": "11.2",
          "status": "disponibil",
          "lesson_code": "11.2"
        },
        {
          "id": "cap-12-sub-027",
          "title": "EXEMPLE DE EXERCIȚII SI PROCEDEUL METODIC APLICAT IN DEZV. INDEMANARII",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-12-sub-028",
          "title": "Cerințe în instruire",
          "code": "11.2",
          "status": "disponibil",
          "lesson_code": "11.2"
        },
        {
          "id": "cap-12-sub-029",
          "title": "11.3 FORȚA",
          "code": "11.3",
          "status": "disponibil",
          "lesson_code": "11.3"
        },
        {
          "id": "cap-12-sub-030",
          "title": "Definiție",
          "code": "11.3",
          "status": "disponibil",
          "lesson_code": "11.3"
        },
        {
          "id": "cap-12-sub-031",
          "title": "FORMELE DE MANIFESTARE ALE FORȚEI",
          "code": "11.3",
          "status": "disponibil",
          "lesson_code": "11.3"
        },
        {
          "id": "cap-12-sub-032",
          "title": "FACTORI CE CONDIȚIONEAZĂ FORȚA",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-12-sub-033",
          "title": "PROCEDEE METODICE DE DEZVOLTARE- EDUCARE A FORTEI",
          "code": "11.3",
          "status": "disponibil",
          "lesson_code": "11.3"
        },
        {
          "id": "cap-12-sub-034",
          "title": "1. Procedeul „ cu greutăți” ( inclusiv propriul corp)",
          "code": "11.3",
          "status": "disponibil",
          "lesson_code": "11.3"
        },
        {
          "id": "cap-12-sub-035",
          "title": "2. Procedeul în circuit",
          "code": "11.3",
          "status": "disponibil",
          "lesson_code": "11.3"
        },
        {
          "id": "cap-12-sub-036",
          "title": "3. Procedeul izometriei",
          "code": "11.3",
          "status": "disponibil",
          "lesson_code": "11.3"
        },
        {
          "id": "cap-12-sub-037",
          "title": "4. Procedeul Power – Trening",
          "code": "11.3",
          "status": "disponibil",
          "lesson_code": "11.3"
        },
        {
          "id": "cap-12-sub-038",
          "title": "5. Procedeul contracțiilor musculare izotonice intense și rapide",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-12-sub-039",
          "title": "6. Procedeul eforturilor repetate până la refuz",
          "code": "11.3",
          "status": "disponibil",
          "lesson_code": "11.3"
        },
        {
          "id": "cap-12-sub-040",
          "title": "EXEMPLE DE EXERCIȚII SI PROCEDEUL METODIC APLICAT IN DEZV. F.",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-12-sub-041",
          "title": "Cerințe în instruire",
          "code": "11.3",
          "status": "disponibil",
          "lesson_code": "11.3"
        },
        {
          "id": "cap-12-sub-042",
          "title": "11.4 REZISTENȚA",
          "code": "11.4",
          "status": "disponibil",
          "lesson_code": "11.4"
        },
        {
          "id": "cap-12-sub-043",
          "title": "Definiție",
          "code": "11.4",
          "status": "disponibil",
          "lesson_code": "11.4"
        },
        {
          "id": "cap-12-sub-044",
          "title": "Forme de manifestare",
          "code": "11.4",
          "status": "disponibil",
          "lesson_code": "11.4"
        },
        {
          "id": "cap-12-sub-045",
          "title": "Factorii de condiționare ai rezistenței (A.Dragnea)",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-12-sub-046",
          "title": "Procedee metodice de dezvoltare- educare a rezistentei",
          "code": "11.4",
          "status": "disponibil",
          "lesson_code": "11.4"
        },
        {
          "id": "cap-12-sub-047",
          "title": "Cerințe în instruire",
          "code": "11.4",
          "status": "disponibil",
          "lesson_code": "11.4"
        },
        {
          "id": "cap-12-sub-048",
          "title": "Cerinte ce trebuie avute in vedere când prin jocul sportiv se urmărește educarea rezistenței",
          "code": "11.4",
          "status": "disponibil",
          "lesson_code": "11.4"
        },
        {
          "id": "cap-12-sub-049",
          "title": "Principii",
          "code": "11.4",
          "status": "disponibil",
          "lesson_code": "11.4"
        },
        {
          "id": "cap-12-sub-050",
          "title": "Rolul respirației în educarea rezistenței",
          "code": "11.4",
          "status": "disponibil",
          "lesson_code": "11.4"
        },
        {
          "id": "cap-12-sub-051",
          "title": "11.5. SUPLEȚEA",
          "code": "11.5",
          "status": "disponibil",
          "lesson_code": "11.5"
        },
        {
          "id": "cap-12-sub-052",
          "title": "DEFINIȚIE",
          "code": "11.5",
          "status": "disponibil",
          "lesson_code": "11.5"
        },
        {
          "id": "cap-12-sub-053",
          "title": "Formele de manifestare ale supleței",
          "code": "11.5",
          "status": "disponibil",
          "lesson_code": "11.5"
        },
        {
          "id": "cap-12-sub-054",
          "title": "Factori de condiționare ai supleței",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-12-sub-055",
          "title": "Metodica dezvoltării supleței in educatie fizica",
          "code": "11.5",
          "status": "disponibil",
          "lesson_code": "11.5"
        },
        {
          "id": "cap-12-sub-056",
          "title": "Metode, procedee metodice și mijloace pentru dezvoltarea supleței",
          "code": "11.5",
          "status": "disponibil",
          "lesson_code": "11.5"
        },
        {
          "id": "cap-12-sub-057",
          "title": "Cerințe in instruire",
          "code": "11.5",
          "status": "disponibil",
          "lesson_code": "11.5"
        }
      ]
    },
    {
      "id": "cap-13",
      "title": "12. EXERCIȚIUL FIZIC ȘI CELELALTE MIJLOACE ALE EDUCAȚIEI FIZICE ȘCOLARE",
      "items": [
        {
          "id": "cap-13-sub-001",
          "title": "I. Mijloace specifice",
          "code": "12",
          "status": "disponibil",
          "lesson_code": "12"
        },
        {
          "id": "cap-13-sub-002",
          "title": "A) exercițiul fizic-mijloc specific",
          "code": "12",
          "status": "disponibil",
          "lesson_code": "12"
        },
        {
          "id": "cap-13-sub-003",
          "title": "DEFINITIE",
          "code": "12",
          "status": "disponibil",
          "lesson_code": "12"
        },
        {
          "id": "cap-13-sub-004",
          "title": "CONTINUTUL EXERCIȚIULUI FIZIC",
          "code": "12",
          "status": "disponibil",
          "lesson_code": "12"
        },
        {
          "id": "cap-13-sub-005",
          "title": "Esența conținutului fizic",
          "code": "12",
          "status": "disponibil",
          "lesson_code": "12"
        },
        {
          "id": "cap-13-sub-006",
          "title": "Forma exercițiului fizic",
          "code": "12",
          "status": "disponibil",
          "lesson_code": "12"
        },
        {
          "id": "cap-13-sub-007",
          "title": "Factori Pentru aprecierea formei exercițiului fizic",
          "code": "12",
          "status": "disponibil",
          "lesson_code": "12"
        },
        {
          "id": "cap-13-sub-008",
          "title": "Relația între conținutul și forma exercițiului fizic",
          "code": "12",
          "status": "disponibil",
          "lesson_code": "12"
        },
        {
          "id": "cap-13-sub-009",
          "title": "CLASIFICAREA EXERCITIILOR FIZICE",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-13-sub-010",
          "title": "B) Aparatura de specialitate",
          "code": "12",
          "status": "disponibil",
          "lesson_code": "12"
        },
        {
          "id": "cap-13-sub-011",
          "title": "c) Mijloacele si măsurile de refacere a capacității de efort a subiecților",
          "code": "12",
          "status": "disponibil",
          "lesson_code": "12"
        },
        {
          "id": "cap-13-sub-012",
          "title": "II. Mijloace nespecifice",
          "code": "12",
          "status": "disponibil",
          "lesson_code": "12"
        },
        {
          "id": "cap-13-sub-013",
          "title": "Conditii igienice",
          "code": "12",
          "status": "disponibil",
          "lesson_code": "12"
        },
        {
          "id": "cap-13-sub-014",
          "title": "Factori naturali de calire",
          "code": "12",
          "status": "disponibil",
          "lesson_code": "12"
        },
        {
          "id": "cap-13-sub-015",
          "title": "Mijloace nespecifice din domeniul audio-vizual si informatiei",
          "code": "12",
          "status": "disponibil",
          "lesson_code": "12"
        },
        {
          "id": "cap-13-sub-016",
          "title": "Mijloace nespecifice din domeniul medical",
          "code": "12",
          "status": "disponibil",
          "lesson_code": "12"
        },
        {
          "id": "cap-13-sub-017",
          "title": "Mijloace nespecifice imprumutate din alte laturi ale educatiei generale",
          "code": "12",
          "status": "disponibil",
          "lesson_code": "12"
        }
      ]
    },
    {
      "id": "cap-14",
      "title": "13. EFORTUL ÎN LECȚIA DE EDUCAȚIE FIZICĂ",
      "items": [
        {
          "id": "cap-14-sub-001",
          "title": "1. Parametrii efortului",
          "code": "13.1",
          "status": "disponibil",
          "lesson_code": "13.1"
        },
        {
          "id": "cap-14-sub-002",
          "title": "2. Dinamica efortului în lecția de educație fizică",
          "code": "13.1",
          "status": "disponibil",
          "lesson_code": "13.1"
        },
        {
          "id": "cap-14-sub-003",
          "title": "3. Dirijarea efortului în lecția de educație fizică",
          "code": "13.1",
          "status": "disponibil",
          "lesson_code": "13.1"
        },
        {
          "id": "cap-14-sub-004",
          "title": "Modalitățile principale de dirijare a efortului în lecție",
          "code": "13.1",
          "status": "disponibil",
          "lesson_code": "13.1"
        },
        {
          "id": "cap-14-sub-005",
          "title": "4. Reglarea efortului în lecția de educație fizică",
          "code": "13.1",
          "status": "disponibil",
          "lesson_code": "13.1"
        },
        {
          "id": "cap-14-sub-006",
          "title": "5. Densitatea in lectia de educatie fizica",
          "code": "13.2",
          "status": "disponibil",
          "lesson_code": "13.2"
        },
        {
          "id": "cap-14-sub-007",
          "title": "Tipuri (forme)de densitate și criteriile corespunzătoare",
          "code": "13.2",
          "status": "disponibil",
          "lesson_code": "13.2"
        },
        {
          "id": "cap-14-sub-008",
          "title": "Cauzele care duc la o slaba densitate sunt",
          "code": "13.2",
          "status": "disponibil",
          "lesson_code": "13.2"
        },
        {
          "id": "cap-14-sub-009",
          "title": "Masuri pentru imbunatatirea densitatii",
          "code": "13.2",
          "status": "disponibil",
          "lesson_code": "13.2"
        },
        {
          "id": "cap-14-sub-010",
          "title": "6. Oboseala",
          "code": "13.2",
          "status": "disponibil",
          "lesson_code": "13.2"
        },
        {
          "id": "cap-14-sub-011",
          "title": "7. Odihna",
          "code": "13.2",
          "status": "disponibil",
          "lesson_code": "13.2"
        }
      ]
    },
    {
      "id": "cap-15",
      "title": "14. STATUTUL ȘI ROLUL PROFESORULUI DE EDUCAȚIE FIZICĂ ȘI SPORT",
      "items": [
        {
          "id": "cap-15-sub-001",
          "title": "Statutul",
          "code": "14",
          "status": "disponibil",
          "lesson_code": "14"
        },
        {
          "id": "cap-15-sub-002",
          "title": "Rolul",
          "code": "14",
          "status": "disponibil",
          "lesson_code": "14"
        },
        {
          "id": "cap-15-sub-003",
          "title": "14.1 Competența profesională a profesorului de educație fizică",
          "code": "14",
          "status": "disponibil",
          "lesson_code": "14"
        },
        {
          "id": "cap-15-sub-004",
          "title": "14.2. Aptitudinea pedagogică",
          "code": "14",
          "status": "disponibil",
          "lesson_code": "14"
        },
        {
          "id": "cap-15-sub-005",
          "title": "Aptitudini ale profesiei de cadru didactic- aptitudini transpuse pe specialitatea activităților corporale",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-15-sub-006",
          "title": "14.3. Autonomia și creativitatea profesională",
          "code": "14",
          "status": "disponibil",
          "lesson_code": "14"
        },
        {
          "id": "cap-15-sub-007",
          "title": "14.3.1. Autonomia profesională",
          "code": "14",
          "status": "disponibil",
          "lesson_code": "14"
        },
        {
          "id": "cap-15-sub-008",
          "title": "14.3.2. Creativitatea profesională",
          "code": "14",
          "status": "disponibil",
          "lesson_code": "14"
        }
      ]
    },
    {
      "id": "cap-16",
      "title": "15. LECȚIA DE EDUCAȚIE FIZICĂ – ASPECTE TEORETICE",
      "items": [
        {
          "id": "cap-16-sub-001",
          "title": "Caracteristicile lectiei de educatie fizica",
          "code": "15",
          "status": "disponibil",
          "lesson_code": "15"
        },
        {
          "id": "cap-16-sub-002",
          "title": "Cerintele didactice generale a lectiei de educatie fizica",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-16-sub-003",
          "title": "CONȚINUTUL LECȚIEI DE EDUCAȚIE FIZICĂ",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-16-sub-004",
          "title": "I. TIPOLOGIE(clasificarea LECTIIIILOR DE EFS)",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-16-sub-005",
          "title": "II. STRUCTURA LECTIEI DE EDUCATIE FIZICA",
          "code": "15",
          "status": "disponibil",
          "lesson_code": "15"
        },
        {
          "id": "cap-16-sub-006",
          "title": "VERIGILE, OBIECTIVELE CONȚINUTUL ELEMENTELOR DE STRUCTURĂ ALE LECȚIEI DE EDUCAȚIE FIZICĂ si formatiile de lucru",
          "code": "15",
          "status": "disponibil",
          "lesson_code": "15"
        },
        {
          "id": "cap-16-sub-007",
          "title": "1. Organizarea colectivului de elevi 1-5 min",
          "code": "15",
          "status": "disponibil",
          "lesson_code": "15"
        },
        {
          "id": "cap-16-sub-008",
          "title": "2. Pregătirea organismului pentru efort 4-7 min",
          "code": "15",
          "status": "disponibil",
          "lesson_code": "15"
        },
        {
          "id": "cap-16-sub-009",
          "title": "3. Influențarea selectivă a aparatului locomotor 8-10 min",
          "code": "15",
          "status": "disponibil",
          "lesson_code": "15"
        },
        {
          "id": "cap-16-sub-010",
          "title": "4. Dezvoltarea calităților motrice viteza sau îndemânarea 7-10 min",
          "code": "15",
          "status": "disponibil",
          "lesson_code": "15"
        },
        {
          "id": "cap-16-sub-011",
          "title": "5. Însușirea, consolidarea, perfecționarea sau verificarea deprinderilor și-sau priceperilor motrice 10-20 min",
          "code": "15",
          "status": "disponibil",
          "lesson_code": "15"
        },
        {
          "id": "cap-16-sub-012",
          "title": "6. Dezvoltarea calităților motrice forța sau rezistența 5-10 min",
          "code": "15",
          "status": "disponibil",
          "lesson_code": "15"
        },
        {
          "id": "cap-16-sub-013",
          "title": "7. Revenirea organismului după efort 3-4 min",
          "code": "15",
          "status": "disponibil",
          "lesson_code": "15"
        },
        {
          "id": "cap-16-sub-014",
          "title": "8. Aprecieri și recomandări 1-2 min",
          "code": "15",
          "status": "disponibil",
          "lesson_code": "15"
        },
        {
          "id": "cap-16-sub-015",
          "title": "Reusita lectiei de efs",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-16-sub-016",
          "title": "ORGANIZAREA ACTIVITĂȚII ÎN LECȚIA DE EDUCAȚIE FIZICĂ",
          "code": "15",
          "status": "disponibil",
          "lesson_code": "15"
        },
        {
          "id": "cap-16-sub-017",
          "title": "1. METODELE ȘI PROCEDEELE DE ORGANIZARE",
          "code": "15",
          "status": "disponibil",
          "lesson_code": "15"
        },
        {
          "id": "cap-16-sub-018",
          "title": "1. organizare materială",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-16-sub-019",
          "title": "2. organizarea colectivului de elevi",
          "code": "15",
          "status": "disponibil",
          "lesson_code": "15"
        },
        {
          "id": "cap-16-sub-020",
          "title": "3. organizarea exersării",
          "code": "15",
          "status": "disponibil",
          "lesson_code": "15"
        },
        {
          "id": "cap-16-sub-021",
          "title": "Metoda frontală",
          "code": "15",
          "status": "disponibil",
          "lesson_code": "15"
        },
        {
          "id": "cap-16-sub-022",
          "title": "Metoda lucrului pe grupe",
          "code": "15",
          "status": "disponibil",
          "lesson_code": "15"
        },
        {
          "id": "cap-16-sub-023",
          "title": "Metoda lucrului la stații pe bandă rulantă",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-16-sub-024",
          "title": "Metoda lucrului în circuit",
          "code": "15",
          "status": "disponibil",
          "lesson_code": "15"
        },
        {
          "id": "cap-16-sub-025",
          "title": "Procedeul individual",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-16-sub-026",
          "title": "2. CONDUCEREA CLASEI",
          "code": "15",
          "status": "disponibil",
          "lesson_code": "15"
        },
        {
          "id": "cap-16-sub-027",
          "title": "PLASAMENTUL PROFESORULUI",
          "code": "15",
          "status": "disponibil",
          "lesson_code": "15"
        },
        {
          "id": "cap-16-sub-028",
          "title": "REZOLVAREA SITUAȚIILOR DE INDISCIPLINĂ",
          "code": "15",
          "status": "disponibil",
          "lesson_code": "15"
        },
        {
          "id": "cap-16-sub-029",
          "title": "3. MOTIVAREA ELEVILOR PENTRU PARTICIPAREA LA LECȚII",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-16-sub-030",
          "title": "4. PARTICULARITĂȚI ALE LECȚIEI DE EDUCAȚIE FIZICA",
          "code": "15",
          "status": "disponibil",
          "lesson_code": "15"
        },
        {
          "id": "cap-16-sub-031",
          "title": "1. Particularități ale lecției de educație fizică în învățământul primar",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-16-sub-032",
          "title": "2. Particularitățile lecției de educație fizică în învățământul gimnazial",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-16-sub-033",
          "title": "3. Particularitățile lecției de educație fizică în învățământul liceal",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-16-sub-034",
          "title": "4. Particularitățile ale lecției desfășurate în AER LIBER pe timp friguros( sezon rece)",
          "code": "15",
          "status": "disponibil",
          "lesson_code": "15"
        },
        {
          "id": "cap-16-sub-035",
          "title": "5. Particularitățile ale lecției desfășurată în spații improvizate din INTERIOR, pe timp friguros( sezon rece)",
          "code": "15",
          "status": "disponibil",
          "lesson_code": "15"
        }
      ]
    },
    {
      "id": "cap-17",
      "title": "16. PRINCIPIILE DIDACTICE (DE INSTRUIRE)",
      "items": [
        {
          "id": "cap-17-sub-001",
          "title": "1. PRINCIPIUL INTUIȚIEI",
          "code": "16",
          "status": "disponibil",
          "lesson_code": "16"
        },
        {
          "id": "cap-17-sub-002",
          "title": "2. PRINCIPIUL PARTICIPĂRII ACTIVE ȘI CONȘTIENTE",
          "code": "16",
          "status": "disponibil",
          "lesson_code": "16"
        },
        {
          "id": "cap-17-sub-003",
          "title": "3. PRINCIPIUL ACCESIBILITĂȚII",
          "code": "16",
          "status": "disponibil",
          "lesson_code": "16"
        },
        {
          "id": "cap-17-sub-004",
          "title": "4. PRINCIPIUL SISTEMATIZĂRII ȘI CONTINUITĂȚII",
          "code": "16",
          "status": "disponibil",
          "lesson_code": "16"
        },
        {
          "id": "cap-17-sub-005",
          "title": "5. PRINCIPIUL ÎNSUȘIRII TEMEINICE",
          "code": "16",
          "status": "disponibil",
          "lesson_code": "16"
        },
        {
          "id": "cap-17-sub-006",
          "title": "6. Principiul legării instruirii de cerințele activității practice (MODELARII)",
          "code": "16",
          "status": "disponibil",
          "lesson_code": "16"
        }
      ]
    },
    {
      "id": "cap-18",
      "title": "17. METODELE DE ÎNVĂȚĂMÂNT",
      "items": [
        {
          "id": "cap-18-sub-001",
          "title": "Conceptul de metodă de învățământ",
          "code": "17",
          "status": "disponibil",
          "lesson_code": "17"
        },
        {
          "id": "cap-18-sub-002",
          "title": "1. Metode de instruire propriu-zisă",
          "code": "17",
          "status": "disponibil",
          "lesson_code": "17"
        },
        {
          "id": "cap-18-sub-003",
          "title": "1.1. Metode verbale",
          "code": "17",
          "status": "disponibil",
          "lesson_code": "17"
        },
        {
          "id": "cap-18-sub-004",
          "title": "a) Expunerea verbală",
          "code": "17",
          "status": "disponibil",
          "lesson_code": "17"
        },
        {
          "id": "cap-18-sub-005",
          "title": "b) Conversația",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-18-sub-006",
          "title": "c) Studiul individual",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-18-sub-007",
          "title": "d) Brain storming-ul",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-18-sub-008",
          "title": "1.2. Metodele intuitive",
          "code": "17",
          "status": "disponibil",
          "lesson_code": "17"
        },
        {
          "id": "cap-18-sub-009",
          "title": "a) Demonstrația",
          "code": "17",
          "status": "disponibil",
          "lesson_code": "17"
        },
        {
          "id": "cap-18-sub-010",
          "title": "b) Folosirea unor materiale iconografice",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-18-sub-011",
          "title": "c) Observarea execuției altor subiecți",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-18-sub-012",
          "title": "1.3. Metodele practice",
          "code": "17",
          "status": "disponibil",
          "lesson_code": "17"
        },
        {
          "id": "cap-18-sub-013",
          "title": "1.3.1. Exersarea",
          "code": "17",
          "status": "disponibil",
          "lesson_code": "17"
        },
        {
          "id": "cap-18-sub-014",
          "title": "Procedee metodice de dezvoltare – educare A VITEZEI",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-18-sub-015",
          "title": "Procedee metodice de dezvoltare-educare a indemanarii",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-18-sub-016",
          "title": "PROCEDEE METODICE DE DEZVOLTARE- EDUCARE A FORTEI",
          "code": "17",
          "status": "disponibil",
          "lesson_code": "17"
        },
        {
          "id": "cap-18-sub-017",
          "title": "1. Procedeul „ cu greutăți” ( inclusiv propriul corp)",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-18-sub-018",
          "title": "2. Procedeul în circuit",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-18-sub-019",
          "title": "3. Procedeul izometriei",
          "code": "17",
          "status": "disponibil",
          "lesson_code": "17"
        },
        {
          "id": "cap-18-sub-020",
          "title": "4. Procedeul Power – Trening",
          "code": "17",
          "status": "disponibil",
          "lesson_code": "17"
        },
        {
          "id": "cap-18-sub-021",
          "title": "5. Procedeul contracțiilor musculare izotonice intense și rapide",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-18-sub-022",
          "title": "6. Procedeul eforturilor repetate până la refuz",
          "code": "17",
          "status": "disponibil",
          "lesson_code": "17"
        },
        {
          "id": "cap-18-sub-023",
          "title": "Procedee metodice de dezvoltare- educare a rezistentei",
          "code": "17",
          "status": "disponibil",
          "lesson_code": "17"
        }
      ]
    },
    {
      "id": "cap-19",
      "title": "18. PROIECTAREA ACTIVITĂȚII DIDACTICE LA DISCIPLINA EDUCAȚIE FIZICĂ",
      "items": [
        {
          "id": "cap-19-sub-001",
          "title": "18.1. PROIECTAREA DIDACTICĂ",
          "code": "18",
          "status": "disponibil",
          "lesson_code": "18"
        },
        {
          "id": "cap-19-sub-002",
          "title": "ETAPELE PROIECTĂRII DIDACTICE",
          "code": "18",
          "status": "disponibil",
          "lesson_code": "18"
        },
        {
          "id": "cap-19-sub-003",
          "title": "cerinte pt planificarea activitatii didactice",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-19-sub-004",
          "title": "18.1.2 Planul tematic anual (EȘALONAREA ANUALĂ a unitatii de invatare)",
          "code": "18",
          "status": "disponibil",
          "lesson_code": "18"
        },
        {
          "id": "cap-19-sub-005",
          "title": "Etape și cerințe pentru realizarea eșalonării anuale a unităților de învățare",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-19-sub-006",
          "title": "Teme abordate intr-o lectie",
          "code": "18",
          "status": "disponibil",
          "lesson_code": "18"
        },
        {
          "id": "cap-19-sub-007",
          "title": "18.1.3 Planul calendaristic semestrial",
          "code": "18",
          "status": "disponibil",
          "lesson_code": "18"
        },
        {
          "id": "cap-19-sub-008",
          "title": "18.1.4 UNITATEA DE ÎNVĂȚARE",
          "code": "18",
          "status": "disponibil",
          "lesson_code": "18"
        },
        {
          "id": "cap-19-sub-009",
          "title": "18.1.5 PROIECTUL DIDACTIC",
          "code": "18",
          "status": "disponibil",
          "lesson_code": "18"
        },
        {
          "id": "cap-19-sub-010",
          "title": "Algoritmul procedural pentru proiectarea lecției pe baza unor întrebări(dupa Jinga I.)",
          "code": "18",
          "status": "disponibil",
          "lesson_code": "18"
        },
        {
          "id": "cap-19-sub-011",
          "title": "ETAPA I - CE VOI FACE ?",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-19-sub-012",
          "title": "ETAPA A II-A - CU CE VOI FACE ?",
          "code": "18",
          "status": "disponibil",
          "lesson_code": "18"
        },
        {
          "id": "cap-19-sub-013",
          "title": "ETAPA A III-A - CUM VOI FACE ?",
          "code": "18",
          "status": "disponibil",
          "lesson_code": "18"
        },
        {
          "id": "cap-19-sub-014",
          "title": "ETAPA A IV-A- CUM VOI ȘTI DACĂ CEEA CE TREBUIA FĂCUT A FOST REALIZAT ?",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-19-sub-015",
          "title": "Acțiunea \"operația\" I.",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-19-sub-016",
          "title": "REGULI PENTRU FORMULAREA OBIECTIVELOR OPERAȚIONALE",
          "code": "18",
          "status": "disponibil",
          "lesson_code": "18"
        },
        {
          "id": "cap-19-sub-017",
          "title": "Acțiunea \"operația\" a II-a",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-19-sub-018",
          "title": "Acțiunea\"operați\" a III-a",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        }
      ]
    },
    {
      "id": "cap-20",
      "title": "19. EVIDENȚA ÎN DOMENIUL EDUCAȚIEI FIZICE ȘCOLARE",
      "items": [
        {
          "id": "cap-20-sub-001",
          "title": "Tipuri (forme)de evidență",
          "code": "19",
          "status": "disponibil",
          "lesson_code": "19"
        },
        {
          "id": "cap-20-sub-002",
          "title": "Documente de evidență",
          "code": "19",
          "status": "disponibil",
          "lesson_code": "19"
        }
      ]
    },
    {
      "id": "cap-21",
      "title": "20. EVALUAREA LA DISCIPLINA EDUCAȚIE FIZICĂ",
      "items": [
        {
          "id": "cap-21-sub-001",
          "title": "funcțiile evaluării",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-21-sub-002",
          "title": "Tipologia evaluării se poate analiza după mai multe criterii",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-21-sub-003",
          "title": "Conținutul evaluării",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-21-sub-004",
          "title": "Functiile notarii",
          "code": "20",
          "status": "disponibil",
          "lesson_code": "20"
        },
        {
          "id": "cap-21-sub-005",
          "title": "1. Criteriile de evaluare",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-21-sub-006",
          "title": "Metode de evaluare",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-21-sub-007",
          "title": "A. Metode de verificare",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-21-sub-008",
          "title": "b. Metode de apreciere și notare sau acordare de calificative",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-21-sub-009",
          "title": "SISTEMUL NATIONAL DE EVALUARE",
          "code": "20",
          "status": "disponibil",
          "lesson_code": "20"
        },
        {
          "id": "cap-21-sub-010",
          "title": "Metodologia de aplicare a SISTEMULui NATIONAL DE EVALUARE",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-21-sub-011",
          "title": "Modalități de aplicare a sistemului de evaluare",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-21-sub-012",
          "title": "Calitatea motrică – forța",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-21-sub-013",
          "title": "Calitatea motrică – viteza",
          "code": "20",
          "status": "disponibil",
          "lesson_code": "20"
        },
        {
          "id": "cap-21-sub-014",
          "title": "La gimnastică",
          "code": "20",
          "status": "disponibil",
          "lesson_code": "20"
        },
        {
          "id": "cap-21-sub-015",
          "title": "La gimnastică acrobatică notarea se face astfel",
          "code": "20",
          "status": "disponibil",
          "lesson_code": "20"
        },
        {
          "id": "cap-21-sub-016",
          "title": "La jocurile sportive",
          "code": "20",
          "status": "disponibil",
          "lesson_code": "20"
        },
        {
          "id": "cap-21-sub-017",
          "title": "Notarea elevilor se realizează astfel",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-21-sub-018",
          "title": "DESCRIEREA PROBELOR ce se vor evalua",
          "code": "20",
          "status": "disponibil",
          "lesson_code": "20"
        },
        {
          "id": "cap-21-sub-019",
          "title": "Factorii perturbatori ai aprecierilor (NOTARILOR)",
          "code": "20",
          "status": "disponibil",
          "lesson_code": "20"
        }
      ]
    },
    {
      "id": "cap-22",
      "title": "21. COMPONENTELE CURRICULUMU-LUI NAȚIONAL",
      "items": [
        {
          "id": "cap-22-sub-001",
          "title": "Conceptul de curriculum",
          "code": null,
          "status": "disponibil",
          "lesson_code": "21"
        },
        {
          "id": "cap-22-sub-002",
          "title": "Componentele Curriculum-ul Național",
          "code": null,
          "status": "disponibil",
          "lesson_code": "21"
        },
        {
          "id": "cap-22-sub-003",
          "title": "concept",
          "code": null,
          "status": "disponibil",
          "lesson_code": "21"
        },
        {
          "id": "cap-22-sub-004",
          "title": "TIPURI DE CURRICULUM",
          "code": null,
          "status": "disponibil",
          "lesson_code": "21"
        },
        {
          "id": "cap-22-sub-005",
          "title": "DOCUMENTE CURRICULARE",
          "code": null,
          "status": "disponibil",
          "lesson_code": "21"
        },
        {
          "id": "cap-22-sub-006",
          "title": "PLANURI – CADRU DE ÎNVĂȚĂMÂNT",
          "code": null,
          "status": "disponibil",
          "lesson_code": "21"
        },
        {
          "id": "cap-22-sub-007",
          "title": "ARIA CURRICULARĂ",
          "code": null,
          "status": "disponibil",
          "lesson_code": "21"
        },
        {
          "id": "cap-22-sub-008",
          "title": "TRUNCHI COMUN",
          "code": null,
          "status": "disponibil",
          "lesson_code": "21"
        },
        {
          "id": "cap-22-sub-009",
          "title": "CICLURILE CURRICULARE",
          "code": null,
          "status": "disponibil",
          "lesson_code": "21"
        },
        {
          "id": "cap-22-sub-010",
          "title": "PROGRAMA ȘCOLARĂ",
          "code": null,
          "status": "disponibil",
          "lesson_code": "21"
        },
        {
          "id": "cap-22-sub-011",
          "title": "CARACTERISITICI",
          "code": null,
          "status": "disponibil",
          "lesson_code": "21"
        },
        {
          "id": "cap-22-sub-012",
          "title": "Eficiența procesului de predare-învățare în educație fizică este condiționată de",
          "code": null,
          "status": "disponibil",
          "lesson_code": "21"
        },
        {
          "id": "cap-22-sub-013",
          "title": "STRUCTURA PROGRAMEI ȘCOLARE",
          "code": null,
          "status": "disponibil",
          "lesson_code": "21"
        },
        {
          "id": "cap-22-sub-014",
          "title": "a. Obiective de referință (specifice)",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-22-sub-015",
          "title": "b. Activitățile de învățare",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-22-sub-016",
          "title": "c. Conținuturile instruirii",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-22-sub-017",
          "title": "d. Standardele curriculare de performanță",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-22-sub-018",
          "title": "CONTINUTUL PROGRAMEI ȘCOLARE",
          "code": null,
          "status": "disponibil",
          "lesson_code": "21"
        },
        {
          "id": "cap-22-sub-019",
          "title": "I. Finalitățile educaționale în ÎNVĂȚĂMÂNTUL PRIMAR",
          "code": null,
          "status": "disponibil",
          "lesson_code": "22"
        },
        {
          "id": "cap-22-sub-020",
          "title": "Cicluri curriculare",
          "code": null,
          "status": "disponibil",
          "lesson_code": "22"
        },
        {
          "id": "cap-22-sub-021",
          "title": "Obiectivele cadru",
          "code": null,
          "status": "disponibil",
          "lesson_code": "22"
        },
        {
          "id": "cap-22-sub-022",
          "title": "Obiective de referință sunt specifice fiecărei clase",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-22-sub-023",
          "title": "II. CONȚINUTUL PROGRAMEI",
          "code": null,
          "status": "disponibil",
          "lesson_code": "22"
        },
        {
          "id": "cap-22-sub-024",
          "title": "III. FORMELE DE ORGANIZARE A ACTIVITĂȚII DE E.F. ÎN CICLUL PRIMAR",
          "code": null,
          "status": "disponibil",
          "lesson_code": "22"
        },
        {
          "id": "cap-22-sub-025",
          "title": "STANDARDE CURRICULARE DE PERFORMANȚĂ pentru învățământul primar",
          "code": null,
          "status": "disponibil",
          "lesson_code": "22"
        },
        {
          "id": "cap-22-sub-026",
          "title": "I. STRUCTURA CURRICULUMULUI ÎN ÎNVĂȚĂMÂNTUL GIMNAZIAL",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-22-sub-027",
          "title": "II. FINALITĂȚILE ÎNVĂȚĂMÂNTULUI GIMNAZIAL",
          "code": null,
          "status": "disponibil",
          "lesson_code": "22"
        },
        {
          "id": "cap-22-sub-028",
          "title": "Obiective cadru",
          "code": null,
          "status": "disponibil",
          "lesson_code": "22"
        },
        {
          "id": "cap-22-sub-029",
          "title": "Obiective de referință (specifice)",
          "code": null,
          "status": "disponibil",
          "lesson_code": "22"
        },
        {
          "id": "cap-22-sub-030",
          "title": "III. CONȚINUTURILE INSTRUIRII",
          "code": null,
          "status": "disponibil",
          "lesson_code": "22"
        },
        {
          "id": "cap-22-sub-031",
          "title": "IV. Standardele curriculare de performanță",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-22-sub-032",
          "title": "V. FORME DE ORGANIZARE ALE ACTIVITĂȚII",
          "code": null,
          "status": "disponibil",
          "lesson_code": "22"
        },
        {
          "id": "cap-22-sub-033",
          "title": "I. STRUCTURA CURRICULUMULUI ÎN ÎNVĂȚĂMÂNTUL LICEAL",
          "code": null,
          "status": "disponibil",
          "lesson_code": "22"
        },
        {
          "id": "cap-22-sub-034",
          "title": "TIPURI DE C.D.S.",
          "code": null,
          "status": "disponibil",
          "lesson_code": "22"
        },
        {
          "id": "cap-22-sub-035",
          "title": "OPȚIONALUL DE APROFUNDARE",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-22-sub-036",
          "title": "OPȚIONALUL DE EXTINDERE",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-22-sub-037",
          "title": "OPȚIONALUL CA DISCIPLINĂ NOUĂ",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-22-sub-038",
          "title": "OPȚIONALUL INTEGRAT",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-22-sub-039",
          "title": "PROGRAMA PENTRU OPȚIONAL",
          "code": null,
          "status": "disponibil",
          "lesson_code": "22"
        },
        {
          "id": "cap-22-sub-040",
          "title": "PENTRU CLASA a-IX-a",
          "code": null,
          "status": "disponibil",
          "lesson_code": "22"
        },
        {
          "id": "cap-22-sub-041",
          "title": "PENTRU CLASELE a- X-a -a-XII-a",
          "code": null,
          "status": "disponibil",
          "lesson_code": "22"
        },
        {
          "id": "cap-22-sub-042",
          "title": "II. FINALITĂȚILE LICEULUI",
          "code": null,
          "status": "disponibil",
          "lesson_code": "22"
        },
        {
          "id": "cap-22-sub-043",
          "title": "III. cicluri curriculare (liceu)",
          "code": null,
          "status": "disponibil",
          "lesson_code": "22"
        }
      ]
    },
    {
      "id": "cap-23",
      "title": "24. II. CURRICULUMULUI LA DECIZIA ȘCOLII, LA EFS - ELABORAREA ȘI UTILIZAREA",
      "items": [
        {
          "id": "cap-23-sub-001",
          "title": "CURRICULUM-UL LA DECIZIA ȘCOLII CUPRINDE",
          "code": null,
          "status": "disponibil",
          "lesson_code": "24.II"
        },
        {
          "id": "cap-23-sub-002",
          "title": "Curriculum elaborat în școală care cuprinde oferta de opționale",
          "code": null,
          "status": "disponibil",
          "lesson_code": "24.II"
        },
        {
          "id": "cap-23-sub-003",
          "title": "I. CURRICULUM LA DECIZIA ȘCOLII ÎN Învățământul primar și gimnazial",
          "code": null,
          "status": "disponibil",
          "lesson_code": "24.II"
        },
        {
          "id": "cap-23-sub-004",
          "title": "1. Curriculum aprofundat",
          "code": null,
          "status": "disponibil",
          "lesson_code": "24.II"
        },
        {
          "id": "cap-23-sub-005",
          "title": "2. Curriculum extins",
          "code": null,
          "status": "disponibil",
          "lesson_code": "24.II"
        },
        {
          "id": "cap-23-sub-006",
          "title": "3. Opțional la nivelul disciplinei",
          "code": null,
          "status": "disponibil",
          "lesson_code": "24.II"
        },
        {
          "id": "cap-23-sub-007",
          "title": "4. Opțional la nivelul ariei curriculare",
          "code": null,
          "status": "disponibil",
          "lesson_code": "24.II"
        },
        {
          "id": "cap-23-sub-008",
          "title": "5. Opțional la nivelul mai multor arii curriculare",
          "code": null,
          "status": "disponibil",
          "lesson_code": "24.II"
        },
        {
          "id": "cap-23-sub-009",
          "title": "II. CURRICULUM LA DECIZIA ȘCOLII ÎN Învățământul liceal",
          "code": null,
          "status": "disponibil",
          "lesson_code": "24.II"
        },
        {
          "id": "cap-23-sub-010",
          "title": "1. Curriculum aprofundat",
          "code": null,
          "status": "disponibil",
          "lesson_code": "24.II"
        },
        {
          "id": "cap-23-sub-011",
          "title": "2. Curriculum extins",
          "code": null,
          "status": "disponibil",
          "lesson_code": "24.II"
        },
        {
          "id": "cap-23-sub-012",
          "title": "3. Opțional ca disciplină nouă",
          "code": null,
          "status": "disponibil",
          "lesson_code": "24.II"
        },
        {
          "id": "cap-23-sub-013",
          "title": "4. Opțional integrat",
          "code": null,
          "status": "disponibil",
          "lesson_code": "24.II"
        },
        {
          "id": "cap-23-sub-014",
          "title": "III. Programa de opțional",
          "code": null,
          "status": "disponibil",
          "lesson_code": "24.II"
        },
        {
          "id": "cap-23-sub-015",
          "title": "IV. Măsuri pentru creșterea șanselor de acordare a orelor din C.D.S. la educație fizică",
          "code": null,
          "status": "disponibil",
          "lesson_code": "24.II"
        },
        {
          "id": "cap-23-sub-016",
          "title": "Calendarul disciplinelor opționale",
          "code": null,
          "status": "disponibil",
          "lesson_code": "24.II"
        }
      ]
    },
    {
      "id": "cap-24",
      "title": "25. LOVITURA DE ATAC PE DIRECȚIA ELANULUI(VOLEI) - ÎNSUȘIREA UNUI PROCEDEU TEHNIC DE ATAC",
      "items": [],
      "status": "disponibil",
      "lesson_code": "25"
    },
    {
      "id": "cap-25",
      "title": "26. BLOCAJUL(volei) - ÎNSUȘIREA UNUI PROCEDEU TEHNIC DE APARARE",
      "items": [],
      "status": "disponibil",
      "lesson_code": "26"
    },
    {
      "id": "cap-26",
      "title": "27. SĂRITURa ÎN LUNGIME CU ELAN CU 1 ½ PASI - INVATARE",
      "items": [],
      "status": "disponibil",
      "lesson_code": "27"
    },
    {
      "id": "cap-27",
      "title": "28. EXERCIȚII, PENTRU ÎNSUȘIREA ALERGĂRII DE REZISTENȚĂ",
      "items": [],
      "status": "disponibil",
      "lesson_code": "28"
    },
    {
      "id": "cap-28",
      "title": "29. SĂRITURA CU SPRIJIN DEPĂRTAT LA CAPRA DE GIMNASTICĂ - invatare",
      "items": [],
      "status": "disponibil",
      "lesson_code": "29"
    },
    {
      "id": "cap-29",
      "title": "30. EXERCIȚII, PENTRU ÎNVĂȚAREA ARUNCĂRII MINGII DE OINĂ",
      "items": [],
      "status": "disponibil",
      "lesson_code": "30"
    },
    {
      "id": "cap-30",
      "title": "31. EXERCIȚII PENTRU DEZVOLTAREA CAPACITĂȚII COORDINATIVE (ÎNDEMÂNĂRII)",
      "items": [],
      "status": "disponibil",
      "lesson_code": "31-33"
    },
    {
      "id": "cap-31",
      "title": "33. EXERCITII, PENTRU DEZVOLTAREA FIZICA ARMONIOASA, EXECUTATE LA SCARA FIXA",
      "items": [],
      "status": "disponibil",
      "lesson_code": "31-33"
    },
    {
      "id": "cap-32",
      "title": "34. EXERCITII, PENTRU INVATAREA STANDULUI PE CAP DIN GHEMUIT",
      "items": [],
      "status": "disponibil",
      "lesson_code": "34"
    },
    {
      "id": "cap-33",
      "title": "28. METODICA ÎNVĂȚĂRII PRINCIPALELOR ELEMENTE ȘI PROCEDEE TEHNICE DIN GIMNASTICĂ",
      "items": [
        {
          "id": "cap-33-sub-001",
          "title": "2. SĂRITURĂ CU ROSTOGOLIRE ÎNAINTE PESTE LADA ÎN LUNGIME",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-33-sub-002",
          "title": "Podul de jos ( din culcat dorsal )",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-33-sub-003",
          "title": "Podul de sus, din stând depărtat",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-33-sub-004",
          "title": "Podul din stând pe mâini",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-33-sub-005",
          "title": "d) Sfoara înainte",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-33-sub-006",
          "title": "e) Sfoara laterală",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-33-sub-007",
          "title": "a) Cumpăna înainte",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-33-sub-008",
          "title": "Cumpăna înapoi",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-33-sub-009",
          "title": "Stând pe omoplați",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-33-sub-010",
          "title": "Stând pe cap din ghemuit",
          "code": null,
          "status": "disponibil",
          "lesson_code": "34"
        },
        {
          "id": "cap-33-sub-011",
          "title": "Stând pe cap din sprijin ghemuit pe un picior, cu elan",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-33-sub-012",
          "title": "Stând pe cap din sprijin depărtat, din forță",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-33-sub-013",
          "title": "Stând pe mâini cu elan, din poziția stând",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-33-sub-014",
          "title": "Stând pe mâini din forță cu plecare din sprijin depărtat",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-33-sub-015",
          "title": "RULĂRILE",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-33-sub-016",
          "title": "a) Rostogolire înainte DIN GHEMUIT IN GHEMUIT(cu corpul grupat )",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-33-sub-017",
          "title": "Rostogolire înainte din săritură",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-33-sub-018",
          "title": "Rostogolire înapoi DIN GHEMUIT IN GHEMUIT",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-33-sub-019",
          "title": "Rostogolire înapoi cu picioarele depărtate",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-33-sub-020",
          "title": "Rostogolire înapoi cu picioarele apropiate",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-33-sub-021",
          "title": "Rostogolire înainte cu picioarele depărtate",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-33-sub-022",
          "title": "Rostogoliri înapoi peste umăr ( cilindrul)",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-33-sub-023",
          "title": "RĂSTURNĂRI",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-33-sub-024",
          "title": "Roata laterală",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-33-sub-025",
          "title": "METODICA ÎNVĂȚĂRII PRINCIPALELOR ELEMENTE ȘI PROCEDEE TEHNICE ATLETISM",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-33-sub-026",
          "title": "ALergare REZISTENTA",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-33-sub-027",
          "title": "a) Pasul alergător, lansat în tempo moderat ( pasul alergător de semifond și fond )",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-33-sub-028",
          "title": "ALERGARE DE VITEZA",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-33-sub-029",
          "title": "Pasul alergător de accelerare",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-33-sub-030",
          "title": "Pasul alergător lansat de viteză",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-33-sub-031",
          "title": "Startul de jos și lansarea de la start",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-33-sub-032",
          "title": "4. SĂRITURA ÎN LUNGIME",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-33-sub-033",
          "title": "5. SĂRITURA ÎN ÎNĂLȚIME PRIN ROSTOGOURE VENTRALĂ",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-33-sub-034",
          "title": "6. SĂRITURA ÎN ÎNĂLȚIME CU RĂSTURNARE DORSALĂ",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-33-sub-035",
          "title": "GIMNASTICA ZILNICĂ",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-33-sub-036",
          "title": "GIMNASTICA COMPENSATORIE",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-33-sub-037",
          "title": "GIMNASTICA DE ÎNVIORARE",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-33-sub-038",
          "title": "RECREAȚIA ORGANIZATĂ",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-33-sub-039",
          "title": "MOMENTUL DE EDUCAȚIE FIZICĂ, minutul de educație fizică",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-33-sub-040",
          "title": "ACTIVITĂȚI TURISTICE",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-33-sub-041",
          "title": "ACTIVITĂȚI COMPETIȚIONALE \"PENTRU TOȚI\"",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-33-sub-042",
          "title": "SERBĂRI",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        }
      ]
    },
    {
      "id": "cap-34",
      "title": "23. JOCURILE DE MIȘCARE ÎN LECȚIA DE EDUCAȚIE FIZICĂ",
      "items": [
        {
          "id": "cap-34-sub-001",
          "title": "SARCINILE JOCURILOR",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-34-sub-002",
          "title": "CERINȚE METODICE GENERALE",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        },
        {
          "id": "cap-34-sub-003",
          "title": "LOCUL JOCULUI în lecția de educație fizică",
          "code": null,
          "status": "in_pregatire",
          "lesson_code": null
        }
      ]
    }
  ],
  "lessons_1_1_22": [
    {
      "code": "1.1",
      "title": "1.1 EDUCAȚIA FIZICĂ",
      "theory": [
        "DEFINITIE",
        "\"activitatea care valorifică sistematic ansamblul formelor de practicare a exercițiilor fizice în scopul măririi, în principal, a potențialului biologic al omului conform cerințelor sociale\".",
        "CARACTERISTICI FUNDAMENTALE:",
        "este fiziologică prin natura exercițiilor;",
        "este pedagogică prin metodă;",
        "este biologică prin efecte;",
        "este socială prin organizare.",
        "PARTICULARITĂȚI:",
        "-Se desfășoară în două modalități: ca proces instructiv educativ bilateral și ca activitate independentă unde este necesară prezența celor doi factori: educatorul și educații;",
        "- Cele mai multe referiri teoretico-metodice vizează educația fizică ca proces instructiv-educativ bilateral.",
        "Ca proces instructiv-educativ bilateral, educația fizică se desfășoară în timp, permanent și sistematic. Acest proces are o \"intrare\" și o \"ieșire\", între care se desfășoară activitatea propriu-zisă, adică are loc prelucrarea subiecților. Prelucrarea este realizată de către cel care conduce procesul instructiv-educativ, în majoritatea cazurilor acesta fiind profesor de specialitate. Conducătorul are responsabilități precise asupra acestui proces. El trebuie să fie competent, să fie capacitat cu cunoștințe și metodologie pentru a putea să facă o prelucrare cât mai corectă a subiecților intrați în procesul respectiv. Elevii, trebuie să fie atenți și să încerce prin efort fizic și intelectual să-și însușească ceea ce este transmis de conducătorul procesului instructiv-educativ. Aceasta nu se poate realiza decât prin participarea conștientă și activă a subiecților.",
        "Ca activitate independentă realizată individual sau în grup, educația fizică se desfășoară numai în timpul liber al subiecților și în absența fizică a conducătorului procesului bilateral. Această activitate independentă de educație fizică trebuie, însă, să fie bine pregătită în cadrul procesului instructiv-educativ .",
        "- urmărește \"cultivarea\", creșterea, educarea, formarea, învățarea, consolidarea, perfecționarea capacităților fizice ale oamenilor;",
        "- Educatia fizica are un caracter predominant formativ (în sensul ca, face pregatire pentru \"viata\"), nefiind exclus - ba chiar recomandat, din ce în ce mai mult - caracterul competitiv",
        "SUBSISTEME",
        "Educația fizică are mai multe subsisteme, determinate, în principal, de ontogeneza umană. Este vorba de:",
        "educația fizică a tinerei generații (preșcolară, școlară și universitară);",
        "educația fizică militară;",
        "educația fizică profesională;",
        "educația fizică a adulților;",
        "educația fizică a vârstei a treia;",
        "educația fizică independent (autoeducatia).",
        "ALTE CARACTERISTICI",
        "Alte câteva caracteristici ale educației fizice trebuie să fie menționate, pentru o analiză comparativă cu celelalte activități motrice fundamentale din domeniu (antrenament sportiv, activități competițional-sportive, activități specifice de timp liber, activități motrice recuperatorii sau, mai bine preventive etc.).",
        "-Educația fizică este accesibilă tuturor oamenilor, indiferent de starea de sănătate, vârstă, ocupație, sex, rasă, credință religioasă, apartenență politică, etnie, zonă social-economică sau geografică etc.",
        "-Educația fizică are un predominant caracter formativ, în sensul că pregătește subiecții pentru viață, pentru necesitățile existenței cotidiene din ontogeneză. Ea se adresează, cu precădere, corpului uman (în sens de armonie a dezvoltării, rezistenței cardio-respiratorii la eforturile fizice etc.), calităților motrice ale practicantului exercițiilor fizice, deprinderilor și priceperilor motrice de bază și utilitar-aplicative, sau probelor sportive",
        "-Educația fizică dispune de un număr foarte mare de exerciții fizice. În diferitele sale forme de organizare, educația fizică \"operează\" cu: exerciții pentru influențarea dezvoltării corecte și armonioase a corpului subiecților, exerciții pentru dezvoltarea calităților motrice, exerciții din deprinderile și priceperile motrice, exerciții din gimnastica aerobică, exerciții de stretching, exerciții din dansuri populare sau sportive etc."
      ],
      "flashcards": [
        {
          "q": "Definiția educației fizice",
          "a": "Activitatea care valorifică sistematic ansamblul formelor de practicare a exercițiilor fizice în scopul măririi, în principal, a potențialului biologic al omului conform cerințelor sociale."
        },
        {
          "q": "Caracteristici fundamentale",
          "a": "Fiziologică (natura exercițiilor), pedagogică (metodă), biologică (efecte), socială (organizare)."
        },
        {
          "q": "Modalități de desfășurare",
          "a": "Proces instructiv-educativ bilateral și activitate independentă."
        },
        {
          "q": "Caracterul predominant",
          "a": "Formativ (pregătire pentru viață), fără a exclude caracterul competitiv."
        }
      ],
      "quiz": [
        "1. Educația fizică este pedagogică prin: a) efecte; b) metodă; c) organizare; d) natură — Răspuns: b. Explicație: Este definită explicit ca pedagogică prin metodă.",
        "2. Ce modalitate presupune prezența educatorului și a educaților? a) autoeducația; b) activitatea independentă; c) proces instructiv-educativ bilateral; d) loisir — Răspuns: c. Explicație: Procesul bilateral implică ambii factori.",
        "3. Subsistemele educației fizice sunt determinate în principal de: a) buget; b) ontogeneza umană; c) arbitraj; d) climat — Răspuns: b. Explicație: Vârsta și etapele ontogenezei determină subsistemele.",
        "4. Care NU este caracteristică fundamentală din text? a) fiziologică; b) biologică; c) comercială; d) socială — Răspuns: c. Explicație: Caracterul comercial nu apare.",
        "5. Activitatea independentă se desfășoară: a) în prezența profesorului; b) în timpul liber, fără conducător fizic; c) doar în cluburi; d) doar la școală — Răspuns: b. Explicație: Are loc în timpul liber, în absența fizică a conducătorului.",
        "6. Educația fizică are un caracter predominant: a) recreativ; b) formativ; c) exclusiv competitiv; d) medical — Răspuns: b. Explicație: Pregătește subiecții pentru viață.",
        "7. Prelucrarea subiecților în procesul bilateral este realizată de: a) părinți; b) conducătorul procesului (profesor); c) arbitri; d) mass-media — Răspuns: b. Explicație: Profesorul de specialitate conduce prelucrarea.",
        "8. Participarea elevilor trebuie să fie: a) pasivă; b) conștientă și activă; c) ocazională; d) formală — Răspuns: b. Explicație: Însușirea cere participare conștientă și activă.",
        "9. Care subsistem este menționat în text? a) educația fizică militară; b) sportul profesionist; c) arbitrajul; d) turismul — Răspuns: a. Explicație: Este enumerat printre subsisteme.",
        "10. Accesibilitatea educației fizice înseamnă că: a) este doar pentru tineri; b) se adresează tuturor oamenilor; c) cere selecție; d) este opțională — Răspuns: b. Explicație: Nu depinde de vârstă, sex, rasă etc."
      ],
      "cloze": [
        "1. Educația fizică este ______ prin efecte. [biologică] — Explicație: Efectele asupra organismului sunt biologice.",
        "2. Activitatea ______ se desfășoară în absența fizică a conducătorului. [independentă] — Explicație: Este realizată în timpul liber.",
        "3. Subsistemele sunt determinate în principal de ______ umană. [ontogeneza] — Explicație: Etapele dezvoltării individuale."
      ],
      "mistakes": [
        {
          "question": "1. Educația fizică este pedagogică prin: a) efecte; b) metodă; c) organizare; d) natură",
          "wrong_option": "a) efecte",
          "correct_option": "b) metodă",
          "explanation": "Este definită explicit ca pedagogică prin metodă."
        },
        {
          "question": "2. Ce modalitate presupune prezența educatorului și a educaților? a) autoeducația; b) activitatea independentă; c) proces instructiv-educativ bilateral; d) loisir",
          "wrong_option": "a) autoeducația",
          "correct_option": "c) proces instructiv-educativ bilateral",
          "explanation": "Procesul bilateral implică ambii factori."
        },
        {
          "question": "3. Subsistemele educației fizice sunt determinate în principal de: a) buget; b) ontogeneza umană; c) arbitraj; d) climat",
          "wrong_option": "a) buget",
          "correct_option": "b) ontogeneza umană",
          "explanation": "Vârsta și etapele ontogenezei determină subsistemele."
        },
        {
          "question": "4. Care NU este caracteristică fundamentală din text? a) fiziologică; b) biologică; c) comercială; d) socială",
          "wrong_option": "a) fiziologică",
          "correct_option": "c) comercială",
          "explanation": "Caracterul comercial nu apare."
        },
        {
          "question": "5. Activitatea independentă se desfășoară: a) în prezența profesorului; b) în timpul liber, fără conducător fizic; c) doar în cluburi; d) doar la școală",
          "wrong_option": "a) în prezența profesorului",
          "correct_option": "b) în timpul liber, fără conducător fizic",
          "explanation": "Are loc în timpul liber, în absența fizică a conducătorului."
        },
        {
          "question": "6. Educația fizică are un caracter predominant: a) recreativ; b) formativ; c) exclusiv competitiv; d) medical",
          "wrong_option": "a) recreativ",
          "correct_option": "b) formativ",
          "explanation": "Pregătește subiecții pentru viață."
        },
        {
          "question": "7. Prelucrarea subiecților în procesul bilateral este realizată de: a) părinți; b) conducătorul procesului (profesor); c) arbitri; d) mass-media",
          "wrong_option": "a) părinți",
          "correct_option": "b) conducătorul procesului (profesor)",
          "explanation": "Profesorul de specialitate conduce prelucrarea."
        },
        {
          "question": "8. Participarea elevilor trebuie să fie: a) pasivă; b) conștientă și activă; c) ocazională; d) formală",
          "wrong_option": "a) pasivă",
          "correct_option": "b) conștientă și activă",
          "explanation": "Însușirea cere participare conștientă și activă."
        },
        {
          "question": "9. Care subsistem este menționat în text? a) educația fizică militară; b) sportul profesionist; c) arbitrajul; d) turismul",
          "wrong_option": "b) sportul profesionist",
          "correct_option": "a) educația fizică militară",
          "explanation": "Este enumerat printre subsisteme."
        },
        {
          "question": "10. Accesibilitatea educației fizice înseamnă că: a) este doar pentru tineri; b) se adresează tuturor oamenilor; c) cere selecție; d) este opțională",
          "wrong_option": "a) este doar pentru tineri",
          "correct_option": "b) se adresează tuturor oamenilor",
          "explanation": "Nu depinde de vârstă, sex, rasă etc."
        }
      ],
      "theoryBlocks": [
        {
          "type": "h3",
          "text": "DEFINITIE"
        },
        {
          "type": "def",
          "runs": [
            {
              "text": "\"activitatea care valorifică sistematic ansamblul formelor de practicare a exercițiilor fizice în scopul măririi, în principal, a potențialului biologic al omului conform cerințelor sociale\"."
            }
          ]
        },
        {
          "type": "h3",
          "text": "CARACTERISTICI FUNDAMENTALE:"
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "text": "este "
                },
                {
                  "b": "fiziologică"
                },
                {
                  "text": " prin natura exercițiilor;"
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "este "
                },
                {
                  "b": "pedagogică"
                },
                {
                  "text": " prin metodă;"
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "este "
                },
                {
                  "b": "biologică"
                },
                {
                  "text": " prin efecte;"
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "este "
                },
                {
                  "b": "socială"
                },
                {
                  "text": " prin organizare."
                }
              ]
            }
          ]
        },
        {
          "type": "h3",
          "text": "PARTICULARITĂȚI:"
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "text": "Se desfășoară în două modalități: ca "
                },
                {
                  "b": "proces instructiv educativ bilateral"
                },
                {
                  "text": " și ca "
                },
                {
                  "b": "activitate independentă"
                },
                {
                  "text": " unde este necesară prezența celor doi factori: educatorul și educații;"
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Cele mai multe referiri teoretico-metodice vizează educația fizică ca "
                },
                {
                  "b": "proces instructiv-educativ bilateral"
                },
                {
                  "text": "."
                }
              ]
            }
          ]
        },
        {
          "type": "p",
          "runs": [
            {
              "b": "Ca proces instructiv-educativ bilateral,"
            },
            {
              "text": " educația fizică se desfășoară în timp, permanent și sistematic. Acest proces are o \"intrare\" și o \"ieșire\", între care se desfășoară activitatea propriu-zisă, adică are loc prelucrarea subiecților."
            }
          ]
        },
        {
          "type": "p",
          "runs": [
            {
              "text": "Prelucrarea este realizată de către cel care conduce procesul instructiv-educativ, în majoritatea cazurilor acesta fiind profesor de specialitate. "
            },
            {
              "b": "Conducătorul"
            },
            {
              "text": " are responsabilități precise asupra acestui proces. El trebuie să fie competent, să fie capacitat cu cunoștințe și metodologie pentru a putea să facă o prelucrare cât mai corectă a subiecților intrați în procesul respectiv."
            }
          ]
        },
        {
          "type": "p",
          "runs": [
            {
              "b": "Elevii,"
            },
            {
              "text": " trebuie să fie atenți și să încerce prin efort fizic și intelectual să-și însușească ceea ce este transmis de conducătorul procesului instructiv-educativ. Aceasta nu se poate realiza decât prin "
            },
            {
              "b": "participarea conștientă și activă"
            },
            {
              "text": " a subiecților."
            }
          ]
        },
        {
          "type": "p",
          "runs": [
            {
              "b": "Ca activitate independentă realizată individual sau în grup,"
            },
            {
              "text": " educația fizică se desfășoară numai în timpul liber al subiecților și în absența fizică a conducătorului procesului bilateral. Această activitate independentă de educație fizică trebuie, însă, să fie bine pregătită în cadrul procesului instructiv-educativ ."
            }
          ]
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "text": "urmărește \"cultivarea\", creșterea, educarea, formarea, învățarea, consolidarea, perfecționarea "
                },
                {
                  "b": "capacităților fizice ale oamenilor"
                },
                {
                  "text": ";"
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Educatia fizica are un "
                },
                {
                  "b": "caracter predominant formativ"
                },
                {
                  "text": " (în sensul ca, face pregatire pentru \"viata\"), nefiind exclus - ba chiar recomandat, din ce în ce mai mult - "
                },
                {
                  "b": "caracterul competitiv"
                }
              ]
            }
          ]
        },
        {
          "type": "h3",
          "text": "SUBSISTEME"
        },
        {
          "type": "p",
          "runs": [
            {
              "text": "Educația fizică are mai multe subsisteme, determinate, în principal, de "
            },
            {
              "b": "ontogeneza umană"
            },
            {
              "text": ". Este vorba de:"
            }
          ]
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "b": "educația fizică a tinerei generații "
                },
                {
                  "text": "(preșcolară, școlară și universitară);"
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "educația fizică militară"
                },
                {
                  "text": ";"
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "educația fizică profesională"
                },
                {
                  "text": ";"
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "educația fizică a adulților"
                },
                {
                  "text": ";"
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "educația fizică a vârstei a treia"
                },
                {
                  "text": ";"
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "educația fizică independent "
                },
                {
                  "text": "(autoeducatia)."
                }
              ]
            }
          ]
        },
        {
          "type": "h3",
          "text": "ALTE CARACTERISTICI"
        },
        {
          "type": "p",
          "runs": [
            {
              "text": "Alte câteva caracteristici ale educației fizice trebuie să fie menționate, pentru o analiză comparativă cu celelalte activități motrice fundamentale din domeniu (antrenament sportiv, activități competițional-sportive, activități specifice de timp liber, activități motrice recuperatorii sau, mai bine preventive etc.)."
            }
          ]
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "text": "Educația fizică este "
                },
                {
                  "b": "accesibilă tuturor oamenilor"
                },
                {
                  "text": ", indiferent de starea de sănătate, vârstă, ocupație, sex, rasă, credință religioasă, apartenență politică, etnie, zonă social-economică sau geografică etc."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Educația fizică are un "
                },
                {
                  "b": "predominant caracter formativ"
                },
                {
                  "text": ", în sensul că pregătește subiecții pentru viață, pentru necesitățile existenței cotidiene din ontogeneză. Ea se adresează, cu precădere, corpului uman (în sens de armonie a dezvoltării, rezistenței cardio-respiratorii la eforturile fizice etc.), calităților motrice ale practicantului exercițiilor fizice, deprinderilor și priceperilor motrice de bază și utilitar-aplicative, sau probelor sportive"
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Educația fizică dispune de un "
                },
                {
                  "b": "număr foarte mare de exerciții fizice"
                },
                {
                  "text": ". În diferitele sale forme de organizare, educația fizică \"operează\" cu: exerciții pentru influențarea dezvoltării corecte și armonioase a corpului subiecților, exerciții pentru dezvoltarea calităților motrice, exerciții din deprinderile și priceperile motrice, exerciții din gimnastica aerobică, exerciții de stretching, exerciții din dansuri populare sau sportive etc."
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "code": "1.2",
      "title": "1.2. SPORTUL",
      "theory": [
        "DEFINITIE",
        "Este activitatea de întrecere constituita dintr-un ansamblu de acțiuni motrice diferențiate pe ramuri de sport, desfasurata intr-un cadru instituționalizat sau independent, prin care se caută perfecționarea posibilităților morfo-funcționale si psihice, concretizate in performante obținute in competiții, ca: record, depășire proprie sau a partenerilor.",
        "Sportul este deosebit de complex, atât sub aspectul structurii cat și al funcțiilor:",
        "CA STRUCTURA:",
        "remarcăm cele patru subsisteme ale sale:",
        "1. sportul pentru tineret;",
        "2. sportul pentru toti;",
        "3. sportul de competitie;",
        "4. sportul de inalt nivel (profesionist).",
        "Intre cele patru subsisteme exista legături evidențe și logice, dar și Diferențe specifice, inclusiv din punct de vedere al caracteristicilor competitiei.",
        "CA FUNCȚII ALE SPORTULUI:",
        "mentionam următoarele:",
        "contribuțiile la dezvoltarea fizică armoniaosa a practicantilor (daca fenomenul este dirijat științific);",
        "contributie la dezvoltarea gustului specific și specializat al omului – practicant sau spectator – pentru mișcare și practicare a unor ramuri sau probe sportive;",
        "contributie la integrarea socială a practicantilor.",
        "Sportul are ca trăsătura fundamentala competitia.",
        "El are prin aceasta un caracter preponderent competitiv, nefiind exclus însă caracterul formativ.",
        "Competitia este prezentă în toate subsistemele sau eșaloanele sportului, având caracteristici diferențiale.",
        "Sportul se clasifica în multe feluri, dupăcriterii diferite și numeroase. Nici o alta clasificare nu poate și absolutizata și nu exista o ierarhizare a acestor clasificari. Iata de exemplu, cateva clasificari:",
        "sportul pentru barbati (asa cum au fost initial concepute), pentru femei (gimnastica ritmica, inotul sincronic, etc.) și pentru ambele sexe;",
        "sporturi clasice, moderne și contemporane;",
        "sporturi olimpice și neolimpice;",
        "sporturi naționale (la noi oina și tranta) și internaționale;",
        "sporturi individuale, pe echipe și mixte;",
        "sporturi cu carcater motric (majoritatea) și cu caracter amotric (sah, aeromodelism, etc.)."
      ],
      "flashcards": [
        {
          "q": "Trăsătura fundamentală a sportului",
          "a": "Competiția (caracter preponderent competitiv, fără a exclude caracterul formativ)."
        },
        {
          "q": "Cele 4 subsisteme ale sportului",
          "a": "Sportul pentru tineret, sportul pentru toți, sportul de competiție, sportul de înalt nivel (profesionist)."
        },
        {
          "q": "Sporturi naționale menționate",
          "a": "Oina și trânta."
        },
        {
          "q": "Sporturi cu caracter amotric",
          "a": "Șah, aeromodelism etc."
        }
      ],
      "quiz": [
        "1. Care este trăsătura fundamentală a sportului? a) recreerea; b) competiția; c) terapia; d) izolarea — Răspuns: b. Explicație: Competiția definește esența sportului.",
        "2. Câte subsisteme structurale are sportul în text? a) 2; b) 3; c) 4; d) 5 — Răspuns: c. Explicație: Sunt enumerate 4 subsisteme.",
        "3. Care este un exemplu de sport cu caracter amotric? a) atletism; b) șah; c) înot; d) volei — Răspuns: b. Explicație: Șahul nu are dominanță motrică.",
        "4. Care sport național este menționat? a) rugby; b) oina; c) polo; d) canotaj — Răspuns: b. Explicație: Sunt menționate oina și trânta.",
        "5. Caracterul sportului este preponderent: a) formativ; b) competitiv; c) medical; d) pasiv — Răspuns: b. Explicație: Competiția este dominantă.",
        "6. Funcțiile sportului includ: a) integrarea socială; b) eliminarea regulilor; c) lipsa efortului; d) izolare — Răspuns: a. Explicație: Contribuie la integrarea socială.",
        "7. Competiția este prezentă: a) doar la profesioniști; b) în toate subsistemele; c) doar la copii; d) nicăieri — Răspuns: b. Explicație: Apare la toate eșaloanele.",
        "8. Sportul se desfășoară: a) doar instituționalizat; b) instituționalizat sau independent; c) doar acasă; d) fără reguli — Răspuns: b. Explicație: Poate fi instituționalizat sau independent.",
        "9. Clasificările sportului sunt: a) rigid ierarhizate; b) multiple și neabsolutizate; c) unice; d) interzise — Răspuns: b. Explicație: Nu există o ierarhizare absolută.",
        "10. Gimnastica ritmică este exemplificată la: a) sporturi amotrice; b) sporturi pentru femei; c) oină; d) șah — Răspuns: b. Explicație: Menționată în clasificarea după sex."
      ],
      "cloze": [
        "1. Sportul are ca trăsătură fundamentală ______. [competiția] — Explicație: Întrecerea este esențială.",
        "2. Sporturile naționale menționate la noi sunt oina și ______. [trânta] — Explicație: Menționate în clasificare.",
        "3. Sportul de înalt nivel este denumit și ______. [profesionist] — Explicație: Al patrulea subsistem."
      ],
      "mistakes": [
        {
          "question": "1. Care este trăsătura fundamentală a sportului? a) recreerea; b) competiția; c) terapia; d) izolarea",
          "wrong_option": "a) recreerea",
          "correct_option": "b) competiția",
          "explanation": "Competiția definește esența sportului."
        },
        {
          "question": "2. Câte subsisteme structurale are sportul în text? a) 2; b) 3; c) 4; d) 5",
          "wrong_option": "a) 2",
          "correct_option": "c) 4",
          "explanation": "Sunt enumerate 4 subsisteme."
        },
        {
          "question": "3. Care este un exemplu de sport cu caracter amotric? a) atletism; b) șah; c) înot; d) volei",
          "wrong_option": "a) atletism",
          "correct_option": "b) șah",
          "explanation": "Șahul nu are dominanță motrică."
        },
        {
          "question": "4. Care sport național este menționat? a) rugby; b) oina; c) polo; d) canotaj",
          "wrong_option": "a) rugby",
          "correct_option": "b) oina",
          "explanation": "Sunt menționate oina și trânta."
        },
        {
          "question": "5. Caracterul sportului este preponderent: a) formativ; b) competitiv; c) medical; d) pasiv",
          "wrong_option": "a) formativ",
          "correct_option": "b) competitiv",
          "explanation": "Competiția este dominantă."
        },
        {
          "question": "6. Funcțiile sportului includ: a) integrarea socială; b) eliminarea regulilor; c) lipsa efortului; d) izolare",
          "wrong_option": "b) eliminarea regulilor",
          "correct_option": "a) integrarea socială",
          "explanation": "Contribuie la integrarea socială."
        },
        {
          "question": "7. Competiția este prezentă: a) doar la profesioniști; b) în toate subsistemele; c) doar la copii; d) nicăieri",
          "wrong_option": "a) doar la profesioniști",
          "correct_option": "b) în toate subsistemele",
          "explanation": "Apare la toate eșaloanele."
        },
        {
          "question": "8. Sportul se desfășoară: a) doar instituționalizat; b) instituționalizat sau independent; c) doar acasă; d) fără reguli",
          "wrong_option": "a) doar instituționalizat",
          "correct_option": "b) instituționalizat sau independent",
          "explanation": "Poate fi instituționalizat sau independent."
        },
        {
          "question": "9. Clasificările sportului sunt: a) rigid ierarhizate; b) multiple și neabsolutizate; c) unice; d) interzise",
          "wrong_option": "a) rigid ierarhizate",
          "correct_option": "b) multiple și neabsolutizate",
          "explanation": "Nu există o ierarhizare absolută."
        },
        {
          "question": "10. Gimnastica ritmică este exemplificată la: a) sporturi amotrice; b) sporturi pentru femei; c) oină; d) șah",
          "wrong_option": "a) sporturi amotrice",
          "correct_option": "b) sporturi pentru femei",
          "explanation": "Menționată în clasificarea după sex."
        }
      ],
      "theoryBlocks": [
        {
          "type": "h3",
          "text": "DEFINITIE"
        },
        {
          "type": "def",
          "runs": [
            {
              "text": "Este "
            },
            {
              "b": "activitatea de întrecere"
            },
            {
              "text": " constituita dintr-un ansamblu de acțiuni motrice diferențiate pe ramuri de sport, desfasurata intr-un cadru instituționalizat sau independent, prin care se caută perfecționarea posibilităților morfo-funcționale si psihice, concretizate in performante obținute in competiții, ca: "
            },
            {
              "b": "record, depășire proprie sau a partenerilor"
            },
            {
              "text": "."
            }
          ]
        },
        {
          "type": "p",
          "runs": [
            {
              "text": "Sportul este deosebit de complex, atât sub aspectul structurii cat și al funcțiilor:"
            }
          ]
        },
        {
          "type": "h3",
          "text": "CA STRUCTURA:"
        },
        {
          "type": "p",
          "runs": [
            {
              "text": "remarcăm cele patru subsisteme ale sale:"
            }
          ]
        },
        {
          "type": "ol",
          "start": 1,
          "items": [
            {
              "runs": [
                {
                  "b": "sportul pentru tineret"
                },
                {
                  "text": ";"
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "sportul pentru toti"
                },
                {
                  "text": ";"
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "sportul de competitie"
                },
                {
                  "text": ";"
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "sportul de inalt nivel (profesionist)"
                },
                {
                  "text": "."
                }
              ]
            }
          ]
        },
        {
          "type": "p",
          "runs": [
            {
              "text": "Intre cele patru subsisteme exista legături evidențe și logice, dar și Diferențe specifice, inclusiv din punct de vedere al caracteristicilor competitiei."
            }
          ]
        },
        {
          "type": "h3",
          "text": "CA FUNCȚII ALE SPORTULUI:"
        },
        {
          "type": "p",
          "runs": [
            {
              "text": "mentionam următoarele:"
            }
          ]
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "text": "contribuțiile la "
                },
                {
                  "b": "dezvoltarea fizică armoniaosa"
                },
                {
                  "text": " a practicantilor (daca fenomenul este dirijat științific);"
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "contributie la "
                },
                {
                  "b": "dezvoltarea gustului specific și specializat"
                },
                {
                  "text": " al omului – practicant sau spectator – pentru mișcare și practicare a unor ramuri sau probe sportive;"
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "contributie la "
                },
                {
                  "b": "integrarea socială"
                },
                {
                  "text": " a practicantilor."
                }
              ]
            }
          ]
        },
        {
          "type": "p",
          "runs": [
            {
              "text": "Sportul are ca trăsătura fundamentala "
            },
            {
              "b": "competitia"
            },
            {
              "text": "."
            }
          ]
        },
        {
          "type": "p",
          "runs": [
            {
              "text": "El are prin aceasta un "
            },
            {
              "b": "caracter preponderent competitiv"
            },
            {
              "text": ", nefiind exclus însă "
            },
            {
              "b": "caracterul formativ"
            },
            {
              "text": "."
            }
          ]
        },
        {
          "type": "p",
          "runs": [
            {
              "text": "Competitia este prezentă în toate subsistemele sau eșaloanele sportului, având caracteristici diferențiale."
            }
          ]
        },
        {
          "type": "p",
          "runs": [
            {
              "b": "Sportul se clasifica"
            },
            {
              "text": " în multe feluri, dupăcriterii diferite și numeroase. Nici o alta clasificare nu poate și absolutizata și nu exista o ierarhizare a acestor clasificari. Iata de exemplu, cateva clasificari:"
            }
          ]
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "text": "sportul "
                },
                {
                  "b": "pentru barbati"
                },
                {
                  "text": " (asa cum au fost initial concepute), "
                },
                {
                  "b": "pentru femei"
                },
                {
                  "text": " (gimnastica ritmica, inotul sincronic, etc.) și "
                },
                {
                  "b": "pentru ambele sexe"
                },
                {
                  "text": ";"
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "sporturi clasice, moderne și contemporane"
                },
                {
                  "text": ";"
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "sporturi olimpice și neolimpice"
                },
                {
                  "text": ";"
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "sporturi naționale"
                },
                {
                  "text": " (la noi oina și tranta) și "
                },
                {
                  "b": "internaționale"
                },
                {
                  "text": ";"
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "sporturi individuale, pe echipe și mixte"
                },
                {
                  "text": ";"
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "sporturi cu "
                },
                {
                  "b": "carcater motric"
                },
                {
                  "text": " (majoritatea) și cu "
                },
                {
                  "b": "caracter amotric"
                },
                {
                  "text": " (sah, aeromodelism, etc.)."
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "code": "1.3",
      "title": "1.3. ANTRENAMENTUL SPORTIV",
      "theory": [
        "DEFINITIE",
        "Antrenamentul sportiv este \"procesul instructiv - educativ bilateral, desfășurat sistematic și continuu gradat de adaptare a organismului omenesc la eforturi fizice și psihice intense, în scopul obținerii de rezultate înalte într-una din formele de practicare competitivă a exercițiilor fizice \".",
        "- se adresează unui număr mic de indivizi;",
        "- beneficiază de un număr redus de exerciții, dar aceste mijloace sunt specifice, perfecționate uneori până la virtuozitate;",
        "- calitățile și deprinderile și priceperile motrice, parametrii efortului fizic se desfășoară la un înalt nivel față de educația fizică;",
        "- are două laturi: instruirea și educația.",
        "Tendințe manifestate în cadrul antrenamentelor în sportul contemporan",
        "-menținerea unor volume de efort raționale (optime) care să asigure progresul și, mai ales, caracterul relativ extensiv necesar acumulărilor pentru stabilitatea formei sportive;",
        "- perfecționarea strategiilor de selecție;",
        "- creșterea considerabilă a intensității eforturilor de antrenament,",
        "- creșterea ponderii pregătirii integrale a sportivilor în dauna pregătirii cu mijloace de bază și specifice.",
        "- utilizarea în mai mare măsură a trenajoarelor, dispozitivelor, simulatoarelor etc.",
        "- conducerea antrenamentului și competițiilor de către o echipă de specialiști."
      ],
      "flashcards": [
        {
          "q": "Antrenamentul sportiv",
          "a": "Proces instructiv-educativ bilateral, sistematic și continuu gradat de adaptare la eforturi intense pentru rezultate înalte."
        },
        {
          "q": "Laturile antrenamentului",
          "a": "Instruirea și educația."
        },
        {
          "q": "Tendință contemporană",
          "a": "Creșterea intensității eforturilor, utilizarea simulatoarelor și conducerea de către o echipă de specialiști."
        }
      ],
      "quiz": [
        "1. Antrenamentul sportiv se adresează: a) întregii populații; b) unui număr mic de indivizi; c) doar copiilor; d) doar spectatorilor — Răspuns: b. Explicație: Este un proces selectiv și intensiv.",
        "2. Cele două laturi ale antrenamentului sunt: a) forța și viteza; b) instruirea și educația; c) teoria și practica; d) jocul și arbitrajul — Răspuns: b. Explicație: Menționat explicit în text.",
        "3. Mijloacele antrenamentului sunt: a) numeroase și generale; b) reduse numeric, dar specifice; c) absente; d) doar teoretice — Răspuns: b. Explicație: Pot fi perfecționate până la virtuozitate.",
        "4. O tendință contemporană este: a) scăderea intensității; b) utilizarea simulatoarelor; c) eliminarea selecției; d) renunțarea la specialiști — Răspuns: b. Explicație: Trenajoarele și simulatoarele sunt tot mai folosite.",
        "5. Conducerea antrenamentului revine: a) unui singur arbitru; b) unei echipe de specialiști; c) publicului; d) sponsorilor — Răspuns: b. Explicație: Echipă multidisciplinară.",
        "6. Eforturile în antrenament sunt: a) minime; b) fizice și psihice intense; c) doar statice; d) ocazionale — Răspuns: b. Explicație: Scopul este obținerea de rezultate înalte.",
        "7. Volumele de efort trebuie să fie: a) aleatorii; b) raționale (optime); c) zero; d) constante fără gradare — Răspuns: b. Explicație: Susțin stabilitatea formei sportive.",
        "8. Adaptarea organismului este: a) bruscă; b) gradată; c) inversă; d) accidentală — Răspuns: b. Explicație: Gradarea este esențială.",
        "9. Față de educația fizică, parametrii efortului sunt: a) mai mici; b) la un înalt nivel; c) identici; d) incomparabili — Răspuns: b. Explicație: Solicitările sunt superioare.",
        "10. Scopul final vizează: a) rezultate înalte competitive; b) doar igiena; c) odihna; d) lectura — Răspuns: a. Explicație: Performanța competitivă."
      ],
      "cloze": [
        "1. Antrenamentul sportiv are două laturi: instruirea și ______. [educația] — Explicație: Componenta formativă.",
        "2. Adaptarea organismului se realizează sistematic și continuu ______. [gradat] — Explicație: Progresiv.",
        "3. În sportul contemporan se utilizează tot mai mult ______ și simulatoare. [trenajoare] — Explicație: Dispozitive specifice."
      ],
      "mistakes": [
        {
          "question": "1. Antrenamentul sportiv se adresează: a) întregii populații; b) unui număr mic de indivizi; c) doar copiilor; d) doar spectatorilor",
          "wrong_option": "a) întregii populații",
          "correct_option": "b) unui număr mic de indivizi",
          "explanation": "Este un proces selectiv și intensiv."
        },
        {
          "question": "2. Cele două laturi ale antrenamentului sunt: a) forța și viteza; b) instruirea și educația; c) teoria și practica; d) jocul și arbitrajul",
          "wrong_option": "a) forța și viteza",
          "correct_option": "b) instruirea și educația",
          "explanation": "Menționat explicit în text."
        },
        {
          "question": "3. Mijloacele antrenamentului sunt: a) numeroase și generale; b) reduse numeric, dar specifice; c) absente; d) doar teoretice",
          "wrong_option": "a) numeroase și generale",
          "correct_option": "b) reduse numeric, dar specifice",
          "explanation": "Pot fi perfecționate până la virtuozitate."
        },
        {
          "question": "4. O tendință contemporană este: a) scăderea intensității; b) utilizarea simulatoarelor; c) eliminarea selecției; d) renunțarea la specialiști",
          "wrong_option": "a) scăderea intensității",
          "correct_option": "b) utilizarea simulatoarelor",
          "explanation": "Trenajoarele și simulatoarele sunt tot mai folosite."
        },
        {
          "question": "5. Conducerea antrenamentului revine: a) unui singur arbitru; b) unei echipe de specialiști; c) publicului; d) sponsorilor",
          "wrong_option": "a) unui singur arbitru",
          "correct_option": "b) unei echipe de specialiști",
          "explanation": "Echipă multidisciplinară."
        },
        {
          "question": "6. Eforturile în antrenament sunt: a) minime; b) fizice și psihice intense; c) doar statice; d) ocazionale",
          "wrong_option": "a) minime",
          "correct_option": "b) fizice și psihice intense",
          "explanation": "Scopul este obținerea de rezultate înalte."
        },
        {
          "question": "7. Volumele de efort trebuie să fie: a) aleatorii; b) raționale (optime); c) zero; d) constante fără gradare",
          "wrong_option": "a) aleatorii",
          "correct_option": "b) raționale (optime)",
          "explanation": "Susțin stabilitatea formei sportive."
        },
        {
          "question": "8. Adaptarea organismului este: a) bruscă; b) gradată; c) inversă; d) accidentală",
          "wrong_option": "a) bruscă",
          "correct_option": "b) gradată",
          "explanation": "Gradarea este esențială."
        },
        {
          "question": "9. Față de educația fizică, parametrii efortului sunt: a) mai mici; b) la un înalt nivel; c) identici; d) incomparabili",
          "wrong_option": "a) mai mici",
          "correct_option": "b) la un înalt nivel",
          "explanation": "Solicitările sunt superioare."
        },
        {
          "question": "10. Scopul final vizează: a) rezultate înalte competitive; b) doar igiena; c) odihna; d) lectura",
          "wrong_option": "b) doar igiena",
          "correct_option": "a) rezultate înalte competitive",
          "explanation": "Performanța competitivă."
        }
      ],
      "theoryBlocks": [
        {
          "type": "h3",
          "text": "DEFINITIE"
        },
        {
          "type": "def",
          "runs": [
            {
              "b": "Antrenamentul sportiv"
            },
            {
              "text": " este \"procesul instructiv - educativ bilateral, desfășurat sistematic și continuu gradat de adaptare a organismului omenesc la eforturi fizice și psihice intense, în scopul obținerii de rezultate înalte într-una din formele de practicare competitivă a exercițiilor fizice \"."
            }
          ]
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "text": "se adresează unui număr mic de indivizi;"
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "beneficiază de un număr redus de exerciții, dar aceste mijloace sunt specifice, perfecționate uneori până la virtuozitate;"
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "calitățile și deprinderile și priceperile motrice, parametrii efortului fizic se desfășoară la un înalt nivel față de educația fizică;"
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "are două laturi: "
                },
                {
                  "b": "instruirea"
                },
                {
                  "text": " și "
                },
                {
                  "b": "educația"
                },
                {
                  "text": "."
                }
              ]
            }
          ]
        },
        {
          "type": "h3",
          "text": "Tendințe manifestate în cadrul antrenamentelor în sportul contemporan"
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "text": "menținerea unor "
                },
                {
                  "b": "volume de efort raționale (optime)"
                },
                {
                  "text": " care să asigure progresul și, mai ales, caracterul relativ extensiv necesar acumulărilor pentru stabilitatea formei sportive;"
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "perfecționarea "
                },
                {
                  "b": "strategiilor de selecție"
                },
                {
                  "text": ";"
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "creșterea considerabilă a "
                },
                {
                  "b": "intensității eforturilor de antrenament"
                },
                {
                  "text": ","
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "creșterea ponderii "
                },
                {
                  "b": "pregătirii integrale a sportivilor"
                },
                {
                  "text": " în dauna pregătirii cu mijloace de bază și specifice."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "utilizarea în mai mare măsură a "
                },
                {
                  "b": "trenajoarelor, dispozitivelor, simulatoarelor"
                },
                {
                  "text": " etc."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "conducerea antrenamentului și competițiilor de către o "
                },
                {
                  "b": "echipă de specialiști"
                },
                {
                  "text": "."
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "code": "1.4",
      "title": "1.4. DEZVOLTAREA FIZICĂ",
      "theory": [
        "DEFINITIE",
        "Prin dezvoltarea fizică se înțelege \"rezultatul, precum și acțiunea îndreptată spre influențarea creșterii corecte și armonioase a organismului uman, concretizată în indici morfologici (somatici) și funcționali calitativ și proporționali, cât mai apropiați de valorile atribuite în acest sens organismului sănătos la diferite vârste \".",
        "CATEGORII DE INDICI:",
        "Dezvoltarea fizică/corporală presupune, două categorii de indici:",
        "1. somatici/morfologici - care se văd, se observă cu \"ochiul liber\" sau se obțin prin măsurare: înălțimea corporală, greutatea corporală, perimetrele și diametrele la anumite niveluri corporale, lungimea segmentelor corpului etc.;",
        "2. funcționali/fiziologici - care nu se văd cu \"ochiul liber\", dar care constituie \"motorul\" organismului uman (dacă pe ceilalți indici îi acceptăm, metodologic vorbind, în postura de \"caroserie\" a organismului uman!) și care se obțin numai prin măsurare: frecvența cardiacă, frecvența respiratorie, capacitatea vitală/respiratorie, tensiunea arterială etc.",
        "OBIECTIVE PRINCIPALE:",
        "armonie între cele două categoric de indici;",
        "armonie/proporționalitate în interiorul indicilor somatici/morfologici (raportul dintre înălțimea și greutatea corporală);",
        "armonie între indicii funcționali/fiziologici;",
        "menținerea unui tonus muscular optim",
        "obținerea și menținerea unei atitudini corporale corecte, atât în actele motrice statice, cât și în cele dinamice;",
        "prevenirea atitudinilor și deficiențelor fizice;",
        "corectarea tuturor atitudinilor fizice deficiente și a unor deficiențe fizice",
        "educarea marilor funcții ale organismului, dar în mod special a funcției respiratorii"
      ],
      "flashcards": [
        {
          "q": "Indicii somatici/morfologici",
          "a": "Înălțimea, greutatea, perimetrele, diametrele, lungimea segmentelor."
        },
        {
          "q": "Indicii funcționali/fiziologici",
          "a": "Frecvența cardiacă, frecvența respiratorie, capacitatea vitală, tensiunea arterială."
        },
        {
          "q": "Obiectiv principal",
          "a": "Armonia între indici, atitudine corporală corectă și prevenirea/corectarea deficiențelor."
        }
      ],
      "quiz": [
        "1. Care este un indice somatic? a) tensiunea arterială; b) înălțimea corporală; c) frecvența cardiacă; d) capacitatea vitală — Răspuns: b. Explicație: Înălțimea este măsurabilă morfologic.",
        "2. Care este un indice funcțional? a) greutatea; b) diametrul; c) frecvența respiratorie; d) lungimea segmentelor — Răspuns: c. Explicație: Se obține prin măsurare fiziologică.",
        "3. Metafora „motorului” din text desemnează: a) indicii somatici; b) indicii funcționali; c) echipamentul; d) regulile — Răspuns: b. Explicație: Indicii funcționali sunt comparați cu motorul.",
        "4. Raportul dintre înălțime și greutate vizează: a) armonia somatică; b) arbitrajul; c) viteza; d) tactica — Răspuns: a. Explicație: Proporționalitatea morfologică.",
        "5. Un obiectiv principal este: a) prevenirea deficiențelor; b) creșterea oboselii; c) scăderea tonusului; d) sedentarismul — Răspuns: a. Explicație: Prevenirea și corectarea deficiențelor.",
        "6. Atitudinea corporală corectă este vizată: a) doar static; b) doar dinamic; c) static și dinamic; d) deloc — Răspuns: c. Explicație: În ambele tipuri de acte motrice.",
        "7. Funcția educată în mod special este: a) digestivă; b) respiratorie; c) auditivă; d) vizuală — Răspuns: b. Explicație: Menționată explicit în listă.",
        "8. Câte categorii de indici are dezvoltarea fizică? a) 1; b) 2; c) 3; d) 4 — Răspuns: b. Explicație: Somatici și funcționali.",
        "9. Tonusul muscular urmărit trebuie să fie: a) minim; b) optim; c) rigid; d) absent — Răspuns: b. Explicație: Menținerea unui tonus muscular optim.",
        "10. Valorile de referință se raportează la: a) sportivi de elită; b) organismul sănătos la diferite vârste; c) arbitri; d) medie globală fixă — Răspuns: b. Explicație: Cât mai apropiate de valorile vârstei."
      ],
      "cloze": [
        "1. Indicii ______ se observă sau se măsoară morfologic. [somatici] — Explicație: Ex. înălțime, greutate.",
        "2. Capacitatea vitală este un indice ______. [funcțional] — Explicație: Fiziologic.",
        "3. Un obiectiv este ______ atitudinilor și deficiențelor fizice. [prevenirea] — Explicație: Alături de corectare."
      ],
      "mistakes": [
        {
          "question": "1. Care este un indice somatic? a) tensiunea arterială; b) înălțimea corporală; c) frecvența cardiacă; d) capacitatea vitală",
          "wrong_option": "a) tensiunea arterială",
          "correct_option": "b) înălțimea corporală",
          "explanation": "Înălțimea este măsurabilă morfologic."
        },
        {
          "question": "2. Care este un indice funcțional? a) greutatea; b) diametrul; c) frecvența respiratorie; d) lungimea segmentelor",
          "wrong_option": "a) greutatea",
          "correct_option": "c) frecvența respiratorie",
          "explanation": "Se obține prin măsurare fiziologică."
        },
        {
          "question": "3. Metafora „motorului” din text desemnează: a) indicii somatici; b) indicii funcționali; c) echipamentul; d) regulile",
          "wrong_option": "a) indicii somatici",
          "correct_option": "b) indicii funcționali",
          "explanation": "Indicii funcționali sunt comparați cu motorul."
        },
        {
          "question": "4. Raportul dintre înălțime și greutate vizează: a) armonia somatică; b) arbitrajul; c) viteza; d) tactica",
          "wrong_option": "b) arbitrajul",
          "correct_option": "a) armonia somatică",
          "explanation": "Proporționalitatea morfologică."
        },
        {
          "question": "5. Un obiectiv principal este: a) prevenirea deficiențelor; b) creșterea oboselii; c) scăderea tonusului; d) sedentarismul",
          "wrong_option": "b) creșterea oboselii",
          "correct_option": "a) prevenirea deficiențelor",
          "explanation": "Prevenirea și corectarea deficiențelor."
        },
        {
          "question": "6. Atitudinea corporală corectă este vizată: a) doar static; b) doar dinamic; c) static și dinamic; d) deloc",
          "wrong_option": "a) doar static",
          "correct_option": "c) static și dinamic",
          "explanation": "În ambele tipuri de acte motrice."
        },
        {
          "question": "7. Funcția educată în mod special este: a) digestivă; b) respiratorie; c) auditivă; d) vizuală",
          "wrong_option": "a) digestivă",
          "correct_option": "b) respiratorie",
          "explanation": "Menționată explicit în listă."
        },
        {
          "question": "8. Câte categorii de indici are dezvoltarea fizică? a) 1; b) 2; c) 3; d) 4",
          "wrong_option": "a) 1",
          "correct_option": "b) 2",
          "explanation": "Somatici și funcționali."
        },
        {
          "question": "9. Tonusul muscular urmărit trebuie să fie: a) minim; b) optim; c) rigid; d) absent",
          "wrong_option": "a) minim",
          "correct_option": "b) optim",
          "explanation": "Menținerea unui tonus muscular optim."
        },
        {
          "question": "10. Valorile de referință se raportează la: a) sportivi de elită; b) organismul sănătos la diferite vârste; c) arbitri; d) medie globală fixă",
          "wrong_option": "a) sportivi de elită",
          "correct_option": "b) organismul sănătos la diferite vârste",
          "explanation": "Cât mai apropiate de valorile vârstei."
        }
      ],
      "theoryBlocks": [
        {
          "type": "h3",
          "text": "DEFINITIE"
        },
        {
          "type": "def",
          "runs": [
            {
              "text": "Prin "
            },
            {
              "b": "dezvoltarea fizică"
            },
            {
              "text": " se înțelege \"rezultatul, precum și acțiunea îndreptată spre influențarea creșterii corecte și armonioase a organismului uman, concretizată în indici morfologici (somatici) și funcționali calitativ și proporționali, cât mai apropiați de valorile atribuite în acest sens organismului sănătos la diferite vârste \"."
            }
          ]
        },
        {
          "type": "h3",
          "text": "CATEGORII DE INDICI:"
        },
        {
          "type": "p",
          "runs": [
            {
              "text": "Dezvoltarea fizică/corporală presupune, două categorii de indici:"
            }
          ]
        },
        {
          "type": "ol",
          "start": 1,
          "items": [
            {
              "runs": [
                {
                  "b": "somatici/morfologici"
                },
                {
                  "text": " - care se văd, se observă cu \"ochiul liber\" sau se obțin prin măsurare: înălțimea corporală, greutatea corporală, perimetrele și diametrele la anumite niveluri corporale, lungimea segmentelor corpului etc.;"
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "funcționali/fiziologici"
                },
                {
                  "text": " - care nu se văd cu \"ochiul liber\", dar care constituie \"motorul\" organismului uman (dacă pe ceilalți indici îi acceptăm, metodologic vorbind, în postura de \"caroserie\" a organismului uman!) și care se obțin numai prin măsurare: frecvența cardiacă, frecvența respiratorie, capacitatea vitală/respiratorie, tensiunea arterială etc."
                }
              ]
            }
          ]
        },
        {
          "type": "h3",
          "text": "OBIECTIVE PRINCIPALE:"
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "b": "armonie între cele două categoric de indici"
                },
                {
                  "text": ";"
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "armonie/proporționalitate"
                },
                {
                  "text": " în interiorul indicilor somatici/morfologici (raportul dintre înălțimea și greutatea corporală);"
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "armonie între indicii funcționali/fiziologici"
                },
                {
                  "text": ";"
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "menținerea unui "
                },
                {
                  "b": "tonus muscular optim"
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "obținerea și menținerea unei "
                },
                {
                  "b": "atitudini corporale corecte"
                },
                {
                  "text": ", atât în actele motrice statice, cât și în cele dinamice;"
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "prevenirea"
                },
                {
                  "text": " atitudinilor și deficiențelor fizice;"
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "corectarea"
                },
                {
                  "text": " tuturor atitudinilor fizice deficiente și a unor deficiențe fizice"
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "educarea marilor funcții ale organismului"
                },
                {
                  "text": ", dar în mod special a "
                },
                {
                  "b": "funcției respiratorii"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "code": "1.5",
      "title": "1.5. CAPACITATEA MOTRICĂ",
      "theory": [
        "DEFINITIE:",
        "Prin capacitatea motrică se înțelege ansamblul posibilităților motrice naturale și dobândite prin care se pot realiza eforturi variate că structură și dozare. Capacitatea motrică este un potențial uman dinamic (progresiv sau regresiv în ontogeneză) dat de unitatea dialectică dintre calitățile și deprinderile sau priceperile motrice \".",
        "Capacitatea motrică mai este denumită și “capacitate fizică” sau capacitate psiho-motrică"
      ],
      "flashcards": [
        {
          "q": "Capacitatea motrică",
          "a": "Ansamblul posibilităților motrice naturale și dobândite pentru eforturi variate."
        },
        {
          "q": "Dinamica ei",
          "a": "Potențial dinamic (progresiv sau regresiv în ontogeneză)."
        },
        {
          "q": "Sinonime",
          "a": "Capacitate fizică sau capacitate psiho-motrică."
        }
      ],
      "quiz": [
        "1. Capacitatea motrică este un potențial: a) static; b) dinamic; c) fix; d) ereditar exclusiv — Răspuns: b. Explicație: Poate fi progresiv sau regresiv în ontogeneză.",
        "2. Este dată de unitatea dintre calități și: a) reguli; b) deprinderi/priceperi motrice; c) arbitri; d) echipament — Răspuns: b. Explicație: Unitate dialectică.",
        "3. Altă denumire menționată este: a) capacitate psiho-motrică; b) forță absolută; c) rezistență; d) viteză — Răspuns: a. Explicație: Menționată în text."
      ],
      "cloze": [
        "1. Capacitatea motrică este un potențial uman ______. [dinamic] — Explicație: Progresiv sau regresiv."
      ],
      "mistakes": [
        {
          "question": "1. Capacitatea motrică este un potențial: a) static; b) dinamic; c) fix; d) ereditar exclusiv",
          "wrong_option": "a) static",
          "correct_option": "b) dinamic",
          "explanation": "Poate fi progresiv sau regresiv în ontogeneză."
        },
        {
          "question": "2. Este dată de unitatea dintre calități și: a) reguli; b) deprinderi/priceperi motrice; c) arbitri; d) echipament",
          "wrong_option": "a) reguli",
          "correct_option": "b) deprinderi/priceperi motrice",
          "explanation": "Unitate dialectică."
        },
        {
          "question": "3. Altă denumire menționată este: a) capacitate psiho-motrică; b) forță absolută; c) rezistență; d) viteză",
          "wrong_option": "b) forță absolută",
          "correct_option": "a) capacitate psiho-motrică",
          "explanation": "Menționată în text."
        }
      ],
      "theoryBlocks": [
        {
          "type": "h3",
          "text": "DEFINITIE:"
        },
        {
          "type": "def",
          "runs": [
            {
              "text": "Prin "
            },
            {
              "b": "capacitatea motrică"
            },
            {
              "text": " se înțelege ansamblul posibilităților motrice naturale și dobândite prin care se pot realiza eforturi variate că structură și dozare. Capacitatea motrică este un "
            },
            {
              "b": "potențial uman dinamic"
            },
            {
              "text": " (progresiv sau regresiv în ontogeneză) dat de unitatea dialectică dintre calitățile și deprinderile sau priceperile motrice \"."
            }
          ]
        },
        {
          "type": "p",
          "runs": [
            {
              "text": "Capacitatea motrică mai este denumită și "
            },
            {
              "b": "“capacitate fizică”"
            },
            {
              "text": " sau "
            },
            {
              "b": "capacitate psiho-motrică"
            }
          ]
        }
      ]
    },
    {
      "code": "1.6",
      "title": "1.6. DEPRINDERILE MOTRICE",
      "theory": [
        "DEFINITIE",
        "Sunt acțiuni motrice umane însușite pe parcursul vieții individuale (ontogeneză), prin exersare conștientă și sistematică.",
        "Se formează/însușesc atât în practica vieții (mai ales unele din deprinderile de bază și utilitar-aplicative: mers, alergare, transport de obiecte/ \"greutăți\", săritură etc.), dar și în procese instructiv-educative special organizate, de tip educație fizică sau antrenament sportiv (mai ales deprinderile specifice sporturilor: pase, dribling, rostogoliri, aruncări la poartă sau la coș, șuturi la poartă, lovituri de atac la volei etc.)."
      ],
      "flashcards": [
        {
          "q": "Deprinderile motrice",
          "a": "Acțiuni motrice însușite în ontogeneză prin exersare conștientă și sistematică."
        },
        {
          "q": "Exemple de bază/utilitar-aplicative",
          "a": "Mers, alergare, transport de greutăți, săritură."
        }
      ],
      "quiz": [
        "1. Deprinderile motrice se însușesc prin: a) hazard; b) exersare conștientă și sistematică; c) imitație pasivă; d) repaus — Răspuns: b. Explicație: Definiția explicită.",
        "2. Exemplu de deprindere specifică sporturilor: a) respirație; b) dribling; c) digestie; d) somn — Răspuns: b. Explicație: Menționat în text.",
        "3. Se formează în ontogeneză, adică: a) în filogeneză; b) pe parcursul vieții individuale; c) la naștere; d) doar la bătrânețe — Răspuns: b. Explicație: Dezvoltare individuală."
      ],
      "cloze": [
        "1. Deprinderile motrice se însușesc prin exersare ______ și sistematică. [conștientă] — Explicație: Alături de caracterul sistematic."
      ],
      "mistakes": [
        {
          "question": "1. Deprinderile motrice se însușesc prin: a) hazard; b) exersare conștientă și sistematică; c) imitație pasivă; d) repaus",
          "wrong_option": "a) hazard",
          "correct_option": "b) exersare conștientă și sistematică",
          "explanation": "Definiția explicită."
        },
        {
          "question": "2. Exemplu de deprindere specifică sporturilor: a) respirație; b) dribling; c) digestie; d) somn",
          "wrong_option": "a) respirație",
          "correct_option": "b) dribling",
          "explanation": "Menționat în text."
        },
        {
          "question": "3. Se formează în ontogeneză, adică: a) în filogeneză; b) pe parcursul vieții individuale; c) la naștere; d) doar la bătrânețe",
          "wrong_option": "a) în filogeneză",
          "correct_option": "b) pe parcursul vieții individuale",
          "explanation": "Dezvoltare individuală."
        }
      ],
      "theoryBlocks": [
        {
          "type": "h3",
          "text": "DEFINITIE"
        },
        {
          "type": "def",
          "runs": [
            {
              "text": "Sunt "
            },
            {
              "b": "acțiuni motrice umane"
            },
            {
              "text": " însușite pe parcursul vieții individuale ("
            },
            {
              "b": "ontogeneză"
            },
            {
              "text": "), prin "
            },
            {
              "b": "exersare conștientă și sistematică"
            },
            {
              "text": "."
            }
          ]
        },
        {
          "type": "p",
          "runs": [
            {
              "text": "Se formează/însușesc atât în "
            },
            {
              "b": "practica vieții"
            },
            {
              "text": " (mai ales unele din deprinderile de bază și utilitar-aplicative: mers, alergare, transport de obiecte/ \"greutăți\", săritură etc.), dar și în "
            },
            {
              "b": "procese instructiv-educative special organizate"
            },
            {
              "text": ", de tip educație fizică sau antrenament sportiv (mai ales deprinderile specifice sporturilor: pase, dribling, rostogoliri, aruncări la poartă sau la coș, șuturi la poartă, lovituri de atac la volei etc.)."
            }
          ]
        }
      ]
    },
    {
      "code": "1.7",
      "title": "1.7. PRICEPERILE MOTRICE",
      "theory": [
        "DEFINITIE:",
        "Priceperile motrice denumite și “abilitati” sunt actiuni motrice insusite in ontogeneza umana, prin exersare sistemamtica, constand in capacitatea de folosire eficienta a deprinderilor motrice cunoscute in conditii variabile si neprevazute. Exprima maiestria motrica a indivizilor umani, mai ales in situatii competitive.",
        "Priceperile motrice sunt componente neautomatizate ale activității motrice voluntare umane, deoarece sunt dependente de condiții variabile, nestandardizate. Principala cale de formare a priceperilor motrice este de tip euristic, modalitatea cea mai frecvent folosită fiind problematizarea."
      ],
      "flashcards": [
        {
          "q": "Priceperile motrice (abilități)",
          "a": "Capacitatea de folosire eficientă a deprinderilor în condiții variabile și neprevăzute."
        },
        {
          "q": "Calea principală de formare",
          "a": "Euristică (frecvent problematizarea)."
        }
      ],
      "quiz": [
        "1. Priceperile motrice sunt componente: a) automatizate; b) neautomatizate; c) reflexe; d) involuntare — Răspuns: b. Explicație: Depind de condiții variabile.",
        "2. Modalitatea frecventă de formare este: a) dictarea; b) problematizarea; c) memorarea; d) cronometrarea — Răspuns: b. Explicație: Abordare euristică.",
        "3. Exprimă în special: a) măiestria motrică; b) forța maximă; c) suplețea; d) statura — Răspuns: a. Explicație: Mai ales în situații competitive."
      ],
      "cloze": [
        "1. Priceperile motrice sunt componente ______ ale activității motrice. [neautomatizate] — Explicație: Se adaptează la neprevăzut."
      ],
      "mistakes": [
        {
          "question": "1. Priceperile motrice sunt componente: a) automatizate; b) neautomatizate; c) reflexe; d) involuntare",
          "wrong_option": "a) automatizate",
          "correct_option": "b) neautomatizate",
          "explanation": "Depind de condiții variabile."
        },
        {
          "question": "2. Modalitatea frecventă de formare este: a) dictarea; b) problematizarea; c) memorarea; d) cronometrarea",
          "wrong_option": "a) dictarea",
          "correct_option": "b) problematizarea",
          "explanation": "Abordare euristică."
        },
        {
          "question": "3. Exprimă în special: a) măiestria motrică; b) forța maximă; c) suplețea; d) statura",
          "wrong_option": "b) forța maximă",
          "correct_option": "a) măiestria motrică",
          "explanation": "Mai ales în situații competitive."
        }
      ],
      "theoryBlocks": [
        {
          "type": "h3",
          "text": "DEFINITIE:"
        },
        {
          "type": "def",
          "runs": [
            {
              "b": "Priceperile motrice"
            },
            {
              "text": " denumite și "
            },
            {
              "b": "“abilitati”"
            },
            {
              "text": " sunt actiuni motrice insusite in ontogeneza umana, prin exersare sistemamtica, constand in capacitatea de folosire eficienta a deprinderilor motrice cunoscute in "
            },
            {
              "b": "conditii variabile si neprevazute"
            },
            {
              "text": ". Exprima maiestria motrica a indivizilor umani, mai ales in situatii competitive."
            }
          ]
        },
        {
          "type": "p",
          "runs": [
            {
              "text": "Priceperile motrice sunt "
            },
            {
              "b": "componente neautomatizate"
            },
            {
              "text": " ale activității motrice voluntare umane, deoarece sunt dependente de condiții variabile, nestandardizate. Principala cale de formare a priceperilor motrice este de tip euristic, modalitatea cea mai frecvent folosită fiind "
            },
            {
              "b": "problematizarea"
            },
            {
              "text": "."
            }
          ]
        }
      ]
    },
    {
      "code": "1.8",
      "title": "1.8. CALITĂȚILE MOTRICE",
      "theory": [
        "DEFINITIE",
        "Sunt însușiri ale organismului uman, care se pot dezvolta/educa în ontogeneză. Se mai numesc și \"calități fizice\". Sunt de două categorii: de bază și specifice.",
        "Calitățile motrice sunt de două feluri:",
        "de bază: viteza, îndemânarea, rezistența și forța (codificat V1RF!); unii autori adaugă mobilitatea și suplețea; alți autori (puțini ca număr și fragili în stăpânirea terminologiei românești!) nu includ îndemânarea în această categorie",
        "specifice cele implicate prioritar în practicarea ramurilor și probelor sportive."
      ],
      "flashcards": [
        {
          "q": "Calitățile motrice de bază",
          "a": "Viteza, îndemânarea, rezistența și forța (V1RF)."
        },
        {
          "q": "Calitățile motrice specifice",
          "a": "Cele implicate prioritar în ramuri și probe sportive."
        }
      ],
      "quiz": [
        "1. Codificarea V1RF desemnează: a) 4 calități de bază; b) 4 sporturi; c) 4 sisteme; d) 4 etape — Răspuns: a. Explicație: Viteza, îndemânarea, rezistența, forța.",
        "2. Calitățile motrice se pot: a) dezvolta/educa în ontogeneză; b) doar moșteni; c) elimina; d) ignora — Răspuns: a. Explicație: Sunt educabile.",
        "3. Categoriile principale sunt: a) de bază și specifice; b) interne și externe; c) active și pasive; d) teoretice și practice — Răspuns: a. Explicație: Două categorii."
      ],
      "cloze": [
        "1. Calitățile motrice de bază sunt: viteza, îndemânarea, rezistența și ______. [forța] — Explicație: Codificat V1RF."
      ],
      "mistakes": [
        {
          "question": "1. Codificarea V1RF desemnează: a) 4 calități de bază; b) 4 sporturi; c) 4 sisteme; d) 4 etape",
          "wrong_option": "b) 4 sporturi",
          "correct_option": "a) 4 calități de bază",
          "explanation": "Viteza, îndemânarea, rezistența, forța."
        },
        {
          "question": "2. Calitățile motrice se pot: a) dezvolta/educa în ontogeneză; b) doar moșteni; c) elimina; d) ignora",
          "wrong_option": "b) doar moșteni",
          "correct_option": "a) dezvolta/educa în ontogeneză",
          "explanation": "Sunt educabile."
        },
        {
          "question": "3. Categoriile principale sunt: a) de bază și specifice; b) interne și externe; c) active și pasive; d) teoretice și practice",
          "wrong_option": "b) interne și externe",
          "correct_option": "a) de bază și specifice",
          "explanation": "Două categorii."
        }
      ],
      "theoryBlocks": [
        {
          "type": "h3",
          "text": "DEFINITIE"
        },
        {
          "type": "def",
          "runs": [
            {
              "text": "Sunt "
            },
            {
              "b": "însușiri ale organismului uman"
            },
            {
              "text": ", care se pot dezvolta/educa în ontogeneză. Se mai numesc și "
            },
            {
              "b": "\"calități fizice\""
            },
            {
              "text": ". Sunt de două categorii: "
            },
            {
              "b": "de bază"
            },
            {
              "text": " și "
            },
            {
              "b": "specifice"
            },
            {
              "text": "."
            }
          ]
        },
        {
          "type": "p",
          "runs": [
            {
              "text": "Calitățile motrice sunt de două feluri:"
            }
          ]
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "b": "de bază:"
                },
                {
                  "text": " viteza, îndemânarea, rezistența și forța (codificat V1RF!); unii autori adaugă mobilitatea și suplețea; alți autori (puțini ca număr și fragili în stăpânirea terminologiei românești!) nu includ îndemânarea în această categorie"
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "specifice"
                },
                {
                  "text": " cele implicate prioritar în practicarea ramurilor și probelor sportive."
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "code": "1.9",
      "title": "1.9. EXERCIȚIUL FIZIC",
      "theory": [
        "DEFINITIE:",
        "Se mai numește și \"gest motric\", el este un act motric repetat sistematic si constient in vererea realizarii obiectivelor educatiei fizice si sportului (Carstea) sau actiunea motrica cu valoare instrumental conceputa si programata in vederea realizarii obiectivelor educatiei fizice si sportului (Dragnea)",
        "Exercițiul fizic, pentru a fi deosebit de alte acte motrice umane, se efectuează conștient și sistematic, după reguli metodologice riguros științifice, numai pentru a fi îndeplinite obiectivele specifice activităților motrice din domeniu."
      ],
      "flashcards": [
        {
          "q": "Exercițiul fizic",
          "a": "Act/acțiune motrică repetată conștient și sistematic pentru realizarea obiectivelor EFS."
        },
        {
          "q": "Sinonime/repere",
          "a": "Gest motric (Cârștea); acțiune motrică instrumentală (Dragnea)."
        }
      ],
      "quiz": [
        "1. Exercițiul fizic se efectuează: a) întâmplător; b) conștient și sistematic; c) inconștient; d) fără reguli — Răspuns: b. Explicație: Respectă reguli metodologice.",
        "2. La Cârștea se mai numește: a) gest motric; b) reflex; c) loisir; d) record — Răspuns: a. Explicație: Menționat în definiție.",
        "3. Scopul său este: a) realizarea obiectivelor EFS; b) oboseala; c) izolarea; d) improvizația — Răspuns: a. Explicație: Subordonat obiectivelor."
      ],
      "cloze": [
        "1. Exercițiul fizic se mai numește și ______ motric. [gest] — Explicație: Conform lui Cârștea."
      ],
      "mistakes": [
        {
          "question": "1. Exercițiul fizic se efectuează: a) întâmplător; b) conștient și sistematic; c) inconștient; d) fără reguli",
          "wrong_option": "a) întâmplător",
          "correct_option": "b) conștient și sistematic",
          "explanation": "Respectă reguli metodologice."
        },
        {
          "question": "2. La Cârștea se mai numește: a) gest motric; b) reflex; c) loisir; d) record",
          "wrong_option": "b) reflex",
          "correct_option": "a) gest motric",
          "explanation": "Menționat în definiție."
        },
        {
          "question": "3. Scopul său este: a) realizarea obiectivelor EFS; b) oboseala; c) izolarea; d) improvizația",
          "wrong_option": "b) oboseala",
          "correct_option": "a) realizarea obiectivelor EFS",
          "explanation": "Subordonat obiectivelor."
        }
      ],
      "theoryBlocks": [
        {
          "type": "h3",
          "text": "DEFINITIE:"
        },
        {
          "type": "def",
          "runs": [
            {
              "text": "Se mai numește și "
            },
            {
              "b": "\"gest motric\""
            },
            {
              "text": ", el este un act motric repetat sistematic si constient in vererea realizarii obiectivelor educatiei fizice si sportului "
            },
            {
              "b": "(Carstea)"
            },
            {
              "text": " sau actiunea motrica cu valoare instrumental conceputa si programata in vederea realizarii obiectivelor educatiei fizice si sportului "
            },
            {
              "b": "(Dragnea)"
            }
          ]
        },
        {
          "type": "p",
          "runs": [
            {
              "text": "Exercițiul fizic, pentru a fi deosebit de alte acte motrice umane, se efectuează "
            },
            {
              "b": "conștient și sistematic"
            },
            {
              "text": ", după "
            },
            {
              "b": "reguli metodologice riguros științifice"
            },
            {
              "text": ", numai pentru a fi îndeplinite obiectivele specifice activităților motrice din domeniu."
            }
          ]
        }
      ]
    },
    {
      "code": "1.10",
      "title": "1.10. MIȘCAREA OMULUI (MOTRICITATEA)",
      "theory": [
        "Definitie:",
        "Se mai numește și \"motricitatea omului\". Este un termen ce desemneaza o schimbare de pozitie si transformare suferita de un corp sau de una din partile sale, o iesire din starea de imobilitate, stabilitate, o schimbare a pozitiei corpului in spatiu in raport cu unele repere fixe (Dragnea)",
        "Mișcarea sau motricitatea omului este de diferite tipuri (ciclică, aciclică, activă, pasivă, voluntară, involuntară, uniformă, neuniformă etc.) și are caracteristici spațiale, temporale, energetice etc.",
        "Elementele componente ale mișcării/motricității omului au fost grupate următoarele trei categorii:",
        "1. Actele motrice, care sunt fapte simple de comportare realizate în mod voluntar pentru îndeplinirea unor acțiuni sau activități motrice. Un act motric special este exercițiul fizic.",
        "2. Acțiunile motrice, care sunt ansambluri de acte motrice astfel structurate încât realizează toturi unitare în scopul realizării unor sarcini imediate. (de exemplu - deprinderile și priceperile motrice, , sunt acțiuni motrice reprezentative.)",
        "3. Activitățile motrice, care sunt ansambluri de acțiuni motrice încadrate într-un sistem coerent de idei, reguli și forme de organizare în vederea obținerii unui efect complex de adaptare a organismului uman și de perfecționare a dinamicii acestuia, în concordanță cu obiective bine precizate.",
        "Activitățile motrice fundamentale din domeniu sunt:",
        "-educația fizică,",
        "-antrenamentul sportiv,",
        "-activitatea competițional/sportivă,",
        "-activitatea motrică recuperatorie și alte",
        "- alte activități motrice de timp liber."
      ],
      "flashcards": [
        {
          "q": "Cele 3 categorii componente",
          "a": "Acte motrice, acțiuni motrice, activități motrice."
        },
        {
          "q": "Tipuri de mișcare",
          "a": "Ciclică, aciclică, activă, pasivă, voluntară, involuntară, uniformă, neuniformă."
        }
      ],
      "quiz": [
        "1. Un act motric special este: a) recordul; b) exercițiul fizic; c) arbitrajul; d) clasamentul — Răspuns: b. Explicație: Menționat la punctul 1.",
        "2. Acțiunile motrice reprezentative sunt: a) deprinderile și priceperile motrice; b) pulsul; c) tensiunea; d) regulile — Răspuns: a. Explicație: Menționat la punctul 2.",
        "3. Activitățile motrice includ: a) educația fizică; b) somnul; c) digestia; d) lectura — Răspuns: a. Explicație: Printre activitățile fundamentale."
      ],
      "cloze": [
        "1. Elementele motricității sunt grupate în acte, acțiuni și ______ motrice. [activități] — Explicație: Trei niveluri de structurare."
      ],
      "mistakes": [
        {
          "question": "1. Un act motric special este: a) recordul; b) exercițiul fizic; c) arbitrajul; d) clasamentul",
          "wrong_option": "a) recordul",
          "correct_option": "b) exercițiul fizic",
          "explanation": "Menționat la punctul 1."
        },
        {
          "question": "2. Acțiunile motrice reprezentative sunt: a) deprinderile și priceperile motrice; b) pulsul; c) tensiunea; d) regulile",
          "wrong_option": "b) pulsul",
          "correct_option": "a) deprinderile și priceperile motrice",
          "explanation": "Menționat la punctul 2."
        },
        {
          "question": "3. Activitățile motrice includ: a) educația fizică; b) somnul; c) digestia; d) lectura",
          "wrong_option": "b) somnul",
          "correct_option": "a) educația fizică",
          "explanation": "Printre activitățile fundamentale."
        }
      ],
      "theoryBlocks": [
        {
          "type": "h3",
          "text": "Definitie:"
        },
        {
          "type": "def",
          "runs": [
            {
              "text": "Se mai numește și "
            },
            {
              "b": "\"motricitatea omului\""
            },
            {
              "text": ". Este un termen ce desemneaza o schimbare de pozitie si transformare suferita de un corp sau de una din partile sale, o iesire din starea de imobilitate, stabilitate, o schimbare a pozitiei corpului in spatiu in raport cu unele repere fixe "
            },
            {
              "b": "(Dragnea)"
            }
          ]
        },
        {
          "type": "p",
          "runs": [
            {
              "b": "Mișcarea sau motricitatea omului"
            },
            {
              "text": " este de diferite tipuri (ciclică, aciclică, activă, pasivă, voluntară, involuntară, uniformă, neuniformă etc.) și are caracteristici spațiale, temporale, energetice etc."
            }
          ]
        },
        {
          "type": "p",
          "runs": [
            {
              "text": "Elementele componente ale mișcării/motricității omului au fost grupate următoarele trei categorii:"
            }
          ]
        },
        {
          "type": "ol",
          "start": 1,
          "items": [
            {
              "runs": [
                {
                  "b": "Actele motrice"
                },
                {
                  "text": ", care sunt fapte simple de comportare realizate în mod voluntar pentru îndeplinirea unor acțiuni sau activități motrice. Un act motric special este exercițiul fizic."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Acțiunile motrice"
                },
                {
                  "text": ", care sunt ansambluri de acte motrice astfel structurate încât realizează toturi unitare în scopul realizării unor sarcini imediate. (de exemplu - deprinderile și priceperile motrice, , sunt acțiuni motrice reprezentative.)"
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Activitățile motrice"
                },
                {
                  "text": ", care sunt ansambluri de acțiuni motrice încadrate într-un sistem coerent de idei, reguli și forme de organizare în vederea obținerii unui efect complex de adaptare a organismului uman și de perfecționare a dinamicii acestuia, în concordanță cu obiective bine precizate."
                }
              ]
            }
          ]
        },
        {
          "type": "h3",
          "text": "Activitățile motrice fundamentale din domeniu sunt:"
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "text": "educația fizică,"
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "antrenamentul sportiv,"
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "activitatea competițional/sportivă,"
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "activitatea motrică recuperatorie și alte"
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "alte activități motrice de timp liber."
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "code": "1.11",
      "title": "1.11. CULTURA FIZICĂ",
      "theory": [
        "DEFINITIE",
        "Este o componentă deosebit de importantă și interesantă a culturii universal e, care sintetizează toate valorile materiale și spirituale puse în slujba dezvoltării personalității umane. Ea sintetizează toate valorile (legități, instituții, bunuri materiale, etc.) menite a fructifica exercițiile fizice în scopul perfecționării potențialului biologic, spiritual și motric al omului.",
        "Sfera culturii este deosebit de larga.",
        "In aceasta sfera, după opinia majoritatii specialistilor, intra următoarele categorii de valori:",
        "a)valori create în scopul organizării superioare a practicării exercițiilor fizice de-a lungul istoriei sociale, concretizate în urmatoarele elemente:",
        "- discipline științifice în domeniu;",
        "- regulamente competiționale (îmbunătățite permanent);",
        "- performanțe motrice (unele în postura de recorduri);",
        "- măiestria tehnică și tactică; etc.",
        "b)Valori create în dezvoltarea filogenetica a omului, concretizate în următoarele elemente:",
        "- armonioasa și corecta dezvoltare fizică a ființei umane, practicante a exercițiilor fizice;",
        "- idealul despre dezvoltarea armonioasă corporală umană",
        "c)Valori create în procesul direct de practicare a exercițiilor fizice , care sunt de natură materială sau create prin spectacolul sportiv.",
        "d)Valori de ordin spiritual, gânduri și reflecții scrise despre practicarea exercițiilor fizice, despre unele proiecte de bate materiale sau instalați sportive etc."
      ],
      "flashcards": [
        {
          "q": "Cultura fizică",
          "a": "Componentă a culturii universale ce sintetizează valorile materiale și spirituale puse în slujba omului."
        },
        {
          "q": "Categorii de valori",
          "a": "Organizatorice/științifice, filogenetice, directe/spectacol, spirituale."
        }
      ],
      "quiz": [
        "1. Cultura fizică este o componentă a: a) culturii universale; b) economiei; c) dreptului; d) meteorologiei — Răspuns: a. Explicație: Definiția din text.",
        "2. Regulamentele competiționale intră la: a) valori de organizare superioară; b) valori amotrice; c) oboseală; d) odihnă — Răspuns: a. Explicație: Categoria a.",
        "3. Valori de ordin spiritual includ: a) gânduri și reflecții scrise; b) cronometre; c) mingi; d) stadioane — Răspuns: a. Explicație: Categoria d."
      ],
      "cloze": [
        "1. Cultura fizică sintetizează valori materiale și ______. [spirituale] — Explicație: În slujba dezvoltării personalității."
      ],
      "mistakes": [
        {
          "question": "1. Cultura fizică este o componentă a: a) culturii universale; b) economiei; c) dreptului; d) meteorologiei",
          "wrong_option": "b) economiei",
          "correct_option": "a) culturii universale",
          "explanation": "Definiția din text."
        },
        {
          "question": "2. Regulamentele competiționale intră la: a) valori de organizare superioară; b) valori amotrice; c) oboseală; d) odihnă",
          "wrong_option": "b) valori amotrice",
          "correct_option": "a) valori de organizare superioară",
          "explanation": "Categoria a."
        },
        {
          "question": "3. Valori de ordin spiritual includ: a) gânduri și reflecții scrise; b) cronometre; c) mingi; d) stadioane",
          "wrong_option": "b) cronometre",
          "correct_option": "a) gânduri și reflecții scrise",
          "explanation": "Categoria d."
        }
      ],
      "theoryBlocks": [
        {
          "type": "h3",
          "text": "DEFINITIE"
        },
        {
          "type": "def",
          "runs": [
            {
              "text": "Este o componentă deosebit de importantă și interesantă a "
            },
            {
              "b": "culturii universal e"
            },
            {
              "text": ", care sintetizează toate "
            },
            {
              "b": "valorile materiale și spirituale"
            },
            {
              "text": " puse în slujba dezvoltării personalității umane. Ea sintetizează toate valorile (legități, instituții, bunuri materiale, etc.) menite a fructifica exercițiile fizice în scopul perfecționării potențialului biologic, spiritual și motric al omului."
            }
          ]
        },
        {
          "type": "p",
          "runs": [
            {
              "text": "Sfera culturii este deosebit de larga."
            }
          ]
        },
        {
          "type": "p",
          "runs": [
            {
              "text": "In aceasta sfera, după opinia majoritatii specialistilor, intra următoarele categorii de valori:"
            }
          ]
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "b": "a)"
                },
                {
                  "text": "valori create în scopul organizării superioare a practicării exercițiilor fizice de-a lungul istoriei sociale, concretizate în urmatoarele elemente:"
                }
              ],
              "children": [
                [
                  {
                    "text": "discipline științifice în domeniu;"
                  }
                ],
                [
                  {
                    "text": "regulamente competiționale (îmbunătățite permanent);"
                  }
                ],
                [
                  {
                    "text": "performanțe motrice (unele în postura de recorduri);"
                  }
                ],
                [
                  {
                    "text": "măiestria tehnică și tactică; etc."
                  }
                ]
              ]
            },
            {
              "runs": [
                {
                  "b": "b)"
                },
                {
                  "text": "Valori create în dezvoltarea filogenetica a omului, concretizate în următoarele elemente:"
                }
              ],
              "children": [
                [
                  {
                    "text": "armonioasa și corecta dezvoltare fizică a ființei umane, practicante a exercițiilor fizice;"
                  }
                ],
                [
                  {
                    "text": "idealul despre dezvoltarea armonioasă corporală umană"
                  }
                ]
              ]
            },
            {
              "runs": [
                {
                  "b": "c)"
                },
                {
                  "text": "Valori create în procesul direct de practicare a exercițiilor fizice , care sunt de natură materială sau create prin spectacolul sportiv."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "d)"
                },
                {
                  "text": "Valori de ordin spiritual, gânduri și reflecții scrise despre practicarea exercițiilor fizice, despre unele proiecte de bate materiale sau instalați sportive etc."
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "code": "1.12",
      "title": "1.12. EFORT FIZIC",
      "theory": [
        "DEFINITIE:",
        "Efortul este un proces de învingere conștientă a solicitărilor, în vederea atingerii unui bun nivel de pregătire (A.Dragnea); componentă a activității fizice sau intelectuale, reprezintă capacitatea psiho-fizică a omului de a presta activități caracterizate prin indici superiori de solicitare."
      ],
      "flashcards": [
        {
          "q": "Efortul (A. Dragnea)",
          "a": "Proces de învingere conștientă a solicitărilor pentru atingerea unui bun nivel de pregătire."
        }
      ],
      "quiz": [
        "1. Efortul presupune: a) învingere conștientă a solicitărilor; b) pasivitate; c) somn; d) absența scopului — Răspuns: a. Explicație: Definiția lui A. Dragnea.",
        "2. Poate fi componentă a activității: a) doar fizice; b) fizice sau intelectuale; c) doar estetice; d) doar sociale — Răspuns: b. Explicație: Menționat explicit.",
        "3. Reprezintă capacitatea: a) psiho-fizică; b) financiară; c) juridică; d) tehnică — Răspuns: a. Explicație: De a presta activități cu indici superiori."
      ],
      "cloze": [
        "1. Efortul este un proces de ______ conștientă a solicitărilor. [învingere] — Explicație: Conform lui A. Dragnea."
      ],
      "mistakes": [
        {
          "question": "1. Efortul presupune: a) învingere conștientă a solicitărilor; b) pasivitate; c) somn; d) absența scopului",
          "wrong_option": "b) pasivitate",
          "correct_option": "a) învingere conștientă a solicitărilor",
          "explanation": "Definiția lui A. Dragnea."
        },
        {
          "question": "2. Poate fi componentă a activității: a) doar fizice; b) fizice sau intelectuale; c) doar estetice; d) doar sociale",
          "wrong_option": "a) doar fizice",
          "correct_option": "b) fizice sau intelectuale",
          "explanation": "Menționat explicit."
        },
        {
          "question": "3. Reprezintă capacitatea: a) psiho-fizică; b) financiară; c) juridică; d) tehnică",
          "wrong_option": "b) financiară",
          "correct_option": "a) psiho-fizică",
          "explanation": "De a presta activități cu indici superiori."
        }
      ],
      "theoryBlocks": [
        {
          "type": "h3",
          "text": "DEFINITIE:"
        },
        {
          "type": "def",
          "runs": [
            {
              "b": "Efortul"
            },
            {
              "text": " este un proces de învingere conștientă a solicitărilor, în vederea atingerii unui bun nivel de pregătire "
            },
            {
              "b": "(A.Dragnea)"
            },
            {
              "text": "; componentă a activității fizice sau intelectuale, reprezintă capacitatea psiho-fizică a omului de a presta activități caracterizate prin indici superiori de solicitare."
            }
          ]
        }
      ]
    },
    {
      "code": "1.13",
      "title": "1.13. ACT MOTRIC",
      "theory": [
        "DEFINITIE:",
        "– reprezintă faptul simplu de comportare realizat prin mușchii scheletici in vederea obținerii unui efect elementar de adaptare sau de construire a unei acțiuni motrice. Producerea unui act motric voluntar se bazează pe trei sisteme mari: informațional, reglator, efector.",
        "exemple de acte motrice: extensia gambei pe coapsa, flexia antebratului pe brat, strangerea degetelor in pumn etc"
      ],
      "flashcards": [
        {
          "q": "Actul motric",
          "a": "Fapt simplu de comportare prin mușchii scheletici pentru un efect elementar."
        },
        {
          "q": "3 sisteme la actul voluntar",
          "a": "Informațional, reglator, efector."
        }
      ],
      "quiz": [
        "1. Care NU este sistem al actului motric voluntar? a) informațional; b) reglator; c) efector; d) digestiv — Răspuns: d. Explicație: Sunt trei sisteme: informațional, reglator, efector.",
        "2. Exemplu de act motric: a) flexia antebrațului pe braț; b) un meci întreg; c) un turneu; d) un cantonament — Răspuns: a. Explicație: Mișcare simplă.",
        "3. Se realizează prin: a) mușchii scheletici; b) oase; c) nervi izolați; d) ligamente — Răspuns: a. Explicație: Definiția din text."
      ],
      "cloze": [
        "1. Actul motric voluntar se bazează pe sistemele informațional, reglator și ______. [efector] — Explicație: Al treilea sistem."
      ],
      "mistakes": [
        {
          "question": "1. Care NU este sistem al actului motric voluntar? a) informațional; b) reglator; c) efector; d) digestiv",
          "wrong_option": "a) informațional",
          "correct_option": "d) digestiv",
          "explanation": "Sunt trei sisteme: informațional, reglator, efector."
        },
        {
          "question": "2. Exemplu de act motric: a) flexia antebrațului pe braț; b) un meci întreg; c) un turneu; d) un cantonament",
          "wrong_option": "b) un meci întreg",
          "correct_option": "a) flexia antebrațului pe braț",
          "explanation": "Mișcare simplă."
        },
        {
          "question": "3. Se realizează prin: a) mușchii scheletici; b) oase; c) nervi izolați; d) ligamente",
          "wrong_option": "b) oase",
          "correct_option": "a) mușchii scheletici",
          "explanation": "Definiția din text."
        }
      ],
      "theoryBlocks": [
        {
          "type": "h3",
          "text": "DEFINITIE:"
        },
        {
          "type": "def",
          "runs": [
            {
              "text": "reprezintă "
            },
            {
              "b": "faptul simplu de comportare"
            },
            {
              "text": " realizat prin mușchii scheletici in vederea obținerii unui efect elementar de adaptare sau de construire a unei acțiuni motrice. Producerea unui act motric voluntar se bazează pe trei sisteme mari: "
            },
            {
              "b": "informațional, reglator, efector"
            },
            {
              "text": "."
            }
          ]
        },
        {
          "type": "p",
          "runs": [
            {
              "b": "exemple de acte motrice:"
            },
            {
              "text": " extensia gambei pe coapsa, flexia antebratului pe brat, strangerea degetelor in pumn etc"
            }
          ]
        }
      ]
    },
    {
      "code": "1.14",
      "title": "1.14. ACȚIUNEA MOTRICA",
      "theory": [
        "DEFINITIE:",
        "-este un ansamblu de acte motrice astfel structurate încât realizează un tot unitar in scopul rezolvării unor sarcini imediate care pot fi izolate sau înglobate în cadrul unei activitati motrice. Acțiunile motrice se „clădesc” pe acte motrice precise si automatizate. Dezvoltarea acțiunilor motrice se bazează pe: combinarea actelor motrice, exersarea si coordonarea actelor motrice in condiții standard si apoi schimbătoare. Acțiunile motrice au structuri bine definite, fiind grupate sub forma deprinderilor motrice."
      ],
      "flashcards": [
        {
          "q": "Acțiunea motrică",
          "a": "Ansamblu unitar de acte motrice pentru rezolvarea unor sarcini imediate."
        },
        {
          "q": "Dezvoltarea ei",
          "a": "Combinare, exersare și coordonare în condiții standard și apoi schimbătoare."
        }
      ],
      "quiz": [
        "1. Acțiunile motrice se „clădesc” pe: a) acte motrice precise și automatizate; b) reguli; c) arbitri; d) statistici — Răspuns: a. Explicație: Definiția din text.",
        "2. Condițiile de coordonare evoluează de la standard la: a) schimbătoare; b) statice; c) absente; d) fixe — Răspuns: a. Explicație: Adaptare progresivă.",
        "3. Sunt grupate sub forma: a) deprinderilor motrice; b) recordurilor; c) bugetelor; d) clasamentelor — Răspuns: a. Explicație: Structuri bine definite."
      ],
      "cloze": [
        "1. Acțiunile motrice rezolvă sarcini ______. [imediate] — Explicație: Izolate sau integrate."
      ],
      "mistakes": [
        {
          "question": "1. Acțiunile motrice se „clădesc” pe: a) acte motrice precise și automatizate; b) reguli; c) arbitri; d) statistici",
          "wrong_option": "b) reguli",
          "correct_option": "a) acte motrice precise și automatizate",
          "explanation": "Definiția din text."
        },
        {
          "question": "2. Condițiile de coordonare evoluează de la standard la: a) schimbătoare; b) statice; c) absente; d) fixe",
          "wrong_option": "b) statice",
          "correct_option": "a) schimbătoare",
          "explanation": "Adaptare progresivă."
        },
        {
          "question": "3. Sunt grupate sub forma: a) deprinderilor motrice; b) recordurilor; c) bugetelor; d) clasamentelor",
          "wrong_option": "b) recordurilor",
          "correct_option": "a) deprinderilor motrice",
          "explanation": "Structuri bine definite."
        }
      ],
      "theoryBlocks": [
        {
          "type": "h3",
          "text": "DEFINITIE:"
        },
        {
          "type": "def",
          "runs": [
            {
              "text": "este un "
            },
            {
              "b": "ansamblu de acte motrice"
            },
            {
              "text": " astfel structurate încât realizează un "
            },
            {
              "b": "tot unitar"
            },
            {
              "text": " in scopul rezolvării unor sarcini imediate care pot fi izolate sau înglobate în cadrul unei activitati motrice. Acțiunile motrice se „clădesc” pe acte motrice precise si automatizate. Dezvoltarea acțiunilor motrice se bazează pe: combinarea actelor motrice, exersarea si coordonarea actelor motrice in condiții standard si apoi schimbătoare. Acțiunile motrice au structuri bine definite, fiind grupate sub forma deprinderilor motrice."
            }
          ]
        }
      ]
    },
    {
      "code": "1.15",
      "title": "1.15. ACTIVITATEA MOTRICA",
      "theory": [
        "DEFINITIE:",
        "-desemnează ansamblul de acțiuni motrice încadrate într-un sistem de idei, reguli si forme de organizare, în vederea obținerii unui efect complex de adaptare a organismului si de perfecționare a dinamismului acestuia. Activitatea motrica releva forma de organizare, conținutul si finalitățile pe care le au de îndeplinit E.F.S.",
        "exemple de activitati motrice: educatia fizica, antrenamentul sportive, activitatea competitionala, etc."
      ],
      "flashcards": [
        {
          "q": "Activitatea motrică",
          "a": "Ansamblu de acțiuni motrice într-un sistem de idei, reguli și forme de organizare."
        },
        {
          "q": "Exemple",
          "a": "Educația fizică, antrenamentul sportiv, activitatea competițională."
        }
      ],
      "quiz": [
        "1. Activitatea motrică relevă: a) forma de organizare și finalitățile EFS; b) doar pulsul; c) doar greutatea; d) nimic — Răspuns: a. Explicație: Menționat în definiție.",
        "2. Exemplele includ: a) antrenamentul sportiv; b) somnul; c) respirația bazală; d) digestia — Răspuns: a. Explicație: Activități structurate.",
        "3. Efectul urmărit este: a) complex de adaptare; b) nul; c) izolat; d) pasiv — Răspuns: a. Explicație: Perfecționarea dinamismului organismului."
      ],
      "cloze": [
        "1. Activitatea motrică relevă forma de organizare, conținutul și ______ EFS. [finalitățile] — Explicație: Obiectivele de îndeplinit."
      ],
      "mistakes": [
        {
          "question": "1. Activitatea motrică relevă: a) forma de organizare și finalitățile EFS; b) doar pulsul; c) doar greutatea; d) nimic",
          "wrong_option": "b) doar pulsul",
          "correct_option": "a) forma de organizare și finalitățile EFS",
          "explanation": "Menționat în definiție."
        },
        {
          "question": "2. Exemplele includ: a) antrenamentul sportiv; b) somnul; c) respirația bazală; d) digestia",
          "wrong_option": "b) somnul",
          "correct_option": "a) antrenamentul sportiv",
          "explanation": "Activități structurate."
        },
        {
          "question": "3. Efectul urmărit este: a) complex de adaptare; b) nul; c) izolat; d) pasiv",
          "wrong_option": "b) nul",
          "correct_option": "a) complex de adaptare",
          "explanation": "Perfecționarea dinamismului organismului."
        }
      ],
      "theoryBlocks": [
        {
          "type": "h3",
          "text": "DEFINITIE:"
        },
        {
          "type": "def",
          "runs": [
            {
              "text": "desemnează "
            },
            {
              "b": "ansamblul de acțiuni motrice"
            },
            {
              "text": " încadrate într-un "
            },
            {
              "b": "sistem de idei, reguli si forme de organizare"
            },
            {
              "text": ", în vederea obținerii unui efect complex de adaptare a organismului si de perfecționare a dinamismului acestuia. Activitatea motrica releva forma de organizare, conținutul si finalitățile pe care le au de îndeplinit E.F.S."
            }
          ]
        },
        {
          "type": "p",
          "runs": [
            {
              "b": "exemple de activitati motrice:"
            },
            {
              "text": " educatia fizica, antrenamentul sportive, activitatea competitionala, etc."
            }
          ]
        }
      ]
    },
    {
      "code": "1.16",
      "title": "1.16. PSIHOMOTRICITATEA",
      "theory": [
        "DEFINITIE:",
        "explică importanta motricitatii in dezvoltarea somatica si psihica. Manifestarea psihica si cea motrica reprezintă elementele fundamentale ale adaptării sistemului. Dezvoltarea psihomotricității este un proces extrem de complex ce are ca factori determinanți predispozițiile si plasticitatea S.N.C (moștenite genetic) si educația.",
        "Dupa Dragnea motricitatea poate fi privita din doua perspective:-ca fenomen observant din exterior ai caror fapte si procese sunt explorate descriptiv si explicativ printr-un demers interdisciplinar, si – ca process privit din interior de catre subiectul implicat, care simte, allege, decide, comunica, ataca, riposteaza."
      ],
      "flashcards": [
        {
          "q": "Factorii dezvoltării psihomotricității",
          "a": "Predispozițiile și plasticitatea SNC (moștenite genetic) și educația."
        },
        {
          "q": "Perspectivele la Dragnea",
          "a": "Din exterior (observant, interdisciplinar) și din interior (subiectul implicat)."
        }
      ],
      "quiz": [
        "1. Factorii determinanți ai psihomotricității sunt: a) SNC și educația; b) clima; c) echipamentul; d) arbitrajul — Răspuns: a. Explicație: Predispoziții, plasticitate SNC și educație.",
        "2. Perspectiva interioară presupune că subiectul: a) simte, alege, decide; b) doarme; c) este absent; d) este cronometrat — Răspuns: a. Explicație: Conform lui Dragnea.",
        "3. Explică importanța motricității în dezvoltarea: a) somatică și psihică; b) economică; c) juridică; d) tehnică — Răspuns: a. Explicație: Definiția din text."
      ],
      "cloze": [
        "1. Dezvoltarea psihomotricității depinde de plasticitatea SNC și de ______. [educație] — Explicație: Factor determinant."
      ],
      "mistakes": [
        {
          "question": "1. Factorii determinanți ai psihomotricității sunt: a) SNC și educația; b) clima; c) echipamentul; d) arbitrajul",
          "wrong_option": "b) clima",
          "correct_option": "a) SNC și educația",
          "explanation": "Predispoziții, plasticitate SNC și educație."
        },
        {
          "question": "2. Perspectiva interioară presupune că subiectul: a) simte, alege, decide; b) doarme; c) este absent; d) este cronometrat",
          "wrong_option": "b) doarme",
          "correct_option": "a) simte, alege, decide",
          "explanation": "Conform lui Dragnea."
        },
        {
          "question": "3. Explică importanța motricității în dezvoltarea: a) somatică și psihică; b) economică; c) juridică; d) tehnică",
          "wrong_option": "b) economică",
          "correct_option": "a) somatică și psihică",
          "explanation": "Definiția din text."
        }
      ],
      "theoryBlocks": [
        {
          "type": "h3",
          "text": "DEFINITIE:"
        },
        {
          "type": "def",
          "runs": [
            {
              "text": "explică importanta motricitatii in dezvoltarea somatica si psihica. Manifestarea psihica si cea motrica reprezintă elementele fundamentale ale adaptării sistemului. "
            },
            {
              "b": "Dezvoltarea psihomotricității"
            },
            {
              "text": " este un proces extrem de complex ce are ca factori determinanți "
            },
            {
              "b": "predispozițiile si plasticitatea S.N.C"
            },
            {
              "text": " (moștenite genetic) si "
            },
            {
              "b": "educația"
            },
            {
              "text": "."
            }
          ]
        },
        {
          "type": "p",
          "runs": [
            {
              "b": "Dupa Dragnea"
            },
            {
              "text": " motricitatea poate fi privita din doua perspective:"
            }
          ]
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "text": "ca "
                },
                {
                  "b": "fenomen observant din exterior"
                },
                {
                  "text": " ai caror fapte si procese sunt explorate descriptiv si explicativ printr-un demers interdisciplinar, si"
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "ca "
                },
                {
                  "b": "process privit din interior"
                },
                {
                  "text": " de catre subiectul implicat, care simte, allege, decide, comunica, ataca, riposteaza."
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "code": "1.17",
      "title": "1.17. PERFORMANTA",
      "theory": [
        "DEFINITIE:",
        "este un rezultat valoros individual sau colectiv, obținut intr-o competiție, sportiva si exprimata in cifre absolute, după sistemul locurilor oficiale sau prin locul ocupat in clasament. Performanta sportiva mai poate fi definita ca o valoare bio-psiho-sociala realizata in cadrul unor competiții oficiale, ca rezultat a unei capacitați multiplu determinate si apreciate pe baza unor criterii sau baremuri riguros stabilite."
      ],
      "flashcards": [
        {
          "q": "Performanța sportivă",
          "a": "Rezultat valoros individual/colectiv în competiție, exprimat în cifre, locuri oficiale sau clasament."
        }
      ],
      "quiz": [
        "1. Performanța sportivă se obține în: a) competiții; b) pauze; c) somn; d) lecții teoretice — Răspuns: a. Explicație: Cadru competițional.",
        "2. Poate fi exprimată prin: a) locul ocupat în clasament; b) culoarea echipamentului; c) vârstă; d) naționalitate — Răspuns: a. Explicație: Sau cifre absolute / locuri oficiale.",
        "3. Este apreciată pe baza: a) unor criterii sau baremuri riguroase; b) hazardului; c) impresiilor; d) zvonurilor — Răspuns: a. Explicație: Evaluare obiectivă."
      ],
      "cloze": [
        "1. Performanța sportivă este o valoare bio-psiho-______. [socială] — Explicație: Realizată în competiții oficiale."
      ],
      "mistakes": [
        {
          "question": "1. Performanța sportivă se obține în: a) competiții; b) pauze; c) somn; d) lecții teoretice",
          "wrong_option": "b) pauze",
          "correct_option": "a) competiții",
          "explanation": "Cadru competițional."
        },
        {
          "question": "2. Poate fi exprimată prin: a) locul ocupat în clasament; b) culoarea echipamentului; c) vârstă; d) naționalitate",
          "wrong_option": "b) culoarea echipamentului",
          "correct_option": "a) locul ocupat în clasament",
          "explanation": "Sau cifre absolute / locuri oficiale."
        },
        {
          "question": "3. Este apreciată pe baza: a) unor criterii sau baremuri riguroase; b) hazardului; c) impresiilor; d) zvonurilor",
          "wrong_option": "b) hazardului",
          "correct_option": "a) unor criterii sau baremuri riguroase",
          "explanation": "Evaluare obiectivă."
        }
      ],
      "theoryBlocks": [
        {
          "type": "h3",
          "text": "DEFINITIE:"
        },
        {
          "type": "def",
          "runs": [
            {
              "text": "este un "
            },
            {
              "b": "rezultat valoros individual sau colectiv"
            },
            {
              "text": ", obținut intr-o competiție, sportiva si exprimata in cifre absolute, după sistemul locurilor oficiale sau prin locul ocupat in clasament. Performanta sportiva mai poate fi definita ca o "
            },
            {
              "b": "valoare bio-psiho-sociala"
            },
            {
              "text": " realizata in cadrul unor competiții oficiale, ca rezultat a unei capacitați multiplu determinate si apreciate pe baza unor criterii sau baremuri riguros stabilite."
            }
          ]
        }
      ]
    },
    {
      "code": "1.18",
      "title": "1.18. CAPACITATEA DE PERFORMANTA",
      "theory": [
        "DEFINITIE:",
        "rezultatul interacțiunii operaționale a unor sisteme bio-psiho-educagene, concretizata in valori recunoscute si clasificate pe baza unor criterii elaborate social istoric. Capacitatea de performanta este manifestarea complexa a disponibilităților individului, materializata in valori obiective sau obiectivitatea in pct. locuri, clasamente, etc. capacitatea de performanta este determinata de interacțiunea a patru factori: aptitudinile, atitudinile, ambianta si antrenament. La aceștia se adaugă si alți factori mai îndepărtați fără acțiune directă, cum ar fi: religia, tradițiile, etc."
      ],
      "flashcards": [
        {
          "q": "Cei 4 factori direcți",
          "a": "Aptitudinile, atitudinile, ambianța și antrenamentul."
        },
        {
          "q": "Factori îndepărtați",
          "a": "Religia, tradițiile etc."
        }
      ],
      "quiz": [
        "1. Care NU este unul dintre cei 4 factori direcți? a) aptitudinile; b) atitudinile; c) ambianța; d) arbitrajul — Răspuns: d. Explicație: Sunt aptitudinile, atitudinile, ambianța, antrenamentul.",
        "2. Este rezultatul interacțiunii unor sisteme: a) bio-psiho-educogene; b) financiare; c) geografice; d) tehnice — Răspuns: a. Explicație: Definiția din text.",
        "3. Factor îndepărtat menționat: a) tradițiile; b) viteza; c) forța; d) tehnica — Răspuns: a. Explicație: Fără acțiune directă."
      ],
      "cloze": [
        "1. Capacitatea de performanță este determinată de aptitudini, atitudini, ambianță și ______. [antrenament] — Explicație: Al patrulea factor."
      ],
      "mistakes": [
        {
          "question": "1. Care NU este unul dintre cei 4 factori direcți? a) aptitudinile; b) atitudinile; c) ambianța; d) arbitrajul",
          "wrong_option": "a) aptitudinile",
          "correct_option": "d) arbitrajul",
          "explanation": "Sunt aptitudinile, atitudinile, ambianța, antrenamentul."
        },
        {
          "question": "2. Este rezultatul interacțiunii unor sisteme: a) bio-psiho-educogene; b) financiare; c) geografice; d) tehnice",
          "wrong_option": "b) financiare",
          "correct_option": "a) bio-psiho-educogene",
          "explanation": "Definiția din text."
        },
        {
          "question": "3. Factor îndepărtat menționat: a) tradițiile; b) viteza; c) forța; d) tehnica",
          "wrong_option": "b) viteza",
          "correct_option": "a) tradițiile",
          "explanation": "Fără acțiune directă."
        }
      ],
      "theoryBlocks": [
        {
          "type": "h3",
          "text": "DEFINITIE:"
        },
        {
          "type": "def",
          "runs": [
            {
              "text": "rezultatul interacțiunii operaționale a unor "
            },
            {
              "b": "sisteme bio-psiho-educagene"
            },
            {
              "text": ", concretizata in valori recunoscute si clasificate pe baza unor criterii elaborate social istoric. Capacitatea de performanta este manifestarea complexa a disponibilităților individului, materializata in valori obiective sau obiectivitatea in pct. locuri, clasamente, etc. capacitatea de performanta este determinata de interacțiunea a patru factori: "
            },
            {
              "b": "aptitudinile, atitudinile, ambianta si antrenament"
            },
            {
              "text": ". La aceștia se adaugă si alți factori mai îndepărtați fără acțiune directă, cum ar fi: religia, tradițiile, etc."
            }
          ]
        }
      ]
    },
    {
      "code": "1.19",
      "title": "1.19.COMPETIȚIA SPORTIVA",
      "theory": [
        "DEFINITIE:",
        "este o forma de organizare a întrecerii, intre sportivii de diferite categorii, ce are ca obiect principal compararea performantelor (rezultatelor) conform unor reguli precise si unor normative stabilite anterior.",
        "Caracteristici ale competiției:",
        "- sunt forme de organizare stimulative pt. sportivi, încununându-le întreaga activitate de pregătire.",
        "- sunt puncte nodale ale întregului proces de antrenament programat pe termen lung;",
        "- competiția constituie mijloace de dezvoltare integrala a capacității de performanta;",
        "- competițiile fac posibil schimbul de informații în numeroase direcții (antrenor, sportiv, adversar, public, media), motiv pt. care sunt considerate ca adevărați factori de reglare si dezvoltare sociala;",
        "- competiția se constituie ca părți componente ale vieții social-culturale;",
        "- competiția la care participa sportivii de cel mai înalt nivel se constituie ca factori economici, de profit pt. cei implicați."
      ],
      "flashcards": [
        {
          "q": "Competiția sportivă",
          "a": "Formă de organizare a întrecerii pentru compararea performanțelor după reguli și normative."
        },
        {
          "q": "Roluri",
          "a": "Stimulativ, punct nodal al antrenamentului, factor social și economic."
        }
      ],
      "quiz": [
        "1. Obiectivul principal al competiției sportive este: a) compararea performanțelor; b) odihna; c) selecția arbitrilor; d) publicitatea — Răspuns: a. Explicație: Conform regulilor și normativelor.",
        "2. Schimbul de informații are loc între: a) antrenor, sportiv, adversar, public, media; b) doar arbitri; c) doar spectatori; d) nimeni — Răspuns: a. Explicație: Factor de reglare socială.",
        "3. La cel mai înalt nivel, competiția are și rol: a) economic; b) medical; c) secret; d) ocazional — Răspuns: a. Explicație: Factor de profit pentru cei implicați."
      ],
      "cloze": [
        "1. Competiția compară performanțele conform unor reguli precise și ______. [normative] — Explicație: Stabilite anterior."
      ],
      "mistakes": [
        {
          "question": "1. Obiectivul principal al competiției sportive este: a) compararea performanțelor; b) odihna; c) selecția arbitrilor; d) publicitatea",
          "wrong_option": "b) odihna",
          "correct_option": "a) compararea performanțelor",
          "explanation": "Conform regulilor și normativelor."
        },
        {
          "question": "2. Schimbul de informații are loc între: a) antrenor, sportiv, adversar, public, media; b) doar arbitri; c) doar spectatori; d) nimeni",
          "wrong_option": "b) doar arbitri",
          "correct_option": "a) antrenor, sportiv, adversar, public, media",
          "explanation": "Factor de reglare socială."
        },
        {
          "question": "3. La cel mai înalt nivel, competiția are și rol: a) economic; b) medical; c) secret; d) ocazional",
          "wrong_option": "b) medical",
          "correct_option": "a) economic",
          "explanation": "Factor de profit pentru cei implicați."
        }
      ],
      "theoryBlocks": [
        {
          "type": "h3",
          "text": "DEFINITIE:"
        },
        {
          "type": "def",
          "runs": [
            {
              "text": "este o "
            },
            {
              "b": "forma de organizare a întrecerii"
            },
            {
              "text": ", intre sportivii de diferite categorii, ce are ca obiect principal "
            },
            {
              "b": "compararea performantelor (rezultatelor)"
            },
            {
              "text": " conform unor reguli precise si unor normative stabilite anterior."
            }
          ]
        },
        {
          "type": "h3",
          "text": "Caracteristici ale competiției:"
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "text": "sunt "
                },
                {
                  "b": "forme de organizare stimulative"
                },
                {
                  "text": " pt. sportivi, încununându-le întreaga activitate de pregătire."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "sunt "
                },
                {
                  "b": "puncte nodale"
                },
                {
                  "text": " ale întregului proces de antrenament programat pe termen lung;"
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "competiția constituie mijloace de "
                },
                {
                  "b": "dezvoltare integrala a capacității de performanta"
                },
                {
                  "text": ";"
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "competițiile fac posibil "
                },
                {
                  "b": "schimbul de informații"
                },
                {
                  "text": " în numeroase direcții (antrenor, sportiv, adversar, public, media), motiv pt. care sunt considerate ca adevărați "
                },
                {
                  "b": "factori de reglare si dezvoltare sociala"
                },
                {
                  "text": ";"
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "competiția se constituie ca părți componente ale "
                },
                {
                  "b": "vieții social-culturale"
                },
                {
                  "text": ";"
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "competiția la care participa sportivii de cel mai înalt nivel se constituie ca "
                },
                {
                  "b": "factori economici, de profit"
                },
                {
                  "text": " pt. cei implicați."
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "code": "1.20",
      "title": "1.20APTITUDINILE",
      "theory": [
        "DEFINITIE:",
        "Aptitudinile sunt sisteme de procese fizice și psihice organizate în mod original pentru efectuarea cu rezultate înalte a activității (Dragnea, 1996)."
      ],
      "flashcards": [
        {
          "q": "Aptitudinile (Dragnea, 1996)",
          "a": "Sisteme de procese fizice și psihice organizate original pentru rezultate înalte."
        }
      ],
      "quiz": [
        "1. Aptitudinile sunt sisteme de procese: a) fizice și psihice; b) doar financiare; c) doar anatomice; d) externe — Răspuns: a. Explicație: Organizate în mod original.",
        "2. Scopul lor este: a) rezultate înalte; b) oboseala; c) pasivitatea; d) excluderea — Răspuns: a. Explicație: În efectuarea activității.",
        "3. Autorul citat este: a) Dragnea (1996); b) Lafon; c) Wallon; d) Proteau — Răspuns: a. Explicație: Menționat în definiție."
      ],
      "cloze": [
        "1. Aptitudinile sunt organizate în mod ______ pentru rezultate înalte. [original] — Explicație: Conform lui Dragnea."
      ],
      "mistakes": [
        {
          "question": "1. Aptitudinile sunt sisteme de procese: a) fizice și psihice; b) doar financiare; c) doar anatomice; d) externe",
          "wrong_option": "b) doar financiare",
          "correct_option": "a) fizice și psihice",
          "explanation": "Organizate în mod original."
        },
        {
          "question": "2. Scopul lor este: a) rezultate înalte; b) oboseala; c) pasivitatea; d) excluderea",
          "wrong_option": "b) oboseala",
          "correct_option": "a) rezultate înalte",
          "explanation": "În efectuarea activității."
        },
        {
          "question": "3. Autorul citat este: a) Dragnea (1996); b) Lafon; c) Wallon; d) Proteau",
          "wrong_option": "b) Lafon",
          "correct_option": "a) Dragnea (1996)",
          "explanation": "Menționat în definiție."
        }
      ],
      "theoryBlocks": [
        {
          "type": "h3",
          "text": "DEFINITIE:"
        },
        {
          "type": "def",
          "runs": [
            {
              "b": "Aptitudinile"
            },
            {
              "text": " sunt sisteme de procese fizice și psihice organizate în mod original pentru efectuarea cu rezultate înalte a activității "
            },
            {
              "b": "(Dragnea, 1996)"
            },
            {
              "text": "."
            }
          ]
        }
      ]
    },
    {
      "code": "1.21",
      "title": "1.21 ANTRENAMENTUL SPORTIV",
      "theory": [
        "DEFINIȚIE:",
        "„proces pedagogic desfășurat sistematic cu scopul creșterii adaptării organismului la eforturi psihofizice intense implicate la participarea la concursuri” (Dragnea, 1996)."
      ],
      "flashcards": [
        {
          "q": "Definiție (Dragnea, 1996)",
          "a": "Proces pedagogic sistematic pentru adaptarea la eforturi psihofizice intense la concursuri."
        }
      ],
      "quiz": [
        "1. Eforturile vizate sunt: a) psihofizice intense; b) minime; c) doar statice; d) ocazionale — Răspuns: a. Explicație: Implicate la concursuri.",
        "2. Este un proces: a) pedagogic sistematic; b) aleatoriu; c) spontan; d) neplanificat — Răspuns: a. Explicație: Definiția din text.",
        "3. Scopul este: a) adaptarea organismului; b) abandonul; c) izolarea; d) sedentarismul — Răspuns: a. Explicație: Pentru participarea la concursuri."
      ],
      "cloze": [
        "1. Antrenamentul vizează adaptarea la eforturi ______ intense. [psihofizice] — Explicație: Conform lui Dragnea."
      ],
      "mistakes": [
        {
          "question": "1. Eforturile vizate sunt: a) psihofizice intense; b) minime; c) doar statice; d) ocazionale",
          "wrong_option": "b) minime",
          "correct_option": "a) psihofizice intense",
          "explanation": "Implicate la concursuri."
        },
        {
          "question": "2. Este un proces: a) pedagogic sistematic; b) aleatoriu; c) spontan; d) neplanificat",
          "wrong_option": "b) aleatoriu",
          "correct_option": "a) pedagogic sistematic",
          "explanation": "Definiția din text."
        },
        {
          "question": "3. Scopul este: a) adaptarea organismului; b) abandonul; c) izolarea; d) sedentarismul",
          "wrong_option": "b) abandonul",
          "correct_option": "a) adaptarea organismului",
          "explanation": "Pentru participarea la concursuri."
        }
      ],
      "theoryBlocks": [
        {
          "type": "h3",
          "text": "DEFINIȚIE:"
        },
        {
          "type": "def",
          "runs": [
            {
              "text": "„proces pedagogic desfășurat sistematic cu scopul creșterii adaptării organismului la eforturi psihofizice intense implicate la participarea la concursuri” "
            },
            {
              "b": "(Dragnea, 1996)"
            },
            {
              "text": "."
            }
          ]
        }
      ]
    },
    {
      "code": "1.22",
      "title": "1.22 DEPRINDERILE MOTRICE",
      "theory": [
        "DEFINIȚIE:",
        "Sunt acțiuni motrice umane însușite pe parcursul vieții individuale (ontogeneză), prin exersare conștientă și sistematică.",
        "Se formează/însușesc atât în practica vieții (mai ales unele din deprinderile de bază și utilitar-aplicative: mers, alergare, transport de obiecte/ \"greutăți\", săritură etc.), dar și în procese instructiv-educative special organizate, de tip educație fizică sau antrenament sportiv (mai ales deprinderile specifice sporturilor: pase, dribling, rostogoliri, aruncări la poartă sau la coș, șuturi la poartă, lovituri de atac la volei etc.)."
      ],
      "flashcards": [
        {
          "q": "Deprinderile specifice sporturilor",
          "a": "Pase, dribling, rostogoliri, aruncări, șuturi, lovituri de atac la volei."
        }
      ],
      "quiz": [
        "1. Deprinderile specifice sporturilor se formează mai ales în: a) educație fizică / antrenament sportiv; b) somn; c) plimbări ocazionale; d) lectură — Răspuns: a. Explicație: Procese instructiv-educative organizate.",
        "2. Exemplu de deprindere la volei: a) lovitura de atac; b) aruncarea la coș; c) driblingul; d) șutul la poartă — Răspuns: a. Explicație: Menționat în text.",
        "3. Însușirea lor presupune: a) exersare conștientă și sistematică; b) noroc; c) lipsa repetării; d) imobilitate — Răspuns: a. Explicație: În ontogeneză."
      ],
      "cloze": [
        "1. Lovitura de atac la ______ este exemplificată ca deprindere specifică. [volei] — Explicație: Menționată în text."
      ],
      "mistakes": [
        {
          "question": "1. Deprinderile specifice sporturilor se formează mai ales în: a) educație fizică / antrenament sportiv; b) somn; c) plimbări ocazionale; d) lectură",
          "wrong_option": "b) somn",
          "correct_option": "a) educație fizică / antrenament sportiv",
          "explanation": "Procese instructiv-educative organizate."
        },
        {
          "question": "2. Exemplu de deprindere la volei: a) lovitura de atac; b) aruncarea la coș; c) driblingul; d) șutul la poartă",
          "wrong_option": "b) aruncarea la coș",
          "correct_option": "a) lovitura de atac",
          "explanation": "Menționat în text."
        },
        {
          "question": "3. Însușirea lor presupune: a) exersare conștientă și sistematică; b) noroc; c) lipsa repetării; d) imobilitate",
          "wrong_option": "b) noroc",
          "correct_option": "a) exersare conștientă și sistematică",
          "explanation": "În ontogeneză."
        }
      ],
      "theoryBlocks": [
        {
          "type": "h3",
          "text": "DEFINIȚIE:"
        },
        {
          "type": "def",
          "runs": [
            {
              "text": "Sunt "
            },
            {
              "b": "acțiuni motrice umane"
            },
            {
              "text": " însușite pe parcursul vieții individuale ("
            },
            {
              "b": "ontogeneză"
            },
            {
              "text": "), prin "
            },
            {
              "b": "exersare conștientă și sistematică"
            },
            {
              "text": "."
            }
          ]
        },
        {
          "type": "p",
          "runs": [
            {
              "text": "Se formează/însușesc atât în "
            },
            {
              "b": "practica vieții"
            },
            {
              "text": " (mai ales unele din deprinderile de bază și utilitar-aplicative: mers, alergare, transport de obiecte/ \"greutăți\", săritură etc.), dar și în "
            },
            {
              "b": "procese instructiv-educative special organizate"
            },
            {
              "text": ", de tip educație fizică sau antrenament sportiv (mai ales deprinderile specifice sporturilor: pase, dribling, rostogoliri, aruncări la poartă sau la coș, șuturi la poartă, lovituri de atac la volei etc.)."
            }
          ]
        }
      ]
    },
    {
      "code": "1.23",
      "title": "1.23. Relația educației fizice cu celelalte arii curriculare",
      "theory": [
        "Anatomie",
        "Cunoașterea indicatorilor morfo-funcționali de bază (puls, respirație), a igienei personale (echipament adecvat) și a măsurilor de autoprotecție împotriva accidentărilor.",
        "Integrarea cunoștințelor de biologie pentru conștientizarea posturii corecte în activități statice și dinamice, precum și prevenirea deficiențelor de postură.",
        "Însușirea principiilor și procedeelor de dezvoltare a musculaturii pentru menținerea unei posturi corecte pe tot parcursul vieții.",
        "Fiziologie",
        "Înțelegerea legilor activității nervoase superioare, a mecanismelor de formare a deprinderilor, priceperilor și calităților motrice, a adaptării la efort și a corelației dintre sistemele de semnalizare.",
        "Comunicare în limba maternă",
        "Utilizarea metodelor verbale (expunerea/explicația și conversația) privind obiectivele, evaluarea, cauzele greșelilor și procedeele didactice.",
        "Dezvoltarea terminologiei specifice (tehnică, tactică, bio-fiziologică, psihologică, igienică, organizatorică, metodică), a regulamentelor și a informațiilor sportive.",
        "Matematică",
        "Aplicarea unităților de măsură (masă, spațiu, timp), a direcției, amplitudinii și unghiurilor, precum și a formulelor de calcul pentru indici de proporționalitate.",
        "Muzică / Artă",
        "Exercițiile pe fond muzical susțin educația muzicală și estetică, stimulând creativitatea prin varietatea execuțiilor și a legărilor de elemente."
      ],
      "flashcards": [
        {
          "q": "Anatomie",
          "a": "Indicii morfo-funcționali, igiena echipamentului, autoprotecția, postura corectă și prevenirea deficiențelor."
        },
        {
          "q": "Fiziologie",
          "a": "Activitatea nervoasă superioară, formarea deprinderilor/calităților, adaptarea la efort, sistemele de semnalizare."
        },
        {
          "q": "Comunicare în limba maternă",
          "a": "Explicația, conversația, terminologia de specialitate, regulamentele."
        },
        {
          "q": "Matematică & Muzică/Artă",
          "a": "Măsurare, unghiuri, proporționalitate; ritm, estetică și creativitate."
        }
      ],
      "quiz": [
        "1. Care aspect ține de anatomie în relația cu EFS? a) regulamentele; b) postura corectă și autoprotecția; c) muzica; d) arbitrajul — Răspuns: b. Explicație: Vizează indicii morfo-funcționali, igiena și prevenirea deficiențelor.",
        "2. Fiziologia sprijină înțelegerea: a) bugetelor; b) istoriei; c) adaptării la efort; d) geografiei — Răspuns: c. Explicație: Include și legile activității nervoase superioare.",
        "3. Terminologia dezvoltată prin limba maternă include: a) doar termeni juridici; b) terminologie tehnică, tactică și metodică; c) doar cifre; d) nimic — Răspuns: b. Explicație: Rezultă din dialogul didactic.",
        "4. Contribuția matematicii se vede prin: a) echipament; b) ritm; c) fair-play; d) unghiuri și formule de proporționalitate — Răspuns: d. Explicație: Măsurarea spațiului, timpului, masei și indicilor.",
        "5. Exercițiile pe muzică stimulează în special: a) creativitatea și simțul estetic; b) forța maximă; c) arbitrajul; d) cronometrarea — Răspuns: a. Explicație: Leagă mișcarea de componenta artistică.",
        "6. Care metodă verbală este menționată? a) concursul; b) demonstrația; c) circuitul; d) conversația — Răspuns: d. Explicație: Alături de expunere/explicație.",
        "7. Biologia este corelată cu: a) conștientizarea posturii; b) regulamentele FIFA; c) istoria; d) economia — Răspuns: a. Explicație: Ajută la prevenirea viciilor de postură.",
        "8. Sistemele de semnalizare țin de: a) muzică; b) matematică; c) fiziologie; d) artă — Răspuns: c. Explicație: Menționate în secțiunea de fiziologie.",
        "9. Dezvoltarea musculaturii contribuie la: a) menținerea posturii; b) scăderea atenției; c) eliminarea efortului; d) izolare — Răspuns: a. Explicație: Pe parcursul vieții.",
        "10. Care arie NU apare în 1.23? a) anatomie; b) chimie anorganică; c) matematică; d) muzică/artă — Răspuns: b. Explicație: Chimia anorganică nu este enumerată."
      ],
      "cloze": [
        "1. Relația cu ______ vizează postura corectă și autoprotecția. [anatomia] — Explicație: Alături de indicii morfo-funcționali.",
        "2. Adaptarea organismului la efort este studiată în ______. [fiziologie] — Explicație: Împreună cu activitatea nervoasă superioară.",
        "3. Formulele de calcul pentru indici de proporționalitate țin de ______. [matematică] — Explicație: Măsurare și raporturi."
      ],
      "mistakes": [
        {
          "question": "1. Care aspect ține de anatomie în relația cu EFS? a) regulamentele; b) postura corectă și autoprotecția; c) muzica; d) arbitrajul",
          "wrong_option": "a) regulamentele",
          "correct_option": "b) postura corectă și autoprotecția",
          "explanation": "Vizează indicii morfo-funcționali, igiena și prevenirea deficiențelor."
        },
        {
          "question": "2. Fiziologia sprijină înțelegerea: a) bugetelor; b) istoriei; c) adaptării la efort; d) geografiei",
          "wrong_option": "b) istoriei",
          "correct_option": "c) adaptării la efort",
          "explanation": "Include și legile activității nervoase superioare."
        },
        {
          "question": "3. Terminologia dezvoltată prin limba maternă include: a) doar termeni juridici; b) terminologie tehnică, tactică și metodică; c) doar cifre; d) nimic",
          "wrong_option": "a) doar termeni juridici",
          "correct_option": "b) terminologie tehnică, tactică și metodică",
          "explanation": "Rezultă din dialogul didactic."
        },
        {
          "question": "4. Contribuția matematicii se vede prin: a) echipament; b) ritm; c) fair-play; d) unghiuri și formule de proporționalitate",
          "wrong_option": "b) ritm",
          "correct_option": "d) unghiuri și formule de proporționalitate",
          "explanation": "Măsurarea spațiului, timpului, masei și indicilor."
        },
        {
          "question": "5. Exercițiile pe muzică stimulează în special: a) creativitatea și simțul estetic; b) forța maximă; c) arbitrajul; d) cronometrarea",
          "wrong_option": "b) forța maximă",
          "correct_option": "a) creativitatea și simțul estetic",
          "explanation": "Leagă mișcarea de componenta artistică."
        },
        {
          "question": "6. Care metodă verbală este menționată? a) concursul; b) demonstrația; c) circuitul; d) conversația",
          "wrong_option": "b) demonstrația",
          "correct_option": "d) conversația",
          "explanation": "Alături de expunere/explicație."
        },
        {
          "question": "7. Biologia este corelată cu: a) conștientizarea posturii; b) regulamentele FIFA; c) istoria; d) economia",
          "wrong_option": "b) regulamentele FIFA",
          "correct_option": "a) conștientizarea posturii",
          "explanation": "Ajută la prevenirea viciilor de postură."
        },
        {
          "question": "8. Sistemele de semnalizare țin de: a) muzică; b) matematică; c) fiziologie; d) artă",
          "wrong_option": "b) matematică",
          "correct_option": "c) fiziologie",
          "explanation": "Menționate în secțiunea de fiziologie."
        },
        {
          "question": "9. Dezvoltarea musculaturii contribuie la: a) menținerea posturii; b) scăderea atenției; c) eliminarea efortului; d) izolare",
          "wrong_option": "b) scăderea atenției",
          "correct_option": "a) menținerea posturii",
          "explanation": "Pe parcursul vieții."
        },
        {
          "question": "10. Care arie NU apare în 1.23? a) anatomie; b) chimie anorganică; c) matematică; d) muzică/artă",
          "wrong_option": "a) anatomie",
          "correct_option": "b) chimie anorganică",
          "explanation": "Chimia anorganică nu este enumerată."
        }
      ],
      "theoryBlocks": [
        {
          "type": "h3",
          "text": "Anatomie"
        },
        {
          "type": "p",
          "runs": [
            {
              "text": "Cunoașterea "
            },
            {
              "b": "indicatorilor morfo-funcționali"
            },
            {
              "text": " de bază (puls, respirație), a "
            },
            {
              "b": "igienei personale"
            },
            {
              "text": " (echipament adecvat) și a măsurilor de "
            },
            {
              "b": "autoprotecție"
            },
            {
              "text": " împotriva accidentărilor."
            }
          ]
        },
        {
          "type": "p",
          "runs": [
            {
              "text": "Integrarea cunoștințelor de biologie pentru conștientizarea "
            },
            {
              "b": "posturii corecte"
            },
            {
              "text": " în activități statice și dinamice, precum și "
            },
            {
              "b": "prevenirea deficiențelor de postură"
            },
            {
              "text": "."
            }
          ]
        },
        {
          "type": "p",
          "runs": [
            {
              "text": "Însușirea principiilor și procedeelor de "
            },
            {
              "b": "dezvoltare a musculaturii"
            },
            {
              "text": " pentru menținerea unei posturi corecte pe tot parcursul vieții."
            }
          ]
        },
        {
          "type": "h3",
          "text": "Fiziologie"
        },
        {
          "type": "p",
          "runs": [
            {
              "text": "Înțelegerea legilor "
            },
            {
              "b": "activității nervoase superioare"
            },
            {
              "text": ", a mecanismelor de formare a deprinderilor, priceperilor și calităților motrice, a "
            },
            {
              "b": "adaptării la efort"
            },
            {
              "text": " și a corelației dintre "
            },
            {
              "b": "sistemele de semnalizare"
            },
            {
              "text": "."
            }
          ]
        },
        {
          "type": "h3",
          "text": "Comunicare în limba maternă"
        },
        {
          "type": "p",
          "runs": [
            {
              "text": "Utilizarea "
            },
            {
              "b": "metodelor verbale"
            },
            {
              "text": " (expunerea/explicația și conversația) privind obiectivele, evaluarea, cauzele greșelilor și procedeele didactice."
            }
          ]
        },
        {
          "type": "p",
          "runs": [
            {
              "text": "Dezvoltarea "
            },
            {
              "b": "terminologiei specifice"
            },
            {
              "text": " (tehnică, tactică, bio-fiziologică, psihologică, igienică, organizatorică, metodică), a regulamentelor și a informațiilor sportive."
            }
          ]
        },
        {
          "type": "h3",
          "text": "Matematică"
        },
        {
          "type": "p",
          "runs": [
            {
              "text": "Aplicarea "
            },
            {
              "b": "unităților de măsură"
            },
            {
              "text": " (masă, spațiu, timp), a direcției, amplitudinii și unghiurilor, precum și a "
            },
            {
              "b": "formulelor de calcul"
            },
            {
              "text": " pentru indici de proporționalitate."
            }
          ]
        },
        {
          "type": "h3",
          "text": "Muzică / Artă"
        },
        {
          "type": "p",
          "runs": [
            {
              "text": "Exercițiile pe fond muzical susțin "
            },
            {
              "b": "educația muzicală și estetică"
            },
            {
              "text": ", stimulând "
            },
            {
              "b": "creativitatea"
            },
            {
              "text": " prin varietatea execuțiilor și a legărilor de elemente."
            }
          ]
        }
      ]
    },
    {
      "code": "2",
      "title": "2. Idealul și funcțiile educației fizice și sportului",
      "theory": [
        "Idealul educației fizice",
        "Definiție și concept",
        "Reprezintă un reper prospectiv, orientat spre viitor, care ghidează întreaga activitate teoretică și practică din domeniu, fiind ancorat în comanda socială și în actele normative naționale.",
        "Idei fundamentale la nivel național",
        "Integrarea activităților motrice în dezvoltarea armonioasă și menținerea sănătății populației.",
        "Subordonarea pregătirii pentru muncă și viață, cu susținerea performanței competitive.",
        "Valorificarea timpului liber prin forme organizate utile și recreative.",
        "Prioritizarea educației fizice și sportive a tinerei generații (în special școlare).",
        "Coordonarea instituțională și normativă a domeniului în acord cu idealul educațional general al societății.",
        "Elemente de referință",
        "Dezvoltarea fizică armonioasă, calitățile motrice și deprinderile/priceperile motrice.",
        "Competențe de autoorganizare, autoconducere, autoevaluare și refacere.",
        "Trăsături și comportamente pozitive (moral, intelectual, estetic, tehnico-profesional).",
        "Funcțiile educației fizice",
        "Funcțiile sunt direcții constante de acțiune derivate din ideal, eficiente doar atunci când funcționează sistemic și complementar.",
        "Funcții specifice: perfecționarea dezvoltării fizice armonioase (optimizarea potențialului biologic) și perfecționarea capacității motrice.",
        "Funcții asociate: igienică (sanogenetică), recreativă, de emulație și educativă (cu laturile intelectuală, morală, estetică și tehnico-profesională).",
        "Detaliere: dezvoltarea fizică și capacitatea motrică susțin sănătatea și randamentul; igiena previne și corectează; recreerea valorifică timpul liber; emulația cultivă spiritul competitiv și fair-play-ul; funcția educativă integrează cunoașterea, conduita, estetica și pregătirea profesională."
      ],
      "flashcards": [
        {
          "q": "Idealul EFS",
          "a": "Model prospectiv, subordonat idealului educațional general și comenzii sociale."
        },
        {
          "q": "Funcții specifice",
          "a": "Perfecționarea dezvoltării fizice armonioase și perfecționarea capacității motrice."
        },
        {
          "q": "Funcții asociate",
          "a": "Igienică (sanogenetică), recreativă, de emulație, educativă."
        },
        {
          "q": "Laturile funcției educative",
          "a": "Intelectuală, morală, estetică, tehnico-profesională."
        }
      ],
      "quiz": [
        "1. Idealul educației fizice are un caracter: a) retrospectiv; b) prospectiv; c) strict local; d) ocazional — Răspuns: b. Explicație: Vizează perspectivele de dezvoltare.",
        "2. Care este o funcție specifică? a) recreativă; b) emulația; c) perfecționarea capacității motrice; d) igienică — Răspuns: c. Explicație: Ține direct de obiectul Teoriei și Metodicii.",
        "3. Funcția sanogenetică mai este numită: a) igienică; b) recreativă; c) estetică; d) competitivă — Răspuns: a. Explicație: Vizează menținerea și refacerea sănătății.",
        "4. Funcția de emulație promovează: a) pasivitatea; b) sedentarismul; c) izolarea; d) fair-play-ul și spiritul competitiv — Răspuns: d. Explicație: Se manifestă prin întreceri și jocuri.",
        "5. Care latură NU aparține funcției educative din text? a) morală; b) estetică; c) tehnico-profesională; d) fiscală — Răspuns: d. Explicație: Sunt patru laturi menționate.",
        "6. Eficiența funcțiilor este maximă când sunt îndeplinite: a) izolat; b) în sistem; c) întâmplător; d) doar la adulți — Răspuns: b. Explicație: Se completează reciproc.",
        "7. Absența stimulului motric poate duce la: a) adaptări involutive; b) recorduri; c) creștere somatică optimă; d) nimic — Răspuns: a. Explicație: Lipsa mișcării afectează adaptarea.",
        "8. Componenta intelectuală a funcției educative include: a) arbitrajul; b) doar forța; c) atenția și memoria; d) cronometrul — Răspuns: c. Explicație: Alături de cunoștințe de biomecanică și igienă.",
        "9. Componenta morală urmărește: a) evitarea regulilor; b) respectul față de adversari și arbitri; c) izolare; d) oboseală — Răspuns: b. Explicație: Disciplina și conduita corectă.",
        "10. Idealul EFS se modifică odată cu: a) evoluția social-istorică; b) culoarea sălii; c) arbitrii; d) mingile — Răspuns: a. Explicație: Reflectă dinamica societății."
      ],
      "cloze": [
        "1. Funcțiile EFS derivă din ______ și se realizează sistemic. [ideal] — Explicație: Direcții constante de acțiune.",
        "2. Funcția ______ vizează păstrarea și optimizarea sănătății. [igienică] — Explicație: Numită și sanogenetică.",
        "3. Funcția de ______ stimulează întrecerea corectă și fair-play-ul. [emulație] — Explicație: Spirit competitiv."
      ],
      "mistakes": [
        {
          "question": "1. Idealul educației fizice are un caracter: a) retrospectiv; b) prospectiv; c) strict local; d) ocazional",
          "wrong_option": "a) retrospectiv",
          "correct_option": "b) prospectiv",
          "explanation": "Vizează perspectivele de dezvoltare."
        },
        {
          "question": "2. Care este o funcție specifică? a) recreativă; b) emulația; c) perfecționarea capacității motrice; d) igienică",
          "wrong_option": "a) recreativă",
          "correct_option": "c) perfecționarea capacității motrice",
          "explanation": "Ține direct de obiectul Teoriei și Metodicii."
        },
        {
          "question": "3. Funcția sanogenetică mai este numită: a) igienică; b) recreativă; c) estetică; d) competitivă",
          "wrong_option": "b) recreativă",
          "correct_option": "a) igienică",
          "explanation": "Vizează menținerea și refacerea sănătății."
        },
        {
          "question": "4. Funcția de emulație promovează: a) pasivitatea; b) sedentarismul; c) izolarea; d) fair-play-ul și spiritul competitiv",
          "wrong_option": "b) sedentarismul",
          "correct_option": "d) fair-play-ul și spiritul competitiv",
          "explanation": "Se manifestă prin întreceri și jocuri."
        },
        {
          "question": "5. Care latură NU aparține funcției educative din text? a) morală; b) estetică; c) tehnico-profesională; d) fiscală",
          "wrong_option": "a) morală",
          "correct_option": "d) fiscală",
          "explanation": "Sunt patru laturi menționate."
        },
        {
          "question": "6. Eficiența funcțiilor este maximă când sunt îndeplinite: a) izolat; b) în sistem; c) întâmplător; d) doar la adulți",
          "wrong_option": "a) izolat",
          "correct_option": "b) în sistem",
          "explanation": "Se completează reciproc."
        },
        {
          "question": "7. Absența stimulului motric poate duce la: a) adaptări involutive; b) recorduri; c) creștere somatică optimă; d) nimic",
          "wrong_option": "b) recorduri",
          "correct_option": "a) adaptări involutive",
          "explanation": "Lipsa mișcării afectează adaptarea."
        },
        {
          "question": "8. Componenta intelectuală a funcției educative include: a) arbitrajul; b) doar forța; c) atenția și memoria; d) cronometrul",
          "wrong_option": "b) doar forța",
          "correct_option": "c) atenția și memoria",
          "explanation": "Alături de cunoștințe de biomecanică și igienă."
        },
        {
          "question": "9. Componenta morală urmărește: a) evitarea regulilor; b) respectul față de adversari și arbitri; c) izolare; d) oboseală",
          "wrong_option": "a) evitarea regulilor",
          "correct_option": "b) respectul față de adversari și arbitri",
          "explanation": "Disciplina și conduita corectă."
        },
        {
          "question": "10. Idealul EFS se modifică odată cu: a) evoluția social-istorică; b) culoarea sălii; c) arbitrii; d) mingile",
          "wrong_option": "b) culoarea sălii",
          "correct_option": "a) evoluția social-istorică",
          "explanation": "Reflectă dinamica societății."
        }
      ],
      "theoryBlocks": [
        {
          "type": "h3",
          "text": "Idealul educației fizice"
        },
        {
          "type": "h4",
          "text": "Definiție și concept"
        },
        {
          "type": "def",
          "runs": [
            {
              "text": "Reprezintă un "
            },
            {
              "b": "reper prospectiv"
            },
            {
              "text": ", orientat spre viitor, care ghidează întreaga activitate teoretică și practică din domeniu, fiind ancorat în "
            },
            {
              "b": "comanda socială"
            },
            {
              "text": " și în actele normative naționale."
            }
          ]
        },
        {
          "type": "h4",
          "text": "Idei fundamentale la nivel național"
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "text": "Integrarea activităților motrice în "
                },
                {
                  "b": "dezvoltarea armonioasă"
                },
                {
                  "text": " și menținerea "
                },
                {
                  "b": "sănătății populației"
                },
                {
                  "text": "."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Subordonarea "
                },
                {
                  "b": "pregătirii pentru muncă și viață"
                },
                {
                  "text": ", cu susținerea "
                },
                {
                  "b": "performanței competitive"
                },
                {
                  "text": "."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Valorificarea "
                },
                {
                  "b": "timpului liber"
                },
                {
                  "text": " prin forme organizate utile și recreative."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Prioritizarea educației fizice și sportive a "
                },
                {
                  "b": "tinerei generații"
                },
                {
                  "text": " (în special școlare)."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Coordonarea instituțională și normativă"
                },
                {
                  "text": " a domeniului în acord cu idealul educațional general al societății."
                }
              ]
            }
          ]
        },
        {
          "type": "h4",
          "text": "Elemente de referință"
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "text": "Dezvoltarea fizică armonioasă, calitățile motrice și deprinderile/priceperile motrice."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Competențe de autoorganizare, autoconducere, autoevaluare și refacere."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Trăsături și comportamente pozitive (moral, intelectual, estetic, tehnico-profesional)."
                }
              ]
            }
          ]
        },
        {
          "type": "h3",
          "text": "Funcțiile educației fizice"
        },
        {
          "type": "p",
          "runs": [
            {
              "text": "Funcțiile sunt "
            },
            {
              "b": "direcții constante de acțiune"
            },
            {
              "text": " derivate din ideal, eficiente doar atunci când funcționează "
            },
            {
              "b": "sistemic și complementar"
            },
            {
              "text": "."
            }
          ]
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "b": "Funcții specifice:"
                },
                {
                  "text": " perfecționarea dezvoltării fizice armonioase (optimizarea potențialului biologic) și perfecționarea capacității motrice."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Funcții asociate:"
                },
                {
                  "text": " igienică (sanogenetică), recreativă, de emulație și educativă (cu laturile intelectuală, morală, estetică și tehnico-profesională)."
                }
              ]
            }
          ]
        },
        {
          "type": "p",
          "runs": [
            {
              "b": "Detaliere:"
            },
            {
              "text": " dezvoltarea fizică și capacitatea motrică susțin sănătatea și randamentul; igiena previne și corectează; recreerea valorifică timpul liber; emulația cultivă spiritul competitiv și fair-play-ul; funcția educativă integrează cunoașterea, conduita, estetica și pregătirea profesională."
            }
          ]
        }
      ]
    },
    {
      "code": "2. Școli de gândire",
      "title": "Școli de gândire care au influențat evoluția educației fizice",
      "theory": [
        "Evoluția domeniului a fost marcată de trei orientări majore: franceză, suedeză și germană.",
        "Școala franceză (Francesco Amoros): fundamentează exercițiile pe anatomie, fiziologie, biomecanică și individualizare; îmbină principiul psihologic (senzații kinestezice) cu cel utilitarist (depășirea obstacolelor).",
        "Școala suedeză (Per Henrik Ling): promovează exerciții libere și analitice, cu sau fără aparate, completate de jocuri dinamice; a avut o largă răspândire școlară în Europa (în România, înlocuită în 1948 de gimnastica sportivă).",
        "Școala germană (Fr. Ludwig Jahn): recunoscută pentru rolul în gimnastica sportivă, susținând exercițiul pentru toate vârstele și desfășurarea în aer liber, în condiții variate."
      ],
      "flashcards": [
        {
          "q": "Școala franceză — Amoros",
          "a": "Individualizare, baze anatomo-fiziologice; principii psihologic și utilitarist."
        },
        {
          "q": "Școala suedeză — Ling",
          "a": "Exerciții analitice, cu/fără aparate, jocuri dinamice; influență școlară europeană."
        },
        {
          "q": "Școala germană — Jahn",
          "a": "Gimnastica sportivă, exercițiu pentru toate vârstele, aer liber."
        }
      ],
      "quiz": [
        "1. Cine a întemeiat școala franceză menționată? a) Ling; b) Dragnea; c) Jahn; d) Amoros — Răspuns: d. Explicație: Francesco Amoros.",
        "2. Principiul utilitarist la Amoros vizează: a) arbitrajul; b) repausul; c) depășirea obstacolelor; d) statistica — Răspuns: c. Explicație: Împreună cu principiul psihologic.",
        "3. Școala suedeză este asociată cu: a) Ludwig Jahn; b) Per Henrik Ling; c) Amoros; d) Cârștea — Răspuns: b. Explicație: Exerciții libere și analitice.",
        "4. În România, în 1948, influența suedeză a fost înlocuită de: a) gimnastica sportivă (Jahn); b) natație; c) scrimă; d) atletism — Răspuns: a. Explicație: Menționat în text.",
        "5. Fr. Ludwig Jahn este asociat cu: a) înotul sincron; b) dansul; c) șahul; d) gimnastica sportivă — Răspuns: d. Explicație: Școala germană.",
        "6. Exersarea în aer liber în condiții variate este susținută în: a) teorie pură; b) arbitraj; c) școala germană; d) niciuna — Răspuns: c. Explicație: Element central la Jahn.",
        "7. Care este un aparat menționat la școala suedeză? a) scară fixă; b) rachetă; c) bară paralelă; d) poartă — Răspuns: a. Explicație: Alături de saltea, bancă, ladă, cal.",
        "8. Individualizarea în funcție de constituție și personalitate este un merit al lui: a) Ling; b) Amoros; c) Jahn; d) arbitrilor — Răspuns: b. Explicație: Școala franceză.",
        "9. Câte școli de gândire sunt prezentate? a) 2; b) 3; c) 4; d) 5 — Răspuns: b. Explicație: Franceză, suedeză și germană.",
        "10. Senzațiile kinestezice țin de principiul: a) psihologic; b) financiar; c) geografic; d) juridic — Răspuns: a. Explicație: La metoda lui Amoros."
      ],
      "cloze": [
        "1. Școala franceză a fost întemeiată de Francesco ______. [Amoros] — Explicație: Principiile psihologic și utilitarist.",
        "2. Școala suedeză este legată de Per Henrik ______. [Ling] — Explicație: Gimnastica analitică.",
        "3. Fr. Ludwig Jahn este reprezentantul școlii ______. [germane] — Explicație: Gimnastica sportivă."
      ],
      "mistakes": [
        {
          "question": "1. Cine a întemeiat școala franceză menționată? a) Ling; b) Dragnea; c) Jahn; d) Amoros",
          "wrong_option": "a) Ling",
          "correct_option": "d) Amoros",
          "explanation": "Francesco Amoros."
        },
        {
          "question": "2. Principiul utilitarist la Amoros vizează: a) arbitrajul; b) repausul; c) depășirea obstacolelor; d) statistica",
          "wrong_option": "b) repausul",
          "correct_option": "c) depășirea obstacolelor",
          "explanation": "Împreună cu principiul psihologic."
        },
        {
          "question": "3. Școala suedeză este asociată cu: a) Ludwig Jahn; b) Per Henrik Ling; c) Amoros; d) Cârștea",
          "wrong_option": "a) Ludwig Jahn",
          "correct_option": "b) Per Henrik Ling",
          "explanation": "Exerciții libere și analitice."
        },
        {
          "question": "4. În România, în 1948, influența suedeză a fost înlocuită de: a) gimnastica sportivă (Jahn); b) natație; c) scrimă; d) atletism",
          "wrong_option": "b) natație",
          "correct_option": "a) gimnastica sportivă (Jahn)",
          "explanation": "Menționat în text."
        },
        {
          "question": "5. Fr. Ludwig Jahn este asociat cu: a) înotul sincron; b) dansul; c) șahul; d) gimnastica sportivă",
          "wrong_option": "b) dansul",
          "correct_option": "d) gimnastica sportivă",
          "explanation": "Școala germană."
        },
        {
          "question": "6. Exersarea în aer liber în condiții variate este susținută în: a) teorie pură; b) arbitraj; c) școala germană; d) niciuna",
          "wrong_option": "b) arbitraj",
          "correct_option": "c) școala germană",
          "explanation": "Element central la Jahn."
        },
        {
          "question": "7. Care este un aparat menționat la școala suedeză? a) scară fixă; b) rachetă; c) bară paralelă; d) poartă",
          "wrong_option": "b) rachetă",
          "correct_option": "a) scară fixă",
          "explanation": "Alături de saltea, bancă, ladă, cal."
        },
        {
          "question": "8. Individualizarea în funcție de constituție și personalitate este un merit al lui: a) Ling; b) Amoros; c) Jahn; d) arbitrilor",
          "wrong_option": "a) Ling",
          "correct_option": "b) Amoros",
          "explanation": "Școala franceză."
        },
        {
          "question": "9. Câte școli de gândire sunt prezentate? a) 2; b) 3; c) 4; d) 5",
          "wrong_option": "a) 2",
          "correct_option": "b) 3",
          "explanation": "Franceză, suedeză și germană."
        },
        {
          "question": "10. Senzațiile kinestezice țin de principiul: a) psihologic; b) financiar; c) geografic; d) juridic",
          "wrong_option": "b) financiar",
          "correct_option": "a) psihologic",
          "explanation": "La metoda lui Amoros."
        }
      ],
      "theoryBlocks": [
        {
          "type": "p",
          "runs": [
            {
              "text": "Evoluția domeniului a fost marcată de trei orientări majore: "
            },
            {
              "b": "franceză, suedeză și germană"
            },
            {
              "text": "."
            }
          ]
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "b": "Școala franceză (Francesco Amoros):"
                },
                {
                  "text": " fundamentează exercițiile pe anatomie, fiziologie, biomecanică și individualizare; îmbină principiul psihologic (senzații kinestezice) cu cel utilitarist (depășirea obstacolelor)."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Școala suedeză (Per Henrik Ling):"
                },
                {
                  "text": " promovează exerciții libere și analitice, cu sau fără aparate, completate de jocuri dinamice; a avut o largă răspândire școlară în Europa (în România, înlocuită în 1948 de gimnastica sportivă)."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Școala germană (Fr. Ludwig Jahn):"
                },
                {
                  "text": " recunoscută pentru rolul în gimnastica sportivă, susținând exercițiul pentru toate vârstele și desfășurarea în aer liber, în condiții variate."
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "code": "3",
      "title": "3. Concepții actuale despre educație fizică și sport școlar",
      "theory": [
        "Concepția despre educația fizică reprezintă valorificarea conceptului de educație fizică, prin aplicarea lui la condițiile concrete ale unor societăți.",
        "În România, expresia acestei concepții se materializează în „Legea educației fizice și sportului”. Conform acestui document, educația fizică și sportul sunt activități de interes național, sprijinite de stat.",
        "CONCEPȚIA DE BAZĂ A EDUCAȚIEI FIZICE ȘCOLARE",
        "La etapa actuală este formarea la elevi a unui sistem de cunoștințe și motivații, care vor contribui la formarea deprinderilor practicării sistematice a exercițiului fizic pe parcursul vieții.",
        "Conceptul de E.F. trebuie să sublinieze influențele multiple ale acestei activități asupra vieții individului:",
        "1. E.F. este un tip de activitate motrică, constituită din acțiuni motrice sistematizate conform unor criterii specifice subiective.",
        "2. E.F. este o componentă a educației integrale, realizată în cadrul procesului instructiv-educativ.",
        "3. E.F. se constituie într-un ansamblu de forme de organizare, ce valorifică sistematic exercițiile fizice în scopul realizării obiectivelor.",
        "4. E.F. este un sistem de instrumente care acționează asupra individului.",
        "Educația fizică și sportivă școlară constituie în concepția actuală una din verigile cele mai importante ale educației fizice și sportului în țara noastră.",
        "Educația fizică este accesibilă tuturor vârstelor, are obiective generale și diferențiate pentru fiecare subsistem, iar ca autoeducație este o activitate deliberată pentru perfecționarea dezvoltării fizice și a capacității motrice, în funcție de vârstă, sex și integrare socială.",
        "Are un pronunțat caracter formativ și dispune de un număr foarte mare de exerciții fizice adaptate subsistemelor.",
        "Educația fizică școlară reprezintă subsistemul cel mai bine organizat: cadre de specialitate, programe școlare, obligativitatea participării la lecție (plus gimnastica zilnică, momentul de educație fizică, activitatea sportivă/educativă) și evaluare pe probe și criterii precise.",
        "Subordonează idealul și funcțiile generale printr-un proces desfășurat în timp, impunând modernizarea permanentă a metodelor, procedeelor și mijloacelor."
      ],
      "flashcards": [
        {
          "q": "Temeiul legislativ în România",
          "a": "Legea educației fizice și sportului — activități de interes național, sprijinite de stat."
        },
        {
          "q": "Concepția de bază a E.F. școlare",
          "a": "Formarea unui sistem de cunoștințe și motivații pentru practicarea sistematică pe tot parcursul vieții."
        },
        {
          "q": "Repere organizatorice ale E.F. școlare",
          "a": "Cadre de specialitate, programe școlare, obligativitatea lecției, forme complementare, evaluare obiectivă."
        }
      ],
      "cloze": [
        "1. E.F. și sportul sunt activități de interes ______. [național] — Explicație: Sprijinite de stat.",
        "2. Forma organizatorică de bază în școală este ______. [lecția] — Explicație: Obligatorie.",
        "3. E.F. are un pronunțat caracter ______. [formativ] — Explicație: În concepția actuală."
      ],
      "quiz": [
        "1. În România, E.F. și sportul sunt activități: a) private; b) de interes național, sprijinite de stat; c) opționale; d) strict militare — Răspuns: b. Explicație: Prevederea centrală a cadrului normativ.",
        "2. Concepția de bază a E.F. școlare vizează în primul rând: a) recorduri; b) cunoștințe și motivații pentru practicare sistematică; c) selecția olimpică; d) arbitrajul — Răspuns: b. Explicație: Orientare pe termen lung.",
        "3. Care este forma organizatorică de bază în școală? a) cantonamentul; b) lecția; c) turneul; d) excursia — Răspuns: b. Explicație: Participarea este obligatorie.",
        "4. Subsistemul școlar se remarcă prin: a) lipsa programelor; b) cel mai înalt nivel de organizare; c) absența evaluării; d) voluntariat — Răspuns: b. Explicație: Are cadre, programe și criterii.",
        "5. Caracterul predominant al E.F. este: a) formativ; b) comercial; c) terapeutic exclusiv; d) pasiv — Răspuns: a. Explicație: Pregătește pentru viață.",
        "6. Modernizarea E.F. școlare presupune: a) renunțarea la tradiție; b) metode noi și perfecționarea celor clasice; c) scăderea orelor; d) lipsa obiectivelor — Răspuns: b. Explicație: Continuitate și inovație.",
        "7. E.F. este accesibilă: a) doar elevilor; b) tuturor vârstelor; c) doar sportivilor; d) doar adulților — Răspuns: b. Explicație: Principiu de accesibilitate.",
        "8. Care reper NU este menționat la subsistemul școlar? a) programe școlare; b) cadre de specialitate; c) licențe profesioniste; d) evaluare pe criterii — Răspuns: c. Explicație: Nu este specific școlii.",
        "9. Punctul 2 al conceptului definește E.F. ca: a) componentă a educației integrale; b) ramură economică; c) probă; d) regulament — Răspuns: a. Explicație: În cadrul procesului instructiv-educativ.",
        "10. Evaluarea randamentului se face pe baza: a) impresiilor; b) probelor și criteriilor precise; c) vârstei; d) prezenței — Răspuns: b. Explicație: Obiectivitate pedagogică."
      ],
      "mistakes": [
        {
          "question": "1. În România, E.F. și sportul sunt activități: a) private; b) de interes național, sprijinite de stat; c) opționale; d) strict militare",
          "wrong_option": "a) private",
          "correct_option": "b) de interes național, sprijinite de stat",
          "explanation": "Prevederea centrală a cadrului normativ."
        },
        {
          "question": "2. Concepția de bază a E.F. școlare vizează în primul rând: a) recorduri; b) cunoștințe și motivații pentru practicare sistematică; c) selecția olimpică; d) arbitrajul",
          "wrong_option": "a) recorduri",
          "correct_option": "b) cunoștințe și motivații pentru practicare sistematică",
          "explanation": "Orientare pe termen lung."
        },
        {
          "question": "3. Care este forma organizatorică de bază în școală? a) cantonamentul; b) lecția; c) turneul; d) excursia",
          "wrong_option": "a) cantonamentul",
          "correct_option": "b) lecția",
          "explanation": "Participarea este obligatorie."
        },
        {
          "question": "4. Subsistemul școlar se remarcă prin: a) lipsa programelor; b) cel mai înalt nivel de organizare; c) absența evaluării; d) voluntariat",
          "wrong_option": "a) lipsa programelor",
          "correct_option": "b) cel mai înalt nivel de organizare",
          "explanation": "Are cadre, programe și criterii."
        },
        {
          "question": "5. Caracterul predominant al E.F. este: a) formativ; b) comercial; c) terapeutic exclusiv; d) pasiv",
          "wrong_option": "b) comercial",
          "correct_option": "a) formativ",
          "explanation": "Pregătește pentru viață."
        },
        {
          "question": "6. Modernizarea E.F. școlare presupune: a) renunțarea la tradiție; b) metode noi și perfecționarea celor clasice; c) scăderea orelor; d) lipsa obiectivelor",
          "wrong_option": "a) renunțarea la tradiție",
          "correct_option": "b) metode noi și perfecționarea celor clasice",
          "explanation": "Continuitate și inovație."
        },
        {
          "question": "7. E.F. este accesibilă: a) doar elevilor; b) tuturor vârstelor; c) doar sportivilor; d) doar adulților",
          "wrong_option": "a) doar elevilor",
          "correct_option": "b) tuturor vârstelor",
          "explanation": "Principiu de accesibilitate."
        },
        {
          "question": "8. Care reper NU este menționat la subsistemul școlar? a) programe școlare; b) cadre de specialitate; c) licențe profesioniste; d) evaluare pe criterii",
          "wrong_option": "a) programe școlare",
          "correct_option": "c) licențe profesioniste",
          "explanation": "Nu este specific școlii."
        },
        {
          "question": "9. Punctul 2 al conceptului definește E.F. ca: a) componentă a educației integrale; b) ramură economică; c) probă; d) regulament",
          "wrong_option": "b) ramură economică",
          "correct_option": "a) componentă a educației integrale",
          "explanation": "În cadrul procesului instructiv-educativ."
        },
        {
          "question": "10. Evaluarea randamentului se face pe baza: a) impresiilor; b) probelor și criteriilor precise; c) vârstei; d) prezenței",
          "wrong_option": "a) impresiilor",
          "correct_option": "b) probelor și criteriilor precise",
          "explanation": "Obiectivitate pedagogică."
        }
      ],
      "theoryBlocks": [
        {
          "type": "def",
          "runs": [
            {
              "b": "Concepția despre educația fizică"
            },
            {
              "text": " reprezintă valorificarea conceptului de educație fizică, prin aplicarea lui la condițiile concrete ale unor societăți."
            }
          ]
        },
        {
          "type": "p",
          "runs": [
            {
              "text": "În România, expresia acestei concepții se materializează în "
            },
            {
              "b": "„Legea educației fizice și sportului”"
            },
            {
              "text": ". Conform acestui document, educația fizică și sportul sunt "
            },
            {
              "b": "activități de interes național, sprijinite de stat"
            },
            {
              "text": "."
            }
          ]
        },
        {
          "type": "h3",
          "text": "CONCEPȚIA DE BAZĂ A EDUCAȚIEI FIZICE ȘCOLARE"
        },
        {
          "type": "p",
          "runs": [
            {
              "text": "La etapa actuală este formarea la elevi a unui "
            },
            {
              "b": "sistem de cunoștințe și motivații"
            },
            {
              "text": ", care vor contribui la formarea deprinderilor "
            },
            {
              "b": "practicării sistematice a exercițiului fizic"
            },
            {
              "text": " pe parcursul vieții."
            }
          ]
        },
        {
          "type": "p",
          "runs": [
            {
              "text": "Conceptul de E.F. trebuie să sublinieze influențele multiple ale acestei activități asupra vieții individului:"
            }
          ]
        },
        {
          "type": "ol",
          "start": 1,
          "items": [
            {
              "runs": [
                {
                  "text": "E.F. este un tip de "
                },
                {
                  "b": "activitate motrică"
                },
                {
                  "text": ", constituită din acțiuni motrice sistematizate conform unor criterii specifice subiective."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "E.F. este o "
                },
                {
                  "b": "componentă a educației integrale"
                },
                {
                  "text": ", realizată în cadrul procesului instructiv-educativ."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "E.F. se constituie într-un "
                },
                {
                  "b": "ansamblu de forme de organizare"
                },
                {
                  "text": ", ce valorifică sistematic exercițiile fizice în scopul realizării obiectivelor."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "E.F. este un "
                },
                {
                  "b": "sistem de instrumente"
                },
                {
                  "text": " care acționează asupra individului."
                }
              ]
            }
          ]
        },
        {
          "type": "p",
          "runs": [
            {
              "b": "Educația fizică și sportivă școlară"
            },
            {
              "text": " constituie în concepția actuală una din verigile cele mai importante ale educației fizice și sportului în țara noastră."
            }
          ]
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "text": "Educația fizică este "
                },
                {
                  "b": "accesibilă tuturor vârstelor"
                },
                {
                  "text": ", are obiective generale și diferențiate pentru fiecare subsistem, iar ca "
                },
                {
                  "b": "autoeducație"
                },
                {
                  "text": " este o activitate deliberată pentru perfecționarea dezvoltării fizice și a capacității motrice, în funcție de vârstă, sex și integrare socială."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Are un "
                },
                {
                  "b": "pronunțat caracter formativ"
                },
                {
                  "text": " și dispune de un număr foarte mare de exerciții fizice adaptate subsistemelor."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Educația fizică școlară reprezintă "
                },
                {
                  "b": "subsistemul cel mai bine organizat"
                },
                {
                  "text": ": cadre de specialitate, programe școlare, obligativitatea participării la lecție (plus gimnastica zilnică, momentul de educație fizică, activitatea sportivă/educativă) și evaluare pe probe și criterii precise."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Subordonează idealul și funcțiile generale printr-un proces desfășurat în timp, impunând "
                },
                {
                  "b": "modernizarea permanentă"
                },
                {
                  "text": " a metodelor, procedeelor și mijloacelor."
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "code": "4",
      "title": "4. Obiectivele educației fizice și sportului",
      "theory": [
        "Tipologie, specificul acestora pentru subsistemele educației fizice și sportului. Obiectivele evidențiază modul de realizare a funcțiilor sociale și delimitarea efectelor pe sferele biomotrică, psihomotrică și sociomotrică.",
        "CLASIFICARE A OBIECTIVELOR (Ierarhie pe ranguri)",
        "A. Obiective de rangul I (generale).",
        "B. Obiective de ultim rang (operaționale / „sarcini”, specifice lecției).",
        "A. Clasificare după gradul de generalitate",
        "A1. Obiective generale: sănătate, dezvoltare fizică armonioasă, capacitate motrică generală, practicare independentă, dezvoltarea armonioasă a personalității.",
        "A2. Obiective specifice (de referință) și intermediare: particularizare la subsisteme, cicluri de învățământ și ani de studiu.",
        "A3. Obiective operaționale: comportamente imediate, observabile și măsurabile în cursul lecției.",
        "B. Clasificare după sfera de influență și tipul de comportament vizat",
        "B1. Obiective de dezvoltare structural-funcțională: armonia indicilor somatici/funcționali, tonus muscular optim, lateralitate, atitudine corporală corectă, prevenirea/corectarea deficiențelor, combaterea obezității.",
        "B2. Obiective în plan motric: fitness fiziologic și motor, sistem de deprinderi/priceperi, capacitatea de efort.",
        "B3. Obiective psihomotorii: schema corporală, coordonări senzori-motorii, echilibru, ritm/tempou/durată, lateralitate, reprezentări ideomotorii, relaxare, diferențiere kinestezică.",
        "B4. Obiective cognitive: cunoaștere, analiză/interpretare, evaluare/decizie, atenție, memorie, creativitate motrică („producție divergentă”).",
        "B5. Obiective motivaționale și afectiv-volitive: convingeri, reglare emoțională, fair-play, emoții estetice, autoreglare (curaj, disciplină, perseverență).",
        "B6. Obiective prin mijloace strict specifice E.F.: cunoaștere senzorială (propriocepție), atenție (concentrare, distribuție, volum), cunoaștere logică (memorie motrică/topografică, inteligență motrică, gândire, creativitate)."
      ],
      "flashcards": [
        {
          "q": "Grad de generalitate",
          "a": "Generale (A1) -> Specifice/intermediare (A2) -> Operaționale (A3)."
        },
        {
          "q": "Domenii comportamentale (B)",
          "a": "Structural-funcțional (B1), motric (B2), psihomotor (B3), cognitiv (B4), afectiv-volitiv (B5), specific (B6)."
        },
        {
          "q": "Producția divergentă",
          "a": "Generarea de idei/soluții variate și originale în plan motric (obiectiv cognitiv)."
        }
      ],
      "cloze": [
        "1. Obiectivele ______ sunt observabile și măsurabile în cursul lecției. [operaționale] — Explicație: Grad maxim de concretizare.",
        "2. Obiectivele de referință particularizează obiectivele la nivelul ______. [subsistemelor] — Explicație: Alături de obiectivele intermediare.",
        "3. Controlul posturii și echilibrului ține de domeniul ______. [psihomotor] — Explicație: Coordonare și reglare."
      ],
      "quiz": [
        "1. Obiectivele operaționale vizează: a) idealul național; b) comportamente imediate, măsurabile în lecție; c) politica sportivă; d) bugetul — Răspuns: b. Explicație: Sunt cele mai concrete.",
        "2. Care obiectiv ține de domeniul B1? a) prevenirea deficiențelor posturale; b) memoria topografică; c) regulamentul; d) cronometrarea — Răspuns: a. Explicație: Dezvoltare structural-funcțională.",
        "3. Sensibilitatea proprioceptivă apare la: a) B6 (cunoaștere senzorială); b) B1; c) A1; d) A2 — Răspuns: a. Explicație: Mijloace strict specifice.",
        "4. Obiectivele intermediare acționează la nivelul: a) ciclurilor și anilor de studiu; b) unui exercițiu; c) unei reprize; d) federației — Răspuns: a. Explicație: Între general și operațional.",
        "5. „Producția divergentă” desemnează: a) rigiditate; b) creativitate/originalitate; c) oboseală; d) abandon — Răspuns: b. Explicație: Componentă cognitivă.",
        "6. Care este un element al domeniului B3? a) schema corporală; b) arbitrajul; c) clasamentul; d) bugetul — Răspuns: a. Explicație: Repere în reglarea mișcărilor.",
        "7. Fair-play-ul și autoreglarea țin de: a) B5 (motivațional și afectiv-volitiv); b) B2; c) A3; d) B6 — Răspuns: a. Explicație: Atitudini și valori.",
        "8. Fitness-ul motor include: a) echilibru, agilitate, putere, viteză; b) doar pulsul; c) igiena; d) regulile — Răspuns: a. Explicație: Plan motric (B2).",
        "9. Obiectivele de rangul I sunt: a) operaționale; b) generale; c) de probă; d) locale — Răspuns: b. Explicație: Derivă din funcțiile sociale.",
        "10. Memoria topografică ține de: a) cunoașterea logică (B6); b) forța maximă; c) tonusul bazal; d) arbitraj — Răspuns: a. Explicație: Orientare și reținere spațială."
      ],
      "mistakes": [
        {
          "question": "1. Obiectivele operaționale vizează: a) idealul național; b) comportamente imediate, măsurabile în lecție; c) politica sportivă; d) bugetul",
          "wrong_option": "a) idealul național",
          "correct_option": "b) comportamente imediate, măsurabile în lecție",
          "explanation": "Sunt cele mai concrete."
        },
        {
          "question": "2. Care obiectiv ține de domeniul B1? a) prevenirea deficiențelor posturale; b) memoria topografică; c) regulamentul; d) cronometrarea",
          "wrong_option": "b) memoria topografică",
          "correct_option": "a) prevenirea deficiențelor posturale",
          "explanation": "Dezvoltare structural-funcțională."
        },
        {
          "question": "3. Sensibilitatea proprioceptivă apare la: a) B6 (cunoaștere senzorială); b) B1; c) A1; d) A2",
          "wrong_option": "b) B1",
          "correct_option": "a) B6 (cunoaștere senzorială)",
          "explanation": "Mijloace strict specifice."
        },
        {
          "question": "4. Obiectivele intermediare acționează la nivelul: a) ciclurilor și anilor de studiu; b) unui exercițiu; c) unei reprize; d) federației",
          "wrong_option": "b) unui exercițiu",
          "correct_option": "a) ciclurilor și anilor de studiu",
          "explanation": "Între general și operațional."
        },
        {
          "question": "5. „Producția divergentă” desemnează: a) rigiditate; b) creativitate/originalitate; c) oboseală; d) abandon",
          "wrong_option": "a) rigiditate",
          "correct_option": "b) creativitate/originalitate",
          "explanation": "Componentă cognitivă."
        },
        {
          "question": "6. Care este un element al domeniului B3? a) schema corporală; b) arbitrajul; c) clasamentul; d) bugetul",
          "wrong_option": "b) arbitrajul",
          "correct_option": "a) schema corporală",
          "explanation": "Repere în reglarea mișcărilor."
        },
        {
          "question": "7. Fair-play-ul și autoreglarea țin de: a) B5 (motivațional și afectiv-volitiv); b) B2; c) A3; d) B6",
          "wrong_option": "b) B2",
          "correct_option": "a) B5 (motivațional și afectiv-volitiv)",
          "explanation": "Atitudini și valori."
        },
        {
          "question": "8. Fitness-ul motor include: a) echilibru, agilitate, putere, viteză; b) doar pulsul; c) igiena; d) regulile",
          "wrong_option": "b) doar pulsul",
          "correct_option": "a) echilibru, agilitate, putere, viteză",
          "explanation": "Plan motric (B2)."
        },
        {
          "question": "9. Obiectivele de rangul I sunt: a) operaționale; b) generale; c) de probă; d) locale",
          "wrong_option": "a) operaționale",
          "correct_option": "b) generale",
          "explanation": "Derivă din funcțiile sociale."
        },
        {
          "question": "10. Memoria topografică ține de: a) cunoașterea logică (B6); b) forța maximă; c) tonusul bazal; d) arbitraj",
          "wrong_option": "b) forța maximă",
          "correct_option": "a) cunoașterea logică (B6)",
          "explanation": "Orientare și reținere spațială."
        }
      ],
      "theoryBlocks": [
        {
          "type": "p",
          "runs": [
            {
              "text": "Tipologie, specificul acestora pentru subsistemele educației fizice și sportului. Obiectivele evidențiază modul de realizare a funcțiilor sociale și delimitarea efectelor pe sferele "
            },
            {
              "b": "biomotrică, psihomotrică și sociomotrică"
            },
            {
              "text": "."
            }
          ]
        },
        {
          "type": "h3",
          "text": "CLASIFICARE A OBIECTIVELOR (Ierarhie pe ranguri)"
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "b": "A. Obiective de rangul I"
                },
                {
                  "text": " (generale)."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "B. Obiective de ultim rang"
                },
                {
                  "text": " (operaționale / „sarcini”, specifice lecției)."
                }
              ]
            }
          ]
        },
        {
          "type": "h3",
          "text": "A. Clasificare după gradul de generalitate"
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "b": "A1. Obiective generale:"
                },
                {
                  "text": " sănătate, dezvoltare fizică armonioasă, capacitate motrică generală, practicare independentă, dezvoltarea armonioasă a personalității."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "A2. Obiective specifice (de referință) și intermediare:"
                },
                {
                  "text": " particularizare la subsisteme, cicluri de învățământ și ani de studiu."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "A3. Obiective operaționale:"
                },
                {
                  "text": " comportamente imediate, observabile și măsurabile în cursul lecției."
                }
              ]
            }
          ]
        },
        {
          "type": "h3",
          "text": "B. Clasificare după sfera de influență și tipul de comportament vizat"
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "b": "B1. Obiective de dezvoltare structural-funcțională:"
                },
                {
                  "text": " armonia indicilor somatici/funcționali, tonus muscular optim, lateralitate, atitudine corporală corectă, prevenirea/corectarea deficiențelor, combaterea obezității."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "B2. Obiective în plan motric:"
                },
                {
                  "text": " fitness fiziologic și motor, sistem de deprinderi/priceperi, capacitatea de efort."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "B3. Obiective psihomotorii:"
                },
                {
                  "text": " schema corporală, coordonări senzori-motorii, echilibru, ritm/tempou/durată, lateralitate, reprezentări ideomotorii, relaxare, diferențiere kinestezică."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "B4. Obiective cognitive:"
                },
                {
                  "text": " cunoaștere, analiză/interpretare, evaluare/decizie, atenție, memorie, creativitate motrică („producție divergentă”)."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "B5. Obiective motivaționale și afectiv-volitive:"
                },
                {
                  "text": " convingeri, reglare emoțională, fair-play, emoții estetice, autoreglare (curaj, disciplină, perseverență)."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "B6. Obiective prin mijloace strict specifice E.F.:"
                },
                {
                  "text": " cunoaștere senzorială (propriocepție), atenție (concentrare, distribuție, volum), cunoaștere logică (memorie motrică/topografică, inteligență motrică, gândire, creativitate)."
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "code": "5",
      "title": "5. Subsistemele educației fizice",
      "theory": [
        "Determinate în principal de ontogeneza umană:",
        "1. Generația tânără: preșcolar, primar, gimnazial, liceal, profesional, superior (temelia celorlalte subsisteme; caracter formativ).",
        "2. Educația fizică profesională: specialități solicitante (aviatori, scafandri, geologi, cosmonauți; caracter stimulativ, compensator).",
        "3. Educația fizică militară: arme (aviație, infanterie, marină; caracter formativ-utilitar).",
        "4. Educația permanentă / vârstnicilor: menținerea condiției, calității vieții și încrederii în forțele proprii.",
        "5. Activități fizice independente (autoeducația): caracter stimulativ, recreativ, de menținere și refacere."
      ],
      "flashcards": [
        {
          "q": "Generația tânără",
          "a": "Temelia celorlalte subsisteme; caracter formativ."
        },
        {
          "q": "Profesională & Militară",
          "a": "Compensator/stimulativ (profesional); formativ-utilitar (militar)."
        },
        {
          "q": "Vârstnici & Autoeducație",
          "a": "Calitatea vieții și refacere/menținere."
        }
      ],
      "cloze": [
        "1. Subsistemul educației fizice militare are caracter formativ-______. [utilitar] — Explicație: Cerințe specifice armelor.",
        "2. Autoeducația fizică este sinonimă cu activitățile fizice ______. [independente] — Explicație: De menținere și refacere.",
        "3. Subsistemele sunt determinate în principal de ______ umană. [ontogeneza] — Explicație: Evoluția individului."
      ],
      "quiz": [
        "1. Care subsistem constituie temelia celorlalte? a) militar; b) generația tânără; c) vârstnicii; d) profesionist — Răspuns: b. Explicație: Asigură bazele motrice și formative.",
        "2. Caracterul subsistemului militar este: a) formativ-utilitar; b) recreativ pur; c) comercial; d) pasiv — Răspuns: a. Explicație: Subordonat cerințelor de apărare.",
        "3. Subsistemul profesional vizează în special: a) compensarea efortului și randamentul; b) recorduri; c) arbitraj; d) vacanțe — Răspuns: a. Explicație: Adaptat profesiilor solicitante.",
        "4. La vârstnici, mișcarea susține: a) calitatea vieții și condiția fizică; b) competiția; c) selecția; d) stresul — Răspuns: a. Explicație: Menținerea autonomiei.",
        "5. Autoeducația fizică are caracter: a) stimulativ, recreativ, de menținere și refacere; b) obligatoriu; c) militar; d) strict competitiv — Răspuns: a. Explicație: Inițiativă proprie.",
        "6. Care categorie NU este în lista profesională din text? a) aviatori; b) scafandri; c) arbitri FIFA; d) cosmonauți — Răspuns: c. Explicație: Nu este menționată.",
        "7. Subsistemele sunt determinate în principal de: a) ontogeneza umană; b) buget; c) climă; d) arbitraj — Răspuns: a. Explicație: Etapele vieții.",
        "8. Armele menționate la militar sunt: a) aviație, infanterie, marină; b) doar infanterie; c) geniu; d) transmisiuni — Răspuns: a. Explicație: Enumerare explicită.",
        "9. Învățământul profesional este inclus la: a) generația tânără; b) vârstnici; c) autoeducație; d) niciunul — Răspuns: a. Explicație: Parte a sistemului de formare.",
        "10. Refacerea capacității de muncă apare la: a) autoeducație și profesional; b) doar militar; c) preșcolar; d) arbitraj — Răspuns: a. Explicație: Compensare și refacere."
      ],
      "mistakes": [
        {
          "question": "1. Care subsistem constituie temelia celorlalte? a) militar; b) generația tânără; c) vârstnicii; d) profesionist",
          "wrong_option": "a) militar",
          "correct_option": "b) generația tânără",
          "explanation": "Asigură bazele motrice și formative."
        },
        {
          "question": "2. Caracterul subsistemului militar este: a) formativ-utilitar; b) recreativ pur; c) comercial; d) pasiv",
          "wrong_option": "b) recreativ pur",
          "correct_option": "a) formativ-utilitar",
          "explanation": "Subordonat cerințelor de apărare."
        },
        {
          "question": "3. Subsistemul profesional vizează în special: a) compensarea efortului și randamentul; b) recorduri; c) arbitraj; d) vacanțe",
          "wrong_option": "b) recorduri",
          "correct_option": "a) compensarea efortului și randamentul",
          "explanation": "Adaptat profesiilor solicitante."
        },
        {
          "question": "4. La vârstnici, mișcarea susține: a) calitatea vieții și condiția fizică; b) competiția; c) selecția; d) stresul",
          "wrong_option": "b) competiția",
          "correct_option": "a) calitatea vieții și condiția fizică",
          "explanation": "Menținerea autonomiei."
        },
        {
          "question": "5. Autoeducația fizică are caracter: a) stimulativ, recreativ, de menținere și refacere; b) obligatoriu; c) militar; d) strict competitiv",
          "wrong_option": "b) obligatoriu",
          "correct_option": "a) stimulativ, recreativ, de menținere și refacere",
          "explanation": "Inițiativă proprie."
        },
        {
          "question": "6. Care categorie NU este în lista profesională din text? a) aviatori; b) scafandri; c) arbitri FIFA; d) cosmonauți",
          "wrong_option": "a) aviatori",
          "correct_option": "c) arbitri FIFA",
          "explanation": "Nu este menționată."
        },
        {
          "question": "7. Subsistemele sunt determinate în principal de: a) ontogeneza umană; b) buget; c) climă; d) arbitraj",
          "wrong_option": "b) buget",
          "correct_option": "a) ontogeneza umană",
          "explanation": "Etapele vieții."
        },
        {
          "question": "8. Armele menționate la militar sunt: a) aviație, infanterie, marină; b) doar infanterie; c) geniu; d) transmisiuni",
          "wrong_option": "b) doar infanterie",
          "correct_option": "a) aviație, infanterie, marină",
          "explanation": "Enumerare explicită."
        },
        {
          "question": "9. Învățământul profesional este inclus la: a) generația tânără; b) vârstnici; c) autoeducație; d) niciunul",
          "wrong_option": "b) vârstnici",
          "correct_option": "a) generația tânără",
          "explanation": "Parte a sistemului de formare."
        },
        {
          "question": "10. Refacerea capacității de muncă apare la: a) autoeducație și profesional; b) doar militar; c) preșcolar; d) arbitraj",
          "wrong_option": "b) doar militar",
          "correct_option": "a) autoeducație și profesional",
          "explanation": "Compensare și refacere."
        }
      ],
      "theoryBlocks": [
        {
          "type": "p",
          "runs": [
            {
              "text": "Determinate în principal de "
            },
            {
              "b": "ontogeneza umană"
            },
            {
              "text": ":"
            }
          ]
        },
        {
          "type": "ol",
          "start": 1,
          "items": [
            {
              "runs": [
                {
                  "b": "Generația tânără:"
                },
                {
                  "text": " preșcolar, primar, gimnazial, liceal, profesional, superior (temelia celorlalte subsisteme; caracter formativ)."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Educația fizică profesională:"
                },
                {
                  "text": " specialități solicitante (aviatori, scafandri, geologi, cosmonauți; caracter stimulativ, compensator)."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Educația fizică militară:"
                },
                {
                  "text": " arme (aviație, infanterie, marină; caracter formativ-utilitar)."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Educația permanentă / vârstnicilor:"
                },
                {
                  "text": " menținerea condiției, calității vieții și încrederii în forțele proprii."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Activități fizice independente (autoeducația):"
                },
                {
                  "text": " caracter stimulativ, recreativ, de menținere și refacere."
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "code": "6",
      "title": "6. Formele de organizare a educației fizice și sportului școlar",
      "theory": [
        "Organizarea pe clase și lecții oferă diversitate, caracter obligatoriu, gratuitate și acces la baze sportive. Cele două forme distincte sunt: a) proces instituționalizat (lecții, programe) și b) activitate independentă de timp liber.",
        "Clasificare pe cicluri de învățământ",
        "Primar: lecția, extensia, opționalul, momentul de E.F., recreația organizată, plimbări/excursii, serbări/demonstrații (2–3 ore/săpt. + opțional).",
        "Gimnazial: lecția (trunchi comun), aprofundarea, extensia, opționalul, ansamblul sportiv, plimbări/excursii, serbări/demonstrații, competiții.",
        "Liceal: trunchi comun, C.D.S. (aprofundare, extindere, disciplină nouă, integrat), ansamblu sportiv.",
        "Structura programei pentru opțional",
        "Până la clasa a IX-a: argument, obiectiv cadru (dacă e multianual), obiective de referință (5–6 pentru 1 oră/săpt.), activități de învățare, conținuturi, evaluare, bibliografie.",
        "Clasele X–XII: argument (½–1 pag.), competențe specifice (6–8), conținut, valori și atitudini, sugestii metodologice (și competențe generale dacă e pe tot liceul)."
      ],
      "flashcards": [
        {
          "q": "Tipuri de C.D.S. (liceu)",
          "a": "Aprofundare, extindere, disciplină nouă, opțional integrat."
        },
        {
          "q": "Ansamblul sportiv",
          "a": "Activitate extracurriculară (1 oră/grupă), pe specificul antrenamentului sportiv."
        },
        {
          "q": "Structura programei (X–XII)",
          "a": "Argument, competențe specifice (6–8), conținut, valori/atitudini, sugestii metodologice."
        }
      ],
      "cloze": [
        "1. Opționalul de ______ urmărește competențele din curriculumul nucleu prin noi unități. [aprofundare] — Explicație: Tip de C.D.S.",
        "2. Activitatea extracurriculară pe ramură de sport se numește ______ sportiv. [ansamblu] — Explicație: Poate intra în norma profesorului.",
        "3. La liceu, C.D.S. cuprinde aprofundare, extindere, disciplină nouă și opțional ______. [integrat] — Explicație: Patru tipuri."
      ],
      "quiz": [
        "1. Care C.D.S. derivă din curriculumul nucleu prin noi unități? a) aprofundare; b) disciplină nouă; c) integrat; d) ansamblu — Răspuns: a. Explicație: Aprofundează competențele de bază.",
        "2. Câte competențe specifice se formulează, de regulă, la X–XII? a) 2–3; b) 6–8; c) 12–15; d) 1–2 — Răspuns: b. Explicație: Repere din text.",
        "3. Ansamblul sportiv se desfășoară pe specificul: a) antrenamentului sportiv; b) evaluării scrise; c) teoriei; d) excursiei — Răspuns: a. Explicație: Grupă constituită pe ramură de sport.",
        "4. În ciclul primar, opționalul integrat poate include: a) euritmie, dans, pantomimă; b) doar atletism; c) arbitraj; d) statistică — Răspuns: a. Explicație: Teme integratoare.",
        "5. La clasele V–VII, planul-cadru prevede: a) 2 ore E.F.; b) 5 ore; c) 0 ore; d) 1 oră — Răspuns: a. Explicație: Trunchi comun.",
        "6. Argumentul programei de opțional are, orientativ: a) ½–1 pagină; b) 10 pagini; c) 2 rânduri; d) absente — Răspuns: a. Explicație: Motivează cursul.",
        "7. La evaluarea opționalului (până la IX) se menționează: a) tipuri de probe (scrise, orale, practice etc.); b) doar note; c) nimic; d) media anuală — Răspuns: a. Explicație: Nu se includ probele ca atare.",
        "8. Care formă NU este specifică primarului din text? a) recreația organizată; b) momentul de E.F.; c) bacalaureatul; d) serbări — Răspuns: c. Explicație: Nu este formă de organizare.",
        "9. Extinderea urmărește: a) noi obiective/competențe și conținuturi; b) eliminarea orelor; c) pauza; d) catalogul — Răspuns: a. Explicație: Dincolo de curriculumul nucleu.",
        "10. Trecerea la plan-cadru generic înseamnă: a) orientare pe opțiunea elevului; b) lipsa orelor; c) doar sport; d) nimic — Răspuns: a. Explicație: Flexibilitate curriculară."
      ],
      "mistakes": [
        {
          "question": "1. Care C.D.S. derivă din curriculumul nucleu prin noi unități? a) aprofundare; b) disciplină nouă; c) integrat; d) ansamblu",
          "wrong_option": "b) disciplină nouă",
          "correct_option": "a) aprofundare",
          "explanation": "Aprofundează competențele de bază."
        },
        {
          "question": "2. Câte competențe specifice se formulează, de regulă, la X–XII? a) 2–3; b) 6–8; c) 12–15; d) 1–2",
          "wrong_option": "a) 2–3",
          "correct_option": "b) 6–8",
          "explanation": "Repere din text."
        },
        {
          "question": "3. Ansamblul sportiv se desfășoară pe specificul: a) antrenamentului sportiv; b) evaluării scrise; c) teoriei; d) excursiei",
          "wrong_option": "b) evaluării scrise",
          "correct_option": "a) antrenamentului sportiv",
          "explanation": "Grupă constituită pe ramură de sport."
        },
        {
          "question": "4. În ciclul primar, opționalul integrat poate include: a) euritmie, dans, pantomimă; b) doar atletism; c) arbitraj; d) statistică",
          "wrong_option": "b) doar atletism",
          "correct_option": "a) euritmie, dans, pantomimă",
          "explanation": "Teme integratoare."
        },
        {
          "question": "5. La clasele V–VII, planul-cadru prevede: a) 2 ore E.F.; b) 5 ore; c) 0 ore; d) 1 oră",
          "wrong_option": "d) 1 oră",
          "correct_option": "a) 2 ore E.F.",
          "explanation": "Trunchi comun."
        },
        {
          "question": "6. Argumentul programei de opțional are, orientativ: a) ½–1 pagină; b) 10 pagini; c) 2 rânduri; d) absente",
          "wrong_option": "b) 10 pagini",
          "correct_option": "a) ½–1 pagină",
          "explanation": "Motivează cursul."
        },
        {
          "question": "7. La evaluarea opționalului (până la IX) se menționează: a) tipuri de probe (scrise, orale, practice etc.); b) doar note; c) nimic; d) media anuală",
          "wrong_option": "b) doar note",
          "correct_option": "a) tipuri de probe (scrise, orale, practice etc.)",
          "explanation": "Nu se includ probele ca atare."
        },
        {
          "question": "8. Care formă NU este specifică primarului din text? a) recreația organizată; b) momentul de E.F.; c) bacalaureatul; d) serbări",
          "wrong_option": "a) recreația organizată",
          "correct_option": "c) bacalaureatul",
          "explanation": "Nu este formă de organizare."
        },
        {
          "question": "9. Extinderea urmărește: a) noi obiective/competențe și conținuturi; b) eliminarea orelor; c) pauza; d) catalogul",
          "wrong_option": "b) eliminarea orelor",
          "correct_option": "a) noi obiective/competențe și conținuturi",
          "explanation": "Dincolo de curriculumul nucleu."
        },
        {
          "question": "10. Trecerea la plan-cadru generic înseamnă: a) orientare pe opțiunea elevului; b) lipsa orelor; c) doar sport; d) nimic",
          "wrong_option": "b) lipsa orelor",
          "correct_option": "a) orientare pe opțiunea elevului",
          "explanation": "Flexibilitate curriculară."
        }
      ],
      "theoryBlocks": [
        {
          "type": "p",
          "runs": [
            {
              "text": "Organizarea pe clase și lecții oferă diversitate, caracter obligatoriu, gratuitate și acces la baze sportive. Cele două forme distincte sunt: a) "
            },
            {
              "b": "proces instituționalizat"
            },
            {
              "text": " (lecții, programe) și b) "
            },
            {
              "b": "activitate independentă de timp liber"
            },
            {
              "text": "."
            }
          ]
        },
        {
          "type": "h3",
          "text": "Clasificare pe cicluri de învățământ"
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "b": "Primar:"
                },
                {
                  "text": " lecția, extensia, opționalul, momentul de E.F., recreația organizată, plimbări/excursii, serbări/demonstrații (2–3 ore/săpt. + opțional)."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Gimnazial:"
                },
                {
                  "text": " lecția (trunchi comun), aprofundarea, extensia, opționalul, ansamblul sportiv, plimbări/excursii, serbări/demonstrații, competiții."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Liceal:"
                },
                {
                  "text": " trunchi comun, C.D.S. (aprofundare, extindere, disciplină nouă, integrat), ansamblu sportiv."
                }
              ]
            }
          ]
        },
        {
          "type": "h3",
          "text": "Structura programei pentru opțional"
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "b": "Până la clasa a IX-a:"
                },
                {
                  "text": " argument, obiectiv cadru (dacă e multianual), obiective de referință (5–6 pentru 1 oră/săpt.), activități de învățare, conținuturi, evaluare, bibliografie."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Clasele X–XII:"
                },
                {
                  "text": " argument (½–1 pag.), competențe specifice (6–8), conținut, valori și atitudini, sugestii metodologice (și competențe generale dacă e pe tot liceul)."
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "code": "7",
      "title": "7. Caracteristicile motricității la vârstele școlarității",
      "theory": [
        "Periodizarea biologică este prioritară față de cea cronologică, întrucât vârsta fiziologică nu coincide întotdeauna cu etapele de școlarizare. Grupele de vârstă stabilite sunt:",
        "1. Vârsta antepubertară (școlară mică, clasele I–V; 6–11 ani);",
        "2. Vârsta pubertară (școlară mijlocie, clasele V–IX; 11–14 ani);",
        "3. Vârsta postpubertară (școlară mare, clasele IX–XII; 14–18 ani), cu trei subetape: preadolescența (14–16 ani), adolescența (16–18 ani) și adolescența prelungită (18–25 ani).",
        "1. VÂRSTA ANTEPUBERTARĂ (ȘCOLARĂ MICĂ — CLASELE I–V; 6–11 ANI)",
        "1.1. Particularități morfologice (somatice)",
        "Ritmul creșterii scade la debutul etapei și se intensifică spre finalul ciclului primar; greutatea crește cu cca. 10 kg (la 10 ani ~30 kg), iar înălțimea cu cca. 20 cm (130–132 cm).",
        "Diferențe de sex: la fete, accelerarea creșterii legată de pubertate oprește mai devreme creșterea membrelor inferioare (trunchiul devine mai lung); la băieți, creșterea membrelor inferioare continuă până la 15 ani (crește anvergura).",
        "Sistemul osos și muscular: crește rezistența și duritatea oaselor, masa musculară generală și musculatura fină a mâinilor; posturile incorecte sau ghiozdanele grele pot favoriza deviații ale coloanei vertebrale.",
        "1.2. Particularități funcționale",
        "Cardio-vascular: reacție puternică, dar neeconomică la efort; reglare încă imperfectă până la 7 ani.",
        "Respirator: formă apropiată de adult, volum redus, musculatura accesorie insuficient dezvoltată; capacitatea de efort crește, dar rămâne sub nivel maxim.",
        "Sistem nervos: predomină excitația; inhibiția de diferențiere este redusă, iar maturarea ariei motorii corticale se apropie de final în jurul vârstei de 13–14 ani.",
        "Endocrin: rol marcat al timusului, tiroidei, epifizei și hipofizei.",
        "1.3. Particularități psihice și 1.4. Particularități motrice",
        "Psihic: memorie predominant mecanică și involuntară; ascensiunea analizatorilor auditiv și vizual; percepția capătă nuanțe, dar orientarea spațio-temporală se consolidează treptat.",
        "Motric: mobilitate articulară favorabilă, forță relativ redusă, învățare motrică rapidă dar cu nevoie de repetare sistematică; la alergare și săritura în lungime se perfecționează ritmul și coordonarea.",
        "Aplicații practice: postură corectă, atenție la musculatura extensoare a spatelui/gâtului, evitarea eforturilor mari de forță/rezistență și a solicitărilor statice excesive.",
        "2. VÂRSTA PUBERTARĂ (ȘCOLARĂ MIJLOCIE — CLASELE V–IX; 11–14 ANI)",
        "Somatic (2.1): dimorfism sexual accentuat, puseu de creștere (12–14 ani), posibile dizarmonii (anvergura poate depăși înălțimea), sistem articular mai fragil.",
        "Funcțional (2.2): dezvoltare accelerată cardio-vasculară și respiratorie (capacitatea vitală crește de la ~2000 cm³ la 12 ani la ~3000 cm³ la 15 ani), dar cu labilitate și oboseală ușoară; plasticitate corticală ridicată, excitație și iradiere dominante.",
        "Psihic (2.3): gândirea evoluează spre analiză, sinteză și abstractizare; memoria devine logică; atenția și voința se consolidează.",
        "Motric și aplicații (2.4): etapă favorabilă însușirii tehnicilor sportive, vitezei pe distanțe scurte, detentei și coordonării; pauze de refacere mai lungi; diferențe de preferințe între băieți (forță/azvârlire) și fete (expresivitate/împingere).",
        "3. VÂRSTA POSTPUBERTARĂ (ȘCOLARĂ MARE — CLASELE IX–XII; 14–18 ANI)",
        "Somatic (3.1): creșterea în lungime încetinește (1–2 cm/an între 16–18 ani), crește grosimea compactei osoase; osificarea completă a centrelor se finalizează mai târziu (20–25 ani).",
        "Funcțional (3.2): vascularizare și economie a efortului apropiate de adult (ex. FC repaus ~70 b/min în clasa a X-a, ~64 b/min în clasa a XII-a), echilibru mai bun excitație–inhibiție, dar sensibilitate la suprasolicitare prelungită.",
        "Psihic și motric (2.3 / 2.4 din sursă): profilul personalității se conturează; forța (prin hipertrofie) și rezistența se dezvoltă eficient, viteza pură are limite fiziologice mai strânse; accent pe viteză în regim de rezistență, intervale de refacere adecvate și limitarea contracțiilor izometrice maxime repetate."
      ],
      "flashcards": [
        {
          "q": "Periodizarea biologică",
          "a": "Antepubertară (6–11 ani), pubertară (11–14 ani), postpubertară (14–18 ani; prelungită 18–25 ani)."
        },
        {
          "q": "Antepubertară — Aplicații",
          "a": "Postură corectă, extensori spate/gât, evitarea forței/rezistenței maximale."
        },
        {
          "q": "Pubertară — Repere",
          "a": "Puseu de creștere, labilitate funcțională, fereastră bună pentru tehnici sportive și detentă."
        },
        {
          "q": "Postpubertară — Repere",
          "a": "Apropiere de parametrii adultului, hipertrofie musculară, refacere și prudență la izometrie."
        }
      ],
      "cloze": [
        "1. Periodizarea ______ primează față de cea cronologică. [biologică] — Explicație: Corelează maturarea cu efortul.",
        "2. La pubertate apar frecvent ______ de creștere și labilitate funcțională. [puseuri] — Explicație: Necesită adaptarea volumului.",
        "3. În postpubertate, ______ musculară susține creșterea forței. [hipertrofia] — Explicație: Alături de refacerea adecvată."
      ],
      "quiz": [
        "1. Care reper este prioritar în analiza motricității la școlari? a) vârsta calendaristică; b) periodizarea biologică; c) grupa sanguină; d) numărul de ore — Răspuns: b. Explicație: Vârsta fiziologică ghidează dozarea.",
        "2. În etapa antepubertară, memoria este predominant: a) logică; b) mecanică și involuntară; c) abstractă; d) tardivă — Răspuns: b. Explicație: Se consolidează prin joc și repetare.",
        "3. Ce se recomandă la vârsta antepubertară? a) eforturi maxime de forță; b) atenție la postură și evitarea supraîncărcărilor; c) izometrie intensă; d) absența pauzelor — Răspuns: b. Explicație: Protejează aparatul locomotor în formare.",
        "4. La pubertate, capacitatea vitală (conform textului): a) scade; b) crește de la ~2000 cm³ la ~3000 cm³; c) rămâne constantă; d) se dublează la 6 ani — Răspuns: b. Explicație: Reflectă maturizarea toraco-pulmonară.",
        "5. În pubertate, sistemul cardio-vascular manifestă: a) stabilitate absolută; b) labilitate și oboseală ușoară; c) absența reacției la efort; d) bradicardie severă — Răspuns: b. Explicație: Impune dozare atentă și pauze.",
        "6. Sudarea completă a centrelor de osificare are loc, în general, la: a) 10 ani; b) 20–25 ani; c) 6 ani; d) 12 ani — Răspuns: b. Explicație: După încheierea etapei școlare.",
        "7. În postpubertate, dezvoltarea forței se sprijină pe: a) hipertrofie musculară; b) lipsa antrenamentului; c) repaus absolut; d) imobilizare — Răspuns: a. Explicație: Mai accentuată la băieți.",
        "8. La vârsta postpubertară, ce se limitează ca volum repetat? a) alergarea ușoară; b) contracțiile izometrice mari și repetate; c) mobilitatea; d) respirația — Răspuns: b. Explicație: Prevenirea suprasolicitării.",
        "9. Câte subetape are vârsta postpubertară în text? a) 2; b) 3; c) 4; d) 5 — Răspuns: b. Explicație: Preadolescența, adolescența, adolescența prelungită.",
        "10. Care factor influențează cel mai mult stabilizarea mișcărilor la 6–11 ani? a) repetarea sistematică; b) o singură execuție; c) lipsa feedback-ului; d) renunțarea la joc — Răspuns: a. Explicație: Fixează structurile motrice noi."
      ],
      "mistakes": [
        {
          "question": "1. Care reper este prioritar în analiza motricității la școlari? a) vârsta calendaristică; b) periodizarea biologică; c) grupa sanguină; d) numărul de ore",
          "wrong_option": "a) vârsta calendaristică",
          "correct_option": "b) periodizarea biologică",
          "explanation": "Vârsta fiziologică ghidează dozarea."
        },
        {
          "question": "2. În etapa antepubertară, memoria este predominant: a) logică; b) mecanică și involuntară; c) abstractă; d) tardivă",
          "wrong_option": "a) logică",
          "correct_option": "b) mecanică și involuntară",
          "explanation": "Se consolidează prin joc și repetare."
        },
        {
          "question": "3. Ce se recomandă la vârsta antepubertară? a) eforturi maxime de forță; b) atenție la postură și evitarea supraîncărcărilor; c) izometrie intensă; d) absența pauzelor",
          "wrong_option": "a) eforturi maxime de forță",
          "correct_option": "b) atenție la postură și evitarea supraîncărcărilor",
          "explanation": "Protejează aparatul locomotor în formare."
        },
        {
          "question": "4. La pubertate, capacitatea vitală (conform textului): a) scade; b) crește de la ~2000 cm³ la ~3000 cm³; c) rămâne constantă; d) se dublează la 6 ani",
          "wrong_option": "a) scade",
          "correct_option": "b) crește de la ~2000 cm³ la ~3000 cm³",
          "explanation": "Reflectă maturizarea toraco-pulmonară."
        },
        {
          "question": "5. În pubertate, sistemul cardio-vascular manifestă: a) stabilitate absolută; b) labilitate și oboseală ușoară; c) absența reacției la efort; d) bradicardie severă",
          "wrong_option": "a) stabilitate absolută",
          "correct_option": "b) labilitate și oboseală ușoară",
          "explanation": "Impune dozare atentă și pauze."
        },
        {
          "question": "6. Sudarea completă a centrelor de osificare are loc, în general, la: a) 10 ani; b) 20–25 ani; c) 6 ani; d) 12 ani",
          "wrong_option": "a) 10 ani",
          "correct_option": "b) 20–25 ani",
          "explanation": "După încheierea etapei școlare."
        },
        {
          "question": "7. În postpubertate, dezvoltarea forței se sprijină pe: a) hipertrofie musculară; b) lipsa antrenamentului; c) repaus absolut; d) imobilizare",
          "wrong_option": "b) lipsa antrenamentului",
          "correct_option": "a) hipertrofie musculară",
          "explanation": "Mai accentuată la băieți."
        },
        {
          "question": "8. La vârsta postpubertară, ce se limitează ca volum repetat? a) alergarea ușoară; b) contracțiile izometrice mari și repetate; c) mobilitatea; d) respirația",
          "wrong_option": "a) alergarea ușoară",
          "correct_option": "b) contracțiile izometrice mari și repetate",
          "explanation": "Prevenirea suprasolicitării."
        },
        {
          "question": "9. Câte subetape are vârsta postpubertară în text? a) 2; b) 3; c) 4; d) 5",
          "wrong_option": "a) 2",
          "correct_option": "b) 3",
          "explanation": "Preadolescența, adolescența, adolescența prelungită."
        },
        {
          "question": "10. Care factor influențează cel mai mult stabilizarea mișcărilor la 6–11 ani? a) repetarea sistematică; b) o singură execuție; c) lipsa feedback-ului; d) renunțarea la joc",
          "wrong_option": "b) o singură execuție",
          "correct_option": "a) repetarea sistematică",
          "explanation": "Fixează structurile motrice noi."
        }
      ],
      "theoryBlocks": [
        {
          "type": "def",
          "runs": [
            {
              "b": "Periodizarea biologică"
            },
            {
              "text": " este "
            },
            {
              "b": "prioritară față de cea cronologică"
            },
            {
              "text": ", întrucât vârsta fiziologică nu coincide întotdeauna cu etapele de școlarizare. Grupele de vârstă stabilite sunt:"
            }
          ]
        },
        {
          "type": "ol",
          "start": 1,
          "items": [
            {
              "runs": [
                {
                  "b": "Vârsta antepubertară"
                },
                {
                  "text": " (școlară mică, clasele I–V; 6–11 ani);"
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Vârsta pubertară"
                },
                {
                  "text": " (școlară mijlocie, clasele V–IX; 11–14 ani);"
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Vârsta postpubertară"
                },
                {
                  "text": " (școlară mare, clasele IX–XII; 14–18 ani), cu trei subetape: "
                },
                {
                  "b": "preadolescența"
                },
                {
                  "text": " (14–16 ani), "
                },
                {
                  "b": "adolescența"
                },
                {
                  "text": " (16–18 ani) și "
                },
                {
                  "b": "adolescența prelungită"
                },
                {
                  "text": " (18–25 ani)."
                }
              ]
            }
          ]
        },
        {
          "type": "h3",
          "text": "1. VÂRSTA ANTEPUBERTARĂ (ȘCOLARĂ MICĂ — CLASELE I–V; 6–11 ANI)"
        },
        {
          "type": "h4",
          "text": "1.1. Particularități morfologice (somatice)"
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "b": "Ritmul creșterii"
                },
                {
                  "text": " scade la debutul etapei și se intensifică spre finalul ciclului primar; greutatea crește cu "
                },
                {
                  "b": "cca. 10 kg"
                },
                {
                  "text": " (la 10 ani ~30 kg), iar înălțimea cu "
                },
                {
                  "b": "cca. 20 cm"
                },
                {
                  "text": " (130–132 cm)."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Diferențe de sex:"
                },
                {
                  "text": " la fete, accelerarea creșterii legată de pubertate oprește mai devreme creșterea membrelor inferioare (trunchiul devine mai lung); la băieți, creșterea membrelor inferioare continuă până la 15 ani (crește anvergura)."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Sistemul osos și muscular:"
                },
                {
                  "text": " crește rezistența și duritatea oaselor, masa musculară generală și musculatura fină a mâinilor; posturile incorecte sau ghiozdanele grele pot favoriza deviații ale coloanei vertebrale."
                }
              ]
            }
          ]
        },
        {
          "type": "h4",
          "text": "1.2. Particularități funcționale"
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "b": "Cardio-vascular:"
                },
                {
                  "text": " reacție puternică, dar neeconomică la efort; reglare încă imperfectă până la 7 ani."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Respirator:"
                },
                {
                  "text": " formă apropiată de adult, volum redus, musculatura accesorie insuficient dezvoltată; capacitatea de efort crește, dar rămâne sub nivel maxim."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Sistem nervos:"
                },
                {
                  "text": " predomină excitația; inhibiția de diferențiere este redusă, iar maturarea ariei motorii corticale se apropie de final în jurul vârstei de 13–14 ani."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Endocrin:"
                },
                {
                  "text": " rol marcat al timusului, tiroidei, epifizei și hipofizei."
                }
              ]
            }
          ]
        },
        {
          "type": "h4",
          "text": "1.3. Particularități psihice și 1.4. Particularități motrice"
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "b": "Psihic:"
                },
                {
                  "text": " memorie predominant mecanică și involuntară; ascensiunea analizatorilor auditiv și vizual; percepția capătă nuanțe, dar orientarea spațio-temporală se consolidează treptat."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Motric:"
                },
                {
                  "text": " mobilitate articulară favorabilă, forță relativ redusă, învățare motrică rapidă dar cu nevoie de repetare sistematică; la alergare și săritura în lungime se perfecționează ritmul și coordonarea."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Aplicații practice:"
                },
                {
                  "text": " postură corectă, atenție la musculatura extensoare a spatelui/gâtului, evitarea eforturilor mari de forță/rezistență și a solicitărilor statice excesive."
                }
              ]
            }
          ]
        },
        {
          "type": "h3",
          "text": "2. VÂRSTA PUBERTARĂ (ȘCOLARĂ MIJLOCIE — CLASELE V–IX; 11–14 ANI)"
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "b": "Somatic (2.1):"
                },
                {
                  "text": " dimorfism sexual accentuat, puseu de creștere (12–14 ani), posibile dizarmonii (anvergura poate depăși înălțimea), sistem articular mai fragil."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Funcțional (2.2):"
                },
                {
                  "text": " dezvoltare accelerată cardio-vasculară și respiratorie (capacitatea vitală crește de la ~2000 cm³ la 12 ani la ~3000 cm³ la 15 ani), dar cu labilitate și oboseală ușoară; plasticitate corticală ridicată, excitație și iradiere dominante."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Psihic (2.3):"
                },
                {
                  "text": " gândirea evoluează spre analiză, sinteză și abstractizare; memoria devine logică; atenția și voința se consolidează."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Motric și aplicații (2.4):"
                },
                {
                  "text": " etapă favorabilă însușirii tehnicilor sportive, vitezei pe distanțe scurte, detentei și coordonării; pauze de refacere mai lungi; diferențe de preferințe între băieți (forță/azvârlire) și fete (expresivitate/împingere)."
                }
              ]
            }
          ]
        },
        {
          "type": "h3",
          "text": "3. VÂRSTA POSTPUBERTARĂ (ȘCOLARĂ MARE — CLASELE IX–XII; 14–18 ANI)"
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "b": "Somatic (3.1):"
                },
                {
                  "text": " creșterea în lungime încetinește (1–2 cm/an între 16–18 ani), crește grosimea compactei osoase; osificarea completă a centrelor se finalizează mai târziu (20–25 ani)."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Funcțional (3.2):"
                },
                {
                  "text": " vascularizare și economie a efortului apropiate de adult (ex. FC repaus ~70 b/min în clasa a X-a, ~64 b/min în clasa a XII-a), echilibru mai bun excitație–inhibiție, dar sensibilitate la suprasolicitare prelungită."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Psihic și motric (2.3 / 2.4 din sursă):"
                },
                {
                  "text": " profilul personalității se conturează; forța (prin hipertrofie) și rezistența se dezvoltă eficient, viteza pură are limite fiziologice mai strânse; accent pe viteză în regim de rezistență, intervale de refacere adecvate și limitarea contracțiilor izometrice maxime repetate."
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "code": "8",
      "title": "8. Învățarea motrică (formarea deprinderilor motrice)",
      "theory": [
        "Definiție: proces complex intelectual-motric, marcat de conștientizarea permanentă a actelor motrice. Poate fi privită ca proces (dirijat sau independent) și ca finalitate (deprinderi, priceperi, cunoștințe, atitudini).",
        "Sarcini formative concrete: pregătirea dirijării mișcărilor simple, însușirea exercițiilor de încălzire și dezvoltare fizică armonioasă, formarea/perfecționarea deprinderilor și priceperilor utile.",
        "Tipuri de învățare motrică (clasificări)",
        "După administrarea experienței: euristică (problematizată, prin descoperire), programată, algoritmică, prin modelare, independentă.",
        "După abordarea deprinderii: globală (deprinderi simple) și parțială/analitică (deprinderi complexe).",
        "După tipul de învățare: intensivă (o singură temă în activitate) și extensivă (două sau mai multe teme).",
        "Faze și etape în formarea deprinderilor motrice",
        "Psihologie: inițială, însușirea fiecărui element, unificarea componentelor, automatizarea.",
        "Fiziologie: mișcări inutile/grosiere; mișcări concordante dar cu încordări excesive; formarea și stabilizarea stereotipului dinamic.",
        "Metodică (3 etape): inițierea (reprezentare, ritm, volum), consolidarea (condiții standardizate, autocontrol), perfecționarea (variabilitate, legări, transfer spre priceperi).",
        "Dragnea A. (4 etape): informarea/imaginea mentală, mișcări grosiere, consolidarea/coordonarea fină, perfecționarea/supraînvățarea.",
        "Transferul și interferența în învățarea motrică",
        "Transferul: influența pozitivă a unei deprinderi anterioare asupra uneia noi (ex. driblingul sprijină aruncarea din dribling).",
        "Interferența: influența negativă a unei deprinderi însușite asupra alteia (ex. mecanisme diferite de bătaie/desprindere)."
      ],
      "flashcards": [
        {
          "q": "Învățarea motrică",
          "a": "Proces intelectual-motric conștient, analizat ca proces și ca finalitate."
        },
        {
          "q": "Global vs. Analitic",
          "a": "Global pentru deprinderi simple; analitic/parțial pentru structuri complexe."
        },
        {
          "q": "Etape metodice",
          "a": "Inițiere -> Consolidare -> Perfecționare."
        },
        {
          "q": "Transfer vs. Interferență",
          "a": "Transfer = influență pozitivă; Interferență = influență negativă."
        }
      ],
      "cloze": [
        "1. Influența pozitivă a unei deprinderi anterioare se numește ______. [transfer] — Explicație: Scurtează timpul de învățare.",
        "2. Influența negativă asupra noii deprinderi se numește ______. [interferență] — Explicație: Poate genera erori tehnice.",
        "3. Etapa în care se urmărește variabilitatea execuției este ______. [perfecționarea] — Explicație: A treia etapă metodică."
      ],
      "quiz": [
        "1. Învățarea motrică intensivă presupune: a) o singură temă în activitate; b) cinci teme; c) lipsa exersării; d) doar teorie — Răspuns: a. Explicație: Concentrare pe o singură deprindere.",
        "2. Învățarea globală este recomandată, de regulă, pentru: a) deprinderi simple; b) structuri foarte complexe; c) arbitraj; d) refacere — Răspuns: a. Explicație: Nu necesită fragmentare amplă.",
        "3. În etapa de inițiere predomină: a) volumul efortului și reprezentarea; b) competiția maximă; c) automatizarea totală; d) absența demonstrației — Răspuns: a. Explicație: Formarea imaginii motrice.",
        "4. Consolidarea se sprijină pe: a) exersare în condiții relativ constante; b) improvizație haotică; c) lipsa corectării; d) oboseală extremă — Răspuns: a. Explicație: Stabilizează execuția.",
        "5. Perfecționarea urmărește în special: a) variabilitatea și legările de elemente; b) doar mișcări izolate; c) scăderea complexității; d) renunțarea la tactică — Răspuns: a. Explicație: Pregătește trecerea la priceperi.",
        "6. Transferul desemnează: a) influență pozitivă; b) influență negativă; c) uitare; d) blocaj — Răspuns: a. Explicație: Facilitează însușirea noii structuri.",
        "7. Interferența poate apărea când: a) tehnicile intră în conflict; b) se face încălzirea; c) se respectă ritmul; d) se folosește feedback — Răspuns: a. Explicație: Îngreunează fixarea.",
        "8. Câte etape metodice clasice sunt enumerate? a) 2; b) 3; c) 5; d) 6 — Răspuns: b. Explicație: Inițiere, consolidare, perfecționare.",
        "9. În clasificarea lui Dragnea A., etapa a 4-a este: a) informarea; b) perfecționarea și supraînvățarea; c) mișcări grosiere; d) selecția — Răspuns: b. Explicație: Stabilizare superioară.",
        "10. Învățarea algoritmică este utilă pentru: a) situații tipice; b) haos; c) repaus; d) arbitraj — Răspuns: a. Explicație: Succesiune clară de pași."
      ],
      "mistakes": [
        {
          "question": "1. Învățarea motrică intensivă presupune: a) o singură temă în activitate; b) cinci teme; c) lipsa exersării; d) doar teorie",
          "wrong_option": "b) cinci teme",
          "correct_option": "a) o singură temă în activitate",
          "explanation": "Concentrare pe o singură deprindere."
        },
        {
          "question": "2. Învățarea globală este recomandată, de regulă, pentru: a) deprinderi simple; b) structuri foarte complexe; c) arbitraj; d) refacere",
          "wrong_option": "b) structuri foarte complexe",
          "correct_option": "a) deprinderi simple",
          "explanation": "Nu necesită fragmentare amplă."
        },
        {
          "question": "3. În etapa de inițiere predomină: a) volumul efortului și reprezentarea; b) competiția maximă; c) automatizarea totală; d) absența demonstrației",
          "wrong_option": "b) competiția maximă",
          "correct_option": "a) volumul efortului și reprezentarea",
          "explanation": "Formarea imaginii motrice."
        },
        {
          "question": "4. Consolidarea se sprijină pe: a) exersare în condiții relativ constante; b) improvizație haotică; c) lipsa corectării; d) oboseală extremă",
          "wrong_option": "b) improvizație haotică",
          "correct_option": "a) exersare în condiții relativ constante",
          "explanation": "Stabilizează execuția."
        },
        {
          "question": "5. Perfecționarea urmărește în special: a) variabilitatea și legările de elemente; b) doar mișcări izolate; c) scăderea complexității; d) renunțarea la tactică",
          "wrong_option": "b) doar mișcări izolate",
          "correct_option": "a) variabilitatea și legările de elemente",
          "explanation": "Pregătește trecerea la priceperi."
        },
        {
          "question": "6. Transferul desemnează: a) influență pozitivă; b) influență negativă; c) uitare; d) blocaj",
          "wrong_option": "b) influență negativă",
          "correct_option": "a) influență pozitivă",
          "explanation": "Facilitează însușirea noii structuri."
        },
        {
          "question": "7. Interferența poate apărea când: a) tehnicile intră în conflict; b) se face încălzirea; c) se respectă ritmul; d) se folosește feedback",
          "wrong_option": "b) se face încălzirea",
          "correct_option": "a) tehnicile intră în conflict",
          "explanation": "Îngreunează fixarea."
        },
        {
          "question": "8. Câte etape metodice clasice sunt enumerate? a) 2; b) 3; c) 5; d) 6",
          "wrong_option": "a) 2",
          "correct_option": "b) 3",
          "explanation": "Inițiere, consolidare, perfecționare."
        },
        {
          "question": "9. În clasificarea lui Dragnea A., etapa a 4-a este: a) informarea; b) perfecționarea și supraînvățarea; c) mișcări grosiere; d) selecția",
          "wrong_option": "a) informarea",
          "correct_option": "b) perfecționarea și supraînvățarea",
          "explanation": "Stabilizare superioară."
        },
        {
          "question": "10. Învățarea algoritmică este utilă pentru: a) situații tipice; b) haos; c) repaus; d) arbitraj",
          "wrong_option": "b) haos",
          "correct_option": "a) situații tipice",
          "explanation": "Succesiune clară de pași."
        }
      ],
      "theoryBlocks": [
        {
          "type": "def",
          "runs": [
            {
              "b": "Definiție:"
            },
            {
              "text": " "
            },
            {
              "b": "proces complex intelectual-motric"
            },
            {
              "text": ", marcat de conștientizarea permanentă a actelor motrice. Poate fi privită ca "
            },
            {
              "b": "proces"
            },
            {
              "text": " (dirijat sau independent) și ca "
            },
            {
              "b": "finalitate"
            },
            {
              "text": " (deprinderi, priceperi, cunoștințe, atitudini)."
            }
          ]
        },
        {
          "type": "p",
          "runs": [
            {
              "b": "Sarcini formative concrete:"
            },
            {
              "text": " pregătirea dirijării mișcărilor simple, însușirea exercițiilor de încălzire și dezvoltare fizică armonioasă, formarea/perfecționarea deprinderilor și priceperilor utile."
            }
          ]
        },
        {
          "type": "h3",
          "text": "Tipuri de învățare motrică (clasificări)"
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "b": "După administrarea experienței:"
                },
                {
                  "text": " euristică (problematizată, prin descoperire), programată, algoritmică, prin modelare, independentă."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "După abordarea deprinderii:"
                },
                {
                  "text": " globală (deprinderi simple) și parțială/analitică (deprinderi complexe)."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "După tipul de învățare:"
                },
                {
                  "text": " intensivă (o singură temă în activitate) și extensivă (două sau mai multe teme)."
                }
              ]
            }
          ]
        },
        {
          "type": "h3",
          "text": "Faze și etape în formarea deprinderilor motrice"
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "b": "Psihologie:"
                },
                {
                  "text": " inițială, însușirea fiecărui element, unificarea componentelor, automatizarea."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Fiziologie:"
                },
                {
                  "text": " mișcări inutile/grosiere; mișcări concordante dar cu încordări excesive; formarea și stabilizarea stereotipului dinamic."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Metodică (3 etape):"
                },
                {
                  "text": " inițierea (reprezentare, ritm, volum), consolidarea (condiții standardizate, autocontrol), perfecționarea (variabilitate, legări, transfer spre priceperi)."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Dragnea A. (4 etape):"
                },
                {
                  "text": " informarea/imaginea mentală, mișcări grosiere, consolidarea/coordonarea fină, perfecționarea/supraînvățarea."
                }
              ]
            }
          ]
        },
        {
          "type": "h3",
          "text": "Transferul și interferența în învățarea motrică"
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "b": "Transferul:"
                },
                {
                  "text": " influența pozitivă a unei deprinderi anterioare asupra uneia noi (ex. driblingul sprijină aruncarea din dribling)."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Interferența:"
                },
                {
                  "text": " influența negativă a unei deprinderi însușite asupra alteia (ex. mecanisme diferite de bătaie/desprindere)."
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "code": "9",
      "title": "9. Cunoștințele de specialitate",
      "theory": [
        "Definiție: reflectarea în conștiința practicanților a percepțiilor, reprezentărilor, regulilor, principiilor și interdependențelor specifice educației fizice și sportului. Au natură teoretică, se transmit verbal/intuitiv sau în lecții dedicate și susțin conștientizarea și motricitatea.",
        "Categorii de cunoștințe teoretice",
        "Argumente privind importanța practicării; segmente, grupe musculare, articulații, planuri de mișcare; regulamente.",
        "Parametrii efortului și efectele funcționale (FC, FR); reguli de organizare și igienă/nutriție.",
        "Elemente/procedee tehnice, acțiuni tactice, complexe de influențare selectivă, recorduri, olimpism, organizarea întrecerilor.",
        "Metodologia formării cunoștințelor de specialitate",
        "Metode: explicația, dialogul, expunerea, convorbirea (adaptate categoriilor, elevilor și obiectivelor).",
        "Cerințe: terminologie adecvată, argumente logice pentru indicații, gestionarea eficientă a timpului.",
        "Aprofundare în afara lecției: dirijat (teme, referate, vizionări/participări) și spontan (mediatizarea fenomenului sportiv)."
      ],
      "flashcards": [
        {
          "q": "Cunoștințele de specialitate",
          "a": "Componentă teoretică care susține conștientizarea și execuția motrică."
        },
        {
          "q": "Metode de transmitere",
          "a": "Explicația, dialogul, expunerea, convorbirea."
        },
        {
          "q": "Aprofundare extra-lecție",
          "a": "Dirijată (teme, referate, competiții) și spontană (media)."
        }
      ],
      "cloze": [
        "1. Transmiterea cunoștințelor impune folosirea unei ______ adecvate. [terminologii] — Explicație: Precizie conceptuală.",
        "2. În afara lecției, aprofundarea poate fi dirijată sau ______. [spontană] — Explicație: Prin contactul cu media.",
        "3. Printre metodele verbale se numără explicația, dialogul, expunerea și ______. [convorbirea] — Explicație: Dialog dirijat."
      ],
      "quiz": [
        "1. Cunoștințele de specialitate au, în principal, natură: a) teoretică; b) strict financiară; c) juridică; d) aleatorie — Răspuns: a. Explicație: Se integrează în instruire.",
        "2. Care metodă NU este menționată la formarea cunoștințelor? a) explicația; b) dialogul; c) convorbirea; d) cronometrarea — Răspuns: d. Explicație: Sunt metode verbale.",
        "3. Aprofundarea dirijată în afara lecției include: a) referate și participări la competiții; b) absența temelor; c) repaus; d) arbitraj — Răspuns: a. Explicație: Coordonează studiul elevului.",
        "4. O cerință esențială la transmiterea cunoștințelor este: a) terminologia adecvată; b) limbajul colocvial excesiv; c) grabă; d) lipsa argumentelor — Răspuns: a. Explicație: Claritate și rigoare.",
        "5. Care categorie intră în conținuturile teoretice? a) reguli de igienă și nutriție; b) bugete de stat; c) codul fiscal; d) cadastru — Răspuns: a. Explicație: Educație pentru sănătate.",
        "6. Transmiterea se poate realiza: a) simultan cu exersarea sau în lecții teoretice; b) doar prin examen; c) doar acasă; d) niciodată — Răspuns: a. Explicație: Flexibilitate metodică.",
        "7. Elementele de istorie și filozofie includ: a) olimpismul și mișcarea olimpică; b) doar statistica; c) reguli rutiere; d) contabilitate — Răspuns: a. Explicație: Cultură sportivă.",
        "8. Care reper ghidează alegerea metodelor? a) particularitățile elevilor; b) culoarea sălii; c) vântul; d) sponsorii — Răspuns: a. Explicație: Adaptare pedagogică.",
        "9. Aprofundarea spontană este favorizată de: a) mediatizarea sportului; b) lipsa informației; c) izolare; d) interdicții — Răspuns: a. Explicație: Contact informal cu domeniul.",
        "10. Rolul principal al cunoștințelor de specialitate este: a) conștientizarea și susținerea motricității; b) înlocuirea mișcării; c) eliminarea efortului; d) notarea — Răspuns: a. Explicație: Leagă teoria de practică."
      ],
      "mistakes": [
        {
          "question": "1. Cunoștințele de specialitate au, în principal, natură: a) teoretică; b) strict financiară; c) juridică; d) aleatorie",
          "wrong_option": "b) strict financiară",
          "correct_option": "a) teoretică",
          "explanation": "Se integrează în instruire."
        },
        {
          "question": "2. Care metodă NU este menționată la formarea cunoștințelor? a) explicația; b) dialogul; c) convorbirea; d) cronometrarea",
          "wrong_option": "a) explicația",
          "correct_option": "d) cronometrarea",
          "explanation": "Sunt metode verbale."
        },
        {
          "question": "3. Aprofundarea dirijată în afara lecției include: a) referate și participări la competiții; b) absența temelor; c) repaus; d) arbitraj",
          "wrong_option": "b) absența temelor",
          "correct_option": "a) referate și participări la competiții",
          "explanation": "Coordonează studiul elevului."
        },
        {
          "question": "4. O cerință esențială la transmiterea cunoștințelor este: a) terminologia adecvată; b) limbajul colocvial excesiv; c) grabă; d) lipsa argumentelor",
          "wrong_option": "b) limbajul colocvial excesiv",
          "correct_option": "a) terminologia adecvată",
          "explanation": "Claritate și rigoare."
        },
        {
          "question": "5. Care categorie intră în conținuturile teoretice? a) reguli de igienă și nutriție; b) bugete de stat; c) codul fiscal; d) cadastru",
          "wrong_option": "b) bugete de stat",
          "correct_option": "a) reguli de igienă și nutriție",
          "explanation": "Educație pentru sănătate."
        },
        {
          "question": "6. Transmiterea se poate realiza: a) simultan cu exersarea sau în lecții teoretice; b) doar prin examen; c) doar acasă; d) niciodată",
          "wrong_option": "b) doar prin examen",
          "correct_option": "a) simultan cu exersarea sau în lecții teoretice",
          "explanation": "Flexibilitate metodică."
        },
        {
          "question": "7. Elementele de istorie și filozofie includ: a) olimpismul și mișcarea olimpică; b) doar statistica; c) reguli rutiere; d) contabilitate",
          "wrong_option": "b) doar statistica",
          "correct_option": "a) olimpismul și mișcarea olimpică",
          "explanation": "Cultură sportivă."
        },
        {
          "question": "8. Care reper ghidează alegerea metodelor? a) particularitățile elevilor; b) culoarea sălii; c) vântul; d) sponsorii",
          "wrong_option": "b) culoarea sălii",
          "correct_option": "a) particularitățile elevilor",
          "explanation": "Adaptare pedagogică."
        },
        {
          "question": "9. Aprofundarea spontană este favorizată de: a) mediatizarea sportului; b) lipsa informației; c) izolare; d) interdicții",
          "wrong_option": "b) lipsa informației",
          "correct_option": "a) mediatizarea sportului",
          "explanation": "Contact informal cu domeniul."
        },
        {
          "question": "10. Rolul principal al cunoștințelor de specialitate este: a) conștientizarea și susținerea motricității; b) înlocuirea mișcării; c) eliminarea efortului; d) notarea",
          "wrong_option": "b) înlocuirea mișcării",
          "correct_option": "a) conștientizarea și susținerea motricității",
          "explanation": "Leagă teoria de practică."
        }
      ],
      "theoryBlocks": [
        {
          "type": "def",
          "runs": [
            {
              "b": "Definiție:"
            },
            {
              "text": " reflectarea în conștiința practicanților a percepțiilor, reprezentărilor, regulilor, principiilor și interdependențelor specifice educației fizice și sportului. Au "
            },
            {
              "b": "natură teoretică"
            },
            {
              "text": ", se transmit verbal/intuitiv sau în lecții dedicate și susțin "
            },
            {
              "b": "conștientizarea și motricitatea"
            },
            {
              "text": "."
            }
          ]
        },
        {
          "type": "h3",
          "text": "Categorii de cunoștințe teoretice"
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "b": "Argumente privind importanța practicării"
                },
                {
                  "text": "; segmente, grupe musculare, articulații, planuri de mișcare; "
                },
                {
                  "b": "regulamente"
                },
                {
                  "text": "."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Parametrii efortului și efectele funcționale (FC, FR)"
                },
                {
                  "text": "; reguli de organizare și "
                },
                {
                  "b": "igienă/nutriție"
                },
                {
                  "text": "."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Elemente/procedee tehnice, acțiuni tactice"
                },
                {
                  "text": ", complexe de influențare selectivă, recorduri, "
                },
                {
                  "b": "olimpism, organizarea întrecerilor"
                },
                {
                  "text": "."
                }
              ]
            }
          ]
        },
        {
          "type": "h3",
          "text": "Metodologia formării cunoștințelor de specialitate"
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "b": "Metode:"
                },
                {
                  "text": " explicația, dialogul, expunerea, convorbirea (adaptate categoriilor, elevilor și obiectivelor)."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Cerințe:"
                },
                {
                  "text": " terminologie adecvată, argumente logice pentru indicații, gestionarea eficientă a timpului."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Aprofundare în afara lecției:"
                },
                {
                  "text": " dirijat (teme, referate, vizionări/participări) și spontan (mediatizarea fenomenului sportiv)."
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "code": "10. Ridicare și transport",
      "title": "10.1. Ridicarea și transportul de greutăți",
      "theory": [
        "Acțiuni uzuale care solicită întregul corp; execuția deficitară poate provoca leziuni lombare, articulare sau musculare. Cuprind două etape: priza/ridicarea și transportul. Susțin forța și forța în regim de rezistență.",
        "Variante și moduri: individual, în perechi, în grup; obiecte, aparate, persoane, mobilier; susținere la șold, brațe, umeri, piept, spate sau cap.",
        "Greșeli tipice: priză greșită, perechi neechilibrate, lipsa sincronizării la ridicare/depunere, mase sau distanțe excesive, aparate instabile.",
        "Indicații metodice: coloană dreaptă, genunchi ușor flectați, comenzi unitare la grup, interzicerea aruncării încărcăturii, exerciții compensatorii și de respirație la final; aliniere după înălțime la obiecte lungi."
      ],
      "flashcards": [
        {
          "q": "Momente principale",
          "a": "Priza/ridicarea și transportul propriu-zis."
        },
        {
          "q": "Măsuri de protecție",
          "a": "Spate drept, genunchi ușor flectați, comenzi comune, fără aruncare."
        },
        {
          "q": "Dozare și revenire",
          "a": "Gradare prin greutate/distanță/obstacole; relaxare și respirație la final."
        }
      ],
      "cloze": [
        "1. Acțiunea cuprinde priza și ______ obiectului, urmate de transport. [ridicarea] — Explicație: Două momente esențiale.",
        "2. La depunere se interzice ______ obiectelor sau partenerilor. [aruncarea] — Explicație: Normă de securitate.",
        "3. La final se execută mișcări ______ și respirație profundă. [compensatorii] — Explicație: Reechilibrare funcțională."
      ],
      "quiz": [
        "1. Care zonă este expusă frecvent la ridicare greșită? a) zona lombară; b) pavilioanele urechii; c) călcâiul; d) clavicula — Răspuns: a. Explicație: Solicitare mecanică ridicată.",
        "2. La ridicare se recomandă: a) coloana dreaptă și genunchii ușor îndoiți; b) trunchiul rotat brusc; c) apnee; d) smucituri — Răspuns: a. Explicație: Reduce presiunea discală.",
        "3. Depunerea obiectelor pe sol presupune: a) control și interzicerea aruncării; b) eliberare bruscă; c) întoarcerea spatelui; d) grabă — Răspuns: a. Explicație: Previne accidentările.",
        "4. La transportul în grup al obiectelor lungi, elevii se așază: a) în coloană, după înălțime; b) aleatoriu; c) în cerc; d) pe un rând — Răspuns: a. Explicație: Asigură echilibrul sarcinii.",
        "5. După exercițiile de transport se recomandă: a) mișcări compensatorii, relaxare și respirație; b) sprint maxim; c) izometrie; d) oprire bruscă — Răspuns: a. Explicație: Reface postura și ventilația.",
        "6. O greșeală frecventă în perechi este: a) constituirea incorectă după gabarit; b) sincronizarea; c) priza fermă; d) ritmul constant — Răspuns: a. Explicație: Dezechilibrează cuplul.",
        "7. Gradarea efortului se poate face prin: a) greutăți, distanțe, obstacole mici; b) lipsa pauzelor; c) întuneric; d) zgomot — Răspuns: a. Explicație: Adaptare progresivă.",
        "8. Ce calități sunt stimulate predominant? a) forța și forța în regim de rezistență; b) suplețea pasivă; c) viteza de reacție; d) precizia oculară — Răspuns: a. Explicație: Prin manipularea masei.",
        "9. Numărul orientativ de repetări menționat pentru variante este: a) 5–6; b) 50; c) 1; d) 30 — Răspuns: a. Explicație: Repere din text.",
        "10. Care este o formă de susținere menționată? a) pe umeri sau la șold; b) cu degetul mic; c) fără contact; d) prin salt — Răspuns: a. Explicație: În funcție de obiect."
      ],
      "mistakes": [
        {
          "question": "1. Care zonă este expusă frecvent la ridicare greșită? a) zona lombară; b) pavilioanele urechii; c) călcâiul; d) clavicula",
          "wrong_option": "b) pavilioanele urechii",
          "correct_option": "a) zona lombară",
          "explanation": "Solicitare mecanică ridicată."
        },
        {
          "question": "2. La ridicare se recomandă: a) coloana dreaptă și genunchii ușor îndoiți; b) trunchiul rotat brusc; c) apnee; d) smucituri",
          "wrong_option": "b) trunchiul rotat brusc",
          "correct_option": "a) coloana dreaptă și genunchii ușor îndoiți",
          "explanation": "Reduce presiunea discală."
        },
        {
          "question": "3. Depunerea obiectelor pe sol presupune: a) control și interzicerea aruncării; b) eliberare bruscă; c) întoarcerea spatelui; d) grabă",
          "wrong_option": "b) eliberare bruscă",
          "correct_option": "a) control și interzicerea aruncării",
          "explanation": "Previne accidentările."
        },
        {
          "question": "4. La transportul în grup al obiectelor lungi, elevii se așază: a) în coloană, după înălțime; b) aleatoriu; c) în cerc; d) pe un rând",
          "wrong_option": "b) aleatoriu",
          "correct_option": "a) în coloană, după înălțime",
          "explanation": "Asigură echilibrul sarcinii."
        },
        {
          "question": "5. După exercițiile de transport se recomandă: a) mișcări compensatorii, relaxare și respirație; b) sprint maxim; c) izometrie; d) oprire bruscă",
          "wrong_option": "b) sprint maxim",
          "correct_option": "a) mișcări compensatorii, relaxare și respirație",
          "explanation": "Reface postura și ventilația."
        },
        {
          "question": "6. O greșeală frecventă în perechi este: a) constituirea incorectă după gabarit; b) sincronizarea; c) priza fermă; d) ritmul constant",
          "wrong_option": "b) sincronizarea",
          "correct_option": "a) constituirea incorectă după gabarit",
          "explanation": "Dezechilibrează cuplul."
        },
        {
          "question": "7. Gradarea efortului se poate face prin: a) greutăți, distanțe, obstacole mici; b) lipsa pauzelor; c) întuneric; d) zgomot",
          "wrong_option": "b) lipsa pauzelor",
          "correct_option": "a) greutăți, distanțe, obstacole mici",
          "explanation": "Adaptare progresivă."
        },
        {
          "question": "8. Ce calități sunt stimulate predominant? a) forța și forța în regim de rezistență; b) suplețea pasivă; c) viteza de reacție; d) precizia oculară",
          "wrong_option": "b) suplețea pasivă",
          "correct_option": "a) forța și forța în regim de rezistență",
          "explanation": "Prin manipularea masei."
        },
        {
          "question": "9. Numărul orientativ de repetări menționat pentru variante este: a) 5–6; b) 50; c) 1; d) 30",
          "wrong_option": "b) 50",
          "correct_option": "a) 5–6",
          "explanation": "Repere din text."
        },
        {
          "question": "10. Care este o formă de susținere menționată? a) pe umeri sau la șold; b) cu degetul mic; c) fără contact; d) prin salt",
          "wrong_option": "b) cu degetul mic",
          "correct_option": "a) pe umeri sau la șold",
          "explanation": "În funcție de obiect."
        }
      ],
      "theoryBlocks": [
        {
          "type": "p",
          "runs": [
            {
              "text": "Acțiuni uzuale care solicită întregul corp; execuția deficitară poate provoca leziuni lombare, articulare sau musculare. Cuprind "
            },
            {
              "b": "două etape:"
            },
            {
              "text": " "
            },
            {
              "b": "priza/ridicarea"
            },
            {
              "text": " și "
            },
            {
              "b": "transportul"
            },
            {
              "text": ". Susțin "
            },
            {
              "b": "forța și forța în regim de rezistență"
            },
            {
              "text": "."
            }
          ]
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "b": "Variante și moduri:"
                },
                {
                  "text": " individual, în perechi, în grup; obiecte, aparate, persoane, mobilier; susținere la șold, brațe, umeri, piept, spate sau cap."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Greșeli tipice:"
                },
                {
                  "text": " priză greșită, perechi neechilibrate, lipsa sincronizării la ridicare/depunere, mase sau distanțe excesive, aparate instabile."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Indicații metodice:"
                },
                {
                  "text": " coloană dreaptă, genunchi ușor flectați, comenzi unitare la grup, interzicerea aruncării încărcăturii, exerciții compensatorii și de respirație la final; aliniere după înălțime la obiecte lungi."
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "code": "10. Echilibrul",
      "title": "10.1. Echilibrul",
      "theory": [
        "Capacitate de menținere a stabilității corporale (abordată uneori ca componentă coordinativă, alteori ca deprindere), cu rol major al aparatului vestibular.",
        "Manifestări: static (sprijin redus) și dinamic (în deplasare/acțiuni).",
        "Gradare: reducerea bazei de sprijin, modificarea pozițiilor segmentelor, creșterea complexității/înălțimii, manipularea obiectelor.",
        "Indicații și greșeli: suprafețe înguste, coborârea centrului de greutate, brațe compensator, privire înainte, ajutor direct/verbal; greșeli: neatenție, tonus insuficient."
      ],
      "flashcards": [
        {
          "q": "Rol fiziologic",
          "a": "Aparatul vestibular informează SNC despre stabilitate."
        },
        {
          "q": "Gradarea dificultății",
          "a": "Bază de sprijin mai mică, înălțime mai mare, obiecte manevrate."
        },
        {
          "q": "Mecanisme de compensare",
          "a": "Genunchi flectați, centru de greutate coborât, privire înainte."
        }
      ],
      "cloze": [
        "1. Stabilitatea corpului este monitorizată de aparatul ______. [vestibular] — Explicație: Corelat cu SNC.",
        "2. O modalitate de echilibrare este coborârea centrului de ______. [greutate] — Explicație: Prin flexia genunchilor.",
        "3. Echilibrul se manifestă static și ______. [dinamic] — Explicație: În mișcare."
      ],
      "quiz": [
        "1. Ce structură are un rol deosebit în realizarea echilibrului? a) aparatul vestibular; b) clavicula; c) splina; d) tibia — Răspuns: a. Explicație: Trimite informații către SNC.",
        "2. Care este o modalitate de echilibrare? a) orientarea privirii înainte; b) închiderea ochilor la debut; c) rigiditatea; d) alergarea oarbă — Răspuns: a. Explicație: Stabilizează reperul vizual.",
        "3. Gradarea exercițiilor de echilibru include: a) reducerea suprafeței de sprijin; b) lărgirea bazei la maximum; c) culcat; d) repaus — Răspuns: a. Explicație: Crește solicitarea.",
        "4. O greșeală posibilă la echilibru este: a) lipsa de concentrare; b) privirea înainte; c) brațele echilibratoare; d) sprijinul ferm — Răspuns: a. Explicație: Scade controlul postural.",
        "5. Echilibrul este prezent în lecție: a) pe tot parcursul; b) doar la apel; c) doar la final; d) opțional — Răspuns: a. Explicație: Integrat în diverse structuri.",
        "6. Care suprafață este menționată ca exemplu îngust? a) bârnă sau bordură; b) teren de fotbal; c) pistă de 400 m; d) sală — Răspuns: a. Explicație: Solicită precizia sprijinului.",
        "7. Pentru a reduce teama la început se folosește: a) ajutor direct sau verbal; b) grabă; c) izolare; d) sarcini maxime — Răspuns: a. Explicație: Asigură încredere.",
        "8. Formele de manifestare sunt: a) static și dinamic; b) aerob și anaerob; c) intern și extern; d) activ și pasiv — Răspuns: a. Explicație: Poziții și acțiuni.",
        "9. Tonusul muscular insuficient duce la: a) instabilitate; b) rigiditate controlată; c) viteză; d) precizie — Răspuns: a. Explicație: Încordare neadecvată.",
        "10. Echilibrul poate fi exersat prin: a) jocuri, ștafete, parcursuri; b) doar teorie; c) arbitraj; d) cronometrare — Răspuns: a. Explicație: Crește atractivitatea."
      ],
      "mistakes": [
        {
          "question": "1. Ce structură are un rol deosebit în realizarea echilibrului? a) aparatul vestibular; b) clavicula; c) splina; d) tibia",
          "wrong_option": "b) clavicula",
          "correct_option": "a) aparatul vestibular",
          "explanation": "Trimite informații către SNC."
        },
        {
          "question": "2. Care este o modalitate de echilibrare? a) orientarea privirii înainte; b) închiderea ochilor la debut; c) rigiditatea; d) alergarea oarbă",
          "wrong_option": "b) închiderea ochilor la debut",
          "correct_option": "a) orientarea privirii înainte",
          "explanation": "Stabilizează reperul vizual."
        },
        {
          "question": "3. Gradarea exercițiilor de echilibru include: a) reducerea suprafeței de sprijin; b) lărgirea bazei la maximum; c) culcat; d) repaus",
          "wrong_option": "b) lărgirea bazei la maximum",
          "correct_option": "a) reducerea suprafeței de sprijin",
          "explanation": "Crește solicitarea."
        },
        {
          "question": "4. O greșeală posibilă la echilibru este: a) lipsa de concentrare; b) privirea înainte; c) brațele echilibratoare; d) sprijinul ferm",
          "wrong_option": "b) privirea înainte",
          "correct_option": "a) lipsa de concentrare",
          "explanation": "Scade controlul postural."
        },
        {
          "question": "5. Echilibrul este prezent în lecție: a) pe tot parcursul; b) doar la apel; c) doar la final; d) opțional",
          "wrong_option": "b) doar la apel",
          "correct_option": "a) pe tot parcursul",
          "explanation": "Integrat în diverse structuri."
        },
        {
          "question": "6. Care suprafață este menționată ca exemplu îngust? a) bârnă sau bordură; b) teren de fotbal; c) pistă de 400 m; d) sală",
          "wrong_option": "b) teren de fotbal",
          "correct_option": "a) bârnă sau bordură",
          "explanation": "Solicită precizia sprijinului."
        },
        {
          "question": "7. Pentru a reduce teama la început se folosește: a) ajutor direct sau verbal; b) grabă; c) izolare; d) sarcini maxime",
          "wrong_option": "b) grabă",
          "correct_option": "a) ajutor direct sau verbal",
          "explanation": "Asigură încredere."
        },
        {
          "question": "8. Formele de manifestare sunt: a) static și dinamic; b) aerob și anaerob; c) intern și extern; d) activ și pasiv",
          "wrong_option": "b) aerob și anaerob",
          "correct_option": "a) static și dinamic",
          "explanation": "Poziții și acțiuni."
        },
        {
          "question": "9. Tonusul muscular insuficient duce la: a) instabilitate; b) rigiditate controlată; c) viteză; d) precizie",
          "wrong_option": "b) rigiditate controlată",
          "correct_option": "a) instabilitate",
          "explanation": "Încordare neadecvată."
        },
        {
          "question": "10. Echilibrul poate fi exersat prin: a) jocuri, ștafete, parcursuri; b) doar teorie; c) arbitraj; d) cronometrare",
          "wrong_option": "b) doar teorie",
          "correct_option": "a) jocuri, ștafete, parcursuri",
          "explanation": "Crește atractivitatea."
        }
      ],
      "theoryBlocks": [
        {
          "type": "def",
          "runs": [
            {
              "text": "Capacitate de menținere a "
            },
            {
              "b": "stabilității corporale"
            },
            {
              "text": " (abordată uneori ca componentă coordinativă, alteori ca deprindere), cu rol major al "
            },
            {
              "b": "aparatului vestibular"
            },
            {
              "text": "."
            }
          ]
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "b": "Manifestări:"
                },
                {
                  "text": " static (sprijin redus) și dinamic (în deplasare/acțiuni)."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Gradare:"
                },
                {
                  "text": " reducerea bazei de sprijin, modificarea pozițiilor segmentelor, creșterea complexității/înălțimii, manipularea obiectelor."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Indicații și greșeli:"
                },
                {
                  "text": " suprafețe înguste, coborârea centrului de greutate, brațe compensator, privire înainte, ajutor direct/verbal; greșeli: neatenție, tonus insuficient."
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "code": "10. Parcursuri aplicative",
      "title": "10.1. Parcursurile aplicativ-utilitare",
      "theory": [
        "Succesiuni organizate de deprinderi motrice, aparate și obstacole, cu impact formativ și psihocomportamental (voință, disciplină, autocontrol, cooperare).",
        "Cerințe organizatorice și metodice: adaptare la vârstă/nivel (1–2 deprinderi la preșcolar, 2–3 la primar); creștere progresivă (volum apoi intensitate); încălzire specifică; alternare dinamic/static și dificil/ușor; monitorizarea FC.",
        "Dozare și organizare: lungime, repetări (min. 3), obstacole, îngreunări, viteză; grupe paralele, bandă continuă, torent.",
        "Locul în lecție: pregătitoare (ușor, scurt), fundamentală (consolidare/aptitudini), încheiere (tempo lent, relaxare)."
      ],
      "flashcards": [
        {
          "q": "Rol formativ",
          "a": "Consolidează deprinderile și dezvoltă voința, disciplina și autocontrolul."
        },
        {
          "q": "Progresia efortului",
          "a": "Mai întâi volumul, apoi intensitatea; încălzire specifică."
        },
        {
          "q": "Organizare",
          "a": "Grupe paralele, bandă continuă, torent."
        }
      ],
      "cloze": [
        "1. La parcursuri, efortul se mărește progresiv prin ______ și apoi intensitate. [volum] — Explicație: Principiu de dozare.",
        "2. Printre procedeele de organizare se numără grupe paralele, bandă continuă și ______. [torent] — Explicație: Depinde de spațiu și materiale.",
        "3. În partea de încheiere, parcursul are un tempo ______. [lent] — Explicație: Favorizează relaxarea."
      ],
      "quiz": [
        "1. La ciclul primar, parcursul include de regulă: a) 2–3 deprinderi; b) 10 deprinderi; c) 0 deprinderi; d) doar alergare — Răspuns: a. Explicație: Adaptat particularităților.",
        "2. În gradarea efortului se recomandă mai întâi creșterea: a) volumului; b) riscului; c) pantei; d) duratei pauzei — Răspuns: a. Explicație: Urmată de intensitate.",
        "3. O cerință metodică esențială este: a) folosirea unor exerciții cunoscute; b) elemente noi neexersate; c) absența încălzirii; d) final dificil — Răspuns: a. Explicație: Asigură fluența și siguranța.",
        "4. Care este un procedeu de organizare menționat? a) torent; b) piramidă; c) eliminatoriu; d) șah — Răspuns: a. Explicație: Alături de grupe paralele și bandă continuă.",
        "5. Repetarea minimă orientativă a traseului este: a) 3x; b) 1x; c) 20x; d) 50x — Răspuns: a. Explicație: Repere de dozare.",
        "6. În partea de încheiere, parcursul are: a) tempo lent și caracter relaxant; b) obstacole maxime; c) sprint; d) concurs — Răspuns: a. Explicație: Sprijină revenirea.",
        "7. Adaptarea la efort se urmărește prin: a) înregistrarea FC; b) culoarea echipamentului; c) catalog; d) arbitraj — Răspuns: a. Explicație: Indicator funcțional.",
        "8. Parcursurile se pot desfășura sub formă de: a) ștafetă sau torent; b) examen scris; c) dictare; d) conferință — Răspuns: a. Explicație: Stimulează motivația.",
        "9. La finalul parcursului se evită: a) structurile foarte dificile; b) respirația; c) mersul; d) ordinea — Răspuns: a. Explicație: Previne accidentările.",
        "10. Parcursurile sunt potrivite pentru: a) toate vârstele; b) doar seniori; c) doar adulți; d) doar sportivi — Răspuns: a. Explicație: Flexibilitate organizatorică."
      ],
      "mistakes": [
        {
          "question": "1. La ciclul primar, parcursul include de regulă: a) 2–3 deprinderi; b) 10 deprinderi; c) 0 deprinderi; d) doar alergare",
          "wrong_option": "b) 10 deprinderi",
          "correct_option": "a) 2–3 deprinderi",
          "explanation": "Adaptat particularităților."
        },
        {
          "question": "2. În gradarea efortului se recomandă mai întâi creșterea: a) volumului; b) riscului; c) pantei; d) duratei pauzei",
          "wrong_option": "b) riscului",
          "correct_option": "a) volumului",
          "explanation": "Urmată de intensitate."
        },
        {
          "question": "3. O cerință metodică esențială este: a) folosirea unor exerciții cunoscute; b) elemente noi neexersate; c) absența încălzirii; d) final dificil",
          "wrong_option": "b) elemente noi neexersate",
          "correct_option": "a) folosirea unor exerciții cunoscute",
          "explanation": "Asigură fluența și siguranța."
        },
        {
          "question": "4. Care este un procedeu de organizare menționat? a) torent; b) piramidă; c) eliminatoriu; d) șah",
          "wrong_option": "b) piramidă",
          "correct_option": "a) torent",
          "explanation": "Alături de grupe paralele și bandă continuă."
        },
        {
          "question": "5. Repetarea minimă orientativă a traseului este: a) 3x; b) 1x; c) 20x; d) 50x",
          "wrong_option": "b) 1x",
          "correct_option": "a) 3x",
          "explanation": "Repere de dozare."
        },
        {
          "question": "6. În partea de încheiere, parcursul are: a) tempo lent și caracter relaxant; b) obstacole maxime; c) sprint; d) concurs",
          "wrong_option": "b) obstacole maxime",
          "correct_option": "a) tempo lent și caracter relaxant",
          "explanation": "Sprijină revenirea."
        },
        {
          "question": "7. Adaptarea la efort se urmărește prin: a) înregistrarea FC; b) culoarea echipamentului; c) catalog; d) arbitraj",
          "wrong_option": "b) culoarea echipamentului",
          "correct_option": "a) înregistrarea FC",
          "explanation": "Indicator funcțional."
        },
        {
          "question": "8. Parcursurile se pot desfășura sub formă de: a) ștafetă sau torent; b) examen scris; c) dictare; d) conferință",
          "wrong_option": "b) examen scris",
          "correct_option": "a) ștafetă sau torent",
          "explanation": "Stimulează motivația."
        },
        {
          "question": "9. La finalul parcursului se evită: a) structurile foarte dificile; b) respirația; c) mersul; d) ordinea",
          "wrong_option": "b) respirația",
          "correct_option": "a) structurile foarte dificile",
          "explanation": "Previne accidentările."
        },
        {
          "question": "10. Parcursurile sunt potrivite pentru: a) toate vârstele; b) doar seniori; c) doar adulți; d) doar sportivi",
          "wrong_option": "b) doar seniori",
          "correct_option": "a) toate vârstele",
          "explanation": "Flexibilitate organizatorică."
        }
      ],
      "theoryBlocks": [
        {
          "type": "def",
          "runs": [
            {
              "b": "Succesiuni organizate de deprinderi motrice, aparate și obstacole"
            },
            {
              "text": ", cu impact formativ și psihocomportamental ("
            },
            {
              "b": "voință, disciplină, autocontrol, cooperare"
            },
            {
              "text": ")."
            }
          ]
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "b": "Cerințe organizatorice și metodice:"
                },
                {
                  "text": " adaptare la vârstă/nivel (1–2 deprinderi la preșcolar, 2–3 la primar); creștere progresivă (volum apoi intensitate); încălzire specifică; alternare dinamic/static și dificil/ușor; monitorizarea FC."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Dozare și organizare:"
                },
                {
                  "text": " lungime, repetări (min. 3), obstacole, îngreunări, viteză; grupe paralele, bandă continuă, torent."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Locul în lecție:"
                },
                {
                  "text": " pregătitoare (ușor, scurt), fundamentală (consolidare/aptitudini), încheiere (tempo lent, relaxare)."
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "code": "10. Relație priceperi–deprinderi",
      "title": "Relația dintre priceperile motrice elementare, deprinderile motrice și priceperile complexe",
      "theory": [
        "Scop și conștientizare: priceperile elementare aleg gestul potrivit situației; deprinderile automatizează structuri orientate spre efect; priceperile complexe integrează motric și intelectual în condiții variabile.",
        "Coordonare și decizie: de la experiențe inițiale și execuții standard la scheme operaționale și selecție decizională.",
        "Control și stabilitate: feedback preponderent exterior (elementare) -> interior (deprinderi) -> mixt (complexe); stabilitatea crește prin plasticitate adaptativă."
      ],
      "flashcards": [
        {
          "q": "Feedback",
          "a": "Exterior (elementare) -> Interior (deprinderi) -> Interior + exterior (complexe)."
        },
        {
          "q": "Adaptabilitate",
          "a": "Priceperile complexe se reorganizează rapid la factori perturbatori."
        },
        {
          "q": "Rolul deciziei",
          "a": "Central în priceperile complexe, în contexte schimbătoare."
        }
      ],
      "cloze": [
        "1. Priceperile complexe combină feedback-ul interior cu cel ______. [exterior] — Explicație: Control adaptativ.",
        "2. Deprinderile motrice sunt structuri coordonate realizate în condiții ______. [standard] — Explicație: Stabilitate relativă.",
        "3. Priceperile elementare se sprijină preponderent pe un ______. [model] — Explicație: Repere vizuale/demonstrative."
      ],
      "quiz": [
        "1. La priceperile motrice complexe, controlul se realizează prin: a) feedback interior și exterior; b) doar exterior; c) absența feedback-ului; d) arbitraj — Răspuns: a. Explicație: Susține adaptarea rapidă.",
        "2. Deprinderile motrice au stabilitate mai ales când: a) condițiile rămân standard; b) se schimbă haotic; c) lipsesc; d) oboseala e maximă — Răspuns: a. Explicație: Stereotip dinamic.",
        "3. Priceperile elementare depind în mare măsură de: a) model și feedback exterior; b) automatizare totală; c) strategie; d) arbitraj — Răspuns: a. Explicație: Etapa inițială.",
        "4. Reorganizarea rapidă la perturbări caracterizează: a) priceperile complexe; b) repausul; c) imobilitatea; d) uitarea — Răspuns: a. Explicație: Plasticitate SNC.",
        "5. În priceperile complexe, secvențele se aleg prin: a) decizie între variante posibile; b) hazard; c) imitație oarbă; d) oprire — Răspuns: a. Explicație: Inteligență motrică.",
        "6. Conștiința în deprinderea motrică este orientată spre: a) efectul acțiunii; b) buget; c) cronometru; d) regulament — Răspuns: a. Explicație: Eficiența execuției.",
        "7. Priceperile elementare sunt vulnerabile dacă: a) dispare modelul; b) se face încălzirea; c) crește atenția; d) se repetă — Răspuns: a. Explicație: Necesită repere.",
        "8. Care triadă este corectă? a) elementare -> deprinderi -> complexe; b) complexe -> uitare -> repaus; c) static -> pasiv -> mort; d) niciuna — Răspuns: a. Explicație: Evoluție funcțională.",
        "9. Schemele operaționale mentale susțin: a) priceperile complexe; b) somnul; c) rigiditatea; d) absența — Răspuns: a. Explicație: Transfer în situații noi.",
        "10. Baza adaptării la condiții variabile este: a) plasticitatea SNC; b) lipsa antrenamentului; c) izolarea; d) grabă — Răspuns: a. Explicație: Flexibilitate neurală."
      ],
      "mistakes": [
        {
          "question": "1. La priceperile motrice complexe, controlul se realizează prin: a) feedback interior și exterior; b) doar exterior; c) absența feedback-ului; d) arbitraj",
          "wrong_option": "b) doar exterior",
          "correct_option": "a) feedback interior și exterior",
          "explanation": "Susține adaptarea rapidă."
        },
        {
          "question": "2. Deprinderile motrice au stabilitate mai ales când: a) condițiile rămân standard; b) se schimbă haotic; c) lipsesc; d) oboseala e maximă",
          "wrong_option": "b) se schimbă haotic",
          "correct_option": "a) condițiile rămân standard",
          "explanation": "Stereotip dinamic."
        },
        {
          "question": "3. Priceperile elementare depind în mare măsură de: a) model și feedback exterior; b) automatizare totală; c) strategie; d) arbitraj",
          "wrong_option": "b) automatizare totală",
          "correct_option": "a) model și feedback exterior",
          "explanation": "Etapa inițială."
        },
        {
          "question": "4. Reorganizarea rapidă la perturbări caracterizează: a) priceperile complexe; b) repausul; c) imobilitatea; d) uitarea",
          "wrong_option": "b) repausul",
          "correct_option": "a) priceperile complexe",
          "explanation": "Plasticitate SNC."
        },
        {
          "question": "5. În priceperile complexe, secvențele se aleg prin: a) decizie între variante posibile; b) hazard; c) imitație oarbă; d) oprire",
          "wrong_option": "b) hazard",
          "correct_option": "a) decizie între variante posibile",
          "explanation": "Inteligență motrică."
        },
        {
          "question": "6. Conștiința în deprinderea motrică este orientată spre: a) efectul acțiunii; b) buget; c) cronometru; d) regulament",
          "wrong_option": "b) buget",
          "correct_option": "a) efectul acțiunii",
          "explanation": "Eficiența execuției."
        },
        {
          "question": "7. Priceperile elementare sunt vulnerabile dacă: a) dispare modelul; b) se face încălzirea; c) crește atenția; d) se repetă",
          "wrong_option": "b) se face încălzirea",
          "correct_option": "a) dispare modelul",
          "explanation": "Necesită repere."
        },
        {
          "question": "8. Care triadă este corectă? a) elementare -> deprinderi -> complexe; b) complexe -> uitare -> repaus; c) static -> pasiv -> mort; d) niciuna",
          "wrong_option": "b) complexe -> uitare -> repaus",
          "correct_option": "a) elementare -> deprinderi -> complexe",
          "explanation": "Evoluție funcțională."
        },
        {
          "question": "9. Schemele operaționale mentale susțin: a) priceperile complexe; b) somnul; c) rigiditatea; d) absența",
          "wrong_option": "b) somnul",
          "correct_option": "a) priceperile complexe",
          "explanation": "Transfer în situații noi."
        },
        {
          "question": "10. Baza adaptării la condiții variabile este: a) plasticitatea SNC; b) lipsa antrenamentului; c) izolarea; d) grabă",
          "wrong_option": "b) lipsa antrenamentului",
          "correct_option": "a) plasticitatea SNC",
          "explanation": "Flexibilitate neurală."
        }
      ],
      "theoryBlocks": [
        {
          "type": "h3",
          "text": "Compararea etapelor și mecanismelor de control"
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "b": "Scop și conștientizare:"
                },
                {
                  "text": " priceperile elementare aleg gestul potrivit situației; deprinderile automatizează structuri orientate spre efect; priceperile complexe integrează motric și intelectual în condiții variabile."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Coordonare și decizie:"
                },
                {
                  "text": " de la experiențe inițiale și execuții standard la scheme operaționale și selecție decizională."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Control și stabilitate:"
                },
                {
                  "text": " feedback preponderent exterior (elementare) -> interior (deprinderi) -> mixt (complexe); stabilitatea crește prin plasticitate adaptativă."
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "code": "10.2",
      "title": "10.2. Priceperile motrice",
      "theory": [
        "DEFINIȚIE: Capacitate de valorificare eficientă a deprinderilor în contexte variabile și neprevăzute (măiestrie motrică, îndeosebi competițională).",
        "Caracteristici: depind de plasticitatea corticală, nu sunt complet automatizate, se sprijină pe experiența anterioară.",
        "Clasificare: elementare (fază incipientă/receptare), complexe (sporturi aciclice, jocuri), superioare (integrare deplină motric-intelectuală).",
        "Factori: înțelegerea sarcinii, repertoriul de deprinderi, experiența motrică, generalizarea, memoria, imaginația și creativitatea.",
        "Tabel comparativ — Priceperea elementară vs. Deprinderea motrică",
        "Priceperea elementară | Deprinderea motrică",
        "Conștientizare situațională și selecția gestului. | Orientare predominantă spre efectul acțiunii.",
        "Coordonare redusă, efort suplimentar. | Structuri coordonate și articulate.",
        "Model demonstrativ și feedback exterior. | Diferențiere fină și feedback interior.",
        "Sensibilă la lipsa modelului. | Stabilitate relativă și plasticitate."
      ],
      "flashcards": [
        {
          "q": "Definiție",
          "a": "Aplicarea eficientă a deprinderilor în situații variabile și neprevăzute."
        },
        {
          "q": "Clasificare",
          "a": "Elementare, complexe, superioare."
        },
        {
          "q": "Factori cheie",
          "a": "Repertoriu motric, experiență, memorie, imaginație, creativitate."
        }
      ],
      "cloze": [
        "1. Priceperile motrice se manifestă în condiții variabile și ______. [neprevăzute] — Explicație: Capacitate adaptativă.",
        "2. Nivelul lor depinde de ______ scoarței cerebrale. [plasticitatea] — Explicație: Flexibilitate neurală.",
        "3. Printre categorii se numără priceperile elementare, complexe și ______. [superioare] — Explicație: Integrare deplină."
      ],
      "quiz": [
        "1. Priceperile motrice exprimă în special: a) aplicarea eficientă în condiții variabile; b) imobilitatea; c) uitarea; d) pasivitatea — Răspuns: a. Explicație: Măiestrie adaptativă.",
        "2. Nivelul de manifestare depinde de: a) plasticitatea scoarței cerebrale; b) arbitraj; c) buget; d) echipament — Răspuns: a. Explicație: Capacitate de reorganizare.",
        "3. Priceperile superioare integrează: a) resurse motrice și intelectuale; b) doar forța; c) doar viteza; d) nimic — Răspuns: a. Explicație: Complexitate ridicată.",
        "4. Care este un factor al priceperii motrice? a) volumul deprinderilor cunoscute; b) lipsa atenției; c) oboseala; d) izolarea — Răspuns: a. Explicație: Repertoriu disponibil.",
        "5. Priceperile complexe se regăsesc frecvent în: a) jocuri sportive și sporturi aciclice; b) somn; c) repaus; d) arbitraj — Răspuns: a. Explicație: Contexte dinamice.",
        "6. Sunt priceperile motrice complet automatizate? a) nu, sunt componente neautomatizate; b) da, întotdeauna; c) doar la copii; d) doar la seniori — Răspuns: a. Explicație: Cer adaptare conștientă.",
        "7. Creativitatea și imaginația intervin ca: a) factori favorizanți; b) obstacole; c) erori; d) limite — Răspuns: a. Explicație: Sprijină soluțiile noi.",
        "8. Finalitatea pregătirii în EFS include: a) realizarea priceperilor motrice; b) evitarea efortului; c) notarea; d) absența — Răspuns: a. Explicație: Transfer în practică.",
        "9. Conștientizarea sarcinii motrice ajută la: a) alegerea mijloacelor optime; b) confuzie; c) risipă; d) blocaj — Răspuns: a. Explicație: Orientare corectă.",
        "10. Experiența motrică anterioară este: a) esențială pentru priceperile complexe; b) inutilă; c) opțională; d) dăunătoare — Răspuns: a. Explicație: Bază de transfer."
      ],
      "mistakes": [
        {
          "question": "1. Priceperile motrice exprimă în special: a) aplicarea eficientă în condiții variabile; b) imobilitatea; c) uitarea; d) pasivitatea",
          "wrong_option": "b) imobilitatea",
          "correct_option": "a) aplicarea eficientă în condiții variabile",
          "explanation": "Măiestrie adaptativă."
        },
        {
          "question": "2. Nivelul de manifestare depinde de: a) plasticitatea scoarței cerebrale; b) arbitraj; c) buget; d) echipament",
          "wrong_option": "b) arbitraj",
          "correct_option": "a) plasticitatea scoarței cerebrale",
          "explanation": "Capacitate de reorganizare."
        },
        {
          "question": "3. Priceperile superioare integrează: a) resurse motrice și intelectuale; b) doar forța; c) doar viteza; d) nimic",
          "wrong_option": "b) doar forța",
          "correct_option": "a) resurse motrice și intelectuale",
          "explanation": "Complexitate ridicată."
        },
        {
          "question": "4. Care este un factor al priceperii motrice? a) volumul deprinderilor cunoscute; b) lipsa atenției; c) oboseala; d) izolarea",
          "wrong_option": "b) lipsa atenției",
          "correct_option": "a) volumul deprinderilor cunoscute",
          "explanation": "Repertoriu disponibil."
        },
        {
          "question": "5. Priceperile complexe se regăsesc frecvent în: a) jocuri sportive și sporturi aciclice; b) somn; c) repaus; d) arbitraj",
          "wrong_option": "b) somn",
          "correct_option": "a) jocuri sportive și sporturi aciclice",
          "explanation": "Contexte dinamice."
        },
        {
          "question": "6. Sunt priceperile motrice complet automatizate? a) nu, sunt componente neautomatizate; b) da, întotdeauna; c) doar la copii; d) doar la seniori",
          "wrong_option": "b) da, întotdeauna",
          "correct_option": "a) nu, sunt componente neautomatizate",
          "explanation": "Cer adaptare conștientă."
        },
        {
          "question": "7. Creativitatea și imaginația intervin ca: a) factori favorizanți; b) obstacole; c) erori; d) limite",
          "wrong_option": "b) obstacole",
          "correct_option": "a) factori favorizanți",
          "explanation": "Sprijină soluțiile noi."
        },
        {
          "question": "8. Finalitatea pregătirii în EFS include: a) realizarea priceperilor motrice; b) evitarea efortului; c) notarea; d) absența",
          "wrong_option": "b) evitarea efortului",
          "correct_option": "a) realizarea priceperilor motrice",
          "explanation": "Transfer în practică."
        },
        {
          "question": "9. Conștientizarea sarcinii motrice ajută la: a) alegerea mijloacelor optime; b) confuzie; c) risipă; d) blocaj",
          "wrong_option": "b) confuzie",
          "correct_option": "a) alegerea mijloacelor optime",
          "explanation": "Orientare corectă."
        },
        {
          "question": "10. Experiența motrică anterioară este: a) esențială pentru priceperile complexe; b) inutilă; c) opțională; d) dăunătoare",
          "wrong_option": "b) inutilă",
          "correct_option": "a) esențială pentru priceperile complexe",
          "explanation": "Bază de transfer."
        }
      ],
      "theoryBlocks": [
        {
          "type": "def",
          "runs": [
            {
              "b": "DEFINIȚIE:"
            },
            {
              "text": " Capacitate de valorificare eficientă a deprinderilor în "
            },
            {
              "b": "contexte variabile și neprevăzute"
            },
            {
              "text": " ("
            },
            {
              "b": "măiestrie motrică"
            },
            {
              "text": ", îndeosebi competițională)."
            }
          ]
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "b": "Caracteristici:"
                },
                {
                  "text": " depind de plasticitatea corticală, nu sunt complet automatizate, se sprijină pe experiența anterioară."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Clasificare:"
                },
                {
                  "text": " elementare (fază incipientă/receptare), complexe (sporturi aciclice, jocuri), superioare (integrare deplină motric-intelectuală)."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Factori:"
                },
                {
                  "text": " înțelegerea sarcinii, repertoriul de deprinderi, experiența motrică, generalizarea, memoria, imaginația și creativitatea."
                }
              ]
            }
          ]
        },
        {
          "type": "h3",
          "text": "Tabel comparativ — Priceperea elementară vs. Deprinderea motrică"
        },
        {
          "type": "table",
          "caption": null,
          "headers": [
            "Priceperea elementară",
            "Deprinderea motrică"
          ],
          "rows": [
            [
              "Conștientizare situațională și selecția gestului.",
              "Orientare predominantă spre efectul acțiunii."
            ],
            [
              "Coordonare redusă, efort suplimentar.",
              "Structuri coordonate și articulate."
            ],
            [
              "Model demonstrativ și feedback exterior.",
              "Diferențiere fină și feedback interior."
            ],
            [
              "Sensibilă la lipsa modelului.",
              "Stabilitate relativă și plasticitate."
            ]
          ]
        }
      ]
    },
    {
      "code": "11",
      "title": "11. APTITUDINILE / CALITĂȚILE MOTRICE",
      "theory": [
        "Însușiri ale organismului uman educabile în ontogeneză („calități fizice”), concretizate în indici de forță, viteză, îndemânare și rezistență (I. Șiclovan). Se împart în calități motrice de bază și specifice ramurilor sportive, implicând efort sistematic nervos și muscular, cu transfer sau interferență între ele și evoluție diferențiată pe sexe și vârste (Figura nr. 1: viteză constantă, forță/rezistență ascendente, îndemânare ușor descendentă, mobilitate descendentă).",
        "Figura nr. 1 — Evoluția aptitudinilor / calităților motrice (5–20 ani, orientativ): viteza – relativ constantă; forța – ascendentă; rezistența – ascendentă; îndemânarea – ușor descendentă; mobilitatea – descendentă."
      ],
      "flashcards": [
        {
          "q": "Definiție (I. Șiclovan)",
          "a": "Însușiri educabile în ontogeneză, concretizate în forță, viteză, îndemânare, rezistență."
        },
        {
          "q": "Categorii",
          "a": "De bază și specifice ramurilor sportive (combinații cu ponderi diferite)."
        },
        {
          "q": "Transfer vs. interferență",
          "a": "Transfer = influență favorabilă; interferență = influență nefavorabilă."
        },
        {
          "q": "Figura nr. 1 (5–20 ani)",
          "a": "Forța și rezistența cresc; viteza e constantă; mobilitatea scade."
        },
        {
          "q": "Baza dezvoltării",
          "a": "Mobilizarea resurselor energetice prin efort nervos și muscular."
        }
      ],
      "cloze": [
        "1. Calitățile motrice se pot dezvolta în ______. [ontogeneză] — Explicație: Educabilitate pe parcursul vieții.",
        "2. Influența favorabilă dintre calități se numește ______. [transfer] — Explicație: Efect pozitiv.",
        "3. Calitățile de bază includ viteza, forța, rezistența, îndemânarea și ______. [suplețea] — Explicație: Cele cinci calități de bază.",
        "4. Mobilizarea resurselor se face prin efort nervos și ______. [muscular] — Explicație: Baza fiziologică.",
        "5. Tendința rezistenței în Figura nr. 1 este ______. [ascendentă] — Explicație: Evoluție favorabilă."
      ],
      "quiz": [
        "1. Care autor este citat pentru definiția calităților motrice? a) A. Dragnea; b) I. Șiclovan; c) Gh. Cârstea; d) L. Baroga — Răspuns: b. Explicație: Repere din debutul capitolului.",
        "2. Care NU este calitate motrică de bază? a) viteza; b) forța; c) precizia; d) rezistența — Răspuns: c. Explicație: Precizia este element component al îndemânării.",
        "3. Influența nefavorabilă dintre două calități motrice se numește: a) transfer; b) interferență; c) compensare; d) ambilateralitate — Răspuns: b. Explicație: Interdependența poate fi favorabilă sau nefavorabilă.",
        "4. Conform Figurii nr. 1, forța are tendință: a) descendentă; b) ascendentă; c) constantă; d) oscilantă — Răspuns: b. Explicație: Crește pe parcursul ontogenezei.",
        "5. Orice act motric implică calitățile motrice: a) doar pe cele de bază; b) cu ponderi diferite; c) fără suplețe; d) doar la adulți — Răspuns: b. Explicație: Ponderile variază după sarcină.",
        "6. Corectarea deficiențelor fizice prin acțiune segmentară este: a) o limită; b) un rol/importanță; c) o formă de viteză; d) o excepție — Răspuns: b. Explicație: Permite intervenția pe calități deficitare.",
        "7. Calitățile motrice specifice sunt: a) identice la toate sporturile; b) combinații ale celor de bază; c) doar izometrice; d) ineducabile — Răspuns: b. Explicație: Adaptate ramurilor sportive.",
        "8. Viteza în Figura nr. 1 are tendință preponderent: a) ascendentă; b) descendentă; c) orizontală; d) variabilă — Răspuns: c. Explicație: Rămâne relativ constantă în grafic.",
        "9. Educarea calităților motrice presupune efort: a) întâmplător; b) sistematic; c) exclusiv pasiv; d) fără SNC — Răspuns: b. Explicație: Solicită atenție, memorie și musculatură.",
        "10. Interdependența cu deprinderile motrice înseamnă: a) excludere reciprocă; b) sprijin reciproc; c) doar interferență; d) lipsa transferului — Răspuns: b. Explicație: Se favorizează reciproc."
      ],
      "mistakes": [
        {
          "question": "1. Care autor este citat pentru definiția calităților motrice? a) A. Dragnea; b) I. Șiclovan; c) Gh. Cârstea; d) L. Baroga",
          "wrong_option": "a) A. Dragnea",
          "correct_option": "b) I. Șiclovan",
          "explanation": "Repere din debutul capitolului."
        },
        {
          "question": "2. Care NU este calitate motrică de bază? a) viteza; b) forța; c) precizia; d) rezistența",
          "wrong_option": "a) viteza",
          "correct_option": "c) precizia",
          "explanation": "Precizia este element component al îndemânării."
        },
        {
          "question": "3. Influența nefavorabilă dintre două calități motrice se numește: a) transfer; b) interferență; c) compensare; d) ambilateralitate",
          "wrong_option": "a) transfer",
          "correct_option": "b) interferență",
          "explanation": "Interdependența poate fi favorabilă sau nefavorabilă."
        },
        {
          "question": "4. Conform Figurii nr. 1, forța are tendință: a) descendentă; b) ascendentă; c) constantă; d) oscilantă",
          "wrong_option": "a) descendentă",
          "correct_option": "b) ascendentă",
          "explanation": "Crește pe parcursul ontogenezei."
        },
        {
          "question": "5. Orice act motric implică calitățile motrice: a) doar pe cele de bază; b) cu ponderi diferite; c) fără suplețe; d) doar la adulți",
          "wrong_option": "a) doar pe cele de bază",
          "correct_option": "b) cu ponderi diferite",
          "explanation": "Ponderile variază după sarcină."
        },
        {
          "question": "6. Corectarea deficiențelor fizice prin acțiune segmentară este: a) o limită; b) un rol/importanță; c) o formă de viteză; d) o excepție",
          "wrong_option": "a) o limită",
          "correct_option": "b) un rol/importanță",
          "explanation": "Permite intervenția pe calități deficitare."
        },
        {
          "question": "7. Calitățile motrice specifice sunt: a) identice la toate sporturile; b) combinații ale celor de bază; c) doar izometrice; d) ineducabile",
          "wrong_option": "a) identice la toate sporturile",
          "correct_option": "b) combinații ale celor de bază",
          "explanation": "Adaptate ramurilor sportive."
        },
        {
          "question": "8. Viteza în Figura nr. 1 are tendință preponderent: a) ascendentă; b) descendentă; c) orizontală; d) variabilă",
          "wrong_option": "a) ascendentă",
          "correct_option": "c) orizontală",
          "explanation": "Rămâne relativ constantă în grafic."
        },
        {
          "question": "9. Educarea calităților motrice presupune efort: a) întâmplător; b) sistematic; c) exclusiv pasiv; d) fără SNC",
          "wrong_option": "a) întâmplător",
          "correct_option": "b) sistematic",
          "explanation": "Solicită atenție, memorie și musculatură."
        },
        {
          "question": "10. Interdependența cu deprinderile motrice înseamnă: a) excludere reciprocă; b) sprijin reciproc; c) doar interferență; d) lipsa transferului",
          "wrong_option": "a) excludere reciprocă",
          "correct_option": "b) sprijin reciproc",
          "explanation": "Se favorizează reciproc."
        }
      ],
      "theoryBlocks": [
        {
          "type": "def",
          "runs": [
            {
              "text": "Însușiri ale organismului uman "
            },
            {
              "b": "educabile în ontogeneză"
            },
            {
              "text": " („calități fizice”), concretizate în indici de "
            },
            {
              "b": "forță, viteză, îndemânare și rezistență (I. Șiclovan)"
            },
            {
              "text": "."
            }
          ]
        },
        {
          "type": "h3",
          "text": "Categorii, mecanisme și tendințe de evoluție"
        },
        {
          "type": "p",
          "runs": [
            {
              "text": "Se împart în "
            },
            {
              "b": "calități motrice de bază și specifice ramurilor sportive"
            },
            {
              "text": ", implicând "
            },
            {
              "b": "efort sistematic nervos și muscular"
            },
            {
              "text": ", cu "
            },
            {
              "b": "transfer"
            },
            {
              "text": " sau "
            },
            {
              "b": "interferență"
            },
            {
              "text": " între ele și evoluție diferențiată pe sexe și vârste ("
            },
            {
              "b": "Figura nr. 1"
            },
            {
              "text": ": viteză constantă, forță/rezistență ascendente, îndemânare ușor descendentă, mobilitate descendentă)."
            }
          ]
        },
        {
          "type": "trend_chart",
          "id": "figura-1-cap-11",
          "title": "Figura nr. 1 — Evoluția aptitudinilor / calităților motrice (5–20 ani)",
          "subtitle": "Reprezentare grafică orientativă a tendințelor descrise în material (fără valori numerice sau procente care nu apar în sursă).",
          "caption": "Tendințe orientative 5–20 ani: viteza rămâne relativ constantă (orizontală), forța și rezistența au evoluție ascendentă, îndemânarea ușor descendentă, iar mobilitatea descendentă. Grafic reconstituit ca schemă calitativă — nu conține valori sau procente inventate.",
          "xAxisLabel": "Vârsta (interval orientativ: 5–20 ani)",
          "xTicks": [
            "5 ani",
            "10 ani",
            "15 ani",
            "20 ani"
          ],
          "yTopLabel": "Tendință mai ridicată",
          "yBottomLabel": "Tendință mai scăzută",
          "series": [
            {
              "label": "Forța",
              "trend": "ascendentă",
              "color": "#0b63b6",
              "dash": "",
              "d": "M 88 228 C 195 212, 315 150, 480 62",
              "endX": 480,
              "endY": 62,
              "labelY": 65
            },
            {
              "label": "Rezistența",
              "trend": "ascendentă",
              "color": "#0d9488",
              "dash": "9,4",
              "d": "M 88 242 C 200 226, 325 170, 480 96",
              "endX": 480,
              "endY": 96,
              "labelY": 100
            },
            {
              "label": "Viteza",
              "trend": "relativ constantă",
              "color": "#b45309",
              "dash": "3,4",
              "d": "M 88 158 L 480 158",
              "endX": 480,
              "endY": 158,
              "labelY": 162
            },
            {
              "label": "Îndemânarea",
              "trend": "ușor descendentă",
              "color": "#6d28d9",
              "dash": "12,4,3,4",
              "d": "M 88 134 C 215 148, 345 172, 480 198",
              "endX": 480,
              "endY": 198,
              "labelY": 202
            },
            {
              "label": "Mobilitatea",
              "trend": "descendentă",
              "color": "#c5221f",
              "dash": "6,4",
              "d": "M 88 92 C 210 132, 340 190, 480 244",
              "endX": 480,
              "endY": 244,
              "labelY": 248
            }
          ]
        },
        {
          "type": "h3",
          "text": "Sinteza tendințelor ilustrate în Figura nr. 1 (5–20 ani)"
        },
        {
          "type": "table",
          "caption": null,
          "headers": [
            "Calitate / aptitudine motrică",
            "Tendință de evoluție (orientativ)"
          ],
          "rows": [
            [
              "Viteza",
              "relativ constantă (orizontală)"
            ],
            [
              "Forța",
              "ascendentă"
            ],
            [
              "Rezistența",
              "ascendentă"
            ],
            [
              "Îndemânarea",
              "ușor descendentă"
            ],
            [
              "Mobilitatea",
              "descendentă"
            ]
          ]
        }
      ]
    },
    {
      "code": "11.1",
      "title": "11.1. Viteza",
      "theory": [
        "Capacitatea de a executa acte sau acțiuni motrice cu întregul corp sau segmente într-un timp cât mai scurt. Forme: reacție (simplă, complexă; analiza semnalului durează cel mai mult), execuție, repetiție/frecvență (tempou, ritm), deplasare, accelerare (I. Șiclovan), în regimul altor calități (detentă etc.). Factori: nervos, muscular (fibre albe, ATP/CP), osos, psihic, motric. Procedee: tempouri maximale, supramaximale, submaximale, alternative; durată 5–6 s până la 40–43 s; se planifică la începutul lecției."
      ],
      "flashcards": [
        {
          "q": "Viteza de reacție",
          "a": "Simplă sau complexă; analiza semnalului durează cel mai mult."
        },
        {
          "q": "Tempou vs. ritm",
          "a": "Tempoul = densitatea pe unitatea de timp; ritmul = periodicitatea."
        },
        {
          "q": "Factor muscular",
          "a": "Fibre albe (rapide), ATP/CP, forță și elasticitate."
        },
        {
          "q": "Procedee metodice",
          "a": "Maxime (normale), supramaximale (ușurate), submaximale (îngreuiate), alternative."
        },
        {
          "q": "Cerințe în lecție",
          "a": "Durată ~5–6 s până la 40–43 s; la început, după încălzire."
        }
      ],
      "cloze": [
        "1. ______ mișcării reprezintă densitatea pe unitatea de timp. [Tempoul] — Explicație: Definiție din subcapitol.",
        "2. ______ mișcării reprezintă periodicitatea repetării. [Ritmul] — Explicație: Condiție a vitezei de repetiție.",
        "3. Sursele fosfagene la nivel muscular sunt ATP și ______. [CP] — Explicație: Factor muscular.",
        "4. Tempourile ______ folosesc condiții ușurate de lucru. [supramaximale] — Explicație: Ex. alergare „la vale”.",
        "5. Viteza se planifică la ______ lecției. [începutul] — Explicație: Pe fond odihnit, după încălzire."
      ],
      "quiz": [
        "1. Reacția la startul din probele de alergare este: a) complexă; b) simplă; c) de deplasare; d) de accelerare — Răspuns: b. Explicație: Răspuns la excitant cunoscut, inopinant.",
        "2. Procedeul cel mai frecvent folosit pentru viteză este: a) tempouri submaximale; b) tempouri maximale; c) izometria; d) refuzul — Răspuns: b. Explicație: În condiții normale de lucru.",
        "3. Alergarea cu împingerea unui partener este exemplu de: a) supramaximal; b) submaximal; c) maximal; d) pasiv — Răspuns: b. Explicație: Condiții ușor îngreuiate.",
        "4. Coordonarea intermusculară vizează: a) fibrele albe; b) mușchii agoniști și antagoniști; c) lungimea oaselor; d) pauza activă — Răspuns: b. Explicație: Relația dintre grupele musculare.",
        "5. Durata exercițiilor de viteză este indicată până la: a) 10 s; b) 40–43 s; c) 2 min; d) 10 min — Răspuns: b. Explicație: Limită menționată în cerințe.",
        "6. Viteza de accelerare este definită de: a) I. Șiclovan; b) A. Dragnea; c) L. Baroga; d) S. Mate-Teodorescu — Răspuns: a. Explicație: Repere din text.",
        "7. Tempourile alternative combină, de exemplu: a) statice și izometrice; b) maxime și submaximale; c) aerobe și lente; d) pasive și active — Răspuns: b. Explicație: Alternarea intensităților.",
        "8. Între 10 și 14/15 ani, viteza de reacție poate atinge indici apropiați de: a) preșcolari; b) adulți; c) vârstnici; d) sugari — Răspuns: b. Explicație: Cu instruire adecvată.",
        "9. Alergarea pe teren plat cu echipament mai ușor aparține tempourilor: a) submaximale; b) supramaximale; c) statice; d) de refacere — Răspuns: b. Explicație: Condiții ușurate.",
        "10. Pauzele la viteză trebuie să mențină: a) oboseala maximă; b) excitabilitatea optimă a SNC; c) acidoza; d) hipoxia — Răspuns: b. Explicație: Fără scăderea stării de excitabilitate."
      ],
      "mistakes": [
        {
          "question": "1. Reacția la startul din probele de alergare este: a) complexă; b) simplă; c) de deplasare; d) de accelerare",
          "wrong_option": "a) complexă",
          "correct_option": "b) simplă",
          "explanation": "Răspuns la excitant cunoscut, inopinant."
        },
        {
          "question": "2. Procedeul cel mai frecvent folosit pentru viteză este: a) tempouri submaximale; b) tempouri maximale; c) izometria; d) refuzul",
          "wrong_option": "a) tempouri submaximale",
          "correct_option": "b) tempouri maximale",
          "explanation": "În condiții normale de lucru."
        },
        {
          "question": "3. Alergarea cu împingerea unui partener este exemplu de: a) supramaximal; b) submaximal; c) maximal; d) pasiv",
          "wrong_option": "a) supramaximal",
          "correct_option": "b) submaximal",
          "explanation": "Condiții ușor îngreuiate."
        },
        {
          "question": "4. Coordonarea intermusculară vizează: a) fibrele albe; b) mușchii agoniști și antagoniști; c) lungimea oaselor; d) pauza activă",
          "wrong_option": "a) fibrele albe",
          "correct_option": "b) mușchii agoniști și antagoniști",
          "explanation": "Relația dintre grupele musculare."
        },
        {
          "question": "5. Durata exercițiilor de viteză este indicată până la: a) 10 s; b) 40–43 s; c) 2 min; d) 10 min",
          "wrong_option": "a) 10 s",
          "correct_option": "b) 40–43 s",
          "explanation": "Limită menționată în cerințe."
        },
        {
          "question": "6. Viteza de accelerare este definită de: a) I. Șiclovan; b) A. Dragnea; c) L. Baroga; d) S. Mate-Teodorescu",
          "wrong_option": "b) A. Dragnea",
          "correct_option": "a) I. Șiclovan",
          "explanation": "Repere din text."
        },
        {
          "question": "7. Tempourile alternative combină, de exemplu: a) statice și izometrice; b) maxime și submaximale; c) aerobe și lente; d) pasive și active",
          "wrong_option": "a) statice și izometrice",
          "correct_option": "b) maxime și submaximale",
          "explanation": "Alternarea intensităților."
        },
        {
          "question": "8. Între 10 și 14/15 ani, viteza de reacție poate atinge indici apropiați de: a) preșcolari; b) adulți; c) vârstnici; d) sugari",
          "wrong_option": "a) preșcolari",
          "correct_option": "b) adulți",
          "explanation": "Cu instruire adecvată."
        },
        {
          "question": "9. Alergarea pe teren plat cu echipament mai ușor aparține tempourilor: a) submaximale; b) supramaximale; c) statice; d) de refacere",
          "wrong_option": "a) submaximale",
          "correct_option": "b) supramaximale",
          "explanation": "Condiții ușurate."
        },
        {
          "question": "10. Pauzele la viteză trebuie să mențină: a) oboseala maximă; b) excitabilitatea optimă a SNC; c) acidoza; d) hipoxia",
          "wrong_option": "a) oboseala maximă",
          "correct_option": "b) excitabilitatea optimă a SNC",
          "explanation": "Fără scăderea stării de excitabilitate."
        }
      ],
      "theoryBlocks": [
        {
          "type": "def",
          "runs": [
            {
              "text": "Capacitatea de a executa acte sau acțiuni motrice cu întregul corp sau segmente într-un "
            },
            {
              "b": "timp cât mai scurt"
            },
            {
              "text": "."
            }
          ]
        },
        {
          "type": "h3",
          "text": "Forme, factori și procedee metodice"
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "b": "Forme:"
                },
                {
                  "text": " "
                },
                {
                  "b": "reacție"
                },
                {
                  "text": " (simplă, complexă; analiza semnalului durează cel mai mult), "
                },
                {
                  "b": "execuție"
                },
                {
                  "text": ", "
                },
                {
                  "b": "repetiție/frecvență"
                },
                {
                  "text": " (tempou, ritm), "
                },
                {
                  "b": "deplasare"
                },
                {
                  "text": ", "
                },
                {
                  "b": "accelerare (I. Șiclovan)"
                },
                {
                  "text": ", în regimul altor calități (detentă etc.)."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Factori:"
                },
                {
                  "text": " "
                },
                {
                  "b": "nervos"
                },
                {
                  "text": ", "
                },
                {
                  "b": "muscular"
                },
                {
                  "text": " (fibre albe, ATP/CP), "
                },
                {
                  "b": "osos"
                },
                {
                  "text": ", "
                },
                {
                  "b": "psihic"
                },
                {
                  "text": ", "
                },
                {
                  "b": "motric"
                },
                {
                  "text": "."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Procedee:"
                },
                {
                  "text": " "
                },
                {
                  "b": "tempouri maximale, supramaximale, submaximale, alternative"
                },
                {
                  "text": "; durată "
                },
                {
                  "b": "5–6 s până la 40–43 s"
                },
                {
                  "text": "; se planifică la "
                },
                {
                  "b": "începutul lecției"
                },
                {
                  "text": "."
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "code": "11.2",
      "title": "11.2. Capacitățile coordinative (îndemânarea)",
      "theory": [
        "Capacitatea de a efectua acte/acțiuni motrice în condiții variate și neobișnuite, cu eficiență maximă și consum minim de energie. Elemente: coordonare, combinare, diferențiere, echilibru, precizie, orientare spațială/temporală, amplitudine, ambilateralitate. Factori (A. Dragnea, 1993): biologici, motrici, psihologici. Procedee: condiții constante, complexe, variabile. Cerințe: imediat după încălzire, pauze active pentru SNC."
      ],
      "flashcards": [
        {
          "q": "Condiții constante",
          "a": "Număr mare de repetări; crește bagajul motric."
        },
        {
          "q": "Condiții complexe",
          "a": "Sporirea dificultății (spațiu redus, poziții, ritm, adversari)."
        },
        {
          "q": "Condiții variabile",
          "a": "Săli/suprafețe diferite, jocuri, ștafete, parcursuri aplicative."
        },
        {
          "q": "Locul în lecție",
          "a": "Imediat după încălzire; pauze cu caracter activ."
        },
        {
          "q": "Particularități de vârstă",
          "a": "3–6 deprinderi simple; 6–10 coordonare segmentară; 14–18 scădere temporară la complexe."
        }
      ],
      "cloze": [
        "1. Condițiile ______ se realizează prin număr mare de repetări. [constante] — Explicație: Consolidare inițială.",
        "2. Condițiile ______ presupun sporirea treptată a dificultății. [complexe] — Explicație: Structuri mai dificile.",
        "3. Pauzele trebuie să aibă caracter ______ pentru SNC. [activ] — Explicație: Menține starea optimă.",
        "4. Îndemânarea se abordează imediat după ______. [încălzire] — Explicație: Stare funcțională optimă.",
        "5. Capacitatea de ______ a mișcării este un factor psihologic. [anticipare] — Explicație: Factor psihologic."
      ],
      "quiz": [
        "1. Exersarea în săli cu dimensiuni diferite aparține procedeului în condiții: a) constante; b) complexe; c) variabile; d) izometrice — Răspuns: c. Explicație: Adaptează la medii variate.",
        "2. Autorul clasificării factorilor coordinativi menționat în text este: a) I. Șiclovan; b) A. Dragnea; c) Gh. Cârstea; d) L. Baroga — Răspuns: b. Explicație: Clasificare din 1993.",
        "3. Limitarea spațiului de joc este o variantă a condițiilor: a) constante; b) complexe; c) pasive; d) de refacere — Răspuns: b. Explicație: Crește dificultatea de execuție.",
        "4. Între 3 și 6 ani se insistă pe: a) forță maximă; b) deprinderi motrice simple; c) rezistență anaerobă; d) izometrie — Răspuns: b. Explicație: Bază motrică timpurie.",
        "5. Pauzele la îndemânare trebuie să fie: a) pasive și lungi; b) active; c) absente; d) doar după oboseală — Răspuns: b. Explicație: Mențin excitabilitatea SNC.",
        "6. Orientarea temporală vizează în special: a) forța; b) ritmul și tempoul; c) masa musculară; d) goniometria — Răspuns: b. Explicație: Element component.",
        "7. Execuția cu segmentul neîndemânatic este exemplu de condiții: a) constante; b) complexe; c) uniforme; d) statice — Răspuns: b. Explicație: Solicită adaptare sporită.",
        "8. Factorii biologici includ: a) memoria; b) analizatorii; c) motivația; d) voința — Răspuns: b. Explicație: Recepționarea informațiilor.",
        "9. Perioada 10–14 ani se remarcă prin: a) regres total; b) ameliorarea învățării motrice; c) evitarea jocului; d) numai izometrie — Răspuns: b. Explicație: Stocare și diferențiere temporală.",
        "10. Consumul energetic la îndemânare trebuie să fie: a) maxim; b) minim; c) constant; d) inexistent — Răspuns: b. Explicație: Eficiență maximă."
      ],
      "mistakes": [
        {
          "question": "1. Exersarea în săli cu dimensiuni diferite aparține procedeului în condiții: a) constante; b) complexe; c) variabile; d) izometrice",
          "wrong_option": "a) constante",
          "correct_option": "c) variabile",
          "explanation": "Adaptează la medii variate."
        },
        {
          "question": "2. Autorul clasificării factorilor coordinativi menționat în text este: a) I. Șiclovan; b) A. Dragnea; c) Gh. Cârstea; d) L. Baroga",
          "wrong_option": "a) I. Șiclovan",
          "correct_option": "b) A. Dragnea",
          "explanation": "Clasificare din 1993."
        },
        {
          "question": "3. Limitarea spațiului de joc este o variantă a condițiilor: a) constante; b) complexe; c) pasive; d) de refacere",
          "wrong_option": "a) constante",
          "correct_option": "b) complexe",
          "explanation": "Crește dificultatea de execuție."
        },
        {
          "question": "4. Între 3 și 6 ani se insistă pe: a) forță maximă; b) deprinderi motrice simple; c) rezistență anaerobă; d) izometrie",
          "wrong_option": "a) forță maximă",
          "correct_option": "b) deprinderi motrice simple",
          "explanation": "Bază motrică timpurie."
        },
        {
          "question": "5. Pauzele la îndemânare trebuie să fie: a) pasive și lungi; b) active; c) absente; d) doar după oboseală",
          "wrong_option": "a) pasive și lungi",
          "correct_option": "b) active",
          "explanation": "Mențin excitabilitatea SNC."
        },
        {
          "question": "6. Orientarea temporală vizează în special: a) forța; b) ritmul și tempoul; c) masa musculară; d) goniometria",
          "wrong_option": "a) forța",
          "correct_option": "b) ritmul și tempoul",
          "explanation": "Element component."
        },
        {
          "question": "7. Execuția cu segmentul neîndemânatic este exemplu de condiții: a) constante; b) complexe; c) uniforme; d) statice",
          "wrong_option": "a) constante",
          "correct_option": "b) complexe",
          "explanation": "Solicită adaptare sporită."
        },
        {
          "question": "8. Factorii biologici includ: a) memoria; b) analizatorii; c) motivația; d) voința",
          "wrong_option": "a) memoria",
          "correct_option": "b) analizatorii",
          "explanation": "Recepționarea informațiilor."
        },
        {
          "question": "9. Perioada 10–14 ani se remarcă prin: a) regres total; b) ameliorarea învățării motrice; c) evitarea jocului; d) numai izometrie",
          "wrong_option": "a) regres total",
          "correct_option": "b) ameliorarea învățării motrice",
          "explanation": "Stocare și diferențiere temporală."
        },
        {
          "question": "10. Consumul energetic la îndemânare trebuie să fie: a) maxim; b) minim; c) constant; d) inexistent",
          "wrong_option": "a) maxim",
          "correct_option": "b) minim",
          "explanation": "Eficiență maximă."
        }
      ],
      "theoryBlocks": [
        {
          "type": "def",
          "runs": [
            {
              "text": "Capacitatea de a efectua acte/acțiuni motrice în "
            },
            {
              "b": "condiții variate și neobișnuite"
            },
            {
              "text": ", cu "
            },
            {
              "b": "eficiență maximă"
            },
            {
              "text": " și "
            },
            {
              "b": "consum minim de energie"
            },
            {
              "text": "."
            }
          ]
        },
        {
          "type": "h3",
          "text": "Elemente, factori, procedee și cerințe metodice"
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "b": "Elemente:"
                },
                {
                  "text": " coordonare, combinare, diferențiere, echilibru, precizie, orientare spațială/temporală, amplitudine, ambilateralitate."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Factori (A. Dragnea, 1993):"
                },
                {
                  "text": " "
                },
                {
                  "b": "biologici, motrici, psihologici"
                },
                {
                  "text": "."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Procedee:"
                },
                {
                  "text": " "
                },
                {
                  "b": "condiții constante, complexe, variabile"
                },
                {
                  "text": "."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Cerințe:"
                },
                {
                  "text": " "
                },
                {
                  "b": "imediat după încălzire"
                },
                {
                  "text": ", "
                },
                {
                  "b": "pauze active pentru SNC"
                },
                {
                  "text": "."
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "code": "11.3",
      "title": "11.3. Forța",
      "theory": [
        "Capacitatea de a învinge o rezistență internă sau externă prin contracție musculară (A. Dragnea, 1993). Forme: generală/locală; dinamică (maximă, forță-viteză, rezistență), statică, mixtă; izometrică, pliometrică (cedare), miometrică (învingere); absolută/relativă. Procedee: greutăți/propriul corp (în trepte, în val), circuit (scurt 4–6, mediu 8–9, lung 10–12; contratimp), izometrie (după 14–15 ani, 10–12 s), Power-Training (nu în EFS), eforturi repetate până la refuz. Cerințe (L. Baroga): 11–13 ani max. 30% greutate corporală."
      ],
      "flashcards": [
        {
          "q": "Pliometrică vs. miometrică",
          "a": "Pliometrică = cedare (alungire); miometrică = învingere (scurtare)."
        },
        {
          "q": "Circuitul în EFS",
          "a": "Contratimp (lucru < pauză); scurt 4–6, mediu 8–9, lung 10–12 exerciții."
        },
        {
          "q": "Izometria",
          "a": "După 14–15 ani; 10–12 s contracție, pauză activă 90–120 s."
        },
        {
          "q": "Varianta „în val”",
          "a": "Rata de creștere este întotdeauna mai mare decât descreșterea."
        },
        {
          "q": "Cerințe de vârstă",
          "a": "Preșcolari: fără forță pură; 11–13 ani: max. 30% din greutatea corporală."
        }
      ],
      "cloze": [
        "1. Forța ______ presupune scurtarea lungimii fibrelor. [miometrică] — Explicație: Regim de învingere.",
        "2. În circuitul din EFS, timpul de lucru este de regulă ______ decât pauza. [mai mic] — Explicație: Lucru „contratimp”.",
        "3. Izometria se recomandă de regulă după ______ ani. [14–15] — Explicație: Maturizare adecvată.",
        "4. La varianta în val, rata de creștere este ______ decât descreșterea. [mai mare] — Explicație: Regula de bază.",
        "5. Forța ______ ia în considerare greutatea corporală. [relativă] — Explicație: Raportare la greutate."
      ],
      "quiz": [
        "1. Contracția în regim de cedare se numește: a) miometrică; b) pliometrică; c) izometrică; d) statică — Răspuns: b. Explicație: Creșterea lungimii fibrelor.",
        "2. Un circuit scurt are: a) 4–6 exerciții; b) 8–9 exerciții; c) 10–12 exerciții; d) 15–20 exerciții — Răspuns: a. Explicație: Clasificare după număr.",
        "3. Pauza maximă la izometrie (90–120 s) trebuie să fie: a) pasivă; b) activă; c) absentă; d) de 10 s — Răspuns: b. Explicație: Susține refacerea.",
        "4. La 11–13 ani, greutățile sunt de maximum: a) 10%; b) 30% din greutatea corporală; c) 80%; d) 100% — Răspuns: b. Explicație: Normă menționată.",
        "5. Circuitul pe stații schimbă locul în sensul: a) invers acelor; b) acelor de ceasornic; c) aleator; d) pe diagonală — Răspuns: b. Explicație: Rotație standard.",
        "6. Procedeul eforturilor repetate până la refuz folosește la începători: a) 35–40%; b) 80–90%; c) 100%; d) 5% — Răspuns: a. Explicație: Încărcare accesibilă.",
        "7. Forța relativă este raportată la: a) înălțime; b) greutatea corporală; c) vârstă; d) VO2 max — Răspuns: b. Explicație: Indice raportat la masă.",
        "8. Varianta „valuri mari” apare când ratele sunt: a) foarte diferite; b) apropiate valoric; c) nule; d) negative — Răspuns: b. Explicație: Diferență mică între creștere și descreștere.",
        "9. La vârsta preșcolară se evită: a) jocul; b) antrenamentul de forță pură; c) alergarea; d) săriturile — Răspuns: b. Explicație: Protejează aparatul locomotor.",
        "10. Forța generală este vizată preponderent prin: a) izometrie; b) circuit; c) Power-Training; d) refuz — Răspuns: b. Explicație: Angrenează principalele grupe musculare."
      ],
      "mistakes": [
        {
          "question": "1. Contracția în regim de cedare se numește: a) miometrică; b) pliometrică; c) izometrică; d) statică",
          "wrong_option": "a) miometrică",
          "correct_option": "b) pliometrică",
          "explanation": "Creșterea lungimii fibrelor."
        },
        {
          "question": "2. Un circuit scurt are: a) 4–6 exerciții; b) 8–9 exerciții; c) 10–12 exerciții; d) 15–20 exerciții",
          "wrong_option": "b) 8–9 exerciții",
          "correct_option": "a) 4–6 exerciții",
          "explanation": "Clasificare după număr."
        },
        {
          "question": "3. Pauza maximă la izometrie (90–120 s) trebuie să fie: a) pasivă; b) activă; c) absentă; d) de 10 s",
          "wrong_option": "a) pasivă",
          "correct_option": "b) activă",
          "explanation": "Susține refacerea."
        },
        {
          "question": "4. La 11–13 ani, greutățile sunt de maximum: a) 10%; b) 30% din greutatea corporală; c) 80%; d) 100%",
          "wrong_option": "a) 10%",
          "correct_option": "b) 30% din greutatea corporală",
          "explanation": "Normă menționată."
        },
        {
          "question": "5. Circuitul pe stații schimbă locul în sensul: a) invers acelor; b) acelor de ceasornic; c) aleator; d) pe diagonală",
          "wrong_option": "a) invers acelor",
          "correct_option": "b) acelor de ceasornic",
          "explanation": "Rotație standard."
        },
        {
          "question": "6. Procedeul eforturilor repetate până la refuz folosește la începători: a) 35–40%; b) 80–90%; c) 100%; d) 5%",
          "wrong_option": "b) 80–90%",
          "correct_option": "a) 35–40%",
          "explanation": "Încărcare accesibilă."
        },
        {
          "question": "7. Forța relativă este raportată la: a) înălțime; b) greutatea corporală; c) vârstă; d) VO2 max",
          "wrong_option": "a) înălțime",
          "correct_option": "b) greutatea corporală",
          "explanation": "Indice raportat la masă."
        },
        {
          "question": "8. Varianta „valuri mari” apare când ratele sunt: a) foarte diferite; b) apropiate valoric; c) nule; d) negative",
          "wrong_option": "a) foarte diferite",
          "correct_option": "b) apropiate valoric",
          "explanation": "Diferență mică între creștere și descreștere."
        },
        {
          "question": "9. La vârsta preșcolară se evită: a) jocul; b) antrenamentul de forță pură; c) alergarea; d) săriturile",
          "wrong_option": "a) jocul",
          "correct_option": "b) antrenamentul de forță pură",
          "explanation": "Protejează aparatul locomotor."
        },
        {
          "question": "10. Forța generală este vizată preponderent prin: a) izometrie; b) circuit; c) Power-Training; d) refuz",
          "wrong_option": "a) izometrie",
          "correct_option": "b) circuit",
          "explanation": "Angrenează principalele grupe musculare."
        }
      ],
      "theoryBlocks": [
        {
          "type": "def",
          "runs": [
            {
              "text": "Capacitatea de a învinge o "
            },
            {
              "b": "rezistență internă sau externă"
            },
            {
              "text": " prin "
            },
            {
              "b": "contracție musculară"
            },
            {
              "text": " "
            },
            {
              "b": "(A. Dragnea, 1993)"
            },
            {
              "text": "."
            }
          ]
        },
        {
          "type": "h3",
          "text": "Forme, procedee metodice și cerințe de vârstă"
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "b": "Forme:"
                },
                {
                  "text": " "
                },
                {
                  "b": "generală/locală"
                },
                {
                  "text": "; "
                },
                {
                  "b": "dinamică"
                },
                {
                  "text": " (maximă, forță-viteză, rezistență), "
                },
                {
                  "b": "statică, mixtă"
                },
                {
                  "text": "; "
                },
                {
                  "b": "izometrică, pliometrică (cedare), miometrică (învingere)"
                },
                {
                  "text": "; "
                },
                {
                  "b": "absolută/relativă"
                },
                {
                  "text": "."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Procedee:"
                },
                {
                  "text": " "
                },
                {
                  "b": "greutăți/propriul corp"
                },
                {
                  "text": " (în trepte, în val), "
                },
                {
                  "b": "circuit"
                },
                {
                  "text": " (scurt 4–6, mediu 8–9, lung 10–12; contratimp), "
                },
                {
                  "b": "izometrie"
                },
                {
                  "text": " (după 14–15 ani, 10–12 s), "
                },
                {
                  "b": "Power-Training (nu în EFS)"
                },
                {
                  "text": ", "
                },
                {
                  "b": "eforturi repetate până la refuz"
                },
                {
                  "text": "."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Cerințe (L. Baroga):"
                },
                {
                  "text": " "
                },
                {
                  "b": "11–13 ani max. 30% greutate corporală"
                },
                {
                  "text": "."
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "code": "11.4",
      "title": "11.4. Rezistența",
      "theory": [
        "Capacitatea de a depune eforturi de durată și intensitate relativ mare fără oboseală sau prin învingerea acesteia (Gh. Cârstea, 2000). Forme: generală (~70%), specifică (regională 1/3–2/3, locală <1/3); anaerobă (alactacidă <10 s, lactacidă 10 s–2 min), aerobă (>2 min). Procedee: volum (uniforme, repetate), intensitate (variabile, progresive), cu intervale. Principii: continuitate, variația volumului, creșterea duratei/distanței, aprecierea progresului; respirație ritmică, expirație amplă."
      ],
      "flashcards": [
        {
          "q": "Aerobă vs. anaerobă",
          "a": "Aerobă >2 min; anaerobă alactacidă <10 s, lactacidă 10 s–2 min."
        },
        {
          "q": "Generală / regională / locală",
          "a": "Generală ~70%; regională 1/3–2/3; locală <1/3 din musculatură."
        },
        {
          "q": "Variabile vs. progresive",
          "a": "Variabile = creștere și descreștere; progresive = doar creștere."
        },
        {
          "q": "Cerințe la copii",
          "a": "Prioritate efortului aerob și continuu; evitare glicoliză anaerobă."
        },
        {
          "q": "Respirația",
          "a": "Ritmică, cu expirație deplină și intensă."
        }
      ],
      "cloze": [
        "1. Rezistența ______ este specifică eforturilor peste două minute. [aerobă] — Explicație: Filieră oxidativă.",
        "2. Rezistența regională angrenează între 1/3 și ______ din grupele musculare. [2/3] — Explicație: Pondere musculară.",
        "3. Eforturile ______ modifică intensitatea în creștere și descreștere. [variabile] — Explicație: Alternanță de intensitate.",
        "4. La copii se prioritizează efortul ______. [aerob] — Explicație: Adaptare fiziologică.",
        "5. Principiul ______ presupune planificare pe semestre și ani. [continuității] — Explicație: Programare susținută."
      ],
      "quiz": [
        "1. Rezistența lactacidă corespunde eforturilor între: a) 0–10 s; b) 10 s și 2 min; c) 2–10 min; d) peste 30 min — Răspuns: b. Explicație: Filieră glicolitică.",
        "2. Rezistența locală angrenează: a) peste 70%; b) 1/3–2/3; c) mai puțin de 1/3; d) 100% — Răspuns: c. Explicație: Grupă musculară restrânsă.",
        "3. Fibre favorabile rezistenței aerobe sunt: a) albe; b) lente (roșii); c) intermediare; d) niciunele — Răspuns: b. Explicație: Bogate în mioglobină și mitocondrii.",
        "4. Eforturile progresive modifică intensitatea: a) doar în sens de creștere; b) doar în sens de descreștere; c) alternativ; d) nu o modifică — Răspuns: a. Explicație: Creștere treptată.",
        "5. Capacitatea aerobă crește progresiv până la: a) 6–7 ani; b) 10–12 ani; c) 18–20 ani; d) 30 ani — Răspuns: b. Explicație: Repere de vârstă.",
        "6. Principiul care impune evidență strictă a efectelor este: a) continuitatea; b) aprecierea continuă a progresului; c) izometria; d) transferul — Răspuns: b. Explicație: Ajustează planificarea.",
        "7. Rezistența de durată lungă depășește: a) 10 min; b) 20 min; c) 30 min; d) 2 min — Răspuns: c. Explicație: Clasificare după durată.",
        "8. În jocul sportiv, pentru rezistență se pot folosi: a) reprize mai scurte și ritm crescut; b) pauze de 30 min; c) lipsa mingii; d) doar statice — Răspuns: a. Explicație: Menține intensitatea.",
        "9. Factorul metabolic al rezistenței aerobe include: a) glicogen și lipide; b) ATP exclusiv; c) acid uric; d) calciu — Răspuns: a. Explicație: Rezerve energetice.",
        "10. La copii se evită solicitarea intensă a: a) sistemului cardiovascular; b) glicolizei anaerobe; c) respirației; d) mersului — Răspuns: b. Explicație: Metodă continuă preferată."
      ],
      "mistakes": [
        {
          "question": "1. Rezistența lactacidă corespunde eforturilor între: a) 0–10 s; b) 10 s și 2 min; c) 2–10 min; d) peste 30 min",
          "wrong_option": "a) 0–10 s",
          "correct_option": "b) 10 s și 2 min",
          "explanation": "Filieră glicolitică."
        },
        {
          "question": "2. Rezistența locală angrenează: a) peste 70%; b) 1/3–2/3; c) mai puțin de 1/3; d) 100%",
          "wrong_option": "a) peste 70%",
          "correct_option": "c) mai puțin de 1/3",
          "explanation": "Grupă musculară restrânsă."
        },
        {
          "question": "3. Fibre favorabile rezistenței aerobe sunt: a) albe; b) lente (roșii); c) intermediare; d) niciunele",
          "wrong_option": "a) albe",
          "correct_option": "b) lente (roșii)",
          "explanation": "Bogate în mioglobină și mitocondrii."
        },
        {
          "question": "4. Eforturile progresive modifică intensitatea: a) doar în sens de creștere; b) doar în sens de descreștere; c) alternativ; d) nu o modifică",
          "wrong_option": "b) doar în sens de descreștere",
          "correct_option": "a) doar în sens de creștere",
          "explanation": "Creștere treptată."
        },
        {
          "question": "5. Capacitatea aerobă crește progresiv până la: a) 6–7 ani; b) 10–12 ani; c) 18–20 ani; d) 30 ani",
          "wrong_option": "a) 6–7 ani",
          "correct_option": "b) 10–12 ani",
          "explanation": "Repere de vârstă."
        },
        {
          "question": "6. Principiul care impune evidență strictă a efectelor este: a) continuitatea; b) aprecierea continuă a progresului; c) izometria; d) transferul",
          "wrong_option": "a) continuitatea",
          "correct_option": "b) aprecierea continuă a progresului",
          "explanation": "Ajustează planificarea."
        },
        {
          "question": "7. Rezistența de durată lungă depășește: a) 10 min; b) 20 min; c) 30 min; d) 2 min",
          "wrong_option": "a) 10 min",
          "correct_option": "c) 30 min",
          "explanation": "Clasificare după durată."
        },
        {
          "question": "8. În jocul sportiv, pentru rezistență se pot folosi: a) reprize mai scurte și ritm crescut; b) pauze de 30 min; c) lipsa mingii; d) doar statice",
          "wrong_option": "b) pauze de 30 min",
          "correct_option": "a) reprize mai scurte și ritm crescut",
          "explanation": "Menține intensitatea."
        },
        {
          "question": "9. Factorul metabolic al rezistenței aerobe include: a) glicogen și lipide; b) ATP exclusiv; c) acid uric; d) calciu",
          "wrong_option": "b) ATP exclusiv",
          "correct_option": "a) glicogen și lipide",
          "explanation": "Rezerve energetice."
        },
        {
          "question": "10. La copii se evită solicitarea intensă a: a) sistemului cardiovascular; b) glicolizei anaerobe; c) respirației; d) mersului",
          "wrong_option": "a) sistemului cardiovascular",
          "correct_option": "b) glicolizei anaerobe",
          "explanation": "Metodă continuă preferată."
        }
      ],
      "theoryBlocks": [
        {
          "type": "def",
          "runs": [
            {
              "text": "Capacitatea de a depune "
            },
            {
              "b": "eforturi de durată și intensitate relativ mare"
            },
            {
              "text": " fără oboseală sau prin învingerea acesteia "
            },
            {
              "b": "(Gh. Cârstea, 2000)"
            },
            {
              "text": "."
            }
          ]
        },
        {
          "type": "h3",
          "text": "Forme, procedee metodice și principii"
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "b": "Forme:"
                },
                {
                  "text": " "
                },
                {
                  "b": "generală (~70%)"
                },
                {
                  "text": ", specifică ("
                },
                {
                  "b": "regională 1/3–2/3"
                },
                {
                  "text": ", "
                },
                {
                  "b": "locală <1/3"
                },
                {
                  "text": "); "
                },
                {
                  "b": "anaerobă"
                },
                {
                  "text": " (alactacidă <10 s, lactacidă 10 s–2 min), "
                },
                {
                  "b": "aerobă (>2 min)"
                },
                {
                  "text": "."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Procedee:"
                },
                {
                  "text": " "
                },
                {
                  "b": "volum"
                },
                {
                  "text": " (uniforme, repetate), "
                },
                {
                  "b": "intensitate"
                },
                {
                  "text": " (variabile, progresive), "
                },
                {
                  "b": "cu intervale"
                },
                {
                  "text": "."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Principii:"
                },
                {
                  "text": " "
                },
                {
                  "b": "continuitate"
                },
                {
                  "text": ", variația volumului, creșterea duratei/distanței, aprecierea progresului; "
                },
                {
                  "b": "respirație ritmică, expirație amplă"
                },
                {
                  "text": "."
                }
              ]
            }
          ]
        },
        {
          "type": "h3",
          "text": "Repere de clasificare (pondere musculară și filieră energetică)"
        },
        {
          "type": "table",
          "caption": null,
          "headers": [
            "Criteriu / Formă",
            "Reper din material"
          ],
          "rows": [
            [
              "Generală",
              "~70%"
            ],
            [
              "Specifică — regională",
              "1/3–2/3"
            ],
            [
              "Specifică — locală",
              "<1/3"
            ],
            [
              "Anaerobă alactacidă",
              "<10 s"
            ],
            [
              "Anaerobă lactacidă",
              "10 s–2 min"
            ],
            [
              "Aerobă",
              ">2 min"
            ]
          ]
        }
      ]
    },
    {
      "code": "11.5",
      "title": "11.5. Suplețea",
      "theory": [
        "Capacitatea de a efectua acte motrice cu amplitudine mare (activ sau pasiv), la granița dintre aptitudinile condiționale și coordinative; cuprinde mobilitatea articulară (grade) și elasticitatea musculară. Forme: generală, specifică, activă, pasivă, mixtă. Metode: active, pasive (3–10 s), antrenament autogen, stretching (3 trepte, respirație lentă și continuă). Cerințe: întâi pasiv apoi activ; serii de 10–15 repetări; încălzire prealabilă; fără oboseală; valori maxime menționate la 15–16 ani."
      ],
      "flashcards": [
        {
          "q": "Componență",
          "a": "Mobilitate articulară (grade) și elasticitate musculară."
        },
        {
          "q": "Ordinea în instruire",
          "a": "Mai întâi aspectele pasive, apoi cele active."
        },
        {
          "q": "Stretching",
          "a": "3 trepte (contracție statică, relaxare, întindere lentă); respirație continuă."
        },
        {
          "q": "Dozare și limite",
          "a": "Serii de 10–15 repetări; fără oboseală; oprire la dureri persistente."
        },
        {
          "q": "Măsurare",
          "a": "Goniometru, bandă metrică, raportor."
        }
      ],
      "cloze": [
        "1. Mobilitatea articulară se măsoară în ______. [grade] — Explicație: Unitate de măsură.",
        "2. Mai întâi se urmărește prelucrarea aspectelor ______ și apoi a celor active. [pasive] — Explicație: Cerință în instruire.",
        "3. Seriile includ de regulă ______ repetări. [10–15] — Explicație: Dozare orientativă.",
        "4. Exercițiile nu se fac pe fond de ______. [oboseală] — Explicație: Previne întinderile/ruperile.",
        "5. Stretching-ul are la bază acțiunea musculară în ______ trepte. [trei] — Explicație: Contracție, relaxare, întindere."
      ],
      "quiz": [
        "1. Ordinea corectă în instruire este: a) active apoi pasive; b) pasive apoi active; c) doar stretching; d) doar izometrie — Răspuns: b. Explicație: Pregătește amplitudinea.",
        "2. Seriile pentru dezvoltarea supleței includ de regulă: a) 2–3 repetări; b) 10–15 repetări; c) 50–100 repetări; d) 1 repetare — Răspuns: b. Explicație: Creștere treptată a amplitudinii.",
        "3. Exercițiile de suplețe NU se administrează: a) cu încălzire; b) pe fond de oboseală; c) zilnic; d) în sezon cald — Răspuns: b. Explicație: Evită leziunile musculare.",
        "4. Valori mai mari ale mobilității se întâlnesc la: a) sexul masculin; b) sexul feminin; c) vârstnici; d) dimineața devreme — Răspuns: b. Explicație: Diferență de sex.",
        "5. Metodele pasive mențin poziția, în general: a) 3–10 s; b) 2 min; c) 5 min; d) 0 s — Răspuns: a. Explicație: Cu partener, aparat sau propriul corp.",
        "6. În timpul stretching-ului, respirația este: a) apnee; b) lentă, profundă, continuă; c) sacadată; d) blocată — Răspuns: b. Explicație: Fără apnee.",
        "7. Care este un efect al lipsei de suplețe? a) creșterea vitezei; b) apariția accidentărilor; c) scăderea oboselii; d) forță maximă — Răspuns: b. Explicație: Limitează amplitudinea.",
        "8. Între 6 și 10 ani se recomandă mobilitatea articulațiilor: a) gleznei; b) coxo-femurale și scapulo-humerale; c) pumnului; d) mandibulei — Răspuns: b. Explicație: Articulații mari.",
        "9. Limita dozării în lecție este până la: a) durere acută; b) ușoară durere; c) refuz; d) epuizare — Răspuns: b. Explicație: Depășirea duce la sistare.",
        "10. Mobilitatea articulară se măsoară în: a) kg; b) grade; c) jouli; d) wați — Răspuns: b. Explicație: Unghiuri articulare."
      ],
      "mistakes": [
        {
          "question": "1. Ordinea corectă în instruire este: a) active apoi pasive; b) pasive apoi active; c) doar stretching; d) doar izometrie",
          "wrong_option": "a) active apoi pasive",
          "correct_option": "b) pasive apoi active",
          "explanation": "Pregătește amplitudinea."
        },
        {
          "question": "2. Seriile pentru dezvoltarea supleței includ de regulă: a) 2–3 repetări; b) 10–15 repetări; c) 50–100 repetări; d) 1 repetare",
          "wrong_option": "a) 2–3 repetări",
          "correct_option": "b) 10–15 repetări",
          "explanation": "Creștere treptată a amplitudinii."
        },
        {
          "question": "3. Exercițiile de suplețe NU se administrează: a) cu încălzire; b) pe fond de oboseală; c) zilnic; d) în sezon cald",
          "wrong_option": "a) cu încălzire",
          "correct_option": "b) pe fond de oboseală",
          "explanation": "Evită leziunile musculare."
        },
        {
          "question": "4. Valori mai mari ale mobilității se întâlnesc la: a) sexul masculin; b) sexul feminin; c) vârstnici; d) dimineața devreme",
          "wrong_option": "a) sexul masculin",
          "correct_option": "b) sexul feminin",
          "explanation": "Diferență de sex."
        },
        {
          "question": "5. Metodele pasive mențin poziția, în general: a) 3–10 s; b) 2 min; c) 5 min; d) 0 s",
          "wrong_option": "b) 2 min",
          "correct_option": "a) 3–10 s",
          "explanation": "Cu partener, aparat sau propriul corp."
        },
        {
          "question": "6. În timpul stretching-ului, respirația este: a) apnee; b) lentă, profundă, continuă; c) sacadată; d) blocată",
          "wrong_option": "a) apnee",
          "correct_option": "b) lentă, profundă, continuă",
          "explanation": "Fără apnee."
        },
        {
          "question": "7. Care este un efect al lipsei de suplețe? a) creșterea vitezei; b) apariția accidentărilor; c) scăderea oboselii; d) forță maximă",
          "wrong_option": "a) creșterea vitezei",
          "correct_option": "b) apariția accidentărilor",
          "explanation": "Limitează amplitudinea."
        },
        {
          "question": "8. Între 6 și 10 ani se recomandă mobilitatea articulațiilor: a) gleznei; b) coxo-femurale și scapulo-humerale; c) pumnului; d) mandibulei",
          "wrong_option": "a) gleznei",
          "correct_option": "b) coxo-femurale și scapulo-humerale",
          "explanation": "Articulații mari."
        },
        {
          "question": "9. Limita dozării în lecție este până la: a) durere acută; b) ușoară durere; c) refuz; d) epuizare",
          "wrong_option": "a) durere acută",
          "correct_option": "b) ușoară durere",
          "explanation": "Depășirea duce la sistare."
        },
        {
          "question": "10. Mobilitatea articulară se măsoară în: a) kg; b) grade; c) jouli; d) wați",
          "wrong_option": "a) kg",
          "correct_option": "b) grade",
          "explanation": "Unghiuri articulare."
        }
      ],
      "theoryBlocks": [
        {
          "type": "def",
          "runs": [
            {
              "text": "Capacitatea de a efectua acte motrice cu "
            },
            {
              "b": "amplitudine mare (activ sau pasiv)"
            },
            {
              "text": ", la granița dintre aptitudinile condiționale și coordinative; cuprinde "
            },
            {
              "b": "mobilitatea articulară (grade)"
            },
            {
              "text": " și "
            },
            {
              "b": "elasticitatea musculară"
            },
            {
              "text": "."
            }
          ]
        },
        {
          "type": "h3",
          "text": "Forme, metode și cerințe metodice"
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "b": "Forme:"
                },
                {
                  "text": " generală, specifică, activă, pasivă, mixtă."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Metode:"
                },
                {
                  "text": " "
                },
                {
                  "b": "active"
                },
                {
                  "text": ", "
                },
                {
                  "b": "pasive (3–10 s)"
                },
                {
                  "text": ", "
                },
                {
                  "b": "antrenament autogen"
                },
                {
                  "text": ", "
                },
                {
                  "b": "stretching"
                },
                {
                  "text": " (3 trepte, respirație lentă și continuă)."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Cerințe:"
                },
                {
                  "text": " "
                },
                {
                  "b": "întâi pasiv apoi activ"
                },
                {
                  "text": "; serii de "
                },
                {
                  "b": "10–15 repetări"
                },
                {
                  "text": "; "
                },
                {
                  "b": "încălzire prealabilă"
                },
                {
                  "text": "; "
                },
                {
                  "b": "fără oboseală"
                },
                {
                  "text": "; valori maxime menționate la "
                },
                {
                  "b": "15–16 ani"
                },
                {
                  "text": "."
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "code": "12",
      "title": "12. Exercițiul fizic și celelalte mijloace ale educației fizice școlare",
      "theory": [
        "Exercițiul fizic este acțiunea motrică cu valoare instrumentală, mijlocul specific de bază (Dragnea). Conținutul cuprinde mișcările și influențele asupra organismului (esența: efort fizic, mișcări, efort psihic). Forma este succesiunea vizibilă a mișcărilor (caracteristici spațiale, temporale, spațio-temporale, dinamice), subordonată conținutului (evitarea formalismului). Include aparatura de specialitate (instalații; aparate/materiale), refacerea (în timpul/după activitate) și mijloace nespecifice (igienă, factori naturali de călire, audio-vizual, medical, interdisciplinar).",
        "Relația conținut–formă este de tip dialectic: conținutul are rol determinant, iar forma este succesiunea vizibilă a mișcărilor (caracteristici spațiale, temporale, spațio-temporale, dinamice). Menținerea unei forme depășite (învechite), în contradicție cu noul conținut, se numește formalism și trebuie evitată în instruire. Esența conținutului fizic include efort fizic, mișcări și efort psihic (nu se poate contracta niciun mușchi fără participarea psihică / scoarța cerebrală).",
        "Clasificarea exercițiilor ajută la selecția după obiective (criterii anatomice, calitative, de efort etc.).",
        "Aparatura de specialitate cuprinde instalații (porți, panouri, bară fixă) și aparate/materiale (mingi, saltele, bănci). Refacerea capacității de efort se realizează pe parcursul activității (pauze active/pasive între execuții/reprize) și după încheiere (duș cald, relaxare și masaj — sportul de performanță).",
        "Mijloacele nespecifice includ condițiile igienice, factorii naturali de călire (apa, aerul și soarele — expunere rațională), mijloacele audio-vizuale, mijloacele medicale nespecifice (de investigație: spirometrul și taliometrul) și mijloacele interdisciplinare din alte laturi ale educației generale (educație intelectuală, morală și estetică; educația morală vizează respectarea regulilor și comportamentul cotidian și competițional)."
      ],
      "flashcards": [
        {
          "q": "Exercițiul fizic",
          "a": "Acțiune motrică instrumentală; mijlocul specific de bază în E.F.S."
        },
        {
          "q": "Conținut vs. formă",
          "a": "Conținutul are rol determinant; forma exprimă succesiunea vizibilă."
        },
        {
          "q": "Formalismul",
          "a": "Menținerea unei forme depășite, în contradicție cu noul conținut."
        },
        {
          "q": "Refacerea capacității de efort",
          "a": "Pe parcursul activității (pauze) și după încheiere (duș, masaj, relaxare)."
        },
        {
          "q": "Mijloace nespecifice",
          "a": "Igienă, apă/aer/soare, audio-vizual, medical, educație intelectuală/morală/estetică."
        },
        {
          "q": "Aparatura de specialitate",
          "a": "Instalații (porți, panouri, bară fixă) și aparate/materiale (mingi, saltele, bănci)."
        }
      ],
      "cloze": [
        "1. Mijlocul specific de bază în E.F.S. este ______ fizic. [exercițiul] — Explicație: Acțiune motrică instrumentală.",
        "2. Relația dintre conținut și formă este de tip ______. [dialectic] — Explicație: Conținutul are rol determinant.",
        "3. Menținerea unei forme învechite se numește ______. [formalism] — Explicație: De evitat în instruire.",
        "4. Factorii naturali de călire sunt apa, aerul și ______. [soarele] — Explicație: Călirea organismului.",
        "5. Refacerea după activitate include duș cald, relaxare și ______. [masaj] — Explicație: Sportul de performanță.",
        "6. Nu se poate contracta niciun mușchi fără participarea ______. [psihică] — Explicație: Scoarța cerebrală."
      ],
      "quiz": [
        "1. Rolul determinant în unitatea conținut–formă revine: a) formei; b) conținutului; c) aparaturii; d) pauzei — Răspuns: b. Explicație: Conținutul determină forma.",
        "2. Menținerea unei forme depășite se numește: a) transfer; b) formalism; c) densitate; d) supracompensare — Răspuns: b. Explicație: Contradicție cu noul conținut.",
        "3. Care sunt principalii factori naturali de călire? a) apa, aerul, soarele; b) mingile; c) cronometrul; d) bazele — Răspuns: a. Explicație: Expunere rațională.",
        "4. Refacerea pe parcursul activității se realizează prin: a) pauze active/pasive; b) duș cald; c) spirometrie; d) barem — Răspuns: a. Explicație: Între execuții/reprize.",
        "5. Esența conținutului fizic include: a) doar volumul; b) efort fizic, mișcări, efort psihic; c) doar aparate; d) arbitraj — Răspuns: b. Explicație: Fără participare psihică nu există contracție.",
        "6. Instalațiile includ: a) porți și panouri; b) saltele; c) bănci; d) mingi — Răspuns: a. Explicație: Categorie distinctă de aparate/materiale.",
        "7. Care este o categorie de caracteristici ale formei? a) spațio-temporale; b) metabolice; c) biochimice; d) termice — Răspuns: a. Explicație: Alături de spațiale, temporale, dinamice.",
        "8. Clasificarea exercițiilor ajută la: a) selecția după obiective; b) eliminarea încălzirii; c) arbitraj; d) cronometrare — Răspuns: a. Explicație: Criterii anatomice, calitative, de efort etc.",
        "9. Spirometrul și taliometrul aparțin mijloacelor: a) specifice; b) medicale nespecifice; c) audio-vizuale; d) morale — Răspuns: b. Explicație: Investigație.",
        "10. Educația morală prin mijloace nespecifice vizează: a) respectarea regulilor; b) suplețea; c) viteza; d) forța — Răspuns: a. Explicație: Comportament cotidian și competițional."
      ],
      "mistakes": [
        {
          "question": "1. Rolul determinant în unitatea conținut–formă revine: a) formei; b) conținutului; c) aparaturii; d) pauzei",
          "wrong_option": "a) formei",
          "correct_option": "b) conținutului",
          "explanation": "Conținutul determină forma."
        },
        {
          "question": "2. Menținerea unei forme depășite se numește: a) transfer; b) formalism; c) densitate; d) supracompensare",
          "wrong_option": "a) transfer",
          "correct_option": "b) formalism",
          "explanation": "Contradicție cu noul conținut."
        },
        {
          "question": "3. Care sunt principalii factori naturali de călire? a) apa, aerul, soarele; b) mingile; c) cronometrul; d) bazele",
          "wrong_option": "d) bazele",
          "correct_option": "a) apa, aerul, soarele",
          "explanation": "Expunere rațională."
        },
        {
          "question": "4. Refacerea pe parcursul activității se realizează prin: a) pauze active/pasive; b) duș cald; c) spirometrie; d) barem",
          "wrong_option": "b) duș cald",
          "correct_option": "a) pauze active/pasive",
          "explanation": "Între execuții/reprize."
        },
        {
          "question": "5. Esența conținutului fizic include: a) doar volumul; b) efort fizic, mișcări, efort psihic; c) doar aparate; d) arbitraj",
          "wrong_option": "a) doar volumul",
          "correct_option": "b) efort fizic, mișcări, efort psihic",
          "explanation": "Fără participare psihică nu există contracție."
        },
        {
          "question": "6. Instalațiile includ: a) porți și panouri; b) saltele; c) bănci; d) mingi",
          "wrong_option": "b) saltele",
          "correct_option": "a) porți și panouri",
          "explanation": "Categorie distinctă de aparate/materiale."
        },
        {
          "question": "7. Care este o categorie de caracteristici ale formei? a) spațio-temporale; b) metabolice; c) biochimice; d) termice",
          "wrong_option": "b) metabolice",
          "correct_option": "a) spațio-temporale",
          "explanation": "Alături de spațiale, temporale, dinamice."
        },
        {
          "question": "8. Clasificarea exercițiilor ajută la: a) selecția după obiective; b) eliminarea încălzirii; c) arbitraj; d) cronometrare",
          "wrong_option": "b) eliminarea încălzirii",
          "correct_option": "a) selecția după obiective",
          "explanation": "Criterii anatomice, calitative, de efort etc."
        },
        {
          "question": "9. Spirometrul și taliometrul aparțin mijloacelor: a) specifice; b) medicale nespecifice; c) audio-vizuale; d) morale",
          "wrong_option": "a) specifice",
          "correct_option": "b) medicale nespecifice",
          "explanation": "Investigație."
        },
        {
          "question": "10. Educația morală prin mijloace nespecifice vizează: a) respectarea regulilor; b) suplețea; c) viteza; d) forța",
          "wrong_option": "b) suplețea",
          "correct_option": "a) respectarea regulilor",
          "explanation": "Comportament cotidian și competițional."
        }
      ],
      "theoryBlocks": [
        {
          "type": "def",
          "runs": [
            {
              "b": "Exercițiul fizic"
            },
            {
              "text": " este "
            },
            {
              "b": "acțiunea motrică cu valoare instrumentală"
            },
            {
              "text": ", mijlocul specific de bază în educația fizică școlară "
            },
            {
              "b": "(Dragnea)"
            },
            {
              "text": "."
            }
          ]
        },
        {
          "type": "h3",
          "text": "Conținutul, forma și evitarea formalismului"
        },
        {
          "type": "p",
          "runs": [
            {
              "text": "Relația dintre conținut și formă este de tip "
            },
            {
              "b": "dialectic"
            },
            {
              "text": ": "
            },
            {
              "b": "conținutul are rol determinant"
            },
            {
              "text": ", iar "
            },
            {
              "b": "forma este subordonată conținutului"
            },
            {
              "text": "."
            }
          ]
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "b": "Conținutul exercițiului fizic:"
                },
                {
                  "text": " cuprinde mișcările și influențele asupra organismului. Esența conținutului fizic include "
                },
                {
                  "b": "efort fizic, mișcări și efort psihic"
                },
                {
                  "text": " — nu se poate contracta niciun mușchi fără participarea "
                },
                {
                  "b": "psihică"
                },
                {
                  "text": " (scoarța cerebrală)."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Forma exercițiului fizic:"
                },
                {
                  "text": " exprimă "
                },
                {
                  "b": "succesiunea vizibilă a mișcărilor"
                },
                {
                  "text": ", definită prin caracteristici "
                },
                {
                  "b": "spațiale, temporale, spațio-temporale și dinamice"
                },
                {
                  "text": "."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Formalismul:"
                },
                {
                  "text": " menținerea unei forme depășite (învechite), în contradicție cu noul conținut; trebuie evitat în instruire."
                }
              ]
            }
          ]
        },
        {
          "type": "p",
          "runs": [
            {
              "b": "Notă privind clasificarea exercițiilor:"
            },
            {
              "text": " clasificarea exercițiilor ajută la selecția după obiective (criterii anatomice, calitative, de efort etc.)."
            }
          ]
        },
        {
          "type": "h3",
          "text": "Aparatura de specialitate și refacerea capacității de efort"
        },
        {
          "type": "table",
          "caption": null,
          "headers": [
            "Categorie",
            "Repere și exemple"
          ],
          "rows": [
            [
              "Instalații",
              "Porți, panouri, bară fixă (categorie distinctă de aparate/materiale)"
            ],
            [
              "Aparate și materiale",
              "Mingi, saltele, bănci"
            ],
            [
              "Refacerea în timpul activității",
              "Pauze active/pasive între execuții și reprize"
            ],
            [
              "Refacerea după încheierea activității",
              "Duș cald, relaxare și masaj (sportul de performanță)"
            ]
          ]
        },
        {
          "type": "h3",
          "text": "Mijloacele nespecifice"
        },
        {
          "type": "p",
          "runs": [
            {
              "text": "Alături de mijloacele specifice, educația fizică școlară utilizează "
            },
            {
              "b": "mijloace nespecifice"
            },
            {
              "text": ":"
            }
          ]
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "b": "Igiena"
                },
                {
                  "text": " (condiții igienice)."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Factorii naturali de călire:"
                },
                {
                  "text": " "
                },
                {
                  "b": "apa, aerul și soarele"
                },
                {
                  "text": " (expunere rațională pentru călirea organismului)."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Mijloace audio-vizuale."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Mijloace medicale nespecifice (investigație):"
                },
                {
                  "text": " spirometrul și taliometrul."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Mijloace interdisciplinare:"
                },
                {
                  "text": " educație intelectuală, morală și estetică (educația morală vizează respectarea regulilor și comportamentul cotidian și competițional)."
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "code": "13.1",
      "title": "13.1. Efortul: parametri, dinamică, dirijare și reglare",
      "theory": [
        "Efortul este învingerea conștientă a solicitărilor (Dragnea). Parametri: volum, intensitate, complexitate; pauze invers proporționale cu intensitatea (90–100% -> 3–5 min; 75–85% -> 1,5–3 min; 60–70% -> 45 s–2 min; 40–55% -> fără pauză). Dinamica FC în lecție: ascendentă (120–130), platou (140–180), descendentă. Dirijarea este anticipată (planificare) și concretă (în lecție). Reglarea vizează volumul și intensitatea (repetări, tempou, încărcătură, pauze, întrecere).",
        "Parametrii efortului: volum (cantitatea de lucru mecanic: număr de repetări/reprize, distanțe, durată), intensitate (tempou, frecvență, încărcătură, pauze, întrecere/joc — stimulează emulația) și complexitate. Materialul menționează și amplitudinea stimulului (durata și numărul stimulilor, ex. 2 x 6 x 10), densitatea stimulului (durata stimulului raportată la pauze) și orientarea efortului (sistemul energetic aerob–anaerob / filiera dominantă).",
        "Raportul dintre volum și intensitate este invers proporțional, cu pauze invers proporționale cu intensitatea: 90–100% (maximal) -> 3–5 min; 75–85% (submaximal) -> 1 min 30 s – 3 min (1,5–3 min); 60–70% -> 45 s – 2 min; 40–55% (mic) -> fără pauză.",
        "Dinamica frecvenței cardiace (FC) în lecție: faza ascendentă (120–130 pulsații/min), platou cu oscilații în verigile fundamentale (140–180 pulsații/min) și faza descendentă. În itemii lecției mai sunt menționate reperele: FC ~110–130 (efort aerob metabolic — pregătire și învățare), FC ~190–200 (efort predominant anaerob — concursuri/întreceri) și un model de curbă a FC în lecția cu 3 teme (două creșteri și o descreștere). Oboseala este o stare reversibilă și fiziologic normală (răspuns acut la efort).",
        "Dirijarea este anticipată (înainte de lecție, prin documente de planificare) și concretă (în lecție, ajustări în timp real prin observarea FC/FR și a reacțiilor). Reglarea vizează volumul (număr de repetări/reprize, distanțe de parcurs — alergare, complexe, parcursuri — și durată) și intensitatea (tempou, frecvență, încărcătură, pauze, întrecere/joc)."
      ],
      "flashcards": [
        {
          "q": "Efort maximal (90–100%)",
          "a": "Pauză recomandată: 3–5 minute."
        },
        {
          "q": "Efort submaximal (75–85%)",
          "a": "Pauză recomandată: 1 min 30 s – 3 minute."
        },
        {
          "q": "Dirijare anticipată vs. concretă",
          "a": "Anticipată = documente; concretă = ajustări în timp real."
        },
        {
          "q": "FC în verigile fundamentale",
          "a": "Aproximativ 140–180 pulsații/min (platou cu oscilații)."
        },
        {
          "q": "Reglarea intensității",
          "a": "Tempou, frecvență, încărcătură, pauze, întrecere/joc."
        },
        {
          "q": "Reglarea volumului",
          "a": "Număr de repetări/reprize, distanțe, durată."
        }
      ],
      "cloze": [
        "1. Raportul dintre volum și intensitate este ______ proporțional. [invers] — Explicație: Rolul pauzelor.",
        "2. Dirijarea ______ se face prin documente de planificare. [anticipată] — Explicație: Înainte de lecție.",
        "3. Oboseala este o stare reversibilă și ______ normală. [fiziologic] — Explicație: Răspuns acut la efort.",
        "4. Durata stimulului raportată la pauze dă ______ stimulului. [densitatea] — Explicație: Parametru al efortului.",
        "5. FC ~190–200 indică un efort predominant ______. [anaerob] — Explicație: Concursuri/întreceri.",
        "6. Reglarea volumului include variația ______ de parcurs. [distanțelor] — Explicație: Alergare, complexe, parcursuri."
      ],
      "quiz": [
        "1. După efort maximal (90–100%), pauza recomandată este: a) fără pauză; b) 3–5 min; c) 15 s; d) 10 s — Răspuns: b. Explicație: Raport invers proporțional.",
        "2. După efort mic (40–55%), pauza este: a) 3–5 min; b) fără pauză; c) 2 min; d) 5 min — Răspuns: b. Explicație: Solicitare redusă.",
        "3. Dirijarea concretă se realizează prin: a) planificare anuală; b) observarea FC/FR și reacțiilor în lecție; c) catalog; d) regulament — Răspuns: b. Explicație: Ajustare curentă.",
        "4. Volumul efortului se apreciază prin: a) FC; b) număr de repetări și distanțe; c) culoarea pielii; d) apnee — Răspuns: b. Explicație: Cantitatea de lucru mecanic.",
        "5. În verigile fundamentale, FC se situează în jurul a: a) 70; b) 140–180 pulsații/min; c) 90; d) 220 — Răspuns: b. Explicație: Platou de efort.",
        "6. Un model de curbă a FC în lecția cu 3 teme este: a) două creșteri și o descreștere; b) linie dreaptă; c) zero; d) constant 200 — Răspuns: a. Explicație: Dinamica efortului.",
        "7. Elementul de întrecere influențează în principal: a) intensitatea; b) lungimea oaselor; c) temperatura sălii; d) talia — Răspuns: a. Explicație: Stimulează emulația.",
        "8. Orientarea efortului se apreciază după: a) sistemul energetic aerob-anaerob; b) orar; c) arbitru; d) bancă — Răspuns: a. Explicație: Filiera dominantă.",
        "9. Amplitudinea stimulului este dată de: a) durata și numărul stimulilor; b) culoare; c) zgomot; d) pantă — Răspuns: a. Explicație: Ex. 2 x 6 x 10.",
        "10. FC ~110–130 corespunde efortului: a) aerob metabolic; b) maximal anaerob; c) exploziv; d) critic — Răspuns: a. Explicație: Pregătire și învățare."
      ],
      "mistakes": [
        {
          "question": "1. După efort maximal (90–100%), pauza recomandată este: a) fără pauză; b) 3–5 min; c) 15 s; d) 10 s",
          "wrong_option": "c) 15 s",
          "correct_option": "b) 3–5 min",
          "explanation": "Raport invers proporțional."
        },
        {
          "question": "2. După efort mic (40–55%), pauza este: a) 3–5 min; b) fără pauză; c) 2 min; d) 5 min",
          "wrong_option": "c) 2 min",
          "correct_option": "b) fără pauză",
          "explanation": "Solicitare redusă."
        },
        {
          "question": "3. Dirijarea concretă se realizează prin: a) planificare anuală; b) observarea FC/FR și reacțiilor în lecție; c) catalog; d) regulament",
          "wrong_option": "a) planificare anuală",
          "correct_option": "b) observarea FC/FR și reacțiilor în lecție",
          "explanation": "Ajustare curentă."
        },
        {
          "question": "4. Volumul efortului se apreciază prin: a) FC; b) număr de repetări și distanțe; c) culoarea pielii; d) apnee",
          "wrong_option": "a) FC",
          "correct_option": "b) număr de repetări și distanțe",
          "explanation": "Cantitatea de lucru mecanic."
        },
        {
          "question": "5. În verigile fundamentale, FC se situează în jurul a: a) 70; b) 140–180 pulsații/min; c) 90; d) 220",
          "wrong_option": "c) 90",
          "correct_option": "b) 140–180 pulsații/min",
          "explanation": "Platou de efort."
        },
        {
          "question": "6. Un model de curbă a FC în lecția cu 3 teme este: a) două creșteri și o descreștere; b) linie dreaptă; c) zero; d) constant 200",
          "wrong_option": "b) linie dreaptă",
          "correct_option": "a) două creșteri și o descreștere",
          "explanation": "Dinamica efortului."
        },
        {
          "question": "7. Elementul de întrecere influențează în principal: a) intensitatea; b) lungimea oaselor; c) temperatura sălii; d) talia",
          "wrong_option": "c) temperatura sălii",
          "correct_option": "a) intensitatea",
          "explanation": "Stimulează emulația."
        },
        {
          "question": "8. Orientarea efortului se apreciază după: a) sistemul energetic aerob-anaerob; b) orar; c) arbitru; d) bancă",
          "wrong_option": "b) orar",
          "correct_option": "a) sistemul energetic aerob-anaerob",
          "explanation": "Filiera dominantă."
        },
        {
          "question": "9. Amplitudinea stimulului este dată de: a) durata și numărul stimulilor; b) culoare; c) zgomot; d) pantă",
          "wrong_option": "d) pantă",
          "correct_option": "a) durata și numărul stimulilor",
          "explanation": "Ex. 2 x 6 x 10."
        },
        {
          "question": "10. FC ~110–130 corespunde efortului: a) aerob metabolic; b) maximal anaerob; c) exploziv; d) critic",
          "wrong_option": "b) maximal anaerob",
          "correct_option": "a) aerob metabolic",
          "explanation": "Pregătire și învățare."
        }
      ],
      "theoryBlocks": [
        {
          "type": "def",
          "runs": [
            {
              "b": "Efortul"
            },
            {
              "text": " este "
            },
            {
              "b": "învingerea conștientă a solicitărilor (Dragnea)"
            },
            {
              "text": "."
            }
          ]
        },
        {
          "type": "h3",
          "text": "Parametrii efortului și raportul volum–intensitate"
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "b": "Parametri principali:"
                },
                {
                  "text": " "
                },
                {
                  "b": "volum"
                },
                {
                  "text": ", "
                },
                {
                  "b": "intensitate"
                },
                {
                  "text": " și "
                },
                {
                  "b": "complexitate"
                },
                {
                  "text": "."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Volumul:"
                },
                {
                  "text": " cantitatea de lucru mecanic, apreciată prin număr de repetări/reprize, distanțe și durată."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Intensitatea:"
                },
                {
                  "text": " influențată de tempou, frecvență, încărcătură, pauze și elementul de întrecere/joc (stimulează emulația)."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Alți indicatori din sursă:"
                },
                {
                  "text": " "
                },
                {
                  "b": "amplitudinea stimulului"
                },
                {
                  "text": " (durata și numărul stimulilor; ex. 2 x 6 x 10), "
                },
                {
                  "b": "densitatea stimulului"
                },
                {
                  "text": " (durata stimulului raportată la pauze) și "
                },
                {
                  "b": "orientarea efortului"
                },
                {
                  "text": " (sistemul energetic aerob–anaerob / filiera dominantă)."
                }
              ]
            }
          ]
        },
        {
          "type": "p",
          "runs": [
            {
              "text": "Raportul dintre "
            },
            {
              "b": "volum și intensitate"
            },
            {
              "text": " este "
            },
            {
              "b": "invers proporțional"
            },
            {
              "text": "; "
            },
            {
              "b": "pauzele sunt invers proporționale cu intensitatea"
            },
            {
              "text": "."
            }
          ]
        },
        {
          "type": "table",
          "caption": "Relația dintre intensitatea efortului și durata pauzelor",
          "headers": [
            "Intensitatea / Tipul efortului",
            "Pauza recomandată"
          ],
          "rows": [
            [
              "90–100% (maximal)",
              "3–5 minute"
            ],
            [
              "75–85% (submaximal)",
              "1,5–3 minute (1 min 30 s – 3 min)"
            ],
            [
              "60–70%",
              "45 s – 2 minute"
            ],
            [
              "40–55% (mic)",
              "Fără pauză (solicitare redusă)"
            ]
          ]
        },
        {
          "type": "h3",
          "text": "Dinamica frecvenței cardiace (FC) în lecție"
        },
        {
          "type": "p",
          "runs": [
            {
              "text": "Dinamica FC în lecție cuprinde trei etape: "
            },
            {
              "b": "ascendentă (120–130)"
            },
            {
              "text": ", "
            },
            {
              "b": "platou (140–180)"
            },
            {
              "text": " și "
            },
            {
              "b": "descendentă"
            },
            {
              "text": "."
            }
          ]
        },
        {
          "type": "table",
          "caption": "Repere ale frecvenței cardiace (FC) menționate în material",
          "headers": [
            "Nivel / Etapă",
            "FC (pulsații/min)",
            "Context din sursă"
          ],
          "rows": [
            [
              "Faza ascendentă",
              "120–130",
              "Dinamica FC în lecție"
            ],
            [
              "Efort aerob metabolic",
              "~110–130",
              "Pregătire și învățare"
            ],
            [
              "Platou (verigile fundamentale)",
              "140–180",
              "Platou cu oscilații"
            ],
            [
              "Efort predominant anaerob",
              "~190–200",
              "Concursuri / întreceri"
            ],
            [
              "Faza descendentă",
              "—",
              "Dinamica FC în lecție"
            ]
          ]
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "b": "Model de curbă a FC în lecția cu 3 teme:"
                },
                {
                  "text": " două creșteri și o descreștere."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Oboseala:"
                },
                {
                  "text": " stare reversibilă și fiziologic normală (răspuns acut la efort)."
                }
              ]
            }
          ]
        },
        {
          "type": "h3",
          "text": "Dirijarea și reglarea efortului"
        },
        {
          "type": "h4",
          "text": "Modalități de dirijare"
        },
        {
          "type": "ol",
          "items": [
            {
              "runs": [
                {
                  "b": "Dirijarea anticipată:"
                },
                {
                  "text": " realizată înainte de lecție, prin documente de planificare."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Dirijarea concretă:"
                },
                {
                  "text": " realizată în lecție (ajustări în timp real), prin observarea FC/FR și a reacțiilor."
                }
              ]
            }
          ]
        },
        {
          "type": "h4",
          "text": "Reglarea parametrilor efortului"
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "b": "Reglarea volumului:"
                },
                {
                  "text": " numărul de repetări/reprize, variația "
                },
                {
                  "b": "distanțelor de parcurs"
                },
                {
                  "text": " (alergare, complexe, parcursuri) și durata."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Reglarea intensității:"
                },
                {
                  "text": " tempou, frecvență, încărcătură, pauze și întrecere/joc."
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "code": "13.2",
      "title": "13.2. Densitatea, oboseala și odihna în lecție",
      "theory": [
        "Densitatea măsoară valorificarea timpului lecției. Densitatea motrică (DM) = (timpul de lucru / 50 min) x 100 (bună: 60–65%, ~30–35 min); densitatea pedagogică (DP) include măsuri didactice/metodice și pauze; densitatea funcțională urmărește FC/FR. Se măsoară prin cronometrare (protocol). Oboseala este măsură de apărare reversibilă; odihna poate fi activă/pasivă, cu intervale complete, incomplete sau supracompensate.",
        "Densitatea pedagogică (DP) crește mai ales în lecțiile de învățare/inițiere (explicații și demonstrații). Densitatea motrică și pedagogică se înregistrează prin cronometrare (protocol — metoda cronografică), iar datele sunt semnificative dacă se înregistrează pe subiecți diferiți după număr, nivel și sex (eșantion reprezentativ).",
        "Cauze ale slabei densități: organizatorice, metodice (explicații lungi și neclare, improvizații) și lipsa proiectului. Măsură organizatorică pentru densitate: valorificarea spațiului și timpului (formații adecvate).",
        "Oboseala este o măsură de apărare reversibilă a organismului (semnale SNC); se monitorizează prin FC, FR, aspect exterior (transpirație, colorit, coordonare) și probe. Apariția oboselii în lecție trebuie să ducă la reglarea efortului prin dozare (măsură de adaptare). Prin odihnă (activă sau pasivă; intervale complete, incomplete sau supracompensate, stabilite după obiective), organismul își reface potențialul și rezervele energetice."
      ],
      "flashcards": [
        {
          "q": "Densitatea motrică (DM)",
          "a": "Timpul efectiv lucrat raportat la durata lecției; reper bun 60–65%."
        },
        {
          "q": "Densitatea pedagogică (DP)",
          "a": "Măsuri didactice/metodice (explicații, demonstrații, organizare) + pauze."
        },
        {
          "q": "Densitatea funcțională",
          "a": "Apreciată prin FC și FR pe parcursul verigilor."
        },
        {
          "q": "Cauze ale slabei densități",
          "a": "Organizatorice, metodice (explicații lungi, improvizații), lipsa proiectului."
        },
        {
          "q": "Oboseala",
          "a": "Fenomen reversibil; se monitorizează prin FC, FR, aspect exterior, probe."
        },
        {
          "q": "Odihna",
          "a": "Activă sau pasivă; intervale complete, incomplete sau supracompensate."
        }
      ],
      "cloze": [
        "1. Densitatea ______ vizează timpul efectiv lucrat de elev. [motrică] — Explicație: Formula DM.",
        "2. Densitatea funcțională se apreciază prin FC și ______. [FR] — Explicație: Frecvența respiratorie.",
        "3. Oboseala este o măsură de ______ a organismului. [apărare] — Explicație: Semnale SNC.",
        "4. Odihna poate fi activă sau ______. [pasivă] — Explicație: Tipuri de odihnă.",
        "5. Protocolul de densitate se completează prin ______. [cronometrare] — Explicație: Metoda cronografică.",
        "6. Intervalele de odihnă pot fi complete, incomplete sau ______. [supracompensate] — Explicație: Stabilite după obiective."
      ],
      "quiz": [
        "1. O densitate motrică bună este de: a) 15–20%; b) 60–65%; c) 95–100%; d) 5% — Răspuns: b. Explicație: Aproximativ 30–35 min din 50 min.",
        "2. Densitatea pedagogică crește mai ales în lecțiile de: a) învățare/inițiere; b) alergare liberă; c) concurs; d) refacere — Răspuns: a. Explicație: Explicații și demonstrații.",
        "3. Densitatea motrică și pedagogică se înregistrează prin: a) cronometrare (protocol); b) cântar; c) busolă; d) termometru — Răspuns: a. Explicație: Metoda cronografică.",
        "4. O cauză metodică a slabei densități este: a) explicațiile lungi și neclare; b) saltelele; c) lumina; d) igiena — Răspuns: a. Explicație: Reduce timpul util.",
        "5. Apariția oboselii în lecție trebuie să ducă la: a) oprirea definitivă; b) reglarea efortului prin dozare; c) ignorare; d) pedeapsă — Răspuns: b. Explicație: Măsură de adaptare.",
        "6. Un tip de interval de odihnă menționat este: a) supracompensat; b) infinit; c) nul; d) static — Răspuns: a. Explicație: Alături de complet și incomplet.",
        "7. Densitatea este semnificativă dacă se înregistrează pe subiecți diferiți după: a) număr, nivel, sex; b) nume; c) culoare; d) bancă — Răspuns: a. Explicație: Eșantion reprezentativ.",
        "8. Reacția la efort se determină și prin: a) observarea manifestărilor exterioare; b) catalog; c) orar; d) fluier — Răspuns: a. Explicație: Transpirație, colorit, coordonare.",
        "9. Măsură organizatorică pentru densitate: a) valorificarea spațiului și timpului; b) improvizația; c) pauze lungi; d) absența planului — Răspuns: a. Explicație: Formații adecvate.",
        "10. Prin odihnă, organismul își reface: a) potențialul și rezervele energetice; b) talia; c) vârsta; d) grupa sanguină — Răspuns: a. Explicație: Condiție indispensabilă."
      ],
      "mistakes": [
        {
          "question": "1. O densitate motrică bună este de: a) 15–20%; b) 60–65%; c) 95–100%; d) 5%",
          "wrong_option": "a) 15–20%",
          "correct_option": "b) 60–65%",
          "explanation": "Aproximativ 30–35 min din 50 min."
        },
        {
          "question": "2. Densitatea pedagogică crește mai ales în lecțiile de: a) învățare/inițiere; b) alergare liberă; c) concurs; d) refacere",
          "wrong_option": "c) concurs",
          "correct_option": "a) învățare/inițiere",
          "explanation": "Explicații și demonstrații."
        },
        {
          "question": "3. Densitatea motrică și pedagogică se înregistrează prin: a) cronometrare (protocol); b) cântar; c) busolă; d) termometru",
          "wrong_option": "b) cântar",
          "correct_option": "a) cronometrare (protocol)",
          "explanation": "Metoda cronografică."
        },
        {
          "question": "4. O cauză metodică a slabei densități este: a) explicațiile lungi și neclare; b) saltelele; c) lumina; d) igiena",
          "wrong_option": "b) saltelele",
          "correct_option": "a) explicațiile lungi și neclare",
          "explanation": "Reduce timpul util."
        },
        {
          "question": "5. Apariția oboselii în lecție trebuie să ducă la: a) oprirea definitivă; b) reglarea efortului prin dozare; c) ignorare; d) pedeapsă",
          "wrong_option": "a) oprirea definitivă",
          "correct_option": "b) reglarea efortului prin dozare",
          "explanation": "Măsură de adaptare."
        },
        {
          "question": "6. Un tip de interval de odihnă menționat este: a) supracompensat; b) infinit; c) nul; d) static",
          "wrong_option": "d) static",
          "correct_option": "a) supracompensat",
          "explanation": "Alături de complet și incomplet."
        },
        {
          "question": "7. Densitatea este semnificativă dacă se înregistrează pe subiecți diferiți după: a) număr, nivel, sex; b) nume; c) culoare; d) bancă",
          "wrong_option": "b) nume",
          "correct_option": "a) număr, nivel, sex",
          "explanation": "Eșantion reprezentativ."
        },
        {
          "question": "8. Reacția la efort se determină și prin: a) observarea manifestărilor exterioare; b) catalog; c) orar; d) fluier",
          "wrong_option": "d) fluier",
          "correct_option": "a) observarea manifestărilor exterioare",
          "explanation": "Transpirație, colorit, coordonare."
        },
        {
          "question": "9. Măsură organizatorică pentru densitate: a) valorificarea spațiului și timpului; b) improvizația; c) pauze lungi; d) absența planului",
          "wrong_option": "c) pauze lungi",
          "correct_option": "a) valorificarea spațiului și timpului",
          "explanation": "Formații adecvate."
        },
        {
          "question": "10. Prin odihnă, organismul își reface: a) potențialul și rezervele energetice; b) talia; c) vârsta; d) grupa sanguină",
          "wrong_option": "b) talia",
          "correct_option": "a) potențialul și rezervele energetice",
          "explanation": "Condiție indispensabilă."
        }
      ],
      "theoryBlocks": [
        {
          "type": "def",
          "runs": [
            {
              "b": "Densitatea"
            },
            {
              "text": " măsoară "
            },
            {
              "b": "valorificarea timpului lecției"
            },
            {
              "text": "."
            }
          ]
        },
        {
          "type": "h3",
          "text": "Tipuri de densitate și formula de calcul"
        },
        {
          "type": "table",
          "caption": "Formele densității în lecția de educație fizică",
          "headers": [
            "Tip de densitate",
            "Conținut / Indicatori"
          ],
          "rows": [
            [
              "Densitatea motrică (DM)",
              "Timpul efectiv lucrat raportat la durata lecției; reper bun: 60–65% (~30–35 min din 50 min)"
            ],
            [
              "Densitatea pedagogică (DP)",
              "Măsuri didactice/metodice (explicații, demonstrații, organizare) și pauze; crește mai ales în lecțiile de învățare/inițiere"
            ],
            [
              "Densitatea funcțională",
              "Apreciată prin FC și FR (frecvența respiratorie) pe parcursul verigilor"
            ]
          ]
        },
        {
          "type": "def",
          "runs": [
            {
              "b": "Formula densității motrice:"
            },
            {
              "text": " "
            },
            {
              "b": "DM = (timpul de lucru / 50 min) x 100"
            },
            {
              "text": " — reper bun indicat în material: 60–65%, ~30–35 min."
            }
          ]
        },
        {
          "type": "h3",
          "text": "Protocolul de măsurare, cauzele densității scăzute și măsuri"
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "b": "Protocolul de măsurare:"
                },
                {
                  "text": " densitatea motrică și pedagogică se înregistrează prin "
                },
                {
                  "b": "cronometrare (protocol — metoda cronografică)"
                },
                {
                  "text": "."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Eșantion reprezentativ:"
                },
                {
                  "text": " densitatea este semnificativă dacă se înregistrează pe subiecți diferiți după "
                },
                {
                  "b": "număr, nivel și sex"
                },
                {
                  "text": "."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Cauze ale slabei densități:"
                },
                {
                  "text": " cauze organizatorice, metodice ("
                },
                {
                  "b": "explicații lungi și neclare, improvizații"
                },
                {
                  "text": ") și "
                },
                {
                  "b": "lipsa proiectului"
                },
                {
                  "text": "."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Măsură organizatorică:"
                },
                {
                  "text": " "
                },
                {
                  "b": "valorificarea spațiului și timpului"
                },
                {
                  "text": " (formații adecvate)."
                }
              ]
            }
          ]
        },
        {
          "type": "h3",
          "text": "Oboseala și formele de odihnă"
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "b": "Oboseala:"
                },
                {
                  "text": " fenomen reversibil și "
                },
                {
                  "b": "măsură de apărare a organismului"
                },
                {
                  "text": " (semnale SNC)."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Monitorizare și reacția la efort:"
                },
                {
                  "text": " prin FC, FR, aspect exterior / manifestări exterioare ("
                },
                {
                  "b": "transpirație, colorit, coordonare"
                },
                {
                  "text": ") și probe."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Intervenție didactică:"
                },
                {
                  "text": " apariția oboselii în lecție trebuie să ducă la "
                },
                {
                  "b": "reglarea efortului prin dozare"
                },
                {
                  "text": " (măsură de adaptare)."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Odihna:"
                },
                {
                  "text": " condiție indispensabilă prin care organismul își reface "
                },
                {
                  "b": "potențialul și rezervele energetice"
                },
                {
                  "text": "."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Tipuri de odihnă:"
                },
                {
                  "text": " "
                },
                {
                  "b": "activă"
                },
                {
                  "text": " sau "
                },
                {
                  "b": "pasivă"
                },
                {
                  "text": "."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Intervale de odihnă"
                },
                {
                  "text": " (stabilite după obiective): "
                },
                {
                  "b": "complete, incomplete sau supracompensate"
                },
                {
                  "text": "."
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "code": "14",
      "title": "14. Statutul și rolul profesorului de educație fizică și sport",
      "theory": [
        "Statutul (D.E.X.) reprezintă poziția socială a unei persoane (prescrisă sau câștigată), iar cercetarea lui vizează poziția economică, situația politico-judiciară, caracterizarea profesională (Statutul cadrelor didactice), statutul cultural și profilul moral. Rolul reprezintă atribuția/sarcina îndeplinită pe baza competențelor (D'Hainaut, 1981; Potolea, 1989). Competența profesională cuprinde dimensiunile: de specialitate, psihopedagogică, psihosocială și managerială. Aptitudinea pedagogică se asociază cu empatia (predictivă și emoțională), autonomia profesională și creativitatea (noutatea și valoarea; Allport)."
      ],
      "flashcards": [
        {
          "q": "Statut / status (D.E.X.)",
          "a": "Act sau ansamblu de dispoziții oficiale; în sociologie: locul ocupat într-un sistem social / poziția socială."
        },
        {
          "q": "Statutul cadrelor didactice",
          "a": "Document component al Legii învățământului care precizează drepturile și îndatoririle profesorilor."
        },
        {
          "q": "Reperele cercetării statutului",
          "a": "Poziția economică, politico-judiciară, profesională, culturală și profilul moral."
        },
        {
          "q": "Rolul profesorului",
          "a": "Atribuție/sarcină în cadrul unei acțiuni; D'Hainaut (1981) și Potolea (1989)."
        },
        {
          "q": "Competența de specialitate",
          "a": "Cunoașterea componentelor, legarea teoriei de practică, adaptarea la noutăți."
        },
        {
          "q": "Competența psihopedagogică",
          "a": "Cunoașterea elevilor, comunicare/motivare, proiectare, evaluare obiectivă, practicare independentă."
        },
        {
          "q": "Competența psihosocială și managerială",
          "a": "Organizarea grupurilor, climat de colaborare, coordonare și decizie."
        },
        {
          "q": "Empatia predictivă vs. emoțională",
          "a": "Predictivă: transpunere în psihologia elevului; emoțională: participare la emoțiile/sentimentele elevilor."
        },
        {
          "q": "Autonomia profesorului",
          "a": "Programa de specialitate, metodologia, planificarea activității (tematic, calendaristic, lecție)."
        },
        {
          "q": "Creativitatea (Allport)",
          "a": "Capacitatea de a genera noul; note definitorii: noutatea și valoarea."
        }
      ],
      "cloze": [
        "1. Statutul reprezintă de fapt ______ socială a unei persoane. [poziția] — Explicație: Aspect sociologic.",
        "2. Statusul poate fi prescris sau ______. [câștigat] — Explicație: Capitolul 14.",
        "3. Empatia ______ se referă la participarea profesorului la emoțiile și sentimentele elevilor. [emoțională] — Explicație: Definiție din 14.2.",
        "4. Empatia ______ reprezintă capacitatea de transpunere în psihologia elevului. [predictivă] — Explicație: Definiție din 14.2.",
        "5. Autonomia profesorului se discută în raport cu programa, metodologia și ______. [planificarea] — Explicație: Trei elemente din 14.3.1.",
        "6. Notele definitorii ale creativității sunt noutatea și ______. [valoarea] — Explicație: Capitolul 14.3.2.",
        "7. Măiestria pedagogică rezultă din experiență și pregătire ______. [continuă] — Explicație: Asociată talentului pedagogic.",
        "8. Autonomia subiecților se poate manifesta prin ______ unui joc bilateral. [arbitrarea] — Explicație: Sub supravegherea profesorului.",
        "9. Competența de specialitate include capacitatea de a lega teoria de ______. [practică] — Explicație: Capitolul 14.1."
      ],
      "quiz": [
        "1. Documentul care precizează drepturile și îndatoririle cadrelor didactice este: a) Orarul; b) Catalogul; c) Statutul cadrelor didactice; d) Planul — Răspuns: c. Explicație: Este componentă a Legii învățământului.",
        "2. În sociologie, statutul reprezintă: a) locul ocupat într-un sistem social; b) o probă; c) o notă; d) un orar — Răspuns: a. Explicație: Reflectă poziția socială a persoanei.",
        "3. Statusul poate fi: a) doar financiar; b) doar ereditar; c) temporar; d) prescris sau câștigat — Răspuns: d. Explicație: Reflectă structura organizațională.",
        "4. Empatia predictivă înseamnă: a) participarea la emoții; b) transpunerea în psihologia elevului; c) notarea; d) arbitrajul — Răspuns: b. Explicație: Permite îndeplinirea rolului elevului.",
        "5. Empatia emoțională se referă la: a) cronometrare; b) planificare; c) participarea la emoțiile și sentimentele elevilor; d) igienă — Răspuns: c. Explicație: Dimensiune afectivă.",
        "6. Notele definitorii ale creativității sunt: a) noutatea și valoarea; b) durata și pauza; c) forța și viteza; d) volumul — Răspuns: a. Explicație: Conform capitolului 14.3.2.",
        "7. Termenul de creativitate a fost introdus în limbaj cu sensul de capacitate de a genera noul de: a) Adamson; b) Morgan; c) Potolea; d) Allport — Răspuns: d. Explicație: Dispoziție generală a personalității.",
        "8. Competența psihopedagogică include: a) bugetul; b) evaluarea obiectivă pe criterii; c) curățenia; d) arbitrajul — Răspuns: b. Explicație: Punctul 4 al competenței psihopedagogice.",
        "9. La nivelul planului calendaristic, autonomia vizează: a) salariile; b) clădirea; c) selecția mijloacelor, succesiunea, dozarea, probele; d) vacanțele — Răspuns: c. Explicație: Include și forma descriptivă sau grafică.",
        "10. Autorul care clasifică rolurile după funcțiile asumate pe plan didactic este: a) D. Potolea; b) D'Hainaut; c) Jinga; d) Allport — Răspuns: a. Explicație: Potolea, 1989, p. 140.",
        "11. Competența psihosocială și managerială vizează: a) acuitatea vizuală; b) dicția; c) suplețea; d) organizarea elevilor și climatul grupului — Răspuns: d. Explicație: Include luarea deciziilor.",
        "12. Punctul de plecare într-un act de creație este: a) cronometrul; b) imaginația; c) catalogul; d) fluierul — Răspuns: b. Explicație: Strâns legată de inteligență.",
        "13. Măiestria pedagogică rezultă din: a) noroc; b) absențe; c) experiență și pregătire continuă; d) improvizație — Răspuns: c. Explicație: Asociată talentului pedagogic.",
        "14. Autonomia subiecților se poate manifesta prin: a) arbitrarea unui joc bilateral; b) modificarea programei; c) notare oficială; d) întocmirea bugetului — Răspuns: a. Explicație: Sub supravegherea profesorului."
      ],
      "mistakes": [
        {
          "question": "1. Documentul care precizează drepturile și îndatoririle cadrelor didactice este: a) Orarul; b) Catalogul; c) Statutul cadrelor didactice; d) Planul",
          "wrong_option": "b) Catalogul",
          "correct_option": "c) Statutul cadrelor didactice",
          "explanation": "Este componentă a Legii învățământului."
        },
        {
          "question": "2. În sociologie, statutul reprezintă: a) locul ocupat într-un sistem social; b) o probă; c) o notă; d) un orar",
          "wrong_option": "c) o notă",
          "correct_option": "a) locul ocupat într-un sistem social",
          "explanation": "Reflectă poziția socială a persoanei."
        },
        {
          "question": "3. Statusul poate fi: a) doar financiar; b) doar ereditar; c) temporar; d) prescris sau câștigat",
          "wrong_option": "b) doar ereditar",
          "correct_option": "d) prescris sau câștigat",
          "explanation": "Reflectă structura organizațională."
        },
        {
          "question": "4. Empatia predictivă înseamnă: a) participarea la emoții; b) transpunerea în psihologia elevului; c) notarea; d) arbitrajul",
          "wrong_option": "a) participarea la emoții",
          "correct_option": "b) transpunerea în psihologia elevului",
          "explanation": "Permite îndeplinirea rolului elevului."
        },
        {
          "question": "5. Empatia emoțională se referă la: a) cronometrare; b) planificare; c) participarea la emoțiile și sentimentele elevilor; d) igienă",
          "wrong_option": "b) planificare",
          "correct_option": "c) participarea la emoțiile și sentimentele elevilor",
          "explanation": "Dimensiune afectivă."
        },
        {
          "question": "6. Notele definitorii ale creativității sunt: a) noutatea și valoarea; b) durata și pauza; c) forța și viteza; d) volumul",
          "wrong_option": "c) forța și viteza",
          "correct_option": "a) noutatea și valoarea",
          "explanation": "Conform capitolului 14.3.2."
        },
        {
          "question": "7. Termenul de creativitate a fost introdus în limbaj cu sensul de capacitate de a genera noul de: a) Adamson; b) Morgan; c) Potolea; d) Allport",
          "wrong_option": "c) Potolea",
          "correct_option": "d) Allport",
          "explanation": "Dispoziție generală a personalității."
        },
        {
          "question": "8. Competența psihopedagogică include: a) bugetul; b) evaluarea obiectivă pe criterii; c) curățenia; d) arbitrajul",
          "wrong_option": "a) bugetul",
          "correct_option": "b) evaluarea obiectivă pe criterii",
          "explanation": "Punctul 4 al competenței psihopedagogice."
        },
        {
          "question": "9. La nivelul planului calendaristic, autonomia vizează: a) salariile; b) clădirea; c) selecția mijloacelor, succesiunea, dozarea, probele; d) vacanțele",
          "wrong_option": "a) salariile",
          "correct_option": "c) selecția mijloacelor, succesiunea, dozarea, probele",
          "explanation": "Include și forma descriptivă sau grafică."
        },
        {
          "question": "10. Autorul care clasifică rolurile după funcțiile asumate pe plan didactic este: a) D. Potolea; b) D'Hainaut; c) Jinga; d) Allport",
          "wrong_option": "b) D'Hainaut",
          "correct_option": "a) D. Potolea",
          "explanation": "Potolea, 1989, p. 140."
        },
        {
          "question": "11. Competența psihosocială și managerială vizează: a) acuitatea vizuală; b) dicția; c) suplețea; d) organizarea elevilor și climatul grupului",
          "wrong_option": "a) acuitatea vizuală",
          "correct_option": "d) organizarea elevilor și climatul grupului",
          "explanation": "Include luarea deciziilor."
        },
        {
          "question": "12. Punctul de plecare într-un act de creație este: a) cronometrul; b) imaginația; c) catalogul; d) fluierul",
          "wrong_option": "a) cronometrul",
          "correct_option": "b) imaginația",
          "explanation": "Strâns legată de inteligență."
        },
        {
          "question": "13. Măiestria pedagogică rezultă din: a) noroc; b) absențe; c) experiență și pregătire continuă; d) improvizație",
          "wrong_option": "a) noroc",
          "correct_option": "c) experiență și pregătire continuă",
          "explanation": "Asociată talentului pedagogic."
        },
        {
          "question": "14. Autonomia subiecților se poate manifesta prin: a) arbitrarea unui joc bilateral; b) modificarea programei; c) notare oficială; d) întocmirea bugetului",
          "wrong_option": "b) modificarea programei",
          "correct_option": "a) arbitrarea unui joc bilateral",
          "explanation": "Sub supravegherea profesorului."
        }
      ],
      "theoryBlocks": [
        {
          "type": "def",
          "runs": [
            {
              "text": "Statutul (D.E.X.) reprezintă poziția socială a unei persoane (prescrisă sau câștigată), iar cercetarea lui vizează poziția economică, situația politico-judiciară, caracterizarea profesională (Statutul cadrelor didactice), statutul cultural și profilul moral. Rolul reprezintă atribuția/sarcina îndeplinită pe baza competențelor (D'Hainaut, 1981; Potolea, 1989). Competența profesională cuprinde dimensiunile: de specialitate, psihopedagogică, psihosocială și managerială. Aptitudinea pedagogică se asociază cu empatia (predictivă și emoțională), autonomia profesională și creativitatea (noutatea și valoarea; Allport)."
            }
          ]
        },
        {
          "type": "h3",
          "text": "Repere esențiale: statut, rol, competențe, empatie și creativitate"
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "b": "Statut / status (D.E.X.):"
                },
                {
                  "text": " Act sau ansamblu de dispoziții oficiale; în sociologie: locul ocupat într-un sistem social / poziția socială."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Statutul cadrelor didactice:"
                },
                {
                  "text": " Document component al Legii învățământului care precizează drepturile și îndatoririle profesorilor."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Reperele cercetării statutului:"
                },
                {
                  "text": " Poziția economică, politico-judiciară, profesională, culturală și profilul moral."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Rolul profesorului:"
                },
                {
                  "text": " Atribuție/sarcină în cadrul unei acțiuni; D'Hainaut (1981) și Potolea (1989)."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Competența de specialitate:"
                },
                {
                  "text": " Cunoașterea componentelor, legarea teoriei de practică, adaptarea la noutăți."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Competența psihopedagogică:"
                },
                {
                  "text": " Cunoașterea elevilor, comunicare/motivare, proiectare, evaluare obiectivă, practicare independentă."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Competența psihosocială și managerială:"
                },
                {
                  "text": " Organizarea grupurilor, climat de colaborare, coordonare și decizie."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Empatia predictivă vs. emoțională:"
                },
                {
                  "text": " Predictivă: transpunere în psihologia elevului; emoțională: participare la emoțiile/sentimentele elevilor."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Autonomia profesorului:"
                },
                {
                  "text": " Programa de specialitate, metodologia, planificarea activității (tematic, calendaristic, lecție)."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Creativitatea (Allport):"
                },
                {
                  "text": " Capacitatea de a genera noul; note definitorii: noutatea și valoarea."
                }
              ]
            }
          ]
        },
        {
          "type": "p",
          "runs": [
            {
              "b": "Sursă: "
            },
            {
              "text": "capitole_14-20-v3.docx — Capitolul 14 (p. 76–80)."
            }
          ]
        }
      ]
    },
    {
      "code": "15",
      "title": "15. Lecția de educație fizică – aspecte teoretice",
      "theory": [
        "Lecția de educație fizică are durata de 50 de minute, caracter practic predominant, se desfășoară pe baza programei școlare și este structurată pe 8 verigi (dintre care IV, V, VI sunt tematice). Organizarea cuprinde metodele frontală, pe grupe și în circuit (Morgan & Adamson), conducerea clasei, motivarea și particularitățile pe niveluri/condiții (inclusiv sezon rece max. -10°C și spații improvizate)."
      ],
      "flashcards": [
        {
          "q": "Durata și baza lecției de EFS",
          "a": "50 min, stabilită pe baza programei școlare, obligatorie în planul de învățământ."
        },
        {
          "q": "Verigile tematice",
          "a": "IV (viteză/îndemânare), V (deprinderi/priceperi), VI (forță/rezistență)."
        },
        {
          "q": "Organizarea colectivului",
          "a": "Grupe simple, omogene, temporare; echipe; perechi."
        },
        {
          "q": "Metoda frontală",
          "a": "Execuție simultană; avantaj disciplină, dezavantaj dozare diferențiată."
        },
        {
          "q": "Grupele alternative",
          "a": "Exerciții diferite sau asemănătoare la stații diferite."
        },
        {
          "q": "Circuitul (Morgan & Adamson)",
          "a": "Scurte 4–5, medii 6–8, lungi 9–15 stații; lucru 20–30 s, pauză 15–25 s."
        },
        {
          "q": "Plasamentul profesorului",
          "a": "Pe latura cea mai mare a formației de lucru; vizibilitate și supraveghere."
        },
        {
          "q": "Aer liber pe timp friguros",
          "a": "Max. -10°C, vânt până la 5 m/s, umiditate 35–65%, fără precipitații puternice."
        },
        {
          "q": "Spații improvizate",
          "a": "Evitarea vitezei de deplasare și a rezistenței aerobe; atenție la igienă."
        }
      ],
      "cloze": [
        "1. Verigile IV, V și VI se numesc verigi ______. [tematice] — Explicație: Vizează temele lecției.",
        "2. Circuitul a fost creat de englezii Morgan și ______. [Adamson] — Explicație: Dezvoltarea forței/rezistenței.",
        "3. Grupele constituite pe baza testării elevilor se numesc ______. [omogene] — Explicație: Strategii diferențiate.",
        "4. În aer liber pe timp friguros, viteza vântului să fie până la ______ m/s. [5] — Explicație: Condiție climaterică.",
        "5. Plasamentul profesorului la demonstrație se face pe latura cea mai ______. [mare] — Explicație: Vizibilitate optimă.",
        "6. Veriga 8 cuprinde aprecieri și ______. [recomandări] — Explicație: Pentru lecția următoare și timpul liber.",
        "7. Durata standard a lecției de educație fizică este de ______ minute. [50] — Explicație: Conform orarului școlar.",
        "8. La veriga 7, obiectivul principal este ______ musculară. [relaxarea] — Explicație: Revenirea organismului după efort."
      ],
      "quiz": [
        "1. Câte verigi are structura actuală a lecției de EFS? a) 5; b) 6; c) 8; d) 10 — Răspuns: c. Explicație: De la organizarea colectivului până la aprecieri și recomandări.",
        "2. Verigile tematice sunt: a) 1, 2, 3; b) 4, 5, 6; c) 2, 7, 8; d) 1, 7, 8 — Răspuns: b. Explicație: Calități motrice și deprinderi/priceperi motrice.",
        "3. Durata verigii 7 (Revenirea organismului după efort) este: a) 1–2 min; b) 3–4 min; c) 10–15 min; d) 20 min — Răspuns: b. Explicație: Scăderea indicilor funcționali și relaxare.",
        "4. Un circuit mediu cuprinde: a) 4–5 stații; b) 6–8 stații; c) 9–15 stații; d) 20 stații — Răspuns: b. Explicație: Scurte 4–5, lungi 9–15.",
        "5. Temperatura limită pentru lecția în aer liber în sezon rece este: a) -25°C; b) +5°C; c) 0°C; d) -10°C — Răspuns: d. Explicație: Cu vânt până la 5 m/s și umiditate 35–65%.",
        "6. Metoda frontală are dezavantajul: a) dozare diferențiată dificilă; b) pauze lungi; c) lipsa comenzilor; d) lipsa disciplinei — Răspuns: a. Explicație: Toți execută simultan același exercițiu.",
        "7. Observația verbală în situații de indisciplină se face: a) țipat în fața clasei; b) ignorând; c) calm și discret; d) prin amenințări — Răspuns: c. Explicație: Evită efectul de bravură.",
        "8. În spații improvizate din interior se abordează mai puțin: a) postura; b) atenția; c) respirația; d) viteza de deplasare și rezistența aerobă — Răspuns: d. Explicație: Spațiu limitat.",
        "9. La clasa I, organizarea colectivului poate ajunge la: a) 1 min; b) 8–10 min; c) 25 min; d) 30 min — Răspuns: b. Explicație: La început de an/semestru.",
        "10. Grupele alternative se desfășoară: a) la stații diferite; b) individual; c) fără pauză; d) la aceeași stație — Răspuns: a. Explicație: Exerciții diferite sau asemănătoare.",
        "11. Frecvența cardiacă orientativă în veriga 2 este: a) 90; b) 180–200; c) 120–140 bătăi/min; d) 60–70 — Răspuns: c. Explicație: Pregătirea organismului pentru efort.",
        "12. Durata verigii 3 (Influențarea selectivă) este: a) 20 min; b) 1–2 min; c) 3 min; d) 8–10 min — Răspuns: d. Explicație: Complexe de dezvoltare fizică.",
        "13. Lecțiile desfășurate la sfârșitul semestrului se numesc: a) bilanț; b) curente; c) organizare; d) introductive — Răspuns: a. Explicație: Pot fi și demonstrative/deschise."
      ],
      "mistakes": [
        {
          "question": "1. Câte verigi are structura actuală a lecției de EFS? a) 5; b) 6; c) 8; d) 10",
          "wrong_option": "a) 5",
          "correct_option": "c) 8",
          "explanation": "De la organizarea colectivului până la aprecieri și recomandări."
        },
        {
          "question": "2. Verigile tematice sunt: a) 1, 2, 3; b) 4, 5, 6; c) 2, 7, 8; d) 1, 7, 8",
          "wrong_option": "a) 1, 2, 3",
          "correct_option": "b) 4, 5, 6",
          "explanation": "Calități motrice și deprinderi/priceperi motrice."
        },
        {
          "question": "3. Durata verigii 7 (Revenirea organismului după efort) este: a) 1–2 min; b) 3–4 min; c) 10–15 min; d) 20 min",
          "wrong_option": "a) 1–2 min",
          "correct_option": "b) 3–4 min",
          "explanation": "Scăderea indicilor funcționali și relaxare."
        },
        {
          "question": "4. Un circuit mediu cuprinde: a) 4–5 stații; b) 6–8 stații; c) 9–15 stații; d) 20 stații",
          "wrong_option": "a) 4–5 stații",
          "correct_option": "b) 6–8 stații",
          "explanation": "Scurte 4–5, lungi 9–15."
        },
        {
          "question": "5. Temperatura limită pentru lecția în aer liber în sezon rece este: a) -25°C; b) +5°C; c) 0°C; d) -10°C",
          "wrong_option": "c) 0°C",
          "correct_option": "d) -10°C",
          "explanation": "Cu vânt până la 5 m/s și umiditate 35–65%."
        },
        {
          "question": "6. Metoda frontală are dezavantajul: a) dozare diferențiată dificilă; b) pauze lungi; c) lipsa comenzilor; d) lipsa disciplinei",
          "wrong_option": "d) lipsa disciplinei",
          "correct_option": "a) dozare diferențiată dificilă",
          "explanation": "Toți execută simultan același exercițiu."
        },
        {
          "question": "7. Observația verbală în situații de indisciplină se face: a) țipat în fața clasei; b) ignorând; c) calm și discret; d) prin amenințări",
          "wrong_option": "a) țipat în fața clasei",
          "correct_option": "c) calm și discret",
          "explanation": "Evită efectul de bravură."
        },
        {
          "question": "8. În spații improvizate din interior se abordează mai puțin: a) postura; b) atenția; c) respirația; d) viteza de deplasare și rezistența aerobă",
          "wrong_option": "a) postura",
          "correct_option": "d) viteza de deplasare și rezistența aerobă",
          "explanation": "Spațiu limitat."
        },
        {
          "question": "9. La clasa I, organizarea colectivului poate ajunge la: a) 1 min; b) 8–10 min; c) 25 min; d) 30 min",
          "wrong_option": "a) 1 min",
          "correct_option": "b) 8–10 min",
          "explanation": "La început de an/semestru."
        },
        {
          "question": "10. Grupele alternative se desfășoară: a) la stații diferite; b) individual; c) fără pauză; d) la aceeași stație",
          "wrong_option": "d) la aceeași stație",
          "correct_option": "a) la stații diferite",
          "explanation": "Exerciții diferite sau asemănătoare."
        },
        {
          "question": "11. Frecvența cardiacă orientativă în veriga 2 este: a) 90; b) 180–200; c) 120–140 bătăi/min; d) 60–70",
          "wrong_option": "d) 60–70",
          "correct_option": "c) 120–140 bătăi/min",
          "explanation": "Pregătirea organismului pentru efort."
        },
        {
          "question": "12. Durata verigii 3 (Influențarea selectivă) este: a) 20 min; b) 1–2 min; c) 3 min; d) 8–10 min",
          "wrong_option": "b) 1–2 min",
          "correct_option": "d) 8–10 min",
          "explanation": "Complexe de dezvoltare fizică."
        },
        {
          "question": "13. Lecțiile desfășurate la sfârșitul semestrului se numesc: a) bilanț; b) curente; c) organizare; d) introductive",
          "wrong_option": "c) organizare",
          "correct_option": "a) bilanț",
          "explanation": "Pot fi și demonstrative/deschise."
        }
      ],
      "theoryBlocks": [
        {
          "type": "def",
          "runs": [
            {
              "text": "Lecția de educație fizică are durata de 50 de minute, caracter practic predominant, se desfășoară pe baza programei școlare și este structurată pe 8 verigi (dintre care IV, V, VI sunt tematice). Organizarea cuprinde metodele frontală, pe grupe și în circuit (Morgan & Adamson), conducerea clasei, motivarea și particularitățile pe niveluri/condiții (inclusiv sezon rece max. -10°C și spații improvizate)."
            }
          ]
        },
        {
          "type": "h3",
          "text": "Repere esențiale: structură, organizare, conducere și condiții speciale"
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "b": "Durata și baza lecției de EFS:"
                },
                {
                  "text": " 50 min, stabilită pe baza programei școlare, obligatorie în planul de învățământ."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Verigile tematice:"
                },
                {
                  "text": " IV (viteză/îndemânare), V (deprinderi/priceperi), VI (forță/rezistență)."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Organizarea colectivului:"
                },
                {
                  "text": " Grupe simple, omogene, temporare; echipe; perechi."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Metoda frontală:"
                },
                {
                  "text": " Execuție simultană; avantaj disciplină, dezavantaj dozare diferențiată."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Grupele alternative:"
                },
                {
                  "text": " Exerciții diferite sau asemănătoare la stații diferite."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Circuitul (Morgan & Adamson):"
                },
                {
                  "text": " Scurte 4–5, medii 6–8, lungi 9–15 stații; lucru 20–30 s, pauză 15–25 s."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Plasamentul profesorului:"
                },
                {
                  "text": " Pe latura cea mai mare a formației de lucru; vizibilitate și supraveghere."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Aer liber pe timp friguros:"
                },
                {
                  "text": " Max. -10°C, vânt până la 5 m/s, umiditate 35–65%, fără precipitații puternice."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Spații improvizate:"
                },
                {
                  "text": " Evitarea vitezei de deplasare și a rezistenței aerobe; atenție la igienă."
                }
              ]
            }
          ]
        },
        {
          "type": "p",
          "runs": [
            {
              "b": "Sursă: "
            },
            {
              "text": "capitole_14-20-v3.docx — Capitolul 15 (p. 80–94)."
            }
          ]
        }
      ]
    },
    {
      "code": "16",
      "title": "16. Principiile didactice (de instruire)",
      "theory": [
        "Principiile didactice concentrează normele de realizare eficientă a instruirii: intuiției, participării active și conștiente, accesibilității, sistematizării și continuității, însușirii temeinice (durabile) și legării instruirii de cerințele activității practice (modelării)."
      ],
      "flashcards": [
        {
          "q": "Principiul intuiției",
          "a": "Primul sistem de semnalizare; demonstrație, materiale, observație dirijată."
        },
        {
          "q": "Participarea activă și conștientă",
          "a": "Înțelegere, memorare, motivație, atitudine responsabilă, autoapreciere."
        },
        {
          "q": "Regula simplu -> complex",
          "a": "Criteriul îndemânării necesare (ex. baschet: aruncare de pe loc, apoi din deplasare)."
        },
        {
          "q": "Regula ușor -> greu",
          "a": "Eșalonarea pe baza solicitării forței (ex. înălțimea obstacolelor)."
        },
        {
          "q": "Regula cunoscut -> necunoscut",
          "a": "Sprijinirea noilor achiziții pe experiența anterioară."
        },
        {
          "q": "Sistematizarea și continuitatea",
          "a": "Baza planificării; absențele produc rupturi greu de recuperat."
        },
        {
          "q": "Însușirea temeinică",
          "a": "Număr suficient de repetări; evitarea volumului prea mare într-un timp scurt."
        },
        {
          "q": "Principiul modelării",
          "a": "Transfer în practica vieții și competiții; capacitatea de generalizare."
        }
      ],
      "cloze": [
        "1. Principiul ______ se bazează pe primul sistem de semnalizare. [intuiției] — Explicație: Simțuri și analizatori.",
        "2. Regula trecerii de la ______ la necunoscut sprijină noul pe achiziții anterioare. [cunoscut] — Explicație: Capitolul 16.3.",
        "3. Principiul legării instruirii de cerințele practice se numește și principiul ______. [modelării] — Explicație: Capitolul 16.6.",
        "4. Participarea conștientă presupune înțelegerea și ______ actelor motrice. [memorarea] — Explicație: Capitolul 16.2.",
        "5. Accesibilitatea cere diferențierea ______ randamentului. [evaluării] — Explicație: Capitolul 16.3.",
        "6. Însușirea durabilă cere un număr ______ de repetări. [suficient] — Explicație: Capitolul 16.5.",
        "7. Sistematizarea presupune gruparea, ordonarea și ______ materiei. [programarea] — Explicație: Capitolul 16.4."
      ],
      "quiz": [
        "1. Regula bazată pe criteriul îndemânării necesare este: a) cunoscut la necunoscut; b) simplu la complex; c) ușor la greu; d) niciuna — Răspuns: b. Explicație: Capitolul 16.3.",
        "2. Principiul cu cea mai mare importanță pentru planificare este: a) modelarea; b) notarea; c) intuiția; d) sistematizarea și continuitatea — Răspuns: d. Explicație: Capitolul 16.4.",
        "3. Însușirea temeinică se mai numește: a) însușirii durabile; b) intuiției; c) excluderii; d) improvizației — Răspuns: a. Explicație: Capitolul 16.5.",
        "4. La deficiențe vizuale, în intuiție se solicită preponderent analizatorul: a) vestibular; b) gustativ; c) tactil; d) olfactiv — Răspuns: c. Explicație: Compensează lipsa vederii.",
        "5. Principiul modelării vizează: a) instruirea în sine; b) transferul în practica vieții; c) absența jocurilor; d) teorie pură — Răspuns: b. Explicație: Capitolul 16.6.",
        "6. Autoaprecierea obiectivă este susținută de: a) arbitraj; b) absențe; c) pauze; d) participarea conștientă — Răspuns: d. Explicație: Capitolul 16.2.",
        "7. Creșterea treptată a înălțimii obstacolelor ilustrează: a) ușor la greu; b) formală; c) simplu la complex; d) cunoscut la necunoscut — Răspuns: a. Explicație: Previne suprasolicitarea.",
        "8. Accesibilitatea impune adaptarea la: a) orar; b) buget; c) vârstă, sex, nivel; d) culoare — Răspuns: c. Explicație: Capitolul 16.3.",
        "9. Observarea execuției altor subiecți trebuie să fie: a) întâmplătoare; b) interzisă; c) cronometrată; d) dirijată — Răspuns: d. Explicație: Tematică stabilită de conducător.",
        "10. Absențele repetate afectează direct: a) talia; b) continuitatea; c) grupa sanguină; d) acuitatea — Răspuns: b. Explicație: Capitolul 16.4.",
        "11. Verificarea ritmică prin probe de control susține: a) însușirea temeinică; b) izolarea; c) improvizația; d) absenteismul — Răspuns: a. Explicație: Capitolul 16.5.",
        "12. Regulatorii metodici (îngreuiere/ușurare) sunt acțiuni ale principiului: a) notării; b) evidenței; c) accesibilității; d) igienei — Răspuns: c. Explicație: Capitolul 16.3."
      ],
      "mistakes": [
        {
          "question": "1. Regula bazată pe criteriul îndemânării necesare este: a) cunoscut la necunoscut; b) simplu la complex; c) ușor la greu; d) niciuna",
          "wrong_option": "c) ușor la greu",
          "correct_option": "b) simplu la complex",
          "explanation": "Capitolul 16.3."
        },
        {
          "question": "2. Principiul cu cea mai mare importanță pentru planificare este: a) modelarea; b) notarea; c) intuiția; d) sistematizarea și continuitatea",
          "wrong_option": "c) intuiția",
          "correct_option": "d) sistematizarea și continuitatea",
          "explanation": "Capitolul 16.4."
        },
        {
          "question": "3. Însușirea temeinică se mai numește: a) însușirii durabile; b) intuiției; c) excluderii; d) improvizației",
          "wrong_option": "b) intuiției",
          "correct_option": "a) însușirii durabile",
          "explanation": "Capitolul 16.5."
        },
        {
          "question": "4. La deficiențe vizuale, în intuiție se solicită preponderent analizatorul: a) vestibular; b) gustativ; c) tactil; d) olfactiv",
          "wrong_option": "d) olfactiv",
          "correct_option": "c) tactil",
          "explanation": "Compensează lipsa vederii."
        },
        {
          "question": "5. Principiul modelării vizează: a) instruirea în sine; b) transferul în practica vieții; c) absența jocurilor; d) teorie pură",
          "wrong_option": "a) instruirea în sine",
          "correct_option": "b) transferul în practica vieții",
          "explanation": "Capitolul 16.6."
        },
        {
          "question": "6. Autoaprecierea obiectivă este susținută de: a) arbitraj; b) absențe; c) pauze; d) participarea conștientă",
          "wrong_option": "c) pauze",
          "correct_option": "d) participarea conștientă",
          "explanation": "Capitolul 16.2."
        },
        {
          "question": "7. Creșterea treptată a înălțimii obstacolelor ilustrează: a) ușor la greu; b) formală; c) simplu la complex; d) cunoscut la necunoscut",
          "wrong_option": "d) cunoscut la necunoscut",
          "correct_option": "a) ușor la greu",
          "explanation": "Previne suprasolicitarea."
        },
        {
          "question": "8. Accesibilitatea impune adaptarea la: a) orar; b) buget; c) vârstă, sex, nivel; d) culoare",
          "wrong_option": "b) buget",
          "correct_option": "c) vârstă, sex, nivel",
          "explanation": "Capitolul 16.3."
        },
        {
          "question": "9. Observarea execuției altor subiecți trebuie să fie: a) întâmplătoare; b) interzisă; c) cronometrată; d) dirijată",
          "wrong_option": "a) întâmplătoare",
          "correct_option": "d) dirijată",
          "explanation": "Tematică stabilită de conducător."
        },
        {
          "question": "10. Absențele repetate afectează direct: a) talia; b) continuitatea; c) grupa sanguină; d) acuitatea",
          "wrong_option": "a) talia",
          "correct_option": "b) continuitatea",
          "explanation": "Capitolul 16.4."
        },
        {
          "question": "11. Verificarea ritmică prin probe de control susține: a) însușirea temeinică; b) izolarea; c) improvizația; d) absenteismul",
          "wrong_option": "c) improvizația",
          "correct_option": "a) însușirea temeinică",
          "explanation": "Capitolul 16.5."
        },
        {
          "question": "12. Regulatorii metodici (îngreuiere/ușurare) sunt acțiuni ale principiului: a) notării; b) evidenței; c) accesibilității; d) igienei",
          "wrong_option": "b) evidenței",
          "correct_option": "c) accesibilității",
          "explanation": "Capitolul 16.3."
        }
      ],
      "theoryBlocks": [
        {
          "type": "def",
          "runs": [
            {
              "text": "Principiile didactice concentrează normele de realizare eficientă a instruirii: intuiției, participării active și conștiente, accesibilității, sistematizării și continuității, însușirii temeinice (durabile) și legării instruirii de cerințele activității practice (modelării)."
            }
          ]
        },
        {
          "type": "h3",
          "text": "Repere esențiale: cele 6 principii didactice și regulile accesibilității"
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "b": "Principiul intuiției:"
                },
                {
                  "text": " Primul sistem de semnalizare; demonstrație, materiale, observație dirijată."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Participarea activă și conștientă:"
                },
                {
                  "text": " Înțelegere, memorare, motivație, atitudine responsabilă, autoapreciere."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Regula simplu -> complex:"
                },
                {
                  "text": " Criteriul îndemânării necesare (ex. baschet: aruncare de pe loc, apoi din deplasare)."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Regula ușor -> greu:"
                },
                {
                  "text": " Eșalonarea pe baza solicitării forței (ex. înălțimea obstacolelor)."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Regula cunoscut -> necunoscut:"
                },
                {
                  "text": " Sprijinirea noilor achiziții pe experiența anterioară."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Sistematizarea și continuitatea:"
                },
                {
                  "text": " Baza planificării; absențele produc rupturi greu de recuperat."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Însușirea temeinică:"
                },
                {
                  "text": " Număr suficient de repetări; evitarea volumului prea mare într-un timp scurt."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Principiul modelării:"
                },
                {
                  "text": " Transfer în practica vieții și competiții; capacitatea de generalizare."
                }
              ]
            }
          ]
        },
        {
          "type": "p",
          "runs": [
            {
              "b": "Sursă: "
            },
            {
              "text": "capitole_14-20-v3.docx — Capitolul 16 (p. 94–96)."
            }
          ]
        }
      ]
    },
    {
      "code": "17",
      "title": "17. Metodele de învățământ",
      "theory": [
        "Metodele de învățământ cuprind metode verbale, intuitive și practice (exersarea grupată/separată, variabilă/constantă, globală/analitică, mentală; procedee pentru forță, rezistență, viteză, îndemânare, dezvoltare fizică și practicare independentă)."
      ],
      "flashcards": [
        {
          "q": "Etimologia metodei",
          "a": "Metha (spre) + odos (cale, drum)."
        },
        {
          "q": "Metode verbale",
          "a": "Expunerea verbală (povestire, explicație, prelegere), conversația, brainstorming."
        },
        {
          "q": "Metode intuitive",
          "a": "Demonstrația (nemijlocită/mijlocită), materiale iconografice, observarea dirijată."
        },
        {
          "q": "Exersarea grupată vs. separată",
          "a": "Grupată = repetări succesive; separată (randomizată) = memorare mai bună."
        },
        {
          "q": "Exersarea variabilă vs. constantă",
          "a": "Variabilă = variații spațio-temporale; constantă = o singură dimensiune."
        },
        {
          "q": "Power-Training",
          "a": "Forța explozivă: haltere, minge medicinală, exerciții acrobatice."
        },
        {
          "q": "Refuz (forță)",
          "a": "35–40% începători; 55–60% avansați; eficiență la ultimele execuții."
        },
        {
          "q": "Exersarea mentală",
          "a": "Vizualizare; reduce stresul și pregătește musculatura."
        }
      ],
      "cloze": [
        "1. Etimologia metodei provine din grecescul metha și ______. [odos] — Explicație: Cale, drum.",
        "2. Exersarea ______ fragmentează mecanismul tehnic în elemente constitutive. [analitică] — Explicație: Complementară celei globale.",
        "3. Procedeul ______ se folosește pentru masa musculară, după 14–15 ani. [izometriei] — Explicație: Contracție statică.",
        "4. Exersarea ______ presupune vizualizarea secvențelor de mișcare. [mentală] — Explicație: Pregătire cognitivă.",
        "5. Eforturile ______ modifică intensitatea doar în sens de creștere. [progresive] — Explicație: Procedeu pentru rezistență.",
        "6. Exersarea pentru capacitatea de organizare folosește preponderent exersarea ______. [frontală] — Explicație: Front și formații.",
        "7. Demonstrația ______ se realizează cu ajutorul unui elev bine pregătit. [mijlocită] — Explicație: Capitolul 17.1.2."
      ],
      "quiz": [
        "1. Povestirea se folosește cu precădere în: a) arbitraj; b) seniori; c) facultate; d) preșcolar și primar — Răspuns: d. Explicație: Plastică și accesibilă.",
        "2. Exersarea separată (randomizată) are avantajul: a) izolării; b) memorării mai bune; c) oboselii; d) lipsei atenției — Răspuns: b. Explicație: Capitolul 17.1.3.",
        "3. Power-Training vizează: a) suplețea; b) rezistența aerobă; c) forța explozivă; d) echilibrul — Răspuns: c. Explicație: Capitolul 17.1.3.II.",
        "4. Exersarea mentală aparține metodelor: a) practice; b) medicale; c) igienice; d) contabile — Răspuns: a. Explicație: Vizualizarea execuției.",
        "5. Demonstrația mijlocită este realizată de: a) o planșă; b) un video; c) un arbitru; d) un elev — Răspuns: d. Explicație: Care stăpânește bine tehnica.",
        "6. Eforturile uniforme la rezistență au: a) pauze lungi; b) intensitate constantă și volum crescător; c) refuz; d) izometrie — Răspuns: b. Explicație: Capitolul 17.1.3.II.",
        "7. Refuzul la începători folosește încărcături de: a) 80–90%; b) 10%; c) 35–40%; d) 100% — Răspuns: c. Explicație: Avansați: 55–60%.",
        "8. Complexul de influențare selectivă are de regulă: a) 6–8 exerciții; b) 1–2; c) 0; d) 20 — Răspuns: a. Explicație: Capitolul 17.1.3.III.",
        "9. Prelegerea se recomandă în: a) grădiniță; b) clase terminale și învățământ superior; c) clasa I; d) pauze — Răspuns: b. Explicație: Argumentare riguroasă.",
        "10. Exersarea pentru independență se valorifică în: a) examen; b) catalog; c) apel; d) timpul liber — Răspuns: d. Explicație: Capitolul 17.1.3.VI.",
        "11. Exersarea globală este potrivită pentru: a) pauză; b) structuri complexe; c) deprinderi simple; d) izometrie — Răspuns: c. Explicație: Se combină cu cea analitică.",
        "12. Exersarea cu intervale la rezistență folosește: a) pauze incomplete; b) somn; c) fără efort; d) pauze de 24 h — Răspuns: a. Explicație: Stimulează adaptarea."
      ],
      "mistakes": [
        {
          "question": "1. Povestirea se folosește cu precădere în: a) arbitraj; b) seniori; c) facultate; d) preșcolar și primar",
          "wrong_option": "c) facultate",
          "correct_option": "d) preșcolar și primar",
          "explanation": "Plastică și accesibilă."
        },
        {
          "question": "2. Exersarea separată (randomizată) are avantajul: a) izolării; b) memorării mai bune; c) oboselii; d) lipsei atenției",
          "wrong_option": "d) lipsei atenției",
          "correct_option": "b) memorării mai bune",
          "explanation": "Capitolul 17.1.3."
        },
        {
          "question": "3. Power-Training vizează: a) suplețea; b) rezistența aerobă; c) forța explozivă; d) echilibrul",
          "wrong_option": "b) rezistența aerobă",
          "correct_option": "c) forța explozivă",
          "explanation": "Capitolul 17.1.3.II."
        },
        {
          "question": "4. Exersarea mentală aparține metodelor: a) practice; b) medicale; c) igienice; d) contabile",
          "wrong_option": "b) medicale",
          "correct_option": "a) practice",
          "explanation": "Vizualizarea execuției."
        },
        {
          "question": "5. Demonstrația mijlocită este realizată de: a) o planșă; b) un video; c) un arbitru; d) un elev",
          "wrong_option": "a) o planșă",
          "correct_option": "d) un elev",
          "explanation": "Care stăpânește bine tehnica."
        },
        {
          "question": "6. Eforturile uniforme la rezistență au: a) pauze lungi; b) intensitate constantă și volum crescător; c) refuz; d) izometrie",
          "wrong_option": "a) pauze lungi",
          "correct_option": "b) intensitate constantă și volum crescător",
          "explanation": "Capitolul 17.1.3.II."
        },
        {
          "question": "7. Refuzul la începători folosește încărcături de: a) 80–90%; b) 10%; c) 35–40%; d) 100%",
          "wrong_option": "a) 80–90%",
          "correct_option": "c) 35–40%",
          "explanation": "Avansați: 55–60%."
        },
        {
          "question": "8. Complexul de influențare selectivă are de regulă: a) 6–8 exerciții; b) 1–2; c) 0; d) 20",
          "wrong_option": "b) 1–2",
          "correct_option": "a) 6–8 exerciții",
          "explanation": "Capitolul 17.1.3.III."
        },
        {
          "question": "9. Prelegerea se recomandă în: a) grădiniță; b) clase terminale și învățământ superior; c) clasa I; d) pauze",
          "wrong_option": "a) grădiniță",
          "correct_option": "b) clase terminale și învățământ superior",
          "explanation": "Argumentare riguroasă."
        },
        {
          "question": "10. Exersarea pentru independență se valorifică în: a) examen; b) catalog; c) apel; d) timpul liber",
          "wrong_option": "b) catalog",
          "correct_option": "d) timpul liber",
          "explanation": "Capitolul 17.1.3.VI."
        },
        {
          "question": "11. Exersarea globală este potrivită pentru: a) pauză; b) structuri complexe; c) deprinderi simple; d) izometrie",
          "wrong_option": "b) structuri complexe",
          "correct_option": "c) deprinderi simple",
          "explanation": "Se combină cu cea analitică."
        },
        {
          "question": "12. Exersarea cu intervale la rezistență folosește: a) pauze incomplete; b) somn; c) fără efort; d) pauze de 24 h",
          "wrong_option": "d) pauze de 24 h",
          "correct_option": "a) pauze incomplete",
          "explanation": "Stimulează adaptarea."
        }
      ],
      "theoryBlocks": [
        {
          "type": "def",
          "runs": [
            {
              "text": "Metodele de învățământ cuprind metode verbale, intuitive și practice (exersarea grupată/separată, variabilă/constantă, globală/analitică, mentală; procedee pentru forță, rezistență, viteză, îndemânare, dezvoltare fizică și practicare independentă)."
            }
          ]
        },
        {
          "type": "h3",
          "text": "Repere esențiale: metode verbale, intuitive și practice"
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "b": "Etimologia metodei:"
                },
                {
                  "text": " Metha (spre) + odos (cale, drum)."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Metode verbale:"
                },
                {
                  "text": " Expunerea verbală (povestire, explicație, prelegere), conversația, brainstorming."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Metode intuitive:"
                },
                {
                  "text": " Demonstrația (nemijlocită/mijlocită), materiale iconografice, observarea dirijată."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Exersarea grupată vs. separată:"
                },
                {
                  "text": " Grupată = repetări succesive; separată (randomizată) = memorare mai bună."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Exersarea variabilă vs. constantă:"
                },
                {
                  "text": " Variabilă = variații spațio-temporale; constantă = o singură dimensiune."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Power-Training:"
                },
                {
                  "text": " Forța explozivă: haltere, minge medicinală, exerciții acrobatice."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Refuz (forță):"
                },
                {
                  "text": " 35–40% începători; 55–60% avansați; eficiență la ultimele execuții."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Exersarea mentală:"
                },
                {
                  "text": " Vizualizare; reduce stresul și pregătește musculatura."
                }
              ]
            }
          ]
        },
        {
          "type": "p",
          "runs": [
            {
              "b": "Sursă: "
            },
            {
              "text": "capitole_14-20-v3.docx — Capitolul 17 (p. 96–101)."
            }
          ]
        }
      ]
    },
    {
      "code": "18",
      "title": "18. Proiectarea activității didactice la disciplina educație fizică",
      "theory": [
        "Proiectarea didactică anticipează demersurile instructiv-educative prin planul tematic anual (neobligatoriu), planul calendaristic semestrial (obligatoriu) și planul de lecție (obligatoriu până la definitivat), urmând algoritmul lui Jinga.",
        "PROIECTAREA UNITĂȚII DE ÎNVĂȚARE (MODEL*) — p. 108",
        "- În rubrica resurse se trece timpul alocat fiecarei lectii (10min) si materialele utilizate ( groapa cu nisip)",
        "- La ultima rubrica se va nota Tipul de evaluare (exemplu: predictivă / observare sistematică; formativă / observare sistematică; sumativă / evaluare cu notare)",
        "Unitatea de învățământ: .........................  Anul școlar: 2011-2012  Cadrul didactic: .........................",
        "CLASA a VIII-a — UNITATEA DE ÎNVĂȚARE: - Săritura în lungime cu elan, cu 1 ½ pași"
      ],
      "flashcards": [
        {
          "q": "Documente de planificare",
          "a": "Calendaristic = obligatoriu; plan lecție = până la definitivat; tematic = neobligatoriu."
        },
        {
          "q": "Algoritmul Jinga",
          "a": "Ce voi face? Cu ce? Cum? Cum voi ști dacă s-a realizat?"
        },
        {
          "q": "Teme într-o lecție",
          "a": "1–3 teme (2 teme cel mai frecvent); >3 la lecții demonstrative."
        },
        {
          "q": "Timp verigi tematice",
          "a": "Tema secundară 10–15 min; tema principală 20–25 min."
        },
        {
          "q": "Cicluri tematice",
          "a": "Jocuri sportive 60–80%; acrobatică 10–14; atletism 5–8; sărituri 6–8."
        },
        {
          "q": "Alte consemnări",
          "a": "Se completează după lecție: abateri și cauze."
        },
        {
          "q": "Obiective operaționale",
          "a": "Formulate prin verbe de acțiune; menținute maximum 2 lecții succesive."
        }
      ],
      "cloze": [
        "1. Planul ______ semestrial este document obligatoriu. [calendaristic] — Explicație: Capitolul 18.1.",
        "2. Etapa a III-a a proiectării se numește ______ didactic. [scenariul] — Explicație: Strategii, metode, mijloace.",
        "3. Ciclul de gimnastică acrobatică are orientativ ______ lecții. [10–14] — Explicație: Capitolul 18.1.2.",
        "4. Obiectivele informative vizează ce trebuie să ______ elevii. [știe] — Explicație: Alături de cele formative.",
        "5. La deplasări, dozarea poate folosi repere de lungime, lățime sau ______. [diagonale] — Explicație: Capitolul 18.1.5.",
        "6. La început de ciclu se efectuează testări ______. [inițiale] — Explicație: Predictive.",
        "7. Planul tematic anual nu este document ______. [obligatoriu] — Explicație: Capitolul 18.1."
      ],
      "quiz": [
        "1. Documentul obligatoriu pe tot parcursul profesiei este: a) fișa de concurs; b) planul calendaristic semestrial; c) PV; d) planul tematic anual — Răspuns: b. Explicație: Capitolul 18.1.",
        "2. Planul de lecție este obligatoriu până la: a) pensionare; b) vacanță; c) definitivat; d) gradul I — Răspuns: c. Explicație: Capitolul 18.1.",
        "3. Jocurile sportive reprezintă: a) 10%; b) 100%; c) 5%; d) 60–80% din lecții — Răspuns: d. Explicație: Capitolul 18.1.2.",
        "4. Tema principală are alocată de regulă: a) 20–25 min; b) 5 min; c) 45 min; d) 2 min — Răspuns: a. Explicație: Capitolul 18.1.2.",
        "5. Rubrica „Alte consemnări” se completează: a) la inspecție; b) înainte de apel; c) după lecție; d) în catalog — Răspuns: c. Explicație: Capitolul 18.1.5.",
        "6. Obiectivele operaționale se formulează prin: a) absențe; b) verbe de acțiune; c) cifre; d) note — Răspuns: b. Explicație: Comportament observabil.",
        "7. Planul tematic anual se elaborează în formă: a) tabelară simplă; b) narativă; c) orală; d) grafică — Răspuns: d. Explicație: Săptămâni pe orizontală, unități pe verticală.",
        "8. Resursa cea mai obiectivă în etapa a II-a este: a) condițiile concrete; b) talentul; c) motivația; d) intuiția — Răspuns: a. Explicație: Timp, spațiu, aparatură.",
        "9. Vacanțele nu trebuie să întrerupă ciclurile, cu excepția: a) igienei; b) apelului; c) mersului; d) gimnasticii și jocurilor sportive — Răspuns: d. Explicație: Capitolul 18.1.2.F.",
        "10. Același obiectiv operațional se menține maximum: a) un an; b) zece; c) două lecții succesive; d) niciodată — Răspuns: c. Explicație: Capitolul 18.1.5.",
        "11. Tema secundară are alocată de regulă: a) 1 min; b) 10–15 min; c) 45 min; d) 30 min — Răspuns: b. Explicație: Capitolul 18.1.2.",
        "12. Ciclul de atletism cuprinde orientativ: a) 5–8 lecții; b) 1–2; c) 50; d) 25–30 — Răspuns: a. Explicație: Capitolul 18.1.2."
      ],
      "mistakes": [
        {
          "question": "1. Documentul obligatoriu pe tot parcursul profesiei este: a) fișa de concurs; b) planul calendaristic semestrial; c) PV; d) planul tematic anual",
          "wrong_option": "d) planul tematic anual",
          "correct_option": "b) planul calendaristic semestrial",
          "explanation": "Capitolul 18.1."
        },
        {
          "question": "2. Planul de lecție este obligatoriu până la: a) pensionare; b) vacanță; c) definitivat; d) gradul I",
          "wrong_option": "d) gradul I",
          "correct_option": "c) definitivat",
          "explanation": "Capitolul 18.1."
        },
        {
          "question": "3. Jocurile sportive reprezintă: a) 10%; b) 100%; c) 5%; d) 60–80% din lecții",
          "wrong_option": "c) 5%",
          "correct_option": "d) 60–80% din lecții",
          "explanation": "Capitolul 18.1.2."
        },
        {
          "question": "4. Tema principală are alocată de regulă: a) 20–25 min; b) 5 min; c) 45 min; d) 2 min",
          "wrong_option": "d) 2 min",
          "correct_option": "a) 20–25 min",
          "explanation": "Capitolul 18.1.2."
        },
        {
          "question": "5. Rubrica „Alte consemnări” se completează: a) la inspecție; b) înainte de apel; c) după lecție; d) în catalog",
          "wrong_option": "b) înainte de apel",
          "correct_option": "c) după lecție",
          "explanation": "Capitolul 18.1.5."
        },
        {
          "question": "6. Obiectivele operaționale se formulează prin: a) absențe; b) verbe de acțiune; c) cifre; d) note",
          "wrong_option": "c) cifre",
          "correct_option": "b) verbe de acțiune",
          "explanation": "Comportament observabil."
        },
        {
          "question": "7. Planul tematic anual se elaborează în formă: a) tabelară simplă; b) narativă; c) orală; d) grafică",
          "wrong_option": "b) narativă",
          "correct_option": "d) grafică",
          "explanation": "Săptămâni pe orizontală, unități pe verticală."
        },
        {
          "question": "8. Resursa cea mai obiectivă în etapa a II-a este: a) condițiile concrete; b) talentul; c) motivația; d) intuiția",
          "wrong_option": "c) motivația",
          "correct_option": "a) condițiile concrete",
          "explanation": "Timp, spațiu, aparatură."
        },
        {
          "question": "9. Vacanțele nu trebuie să întrerupă ciclurile, cu excepția: a) igienei; b) apelului; c) mersului; d) gimnasticii și jocurilor sportive",
          "wrong_option": "c) mersului",
          "correct_option": "d) gimnasticii și jocurilor sportive",
          "explanation": "Capitolul 18.1.2.F."
        },
        {
          "question": "10. Același obiectiv operațional se menține maximum: a) un an; b) zece; c) două lecții succesive; d) niciodată",
          "wrong_option": "b) zece",
          "correct_option": "c) două lecții succesive",
          "explanation": "Capitolul 18.1.5."
        },
        {
          "question": "11. Tema secundară are alocată de regulă: a) 1 min; b) 10–15 min; c) 45 min; d) 30 min",
          "wrong_option": "d) 30 min",
          "correct_option": "b) 10–15 min",
          "explanation": "Capitolul 18.1.2."
        },
        {
          "question": "12. Ciclul de atletism cuprinde orientativ: a) 5–8 lecții; b) 1–2; c) 50; d) 25–30",
          "wrong_option": "d) 25–30",
          "correct_option": "a) 5–8 lecții",
          "explanation": "Capitolul 18.1.2."
        }
      ],
      "theoryBlocks": [
        {
          "type": "def",
          "runs": [
            {
              "text": "Proiectarea didactică anticipează demersurile instructiv-educative prin planul tematic anual (neobligatoriu), planul calendaristic semestrial (obligatoriu) și planul de lecție (obligatoriu până la definitivat), urmând algoritmul lui Jinga."
            }
          ]
        },
        {
          "type": "h3",
          "text": "Repere esențiale: documente, cicluri tematice și proiectare"
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "b": "Documente de planificare:"
                },
                {
                  "text": " Calendaristic = obligatoriu; plan lecție = până la definitivat; tematic = neobligatoriu."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Algoritmul Jinga:"
                },
                {
                  "text": " Ce voi face? Cu ce? Cum? Cum voi ști dacă s-a realizat?"
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Teme într-o lecție:"
                },
                {
                  "text": " 1–3 teme (2 teme cel mai frecvent); >3 la lecții demonstrative."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Timp verigi tematice:"
                },
                {
                  "text": " Tema secundară 10–15 min; tema principală 20–25 min."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Cicluri tematice:"
                },
                {
                  "text": " Jocuri sportive 60–80%; acrobatică 10–14; atletism 5–8; sărituri 6–8."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Alte consemnări:"
                },
                {
                  "text": " Se completează după lecție: abateri și cauze."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Obiective operaționale:"
                },
                {
                  "text": " Formulate prin verbe de acțiune; menținute maximum 2 lecții succesive."
                }
              ]
            }
          ]
        },
        {
          "type": "h3",
          "text": "PROIECTAREA UNITĂȚII DE ÎNVĂȚARE (MODEL*) — p. 108"
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "text": "În rubrica resurse se trece timpul alocat fiecarei lectii (10min) si materialele utilizate ( groapa cu nisip)"
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "La ultima rubrica se va nota Tipul de evaluare (exemplu: predictivă / observare sistematică; formativă / observare sistematică; sumativă / evaluare cu notare)"
                }
              ]
            }
          ]
        },
        {
          "type": "p",
          "runs": [
            {
              "b": "Unitatea de învățământ: .........................  Anul școlar: 2011-2012  Cadrul didactic: ........................."
            }
          ]
        },
        {
          "type": "p",
          "runs": [
            {
              "b": "CLASA a VIII-a — UNITATEA DE ÎNVĂȚARE: - Săritura în lungime cu elan, cu 1 ½ pași"
            }
          ]
        },
        {
          "type": "table",
          "caption": "Proiectarea unității de învățare (MODEL*) — Clasa a VIII-a: Săritura în lungime cu elan, cu 1 ½ pași (p. 108)",
          "headers": [
            "Nr. lecției",
            "Săpt. de aplicare",
            "Obiective de referință",
            "Conținuturi supuse instruirii",
            "Activități de învățare",
            "Timp alocat",
            "Materiale utilizate",
            "Tip de evaluare/instrumente de evaluare"
          ],
          "rows": [
            [
              "1.",
              "2",
              "1.1; 1.2; 2.3; 3.2; 3.3; 4.2; 5.1; 5.3",
              "Elemente din școala săriturii. Săritura în lungime cu elan, cu 1 ½ pași în aer",
              "- repetare pas săltat alternativ și pas săltat consecutiv;- repetare pas sărit legat - pentasalt;- exersare cu elan 7-9 pași ritmați de alergare, desprindere (lungă), pas sărit cu aterizare în ghemuit;. etalonarea elanului de 7-9 pași, bătaie într-un pătrat cu latura de 1/1m, săritură cu 1 ½ pași",
              "10 min",
              "- groapa cu nisip",
              "• predictivă / observare sistematică"
            ],
            [
              "2.",
              "3",
              "1.1; 1.2; 2.3; 3.2; 3.3; 4.2; 5.1; 5.3",
              "Elemente din școala săriturii. Săritura în lungime cu elan, cu 1 ½ pași în aer",
              "- repetare pas săltat alternativ și pas săltat consecutiv;- repetare pas sărit legat - pentasalt;- exersare cu elan 7-9 pași ritmați de alergare, desprindere (lungă), pas sărit cu aterizare în ghemuit;- etalonarea elanului de 7-9 pași, bătaie într-un pătrat cu latura de 1/1m, săritură cu 1 ½ pași, accent pe poziția de „pas sărit” în timpul zborului și aterizare corectă;",
              "10 min",
              "- groapa cu nisip",
              "• formativă / observare sistematică"
            ],
            [
              "3.",
              "4",
              "1.1; 1.2; 2.3; 3.2; 3.3; 4.2; 5.1; 5.3",
              "Săritura în lungime cu elan, cu 1 ½ pași în aer",
              "- exersarea săriturii în lungime cu 1 ½ pași, elan de 7-9 pași, bătaie în spațiu delimitat, accent pe ritmul ultimilor pași de elan, zbor și aterizare corectă;",
              "10 min",
              "- groapa cu nisip",
              "• formativă / observare sistematică"
            ],
            [
              "4.",
              "5",
              "1.1; 1.2; 2.3; 3.2; 3.3; 4.2; 5.1; 5.3",
              "Săritura în lungime cu elan, cu 1 ½ pași în aer",
              "- exersarea săriturii în lungime cu 1 ½ pași, elan de 7-9 pași, bătaie în spațiu delimitat - concurs",
              "10 min",
              "- groapa cu nisip",
              "• sumativă / evaluare cu notare"
            ]
          ]
        },
        {
          "type": "p",
          "runs": [
            {
              "b": "Sursă: "
            },
            {
              "text": "capitole_14-20-v3.docx — Capitolul 18 (p. 102–112)."
            }
          ]
        }
      ]
    },
    {
      "code": "19",
      "title": "19. Evidența în domeniul educației fizice școlare",
      "theory": [
        "Evidența constă în înregistrarea obiectivă și la timp a rezultatelor: preliminară, curentă și bilanț. Documentul oficial este catalogul, iar documentele neoficiale sunt caietul profesorului și fișa individuală a elevului."
      ],
      "flashcards": [
        {
          "q": "Condițiile evidenței",
          "a": "Să fie obiectivă și realizată la timp."
        },
        {
          "q": "Evidența preliminară",
          "a": "Sex, vârstă, sănătate, nivel bio-motric înainte de planificare."
        },
        {
          "q": "Evidența curentă",
          "a": "Absențe, scutiri, note/calificative, verificări, observații."
        },
        {
          "q": "Evidența bilanț",
          "a": "Rezultate sumative; alimentează evidența preliminară din anul următor."
        },
        {
          "q": "Document oficial",
          "a": "Catalogul (absențe, note, medii)."
        },
        {
          "q": "Documente neoficiale",
          "a": "Caietul profesorului și fișa individuală a elevului."
        }
      ],
      "cloze": [
        "1. Evidența trebuie să fie obiectivă și realizată la ______. [timp] — Explicație: Condiție de bază.",
        "2. Documentul oficial de evidență este ______. [catalogul] — Explicație: Note, absențe, medii.",
        "3. Evidența ______ cuprinde datele cunoscute anterior planificării. [preliminară] — Explicație: Punct de plecare.",
        "4. Evidența ______ se realizează la sfârșit de semestru sau an. [bilanț] — Explicație: Caracter sumativ.",
        "5. Caietul profesorului și fișa individuală sunt documente ______. [neoficiale] — Explicație: Capitolul 19.",
        "6. Situația scutirilor medicale intră în evidența ______. [curentă] — Explicație: Pe parcursul anului.",
        "7. Evidența permite compararea rezultatelor cu ______ stabilite. [obiectivele] — Explicație: Capitolul 19."
      ],
      "quiz": [
        "1. Documentul oficial de evidență este: a) schița; b) caietul profesorului; c) catalogul; d) fișa individuală — Răspuns: c. Explicație: Capitolul 19.",
        "2. Evidența preliminară se realizează: a) doar în concurs; b) la final de an; c) opțional; d) anterior planificării — Răspuns: d. Explicație: Stabilește punctul de plecare.",
        "3. Condițiile evidenței sunt: a) secretizare; b) obiectivitate și actualitate/timp; c) subiectivism; d) aproximație — Răspuns: b. Explicație: Capitolul 19.",
        "4. Fișa individuală a elevului este un document: a) neoficial; b) medical; c) contabil; d) oficial — Răspuns: a. Explicație: Capitolul 19.",
        "5. Evidența bilanț oferă date pentru: a) arhivă; b) orar; c) buget; d) evidența preliminară din anul următor — Răspuns: d. Explicație: Continuitate informațională.",
        "6. Scutirile medicale apar în evidența: a) preliminară; b) istorică; c) curentă; d) globală — Răspuns: c. Explicație: Pe parcursul semestrului/anului.",
        "7. Componența echipelor reprezentative poate fi notată în: a) caietul profesorului; b) orar; c) programă; d) regulament — Răspuns: a. Explicație: Document neoficial.",
        "8. Evidența este strâns legată de: a) arbitraj; b) planificare; c) transport; d) igienă — Răspuns: b. Explicație: Crește eficiența acesteia.",
        "9. Notele și mediile din catalog reprezintă: a) o ipoteză; b) o pauză; c) exprimarea oficială; d) o probă — Răspuns: c. Explicație: Situația școlară.",
        "10. Evidența bilanț se elaborează în perioadele: a) sumative; b) de pauză; c) de încălzire; d) de apel — Răspuns: a. Explicație: Sfârșit de semestru/an.",
        "11. Împărțirea elevilor pe sexe și vârste face parte din: a) arbitraj; b) igienă; c) bilanț; d) evidența preliminară — Răspuns: d. Explicație: Capitolul 19.",
        "12. Observațiile curente despre execuția elevilor intră în: a) arhivă; b) evidența curentă; c) programă; d) buget — Răspuns: b. Explicație: Capitolul 19."
      ],
      "mistakes": [
        {
          "question": "1. Documentul oficial de evidență este: a) schița; b) caietul profesorului; c) catalogul; d) fișa individuală",
          "wrong_option": "b) caietul profesorului",
          "correct_option": "c) catalogul",
          "explanation": "Capitolul 19."
        },
        {
          "question": "2. Evidența preliminară se realizează: a) doar în concurs; b) la final de an; c) opțional; d) anterior planificării",
          "wrong_option": "b) la final de an",
          "correct_option": "d) anterior planificării",
          "explanation": "Stabilește punctul de plecare."
        },
        {
          "question": "3. Condițiile evidenței sunt: a) secretizare; b) obiectivitate și actualitate/timp; c) subiectivism; d) aproximație",
          "wrong_option": "a) secretizare",
          "correct_option": "b) obiectivitate și actualitate/timp",
          "explanation": "Capitolul 19."
        },
        {
          "question": "4. Fișa individuală a elevului este un document: a) neoficial; b) medical; c) contabil; d) oficial",
          "wrong_option": "d) oficial",
          "correct_option": "a) neoficial",
          "explanation": "Capitolul 19."
        },
        {
          "question": "5. Evidența bilanț oferă date pentru: a) arhivă; b) orar; c) buget; d) evidența preliminară din anul următor",
          "wrong_option": "c) buget",
          "correct_option": "d) evidența preliminară din anul următor",
          "explanation": "Continuitate informațională."
        },
        {
          "question": "6. Scutirile medicale apar în evidența: a) preliminară; b) istorică; c) curentă; d) globală",
          "wrong_option": "a) preliminară",
          "correct_option": "c) curentă",
          "explanation": "Pe parcursul semestrului/anului."
        },
        {
          "question": "7. Componența echipelor reprezentative poate fi notată în: a) caietul profesorului; b) orar; c) programă; d) regulament",
          "wrong_option": "b) orar",
          "correct_option": "a) caietul profesorului",
          "explanation": "Document neoficial."
        },
        {
          "question": "8. Evidența este strâns legată de: a) arbitraj; b) planificare; c) transport; d) igienă",
          "wrong_option": "a) arbitraj",
          "correct_option": "b) planificare",
          "explanation": "Crește eficiența acesteia."
        },
        {
          "question": "9. Notele și mediile din catalog reprezintă: a) o ipoteză; b) o pauză; c) exprimarea oficială; d) o probă",
          "wrong_option": "a) o ipoteză",
          "correct_option": "c) exprimarea oficială",
          "explanation": "Situația școlară."
        },
        {
          "question": "10. Evidența bilanț se elaborează în perioadele: a) sumative; b) de pauză; c) de încălzire; d) de apel",
          "wrong_option": "c) de încălzire",
          "correct_option": "a) sumative",
          "explanation": "Sfârșit de semestru/an."
        },
        {
          "question": "11. Împărțirea elevilor pe sexe și vârste face parte din: a) arbitraj; b) igienă; c) bilanț; d) evidența preliminară",
          "wrong_option": "c) bilanț",
          "correct_option": "d) evidența preliminară",
          "explanation": "Capitolul 19."
        },
        {
          "question": "12. Observațiile curente despre execuția elevilor intră în: a) arhivă; b) evidența curentă; c) programă; d) buget",
          "wrong_option": "d) buget",
          "correct_option": "b) evidența curentă",
          "explanation": "Capitolul 19."
        }
      ],
      "theoryBlocks": [
        {
          "type": "def",
          "runs": [
            {
              "text": "Evidența constă în înregistrarea obiectivă și la timp a rezultatelor: preliminară, curentă și bilanț. Documentul oficial este catalogul, iar documentele neoficiale sunt caietul profesorului și fișa individuală a elevului."
            }
          ]
        },
        {
          "type": "h3",
          "text": "Repere esențiale: condițiile, tipurile și documentele evidenței"
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "b": "Condițiile evidenței:"
                },
                {
                  "text": " Să fie obiectivă și realizată la timp."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Evidența preliminară:"
                },
                {
                  "text": " Sex, vârstă, sănătate, nivel bio-motric înainte de planificare."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Evidența curentă:"
                },
                {
                  "text": " Absențe, scutiri, note/calificative, verificări, observații."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Evidența bilanț:"
                },
                {
                  "text": " Rezultate sumative; alimentează evidența preliminară din anul următor."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Document oficial:"
                },
                {
                  "text": " Catalogul (absențe, note, medii)."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Documente neoficiale:"
                },
                {
                  "text": " Caietul profesorului și fișa individuală a elevului."
                }
              ]
            }
          ]
        },
        {
          "type": "p",
          "runs": [
            {
              "b": "Sursă: "
            },
            {
              "text": "capitole_14-20-v3.docx — Capitolul 19 (p. 113–114)."
            }
          ]
        }
      ]
    },
    {
      "code": "20",
      "title": "20. Evaluarea la disciplina educație fizică",
      "theory": [
        "Evaluarea are rol reglator și cuprinde verificarea, aprecierea, autoaprecierea și notarea (6 note/an la 2 ore/săpt., 4 note/an la 1 oră/săpt.). Factorii perturbatori includ efectul halo, efectul de contaminare, eroarea de generozitate și efectul Pygmalion/Oedipian."
      ],
      "flashcards": [
        {
          "q": "Funcțiile notării",
          "a": "Didactică (nivel însușire), educativă (atitudine/motivație), socială (orientare)."
        },
        {
          "q": "Note obligatorii SNSE",
          "a": "6 note/an la 2 ore/săpt.; 4 note/an la 1 oră/săpt."
        },
        {
          "q": "Gimnastică / Jocuri sportive",
          "a": "Acrobatică: izolate din 9, sol din 10. Jocuri: procedee din 8, structură din 9, bilateral din 10."
        },
        {
          "q": "Startul la 50 m",
          "a": "Din picioare (cls. V–VI); de jos (cls. VII–VIII); cronometru la mișcarea piciorului din spate."
        },
        {
          "q": "Efectul halo / contaminare",
          "a": "Halo: impresia generală. Contaminare: cunoașterea notelor altor profesori."
        },
        {
          "q": "Pygmalion / Oedipian",
          "a": "Convingerea profesorului influențează comportamentul și poate duce la eșec."
        },
        {
          "q": "Eroarea de generozitate",
          "a": "Acordarea de note foarte mari pe baza unor probe ușoare."
        }
      ],
      "cloze": [
        "1. Evaluarea are preponderent un rol ______. [reglator] — Explicație: Capitolul 20.",
        "2. La 2 ore/săptămână se acordă obligatoriu ______ note pe an. [6] — Explicație: Capitolul 20, p. 118.",
        "3. Efectul ______ constă în supraaprecierea sau subaprecierea pe baza impresiei generale. [halo] — Explicație: Capitolul 20, p. 120.",
        "4. La 50 m, cronometrul se pornește la mișcarea piciorului din ______. [spate] — Explicație: Capitolul 20, p. 119.",
        "5. Efectul de ______ apare când evaluatorul cunoaște notele altor profesori. [contaminare] — Explicație: Capitolul 20, p. 120.",
        "6. Eroarea de ______ duce la note foarte mari pe probe ușoare. [generozitate] — Explicație: Capitolul 20, p. 120.",
        "7. Baremul minim din SNSE echivalează cu nota ______. [5] — Explicație: Capitolul 20."
      ],
      "quiz": [
        "1. La 2 ore/săptămână, câte note obligatorii se acordă anual? a) 4; b) 6; c) 8; d) 2 — Răspuns: b. Explicație: 2 forță + 1 viteză + 1 atletism + 1 gimnastică + 1 joc.",
        "2. La jocuri sportive, procedeele tehnice izolate se apreciază din: a) 8; b) 9; c) 10; d) 7 — Răspuns: a. Explicație: Structura din 9, bilateral din 10.",
        "3. La gimnastică acrobatică, exercițiul la sol se apreciază din: a) 8; b) 9; c) 10; d) 6 — Răspuns: c. Explicație: Elementele izolate din 9.",
        "4. Startul de jos la 50 m se aplică din clasele: a) liceu; b) V–VI; c) III–IV; d) VII–VIII — Răspuns: d. Explicație: V–VI folosesc startul din picioare.",
        "5. Supraaprecierea pe baza impresiei generale este: a) generozitate; b) efectul halo; c) contaminare; d) Pygmalion — Răspuns: b. Explicație: Capitolul 20, p. 120.",
        "6. Efectul de contaminare apare când: a) lipsește mingea; b) este cald; c) plouă; d) se cunosc notele altor profesori — Răspuns: d. Explicație: Influențează obiectivitatea.",
        "7. Eroarea de generozitate înseamnă: a) note foarte mari pe probe ușoare; b) note mici; c) exigență maximă; d) absențe — Răspuns: a. Explicație: Lipsa rigorii.",
        "8. Măsurarea la săritura în lungime cu elan se face de la: a) linie; b) prag; c) urma piciorului de bătaie la prima urmă la aterizare; d) nisip — Răspuns: c. Explicație: Capitolul 20, p. 119.",
        "9. Baremul minim din SNSE echivalează cu nota: a) 8; b) 3; c) 10; d) 5 — Răspuns: d. Explicație: Criteriu de promovabilitate.",
        "10. Condiție a evaluării eficiente: a) note secrete; b) criterii cunoscute de elevi; c) absența probelor; d) improvizație — Răspuns: b. Explicație: Transparență și obiectivitate.",
        "11. La 1 oră/săptămână, câte note obligatorii se acordă anual? a) 2; b) 6; c) 4; d) 8 — Răspuns: c. Explicație: Conform SNSE.",
        "12. Evaluarea are preponderent un rol: a) reglator; b) punitiv; c) statistic; d) decorativ — Răspuns: a. Explicație: Capitolul 20."
      ],
      "mistakes": [
        {
          "question": "1. La 2 ore/săptămână, câte note obligatorii se acordă anual? a) 4; b) 6; c) 8; d) 2",
          "wrong_option": "a) 4",
          "correct_option": "b) 6",
          "explanation": "2 forță + 1 viteză + 1 atletism + 1 gimnastică + 1 joc."
        },
        {
          "question": "2. La jocuri sportive, procedeele tehnice izolate se apreciază din: a) 8; b) 9; c) 10; d) 7",
          "wrong_option": "b) 9",
          "correct_option": "a) 8",
          "explanation": "Structura din 9, bilateral din 10."
        },
        {
          "question": "3. La gimnastică acrobatică, exercițiul la sol se apreciază din: a) 8; b) 9; c) 10; d) 6",
          "wrong_option": "a) 8",
          "correct_option": "c) 10",
          "explanation": "Elementele izolate din 9."
        },
        {
          "question": "4. Startul de jos la 50 m se aplică din clasele: a) liceu; b) V–VI; c) III–IV; d) VII–VIII",
          "wrong_option": "c) III–IV",
          "correct_option": "d) VII–VIII",
          "explanation": "V–VI folosesc startul din picioare."
        },
        {
          "question": "5. Supraaprecierea pe baza impresiei generale este: a) generozitate; b) efectul halo; c) contaminare; d) Pygmalion",
          "wrong_option": "c) contaminare",
          "correct_option": "b) efectul halo",
          "explanation": "Capitolul 20, p. 120."
        },
        {
          "question": "6. Efectul de contaminare apare când: a) lipsește mingea; b) este cald; c) plouă; d) se cunosc notele altor profesori",
          "wrong_option": "c) plouă",
          "correct_option": "d) se cunosc notele altor profesori",
          "explanation": "Influențează obiectivitatea."
        },
        {
          "question": "7. Eroarea de generozitate înseamnă: a) note foarte mari pe probe ușoare; b) note mici; c) exigență maximă; d) absențe",
          "wrong_option": "b) note mici",
          "correct_option": "a) note foarte mari pe probe ușoare",
          "explanation": "Lipsa rigorii."
        },
        {
          "question": "8. Măsurarea la săritura în lungime cu elan se face de la: a) linie; b) prag; c) urma piciorului de bătaie la prima urmă la aterizare; d) nisip",
          "wrong_option": "b) prag",
          "correct_option": "c) urma piciorului de bătaie la prima urmă la aterizare",
          "explanation": "Capitolul 20, p. 119."
        },
        {
          "question": "9. Baremul minim din SNSE echivalează cu nota: a) 8; b) 3; c) 10; d) 5",
          "wrong_option": "a) 8",
          "correct_option": "d) 5",
          "explanation": "Criteriu de promovabilitate."
        },
        {
          "question": "10. Condiție a evaluării eficiente: a) note secrete; b) criterii cunoscute de elevi; c) absența probelor; d) improvizație",
          "wrong_option": "a) note secrete",
          "correct_option": "b) criterii cunoscute de elevi",
          "explanation": "Transparență și obiectivitate."
        },
        {
          "question": "11. La 1 oră/săptămână, câte note obligatorii se acordă anual? a) 2; b) 6; c) 4; d) 8",
          "wrong_option": "b) 6",
          "correct_option": "c) 4",
          "explanation": "Conform SNSE."
        },
        {
          "question": "12. Evaluarea are preponderent un rol: a) reglator; b) punitiv; c) statistic; d) decorativ",
          "wrong_option": "d) decorativ",
          "correct_option": "a) reglator",
          "explanation": "Capitolul 20."
        }
      ],
      "theoryBlocks": [
        {
          "type": "def",
          "runs": [
            {
              "text": "Evaluarea are rol reglator și cuprinde verificarea, aprecierea, autoaprecierea și notarea (6 note/an la 2 ore/săpt., 4 note/an la 1 oră/săpt.). Factorii perturbatori includ efectul halo, efectul de contaminare, eroarea de generozitate și efectul Pygmalion/Oedipian."
            }
          ]
        },
        {
          "type": "h3",
          "text": "Repere esențiale: notarea, SNSE și factorii perturbatori"
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "b": "Funcțiile notării:"
                },
                {
                  "text": " Didactică (nivel însușire), educativă (atitudine/motivație), socială (orientare)."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Note obligatorii SNSE:"
                },
                {
                  "text": " 6 note/an la 2 ore/săpt.; 4 note/an la 1 oră/săpt."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Gimnastică / Jocuri sportive:"
                },
                {
                  "text": " Acrobatică: izolate din 9, sol din 10. Jocuri: procedee din 8, structură din 9, bilateral din 10."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Startul la 50 m:"
                },
                {
                  "text": " Din picioare (cls. V–VI); de jos (cls. VII–VIII); cronometru la mișcarea piciorului din spate."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Efectul halo / contaminare:"
                },
                {
                  "text": " Halo: impresia generală. Contaminare: cunoașterea notelor altor profesori."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Pygmalion / Oedipian:"
                },
                {
                  "text": " Convingerea profesorului influențează comportamentul și poate duce la eșec."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Eroarea de generozitate:"
                },
                {
                  "text": " Acordarea de note foarte mari pe baza unor probe ușoare."
                }
              ]
            }
          ]
        },
        {
          "type": "p",
          "runs": [
            {
              "b": "Sursă: "
            },
            {
              "text": "capitole_14-20-v3.docx — Capitolul 20 (p. 114–120)."
            }
          ]
        }
      ]
    },
    {
      "code": "21",
      "title": "21. Componentele curriculum-ului național (p. 120–124)",
      "theory": [
        "CONCEPTUL DE CURRICULUM",
        "Curriculum-ul reprezintă un concept-cheie nu numai în științele educației, dar și în cadrul practicilor educaționale contemporane.",
        "În sens larg, procesual, curriculum-ul este ansamblul proceselor educative și al experiențelor de învățare prin care trece elevul pe durata parcursului său școlar.",
        "În sens restrâns, curriculum-ul cuprinde ansamblul acelor documente școlare de tip reglator în cadrul cărora se consemnează datele esențiale privind procesele educative și experiențele de învățare pe care școala le oferă elevului.",
        "COMPONENTELE CURRICULUM-UL NAȚIONAL",
        "CONCEPT: Curriculumul este ansamblul experiențelor de predare-învățare-evaluare, prin care școala oferă elevilor un sistem de informații, abilități, comportamente și competențe pentru formarea unei personalități integrale, creative și autonome. Acesta poate fi abordat din două puncte de vedere:",
        "1. În sens larg, curriculumul poate fi definit ca: un ansamblu de documente de organizare a conținuturilor; un proiect educativ complex pentru formarea tânărului; un complex de elemente ale procesului instructiv-educativ cuprinzând: obiective, conținutul, strategii;",
        "2. În sens restrâns, curriculumul păstrează sensul de conținut al învățământului;",
        "TIPURI DE CURRICULUM:",
        "• Curriculum De Bază, cuprinde cunoștințe, capacități aptitudini, abilități și comportamente obligatorii pentru toți elevii cuprinși într-un ciclu de învățământ.",
        "• Curriculum Obligatoriu, este planul cadru care cuprinde: curriculum cu discipline obligatorii (75%-80%) și curriculum cu discipline opționale, la decizia școlii (20%-25%).",
        "• Curriculum Formal, elaborat de M.E.C.T. S. și se concretizează în: curriculum național și planul-cadru.",
        "• Curriculum Național, cuprinde un curriculum – nucleu și un curriculum la decizia școlii;",
        "DOCUMENTE CURRICULARE:",
        "• PLANURI – CADRU DE ÎNVĂȚĂMÂNT: este un plan care permite școlilor să realizeze scheme orare proprii. La ora actuală, la nivelul ciclului gimnazial, clasele V-VII, au prevăzute în planul-cadru 2 ore de educație fizică, iar clasa a –VIII-a o oră, cu posibilitatea acordării opționalului pentru a asigura elevilor parcursuri diferențiate. Pentru liceu M.E.C. a conceput planuri –cadru diferențiate pe filiere (teoretică, tehnologică, vocațională), profiluri și specializări;",
        "• ARIA CURRICULARĂ: este o componentă a planului-cadru și reprezintă un grupaj de discipline care au comun anumite obiective. Ariile curriculare sunt în număr de 7: limbă și comunicare; matematică și științe; om și societate; arte; sport; tehnologii; consiliere și orientare. La acestea se adaugă trei tipuri de opționale: la nivelul disciplinei; la nivelul ariei curriculare; la nivelul mai multor arii curriculare;",
        "• TRUNCHI COMUN: reprezintă numărul minim de ore obligatorii în care se parcurge programa școlară a unei discipline pe parcursul unui an școlar;",
        "CICLURILE CURRICULARE",
        "reprezintă periodizări ale școlarității, grupând mai mulți ani de studiu, uneori chiar cicluri școlare diferite:",
        "• ciclul achizițiilor fundamentale cuprinde: grupa pregătitoare pentru școală, clasa I și a –II- a;",
        "• ciclul de dezvoltare cuprinde clasele III- VI;",
        "• ciclul de observare și orientare cuprinde clasele VII- IX;",
        "• ciclul de aprofundare cuprinde clasele X-XI;",
        "• ciclul de specializare cuprinde clasele XII-XIII;",
        "PROGRAMA ȘCOLARĂ",
        "DEFINITIE: Programa școlară este parte a Curriculumului Național. Este documentul oficial care prevede - în principal și nu în exclusivitate - conținutul procesului de instruire la nivelul diferitelor subsisteme ale educației fizice sau ale sportului. Ea este aprobata prin Ordin al Ministerul Educației Cercetarii Tineretului si Sportului si este obligatorie in toate scolile din tara noastra. Programele scolare de ed. Fizica sunt concepute in mod diferentiat pe cicluri scolare si clase, vizand realizarea de valori si atitudini. Conceperea si realizarea demersului didactic pentru invatamantul general obligatoriu, trebuie sa aiba in vedere modul de orientare a procesului didactic pentru a-si aduce contributia, prin mijloace specifice la realizarea celor 8 domenii de competente cheie elaborate de Consiliul Europei, pt invatamantul de acest tip din toate tarile care au aderat la acest organism international.",
        "CARACTERISITICI:",
        "• are caracter obligatoriu, în sensul că prevederile sale trebuiesc respectate la nivelul subsistemului pentru care este elaborată;",
        "• asigura o baza unitara, multilaterala și continuu ascendenta de pregătire pentru subiecți, îmbinand caracterul liniar cu cel concentric al instruirii. Caracterul liniar se concretizează în faptul că în instruire apar permanent de la un an la altul sau de la o etapă la alta, elemente noi care trebuie învățate. Caracterul concentric, care la educația fizică are pondere foarte mare comparativ cu alte activități, constă în faptul că întotdeauna elementele de instruire însușite anterior, sunt reluate, sunt exersate în scopul consolidării și perfecționării lor.",
        "• asigura o relativa tratare diferențiata a subiecților, în funcție de sex, privind conținutul instruirii. La educația fizică școlară, programa prevede unele elemente numai pentru eleve (din gimnastică ritmică, gimnastică acrobatică, sărituri peste aparate, etc.) și altele numai pentru elevi (din fotbal, rugby, gimnastică acrobatică, sărituri peste aparate, etc.).",
        "• ofera prioritate funcției formative a instruirii în comparatie cu funcția informativă. Funcția formativă se referă la capacitatea subiecților cu tehnici individuale sau de microgrup și cu obisnuințe de aplicare, în viață sau în situații competitive speciale, a ceea ce înșușește de către acestia. Funcția informativa este și ea prezenta, deoarece fără ea nu ar putea exista cea formativă. Subiecții trebuie să învețe elemente noi, să cunoască cât mai mult din diferitele componente ale modelului de educație fizică, pentru ca să poată aplica cele „învățate” în funcție de necesități.",
        "• Are un caracter dinamic, în sensul că este un model deschis. Programa de educație fizică că de altfel toate programele, rămân un model închis doar pentru o perioadă de câțiva ani.",
        "Eficiența procesului de predare-învățare în educație fizică este condiționată de: existența unor spații specifice de lucru pentru toate anotimpurile și a materialului didactic adecvat; realizarea unei scheme orare care să asigure, să permită valorificarea integrală a bazei sportive și a posibilităților de demixtare a claselor; asigurarea predării de către cadre de specialitate; asigurarea continuității predării de către același cadru didactic; eșalonarea conținuturilor programei în funcție de condițiile concrete, tradiții, opțiunile elevilor; constituirea unor sisteme de lecții, unități de învățare; acționarea constantă în fiecare lecție asupra dezvoltării fizice și a aptitudinilor motrice; reluarea conținuturilor de la o clasă la alta, realizându-se caracterul concentric al programei; organizarea lecțiilor preponderent în aer liber; extinderea conținuturilor predate, în practicarea independentă a exercițiului fizic;",
        "STRUCTURA PROGRAMEI ȘCOLARE",
        "1. Introducere;",
        "2. Concepția despre predare;",
        "3. Obiectivele cadru - Sunt obiective cu un grad ridicat de generalitate și complexitate. Ele se referă la formarea unor capacități și atitudini generate de specificul disciplinei și sunt urmărite de-a lungul mai multor ani de studiu;",
        "4. Curriculum pe clase, care cuprinde: a. Obiective de referință (specifice); b. Activitățile de învățare; c. Conținuturile instruirii; d. Standardele curriculare de performanță.",
        "Alte documente curriculare: metodologii și ghidurile de implementare; manuale alternative; materiale de suport;",
        "CONTINUTUL PROGRAMEI ȘCOLARE",
        "Programa de educație fizică conține capitolele: I. Nota de prezentare (introducere); II. Obiectivele generale (competențe generale, obiective cadru); III. Indicații / Recomandări de aplicare a programei; IV. Continutul procesului de instruire pentru fiecare componentă a modelului de educație fizică (IV.1 Dezvoltarea fizică armonioasă; IV.2 Capacitatea de organizare; IV.3 Calitățile motrice de baza; IV.4 Deprinderile și priceperile motrice de bază și utilitar-aplicative; IV.5 Deprinderile și priceperile motrice specifice unor probe și ramuri sportive: IV.5.1 atletism, IV.5.2 gimnastică, IV.5.3 jocuri sportive, IV.5.4 sporturi de sezon, IV.5.5 Cunoștințe teoretice de specialitate: a) obiective instructiv-educative specifice, b) sisteme de acționare la modul general, c) indicatii metodice); V. Anexe.",
        "Din continutul programei scolare sunt obligatorii obiectivele cadru (competențe generale), obiectivele de referinta (competențe specifice) si standardele curriculare de performanta."
      ],
      "flashcards": [
        {
          "q": "Curriculum (sens larg vs. restrâns)",
          "a": "Larg: ansamblul proceselor educative și experiențelor de învățare; Restrâns: documente școlare de tip reglator."
        },
        {
          "q": "Curriculum Obligatoriu",
          "a": "Discipline obligatorii (75%–80%) + discipline opționale la decizia școlii (20%–25%)."
        },
        {
          "q": "Ariile curriculare (7)",
          "a": "Limbă și comunicare; matematică și științe; om și societate; arte; sport; tehnologii; consiliere și orientare."
        },
        {
          "q": "Trunchi comun",
          "a": "Numărul minim de ore obligatorii în care se parcurge programa școlară pe parcursul unui an școlar."
        },
        {
          "q": "Ciclurile curriculare",
          "a": "Achiziții fundamentale (pregătitoare–II); dezvoltare (III–VI); observare și orientare (VII–IX); aprofundare (X–XI); specializare (XII–XIII)."
        },
        {
          "q": "Caracterul liniar vs. concentric",
          "a": "Liniar: elemente noi de la un an la altul; Concentric: reluarea și consolidarea celor însușite anterior."
        },
        {
          "q": "Funcția formativă vs. informativă",
          "a": "Prioritate are funcția formativă (aplicare în viață/competiții), susținută de cea informativă."
        },
        {
          "q": "Elemente obligatorii în programă",
          "a": "Obiectivele cadru (competențe generale), obiectivele de referință (competențe specifice) și standardele curriculare de performanță."
        }
      ],
      "cloze": [
        "1. Curriculumul de bază cuprinde cunoștințe, capacități, aptitudini, abilități și comportamente ______. [obligatorii] — Explicație: Pentru toți elevii dintr-un ciclu.",
        "2. Aria curriculară ______ este una dintre cele 7 arii curriculare. [sport] — Explicație: Capitolul 21.",
        "3. Ciclul de ______ cuprinde clasele X–XI. [aprofundare] — Explicație: Periodizare curriculară.",
        "4. Programa școlară este aprobata prin Ordin al ______. [Ministerului] — Explicație: M.E.C.T.S.",
        "5. Caracterul ______ al programei presupune reluarea și consolidarea elementelor însușite anterior. [concentric] — Explicație: Capitolul 21.",
        "6. La nivelul planului-cadru, clasa a VIII-a are prevăzută ______ oră de educație fizică. [o] — Explicație: Cu posibilitatea acordării opționalului.",
        "7. Din conținutul programei sunt obligatorii obiectivele cadru, obiectivele de referință și ______ curriculare de performanță. [standardele] — Explicație: Capitolul 21.",
        "8. Curriculumul formal este elaborat de ______. [M.E.C.T.S.] — Explicație: Capitolul 21."
      ],
      "quiz": [
        "1. Curriculumul obligatoriu cuprinde discipline obligatorii în proporție de: a) 75–80%; b) 20–25%; c) 90–100%; d) 50–60% — Răspuns: a. Explicație: Iar opționalele la decizia școlii reprezintă 20–25%.",
        "2. Câte arii curriculare sunt menționate în capitolul 21? a) 5; b) 6; c) 7; d) 8 — Răspuns: c. Explicație: Incluzând sport, arte, tehnologii, consiliere și orientare.",
        "3. Ciclul achizițiilor fundamentale cuprinde: a) VII–IX; b) clasele III–VI; c) X–XI; d) grupa pregătitoare, clasa I și a II-a — Răspuns: d. Explicație: Periodizare curriculară.",
        "4. Caracterul concentric al programei constă în: a) reluarea și consolidarea elementelor însușite anterior; b) apariția doar a elementelor noi; c) eliminarea evaluării; d) predarea doar în sală — Răspuns: a. Explicație: Are pondere foarte mare la educație fizică.",
        "5. În programa școlară de educație fizică, prioritate are funcția: a) informativă; b) administrativă; c) formativă; d) statistică — Răspuns: c. Explicație: Funcția informativă o susține pe cea formativă.",
        "6. Trunchiul comun reprezintă: a) catalogul; b) opționalul; c) orarul școlii; d) numărul minim de ore obligatorii pe an — Răspuns: d. Explicație: Baza parcurgerii programei școlare.",
        "7. Ciclul de dezvoltare cuprinde clasele: a) I–II; b) III–VI; c) VII–IX; d) XII–XIII — Răspuns: b. Explicație: Conform capitolului 21.",
        "8. Curriculumul formal se concretizează în: a) caietul elevului; b) regulamentul intern; c) curriculum național și planul-cadru; d) buget — Răspuns: c. Explicație: Elaborat de M.E.C.T.S.",
        "9. Componenta IV.5.5 a programei vizează: a) nota de prezentare; b) anexe; c) bibliografie; d) cunoștințe teoretice de specialitate — Răspuns: d. Explicație: Cuprinde obiective, sisteme de acționare și indicații metodice.",
        "10. Ciclul de observare și orientare cuprinde clasele: a) VII–IX; b) III–VI; c) X–XI; d) pregătitoare–II — Răspuns: a. Explicație: Capitolul 21.",
        "11. În sens restrâns, curriculumul înseamnă: a) întreaga viață a elevului; b) bugetul; c) documente școlare de tip reglator; d) baza sportivă — Răspuns: c. Explicație: Capitolul 21.",
        "12. Care dintre următoarele NU este obligatorie din conținutul programei? a) obiectivele cadru; b) exemplele de activități de învățare; c) obiectivele de referință; d) standardele de performanță — Răspuns: b. Explicație: Sunt obligatorii obiectivele cadru, de referință și standardele.",
        "13. La gimnaziu, clasele V–VII au prevăzute în planul-cadru: a) 1 oră; b) 2 ore de educație fizică; c) 3 ore; d) 4 ore — Răspuns: b. Explicație: Iar clasa a VIII-a are o oră, cu posibilitatea opționalului."
      ],
      "mistakes": [
        {
          "question": "1. Curriculumul obligatoriu cuprinde discipline obligatorii în proporție de: a) 75–80%; b) 20–25%; c) 90–100%; d) 50–60%",
          "wrong_option": "d) 50–60%",
          "correct_option": "a) 75–80%",
          "explanation": "Iar opționalele la decizia școlii reprezintă 20–25%."
        },
        {
          "question": "2. Câte arii curriculare sunt menționate în capitolul 21? a) 5; b) 6; c) 7; d) 8",
          "wrong_option": "a) 5",
          "correct_option": "c) 7",
          "explanation": "Incluzând sport, arte, tehnologii, consiliere și orientare."
        },
        {
          "question": "3. Ciclul achizițiilor fundamentale cuprinde: a) VII–IX; b) clasele III–VI; c) X–XI; d) grupa pregătitoare, clasa I și a II-a",
          "wrong_option": "b) clasele III–VI",
          "correct_option": "d) grupa pregătitoare, clasa I și a II-a",
          "explanation": "Periodizare curriculară."
        },
        {
          "question": "4. Caracterul concentric al programei constă în: a) reluarea și consolidarea elementelor însușite anterior; b) apariția doar a elementelor noi; c) eliminarea evaluării; d) predarea doar în sală",
          "wrong_option": "b) apariția doar a elementelor noi",
          "correct_option": "a) reluarea și consolidarea elementelor însușite anterior",
          "explanation": "Are pondere foarte mare la educație fizică."
        },
        {
          "question": "5. În programa școlară de educație fizică, prioritate are funcția: a) informativă; b) administrativă; c) formativă; d) statistică",
          "wrong_option": "a) informativă",
          "correct_option": "c) formativă",
          "explanation": "Funcția informativă o susține pe cea formativă."
        },
        {
          "question": "6. Trunchiul comun reprezintă: a) catalogul; b) opționalul; c) orarul școlii; d) numărul minim de ore obligatorii pe an",
          "wrong_option": "b) opționalul",
          "correct_option": "d) numărul minim de ore obligatorii pe an",
          "explanation": "Baza parcurgerii programei școlare."
        },
        {
          "question": "7. Ciclul de dezvoltare cuprinde clasele: a) I–II; b) III–VI; c) VII–IX; d) XII–XIII",
          "wrong_option": "a) I–II",
          "correct_option": "b) III–VI",
          "explanation": "Conform capitolului 21."
        },
        {
          "question": "8. Curriculumul formal se concretizează în: a) caietul elevului; b) regulamentul intern; c) curriculum național și planul-cadru; d) buget",
          "wrong_option": "a) caietul elevului",
          "correct_option": "c) curriculum național și planul-cadru",
          "explanation": "Elaborat de M.E.C.T.S."
        },
        {
          "question": "9. Componenta IV.5.5 a programei vizează: a) nota de prezentare; b) anexe; c) bibliografie; d) cunoștințe teoretice de specialitate",
          "wrong_option": "b) anexe",
          "correct_option": "d) cunoștințe teoretice de specialitate",
          "explanation": "Cuprinde obiective, sisteme de acționare și indicații metodice."
        },
        {
          "question": "10. Ciclul de observare și orientare cuprinde clasele: a) VII–IX; b) III–VI; c) X–XI; d) pregătitoare–II",
          "wrong_option": "b) III–VI",
          "correct_option": "a) VII–IX",
          "explanation": "Capitolul 21."
        },
        {
          "question": "11. În sens restrâns, curriculumul înseamnă: a) întreaga viață a elevului; b) bugetul; c) documente școlare de tip reglator; d) baza sportivă",
          "wrong_option": "a) întreaga viață a elevului",
          "correct_option": "c) documente școlare de tip reglator",
          "explanation": "Capitolul 21."
        },
        {
          "question": "12. Care dintre următoarele NU este obligatorie din conținutul programei? a) obiectivele cadru; b) exemplele de activități de învățare; c) obiectivele de referință; d) standardele de performanță",
          "wrong_option": "a) obiectivele cadru",
          "correct_option": "b) exemplele de activități de învățare",
          "explanation": "Sunt obligatorii obiectivele cadru, de referință și standardele."
        },
        {
          "question": "13. La gimnaziu, clasele V–VII au prevăzute în planul-cadru: a) 1 oră; b) 2 ore de educație fizică; c) 3 ore; d) 4 ore",
          "wrong_option": "a) 1 oră",
          "correct_option": "b) 2 ore de educație fizică",
          "explanation": "Iar clasa a VIII-a are o oră, cu posibilitatea opționalului."
        }
      ],
      "theoryBlocks": [
        {
          "type": "h3",
          "text": "CONCEPTUL DE CURRICULUM"
        },
        {
          "type": "p",
          "runs": [
            {
              "text": "Curriculum-ul reprezintă un concept-cheie nu numai în științele educației, dar și în cadrul practicilor educaționale contemporane."
            }
          ]
        },
        {
          "type": "def",
          "runs": [
            {
              "text": "În sens larg, procesual, curriculum-ul este ansamblul proceselor educative și al experiențelor de învățare prin care trece elevul pe durata parcursului său școlar."
            }
          ]
        },
        {
          "type": "def",
          "runs": [
            {
              "text": "În sens restrâns, curriculum-ul cuprinde ansamblul acelor documente școlare de tip reglator în cadrul cărora se consemnează datele esențiale privind procesele educative și experiențele de învățare pe care școala le oferă elevului."
            }
          ]
        },
        {
          "type": "h3",
          "text": "COMPONENTELE CURRICULUM-UL NAȚIONAL"
        },
        {
          "type": "def",
          "runs": [
            {
              "b": "CONCEPT:"
            },
            {
              "text": " Curriculumul este ansamblul experiențelor de predare-învățare-evaluare, prin care școala oferă elevilor un sistem de informații, abilități, comportamente și competențe pentru formarea unei personalități integrale, creative și autonome. Acesta poate fi abordat din două puncte de vedere:"
            }
          ]
        },
        {
          "type": "ol",
          "items": [
            {
              "runs": [
                {
                  "text": "În sens larg, curriculumul poate fi definit ca: un ansamblu de documente de organizare a conținuturilor; un proiect educativ complex pentru formarea tânărului; un complex de elemente ale procesului instructiv-educativ cuprinzând: obiective, conținutul, strategii;"
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "În sens restrâns, curriculumul păstrează sensul de conținut al învățământului;"
                }
              ]
            }
          ]
        },
        {
          "type": "h4",
          "text": "TIPURI DE CURRICULUM:"
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "text": "Curriculum De Bază, cuprinde cunoștințe, capacități aptitudini, abilități și comportamente obligatorii pentru toți elevii cuprinși într-un ciclu de învățământ."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Curriculum Obligatoriu, este planul cadru care cuprinde: curriculum cu discipline obligatorii (75%-80%) și curriculum cu discipline opționale, la decizia școlii (20%-25%)."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Curriculum Formal, elaborat de M.E.C.T. S. și se concretizează în: curriculum național și planul-cadru."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Curriculum Național, cuprinde un curriculum – nucleu și un curriculum la decizia școlii;"
                }
              ]
            }
          ]
        },
        {
          "type": "h4",
          "text": "DOCUMENTE CURRICULARE:"
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "b": "PLANURI – CADRU DE ÎNVĂȚĂMÂNT:"
                },
                {
                  "text": " este un plan care permite școlilor să realizeze scheme orare proprii. La ora actuală, la nivelul ciclului gimnazial, clasele V-VII, au prevăzute în planul-cadru 2 ore de educație fizică, iar clasa a –VIII-a o oră, cu posibilitatea acordării opționalului pentru a asigura elevilor parcursuri diferențiate. Pentru liceu M.E.C. a conceput planuri –cadru diferențiate pe filiere (teoretică, tehnologică, vocațională), profiluri și specializări;"
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "ARIA CURRICULARĂ:"
                },
                {
                  "text": " este o componentă a planului-cadru și reprezintă un grupaj de discipline care au comun anumite obiective. Ariile curriculare sunt în număr de 7: limbă și comunicare; matematică și științe; om și societate; arte; sport; tehnologii; consiliere și orientare. La acestea se adaugă trei tipuri de opționale: la nivelul disciplinei; la nivelul ariei curriculare; la nivelul mai multor arii curriculare;"
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "TRUNCHI COMUN:"
                },
                {
                  "text": " reprezintă numărul minim de ore obligatorii în care se parcurge programa școlară a unei discipline pe parcursul unui an școlar;"
                }
              ]
            }
          ]
        },
        {
          "type": "h3",
          "text": "CICLURILE CURRICULARE"
        },
        {
          "type": "p",
          "runs": [
            {
              "text": "reprezintă periodizări ale școlarității, grupând mai mulți ani de studiu, uneori chiar cicluri școlare diferite:"
            }
          ]
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "text": "ciclul achizițiilor fundamentale cuprinde: grupa pregătitoare pentru școală, clasa I și a –II- a;"
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "ciclul de dezvoltare cuprinde clasele III- VI;"
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "ciclul de observare și orientare cuprinde clasele VII- IX;"
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "ciclul de aprofundare cuprinde clasele X-XI;"
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "ciclul de specializare cuprinde clasele XII-XIII;"
                }
              ]
            }
          ]
        },
        {
          "type": "h3",
          "text": "PROGRAMA ȘCOLARĂ"
        },
        {
          "type": "def",
          "runs": [
            {
              "b": "DEFINITIE:"
            },
            {
              "text": " Programa școlară este parte a Curriculumului Național. Este documentul oficial care prevede - în principal și nu în exclusivitate - conținutul procesului de instruire la nivelul diferitelor subsisteme ale educației fizice sau ale sportului. Ea este aprobata prin Ordin al Ministerul Educației Cercetarii Tineretului si Sportului si este obligatorie in toate scolile din tara noastra. Programele scolare de ed. Fizica sunt concepute in mod diferentiat pe cicluri scolare si clase, vizand realizarea de valori si atitudini. Conceperea si realizarea demersului didactic pentru invatamantul general obligatoriu, trebuie sa aiba in vedere modul de orientare a procesului didactic pentru a-si aduce contributia, prin mijloace specifice la realizarea celor 8 domenii de competente cheie elaborate de Consiliul Europei, pt invatamantul de acest tip din toate tarile care au aderat la acest organism international."
            }
          ]
        },
        {
          "type": "h4",
          "text": "CARACTERISITICI:"
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "text": "are caracter obligatoriu, în sensul că prevederile sale trebuiesc respectate la nivelul subsistemului pentru care este elaborată;"
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "asigura o baza unitara, multilaterala și continuu ascendenta de pregătire pentru subiecți, îmbinand caracterul liniar cu cel concentric al instruirii. Caracterul liniar se concretizează în faptul că în instruire apar permanent de la un an la altul sau de la o etapă la alta, elemente noi care trebuie învățate. Caracterul concentric, care la educația fizică are pondere foarte mare comparativ cu alte activități, constă în faptul că întotdeauna elementele de instruire însușite anterior, sunt reluate, sunt exersate în scopul consolidării și perfecționării lor."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "asigura o relativa tratare diferențiata a subiecților, în funcție de sex, privind conținutul instruirii. La educația fizică școlară, programa prevede unele elemente numai pentru eleve (din gimnastică ritmică, gimnastică acrobatică, sărituri peste aparate, etc.) și altele numai pentru elevi (din fotbal, rugby, gimnastică acrobatică, sărituri peste aparate, etc.)."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "ofera prioritate funcției formative a instruirii în comparatie cu funcția informativă. Funcția formativă se referă la capacitatea subiecților cu tehnici individuale sau de microgrup și cu obisnuințe de aplicare, în viață sau în situații competitive speciale, a ceea ce înșușește de către acestia. Funcția informativa este și ea prezenta, deoarece fără ea nu ar putea exista cea formativă. Subiecții trebuie să învețe elemente noi, să cunoască cât mai mult din diferitele componente ale modelului de educație fizică, pentru ca să poată aplica cele „învățate” în funcție de necesități."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Are un caracter dinamic, în sensul că este un model deschis. Programa de educație fizică că de altfel toate programele, rămân un model închis doar pentru o perioadă de câțiva ani."
                }
              ]
            }
          ]
        },
        {
          "type": "p",
          "runs": [
            {
              "text": "Eficiența procesului de predare-învățare în educație fizică este condiționată de: existența unor spații specifice de lucru pentru toate anotimpurile și a materialului didactic adecvat; realizarea unei scheme orare care să asigure, să permită valorificarea integrală a bazei sportive și a posibilităților de demixtare a claselor; asigurarea predării de către cadre de specialitate; asigurarea continuității predării de către același cadru didactic; eșalonarea conținuturilor programei în funcție de condițiile concrete, tradiții, opțiunile elevilor; constituirea unor sisteme de lecții, unități de învățare; acționarea constantă în fiecare lecție asupra dezvoltării fizice și a aptitudinilor motrice; reluarea conținuturilor de la o clasă la alta, realizându-se caracterul concentric al programei; organizarea lecțiilor preponderent în aer liber; extinderea conținuturilor predate, în practicarea independentă a exercițiului fizic;"
            }
          ]
        },
        {
          "type": "h3",
          "text": "STRUCTURA PROGRAMEI ȘCOLARE"
        },
        {
          "type": "ol",
          "items": [
            {
              "runs": [
                {
                  "text": "Introducere;"
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Concepția despre predare;"
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Obiectivele cadru - Sunt obiective cu un grad ridicat de generalitate și complexitate. Ele se referă la formarea unor capacități și atitudini generate de specificul disciplinei și sunt urmărite de-a lungul mai multor ani de studiu;"
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Curriculum pe clase, care cuprinde: a. Obiective de referință (specifice); b. Activitățile de învățare; c. Conținuturile instruirii; d. Standardele curriculare de performanță."
                }
              ]
            }
          ]
        },
        {
          "type": "p",
          "runs": [
            {
              "b": "Alte documente curriculare:"
            },
            {
              "text": " metodologii și ghidurile de implementare; manuale alternative; materiale de suport;"
            }
          ]
        },
        {
          "type": "h3",
          "text": "CONTINUTUL PROGRAMEI ȘCOLARE"
        },
        {
          "type": "p",
          "runs": [
            {
              "text": "Programa de educație fizică conține capitolele: I. Nota de prezentare (introducere); II. Obiectivele generale (competențe generale, obiective cadru); III. Indicații / Recomandări de aplicare a programei; IV. Continutul procesului de instruire pentru fiecare componentă a modelului de educație fizică (IV.1 Dezvoltarea fizică armonioasă; IV.2 Capacitatea de organizare; IV.3 Calitățile motrice de baza; IV.4 Deprinderile și priceperile motrice de bază și utilitar-aplicative; IV.5 Deprinderile și priceperile motrice specifice unor probe și ramuri sportive: IV.5.1 atletism, IV.5.2 gimnastică, IV.5.3 jocuri sportive, IV.5.4 sporturi de sezon, IV.5.5 Cunoștințe teoretice de specialitate: a) obiective instructiv-educative specifice, b) sisteme de acționare la modul general, c) indicatii metodice); V. Anexe."
            }
          ]
        },
        {
          "type": "def",
          "runs": [
            {
              "text": "Din continutul programei scolare sunt obligatorii obiectivele cadru (competențe generale), obiectivele de referinta (competențe specifice) si standardele curriculare de performanta."
            }
          ]
        }
      ]
    },
    {
      "code": "22",
      "title": "22. Curriculum-ul în învățământul primar, gimnazial și liceal (p. 124–133)",
      "theory": [
        "I. ÎNVĂȚĂMÂNTUL PRIMAR",
        "FINALITĂȚILE EDUCAȚIONALE: asigurarea educației elementare pentru toți copiii; formarea personalității copilului, respectând nivelul și ritmul său de dezvoltare; înzestrarea copilului cu acele cunoștințe, capacități și atitudini care să stimuleze raportarea efectivă și creativă la mediul social natural și să permită continuarea educației;",
        "CICLURI CURRICULARE: 1. ciclul achizițiilor fundamentale (3 ani: pregătitoare, I, II); 2. ciclul de dezvoltare (4 ani: III–VI).",
        "OBIECTIVELE CADRU: Întreținerea și îmbunătățirea stării de sănătate a copiilor și formarea deprinderilor igienico-sanitare (1. Semnele obiective și subiective ale stării de sănătate; 2. Reguli care pot influența starea de sănătate; 3. Reguli de igienă personală și colectivă; 4. Cauzele care pot genera producerea de accidente); Influențarea evoluției corecte și armonioase a organismului și dezvoltarea calităților motrice de bază; Dezvoltarea deprinderilor motrice de bază și aplicativ-utilitare și sportive elementare; Formarea obișnuinței de efectuare independentă a exercițiilor fizice; Dezvoltarea spiritului de echipă și a colaborării.",
        "CONȚINUTUL PROGRAMEI: Capacitate de organizare; Dezvoltare armonioasă (cu accent pe musculatura spatelui, obiecte portative, acompaniament muzical, principiile ușor->greu, simplu->complex, cunoscut->necunoscut); Calități motrice de bază (viteză 15–30 m, îndemânare, rezistență 1 min 30\"–3–4 min / 4–6 min, forță); Deprinderi motrice de bază, aplicativ-utilitare și elementar sportive (6/7–10/11 ani).",
        "FORME DE ORGANIZARE ÎN CICLUL PRIMAR: lecția de educație fizică; extensia; opționalul; momentul de educație fizică; recreația organizată; plimbări, excursii; serbări și demonstrații sportive. În planul-cadru: 2–3 ore/săpt. și 1 oră opțional. Programa pentru opțional cuprinde: Argument, Obiectiv cadru, Obiective de referință și exemple de activități de învățare, Conținuturi, Evaluarea, Bibliografie.",
        "STANDARDE CURRICULARE DE PERFORMANȚĂ (ÎNVĂȚĂMÂNT PRIMAR):",
        "1. Menținerea stării optime de sănătate a elevilor și creșterea capacității de adaptare a acestora la factorii de mediu | S1. Exemplificarea a două activități desfășurate în scopul menținerii stării proprii de sănătate",
        "2. Armonizarea propriei dezvoltări fizice și prevenirea instalării abaterilor posibile de la aceasta | S2. Executarea unui complex de dezvoltare fizică alcătuit din patru exerciții posibilitățile individuale ; S3. Prezentarea câte unui exercițiu pentru prevenirea instalării abaterilor de la postura corectă, pentru spate, membrele inferioare, abdomen",
        "3. Extinderea fondului propriu de deprinderi motrice de bază, aplicativ-utilitare și sportive elementare și dezvoltarea calităților motrice aferente | S4. Aplicarea, în cadrul unei ștafete, a două deprinderi motrice de bază, dintre alergare, săritură, aruncare-prindere ; S5. Aplicarea, în cadrul unei ștafete, a două deprinderi aplicativ-utilitare dintre târâre, escaladare, transport, tracțiune ; S6. Demonstrarea nivelului de dezvoltare a calităților motrice, raportat la valorile determinate prin evaluarea predictivă la începutul ciclului de școlaritate ; S7. Aplicarea deprinderilor sportive elementare însușite în cadrul unei discipline sportive, cu respectarea regulamentului specific și adecvarea la sistemul de relații cu partenerii și cu adversarii",
        "II. ÎNVĂȚĂMÂNTUL GIMNAZIAL",
        "PROFILUL DE FORMARE: gândire creativă; comunicare în situații reale; apartenența la comunități; adaptare la situații diferite; viață de calitate; folosirea tehnologiilor; capacități de investigare; valori individuale și sociale.",
        "FINALITĂȚILE ÎNVĂȚĂMÂNTULUI GIMNAZIAL: 1. standard comparabil cu cel european (2 probe atletice, 1 ramură a gimnasticii, 1 joc sportiv, practicare independentă); 2. comunicare eficientă și limbaj de specialitate; 3. adaptare și integrare în comunitate; 4. atitudini pozitive (toleranță, responsabilitate, solidaritate); 5. orientare școlară și profesională; 6. capacități și motivații pentru învățare.",
        "OBIECTIVE CADRU & DE REFERINȚĂ: sănătate/regim igienic; capacitate motrică generală/postură; asimilarea procedeelor tehnice și acțiunilor tactice; trăsături de personalitate favorabile integrării sociale.",
        "CONȚINUTURILE INSTRUIRII (trunchi comun): calități motrice de bază; deprinderi motrice de bază (mers, alergare, săritură: elan, bătaie, zbor, aterizare; aruncare și prindere: azvârlire, împingere, lansare), aplicativ-utilitare (târâre, cățărare-escaladare, tracțiune-împingere, ridicare-transport, echilibru) și sportive (atletism, gimnastică de bază și artistică).",
        "FORME DE ORGANIZARE: lecția de educație fizică (trunchi comun), aprofundarea, extensia, opționalul, ansamblul sportiv (1 oră/grupă), plimbări/excursii, serbări și demonstrații, competiții sportive. Gimnaziu: V–VII 2 ore, VIII 1 oră.",
        "PROGRAMA PENTRU DISCIPLINA OPȚIONALĂ: Clasa IX: Argument (½–1 pag.), Obiective de referință (5–6 pentru 1 oră/săpt.), Activități de învățare, Lista de conținuturi, Modalități de evaluare (fără probele ca atare). Clasele X–XII: Argument (½–1 pag.), Competențe specifice (6–8), Conținut, Valori și atitudini, Sugestii metodologice.",
        "III. ÎNVĂȚĂMÂNTUL LICEAL",
        "STRUCTURA CURRICULUMULUI: clasa a IX-a (învățământ obligatoriu) vs. X–XII/XIII (liceu). Planuri-cadru diferențiate pe filiere (teoretică, tehnologică, vocațională), profiluri și specializări. Tipuri de CDS: opțional de aprofundare, opțional de extindere, opțional ca disciplină nouă, opțional integrat.",
        "PROGRAMA ȘCOLARĂ: competențe generale (pe durata întregului ciclu liceal) și competențe specifice (pe durata unui an școlar).",
        "FINALITĂȚILE LICEULUI: 1. reflectare și rezolvare de probleme; 2. valorificarea propriilor experiențe și orientare profesională; 3. integrare activă în grupuri; 4. competențe funcționale esențiale; 5. expresivitate și sensibilitate; 6. autonomie morală.",
        "CICLURI CURRICULARE (LICEU): observare și orientare (VII–IX); aprofundare (X–XI); specializare (XII–XIII)."
      ],
      "flashcards": [
        {
          "q": "Ciclurile învățământului primar",
          "a": "Achizițiilor fundamentale (3 ani: pregătitoare, I, II) și de dezvoltare (4 ani: III–VI)."
        },
        {
          "q": "Standarde primar (S1–S7)",
          "a": "S1 sănătate; S2 complex 4 ex.; S3 postură; S4 ștafetă bază; S5 ștafetă utilitar; S6 calități motrice; S7 sport elementar."
        },
        {
          "q": "Finalități gimnaziu (sport)",
          "a": "2 probe atletice, 1 ramură a gimnasticii, 1 joc sportiv, practicare independentă."
        },
        {
          "q": "Fazele săriturii",
          "a": "Elan, bătaie, zbor și aterizare."
        },
        {
          "q": "Tipuri de aruncare (gimnaziu)",
          "a": "Azvârlire, împingere și lansare."
        },
        {
          "q": "Ansamblul sportiv",
          "a": "Activitate extracurriculară; 1 oră pentru fiecare grupă constituită pe ramură de sport."
        },
        {
          "q": "Competențe generale vs. specifice",
          "a": "Generale: pe durata întregului ciclu liceal; Specifice: deduse din cele generale, pe durata unui an școlar."
        },
        {
          "q": "Finalități liceu (6)",
          "a": "Probleme, orientare profesională, integrare, competențe funcționale, expresivitate/sensibilitate, autonomie morală."
        }
      ],
      "cloze": [
        "1. Ciclul achizițiilor fundamentale are durata de ______ ani. [3] — Explicație: Grupa pregătitoare, clasa I și a II-a.",
        "2. La gimnaziu, aruncarea utilizează azvârlirea, împingerea și ______. [lansarea] — Explicație: Capitolul 22.",
        "3. Ansamblul sportiv este o activitate de tip ______. [extracurricular] — Explicație: Capitolul 22.",
        "4. Competențele ______ se deduc din cele generale și se formează pe durata unui an școlar. [specifice] — Explicație: Capitolul 22.",
        "5. Clasa a IX-a face parte din învățământul ______. [obligatoriu] — Explicație: Capitolul 22.",
        "6. Standardul S3 vizează prevenirea instalării abaterilor de la postura corectă pentru spate, membrele inferioare și ______. [abdomen] — Explicație: Capitolul 22.",
        "7. Ciclul de ______ cuprinde clasele X–XI. [aprofundare] — Explicație: Liceu.",
        "8. Argumentul programei de opțional are, de regulă, ______ pagină. [½–1] — Explicație: Capitolul 22."
      ],
      "quiz": [
        "1. Ciclul de dezvoltare din învățământul primar are durata de: a) 2 ani; b) 3 ani; c) 4 ani; d) 5 ani — Răspuns: c. Explicație: Cuprinde clasele III–VI.",
        "2. Standardul S2 în învățământul primar presupune executarea unui complex de: a) 2 exerciții; b) 4 exerciții; c) 6 exerciții; d) 8 exerciții — Răspuns: b. Explicație: Adaptat posibilităților individuale.",
        "3. Finalitățile gimnaziale prevăd practicarea în condiții regulamentare a: a) doar fotbal; b) 0 jocuri; c) 5 probe atletice; d) 2 probe atletice, 1 ramură a gimnasticii, 1 joc sportiv — Răspuns: d. Explicație: Alături de practicarea independentă.",
        "4. Cele trei tipuri de aruncare menționate la gimnaziu sunt: a) azvârlire, împingere, lansare; b) smuls, aruncat, tras; c) pasă, dribling, blocaj; d) servă, preluare, atac — Răspuns: a. Explicație: Capitolul 22.",
        "5. Competențele generale în liceu se formează pe durata: a) unui semestru; b) unei luni; c) întregului ciclu liceal; d) unei lecții — Răspuns: c. Explicație: Competențele specifice se formează pe durata unui an școlar.",
        "6. Ansamblul sportiv are alocată: a) 30 min; b) 1 oră pentru fiecare grupă; c) 0 ore; d) 5 ore — Răspuns: b. Explicație: Activitate extracurriculară pe ramură de sport.",
        "7. În gimnaziu, pentru clasa a IX-a, la opțional se formulează: a) doar argument; b) 20 obiective; c) niciun obiectiv; d) 5–6 obiective de referință (1 oră/săpt.) — Răspuns: d. Explicație: Argumentul are ½–1 pagină.",
        "8. Fazele săriturii sunt: a) elan, bătaie, zbor, aterizare; b) apel, încălzire, refacere; c) priză, balans, coborâre; d) start, lansare, sosire — Răspuns: a. Explicație: Capitolul 22.",
        "9. Clasa a IX-a face parte din: a) grădiniță; b) învățământul obligatoriu; c) învățământul universitar; d) postliceal — Răspuns: b. Explicație: Spre deosebire de X–XII/XIII care constituie liceul.",
        "10. La clasele X–XII, pentru opțional se formulează: a) 15; b) 0; c) 1–2; d) 6–8 competențe specifice — Răspuns: d. Explicație: Capitolul 22.",
        "11. Ciclul de specializare cuprinde clasele: a) I–IV; b) VII–IX; c) XII–XIII; d) X–XI — Răspuns: c. Explicație: Capitolul 22.",
        "12. Deprinderile aplicativ-utilitare includ: a) târâre, cățărare-escaladare, tracțiune-împingere, ridicare-transport, echilibru; b) doar arbitraj; c) doar înot; d) doar alergare — Răspuns: a. Explicație: Capitolul 22.",
        "13. În ciclu primar, opționalul poate fi disciplină nouă sau: a) examen național; b) opțional integrat; c) teză; d) practică comasată — Răspuns: b. Explicație: Euritmíe, dans clasic, dans modern, pantomimă."
      ],
      "mistakes": [
        {
          "question": "1. Ciclul de dezvoltare din învățământul primar are durata de: a) 2 ani; b) 3 ani; c) 4 ani; d) 5 ani",
          "wrong_option": "a) 2 ani",
          "correct_option": "c) 4 ani",
          "explanation": "Cuprinde clasele III–VI."
        },
        {
          "question": "2. Standardul S2 în învățământul primar presupune executarea unui complex de: a) 2 exerciții; b) 4 exerciții; c) 6 exerciții; d) 8 exerciții",
          "wrong_option": "a) 2 exerciții",
          "correct_option": "b) 4 exerciții",
          "explanation": "Adaptat posibilităților individuale."
        },
        {
          "question": "3. Finalitățile gimnaziale prevăd practicarea în condiții regulamentare a: a) doar fotbal; b) 0 jocuri; c) 5 probe atletice; d) 2 probe atletice, 1 ramură a gimnasticii, 1 joc sportiv",
          "wrong_option": "a) doar fotbal",
          "correct_option": "d) 2 probe atletice, 1 ramură a gimnasticii, 1 joc sportiv",
          "explanation": "Alături de practicarea independentă."
        },
        {
          "question": "4. Cele trei tipuri de aruncare menționate la gimnaziu sunt: a) azvârlire, împingere, lansare; b) smuls, aruncat, tras; c) pasă, dribling, blocaj; d) servă, preluare, atac",
          "wrong_option": "c) pasă, dribling, blocaj",
          "correct_option": "a) azvârlire, împingere, lansare",
          "explanation": "Capitolul 22."
        },
        {
          "question": "5. Competențele generale în liceu se formează pe durata: a) unui semestru; b) unei luni; c) întregului ciclu liceal; d) unei lecții",
          "wrong_option": "a) unui semestru",
          "correct_option": "c) întregului ciclu liceal",
          "explanation": "Competențele specifice se formează pe durata unui an școlar."
        },
        {
          "question": "6. Ansamblul sportiv are alocată: a) 30 min; b) 1 oră pentru fiecare grupă; c) 0 ore; d) 5 ore",
          "wrong_option": "d) 5 ore",
          "correct_option": "b) 1 oră pentru fiecare grupă",
          "explanation": "Activitate extracurriculară pe ramură de sport."
        },
        {
          "question": "7. În gimnaziu, pentru clasa a IX-a, la opțional se formulează: a) doar argument; b) 20 obiective; c) niciun obiectiv; d) 5–6 obiective de referință (1 oră/săpt.)",
          "wrong_option": "b) 20 obiective",
          "correct_option": "d) 5–6 obiective de referință (1 oră/săpt.)",
          "explanation": "Argumentul are ½–1 pagină."
        },
        {
          "question": "8. Fazele săriturii sunt: a) elan, bătaie, zbor, aterizare; b) apel, încălzire, refacere; c) priză, balans, coborâre; d) start, lansare, sosire",
          "wrong_option": "d) start, lansare, sosire",
          "correct_option": "a) elan, bătaie, zbor, aterizare",
          "explanation": "Capitolul 22."
        },
        {
          "question": "9. Clasa a IX-a face parte din: a) grădiniță; b) învățământul obligatoriu; c) învățământul universitar; d) postliceal",
          "wrong_option": "c) învățământul universitar",
          "correct_option": "b) învățământul obligatoriu",
          "explanation": "Spre deosebire de X–XII/XIII care constituie liceul."
        },
        {
          "question": "10. La clasele X–XII, pentru opțional se formulează: a) 15; b) 0; c) 1–2; d) 6–8 competențe specifice",
          "wrong_option": "c) 1–2",
          "correct_option": "d) 6–8 competențe specifice",
          "explanation": "Capitolul 22."
        },
        {
          "question": "11. Ciclul de specializare cuprinde clasele: a) I–IV; b) VII–IX; c) XII–XIII; d) X–XI",
          "wrong_option": "b) VII–IX",
          "correct_option": "c) XII–XIII",
          "explanation": "Capitolul 22."
        },
        {
          "question": "12. Deprinderile aplicativ-utilitare includ: a) târâre, cățărare-escaladare, tracțiune-împingere, ridicare-transport, echilibru; b) doar arbitraj; c) doar înot; d) doar alergare",
          "wrong_option": "d) doar alergare",
          "correct_option": "a) târâre, cățărare-escaladare, tracțiune-împingere, ridicare-transport, echilibru",
          "explanation": "Capitolul 22."
        },
        {
          "question": "13. În ciclu primar, opționalul poate fi disciplină nouă sau: a) examen național; b) opțional integrat; c) teză; d) practică comasată",
          "wrong_option": "a) examen național",
          "correct_option": "b) opțional integrat",
          "explanation": "Euritmíe, dans clasic, dans modern, pantomimă."
        }
      ],
      "theoryBlocks": [
        {
          "type": "h3",
          "text": "I. ÎNVĂȚĂMÂNTUL PRIMAR"
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "b": "FINALITĂȚILE EDUCAȚIONALE:"
                },
                {
                  "text": " asigurarea educației elementare pentru toți copiii; formarea personalității copilului, respectând nivelul și ritmul său de dezvoltare; înzestrarea copilului cu acele cunoștințe, capacități și atitudini care să stimuleze raportarea efectivă și creativă la mediul social natural și să permită continuarea educației;"
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "CICLURI CURRICULARE:"
                },
                {
                  "text": " 1. ciclul achizițiilor fundamentale (3 ani: pregătitoare, I, II); 2. ciclul de dezvoltare (4 ani: III–VI)."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "OBIECTIVELE CADRU:"
                },
                {
                  "text": " Întreținerea și îmbunătățirea stării de sănătate a copiilor și formarea deprinderilor igienico-sanitare (1. Semnele obiective și subiective ale stării de sănătate; 2. Reguli care pot influența starea de sănătate; 3. Reguli de igienă personală și colectivă; 4. Cauzele care pot genera producerea de accidente); Influențarea evoluției corecte și armonioase a organismului și dezvoltarea calităților motrice de bază; Dezvoltarea deprinderilor motrice de bază și aplicativ-utilitare și sportive elementare; Formarea obișnuinței de efectuare independentă a exercițiilor fizice; Dezvoltarea spiritului de echipă și a colaborării."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "CONȚINUTUL PROGRAMEI:"
                },
                {
                  "text": " Capacitate de organizare; Dezvoltare armonioasă (cu accent pe musculatura spatelui, obiecte portative, acompaniament muzical, principiile ușor->greu, simplu->complex, cunoscut->necunoscut); Calități motrice de bază (viteză 15–30 m, îndemânare, rezistență 1 min 30\"–3–4 min / 4–6 min, forță); Deprinderi motrice de bază, aplicativ-utilitare și elementar sportive (6/7–10/11 ani)."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "FORME DE ORGANIZARE ÎN CICLUL PRIMAR:"
                },
                {
                  "text": " lecția de educație fizică; extensia; opționalul; momentul de educație fizică; recreația organizată; plimbări, excursii; serbări și demonstrații sportive. În planul-cadru: 2–3 ore/săpt. și 1 oră opțional. Programa pentru opțional cuprinde: Argument, Obiectiv cadru, Obiective de referință și exemple de activități de învățare, Conținuturi, Evaluarea, Bibliografie."
                }
              ]
            }
          ]
        },
        {
          "type": "h4",
          "text": "STANDARDE CURRICULARE DE PERFORMANȚĂ (ÎNVĂȚĂMÂNT PRIMAR):"
        },
        {
          "type": "table",
          "caption": "Standarde curriculare de performanță (învățământ primar) — S1–S7",
          "headers": [
            "Obiective cadru",
            "Standarde"
          ],
          "rows": [
            [
              "1. Menținerea stării optime de sănătate a elevilor și creșterea capacității de adaptare a acestora la factorii de mediu",
              "S1. Exemplificarea a două activități desfășurate în scopul menținerii stării proprii de sănătate"
            ],
            [
              "2. Armonizarea propriei dezvoltări fizice și prevenirea instalării abaterilor posibile de la aceasta",
              "S2. Executarea unui complex de dezvoltare fizică alcătuit din patru exerciții posibilitățile individuale"
            ],
            [
              "",
              "S3. Prezentarea câte unui exercițiu pentru prevenirea instalării abaterilor de la postura corectă, pentru spate, membrele inferioare, abdomen"
            ],
            [
              "3. Extinderea fondului propriu de deprinderi motrice de bază, aplicativ-utilitare și sportive elementare și dezvoltarea calităților motrice aferente",
              "S4. Aplicarea, în cadrul unei ștafete, a două deprinderi motrice de bază, dintre alergare, săritură, aruncare-prindere"
            ],
            [
              "",
              "S5. Aplicarea, în cadrul unei ștafete, a două deprinderi aplicativ-utilitare dintre târâre, escaladare, transport, tracțiune"
            ],
            [
              "",
              "S6. Demonstrarea nivelului de dezvoltare a calităților motrice, raportat la valorile determinate prin evaluarea predictivă la începutul ciclului de școlaritate"
            ],
            [
              "",
              "S7. Aplicarea deprinderilor sportive elementare însușite în cadrul unei discipline sportive, cu respectarea regulamentului specific și adecvarea la sistemul de relații cu partenerii și cu adversarii"
            ]
          ]
        },
        {
          "type": "h3",
          "text": "II. ÎNVĂȚĂMÂNTUL GIMNAZIAL"
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "b": "PROFILUL DE FORMARE:"
                },
                {
                  "text": " gândire creativă; comunicare în situații reale; apartenența la comunități; adaptare la situații diferite; viață de calitate; folosirea tehnologiilor; capacități de investigare; valori individuale și sociale."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "FINALITĂȚILE ÎNVĂȚĂMÂNTULUI GIMNAZIAL:"
                },
                {
                  "text": " 1. standard comparabil cu cel european (2 probe atletice, 1 ramură a gimnasticii, 1 joc sportiv, practicare independentă); 2. comunicare eficientă și limbaj de specialitate; 3. adaptare și integrare în comunitate; 4. atitudini pozitive (toleranță, responsabilitate, solidaritate); 5. orientare școlară și profesională; 6. capacități și motivații pentru învățare."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "OBIECTIVE CADRU & DE REFERINȚĂ:"
                },
                {
                  "text": " sănătate/regim igienic; capacitate motrică generală/postură; asimilarea procedeelor tehnice și acțiunilor tactice; trăsături de personalitate favorabile integrării sociale."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "CONȚINUTURILE INSTRUIRII (trunchi comun):"
                },
                {
                  "text": " calități motrice de bază; deprinderi motrice de bază (mers, alergare, săritură: elan, bătaie, zbor, aterizare; aruncare și prindere: azvârlire, împingere, lansare), aplicativ-utilitare (târâre, cățărare-escaladare, tracțiune-împingere, ridicare-transport, echilibru) și sportive (atletism, gimnastică de bază și artistică)."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "FORME DE ORGANIZARE:"
                },
                {
                  "text": " lecția de educație fizică (trunchi comun), aprofundarea, extensia, opționalul, ansamblul sportiv (1 oră/grupă), plimbări/excursii, serbări și demonstrații, competiții sportive. Gimnaziu: V–VII 2 ore, VIII 1 oră."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "PROGRAMA PENTRU DISCIPLINA OPȚIONALĂ:"
                },
                {
                  "text": " Clasa IX: Argument (½–1 pag.), Obiective de referință (5–6 pentru 1 oră/săpt.), Activități de învățare, Lista de conținuturi, Modalități de evaluare (fără probele ca atare). Clasele X–XII: Argument (½–1 pag.), Competențe specifice (6–8), Conținut, Valori și atitudini, Sugestii metodologice."
                }
              ]
            }
          ]
        },
        {
          "type": "h3",
          "text": "III. ÎNVĂȚĂMÂNTUL LICEAL"
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "b": "STRUCTURA CURRICULUMULUI:"
                },
                {
                  "text": " clasa a IX-a (învățământ obligatoriu) vs. X–XII/XIII (liceu). Planuri-cadru diferențiate pe filiere (teoretică, tehnologică, vocațională), profiluri și specializări. Tipuri de CDS: opțional de aprofundare, opțional de extindere, opțional ca disciplină nouă, opțional integrat."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "PROGRAMA ȘCOLARĂ:"
                },
                {
                  "text": " competențe generale (pe durata întregului ciclu liceal) și competențe specifice (pe durata unui an școlar)."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "FINALITĂȚILE LICEULUI:"
                },
                {
                  "text": " 1. reflectare și rezolvare de probleme; 2. valorificarea propriilor experiențe și orientare profesională; 3. integrare activă în grupuri; 4. competențe funcționale esențiale; 5. expresivitate și sensibilitate; 6. autonomie morală."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "CICLURI CURRICULARE (LICEU):"
                },
                {
                  "text": " observare și orientare (VII–IX); aprofundare (X–XI); specializare (XII–XIII)."
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "code": "24.II",
      "title": "24.II. Curriculum-ul la decizia școlii, la EFS – elaborarea și utilizarea (p. 134–136)",
      "theory": [
        "CURRICULUM-UL LA DECIZIA ȘCOLII CUPRINDE: Curriculum nucleu aprofundat; Curriculum extins; Curriculum elaborat în școală (opționale la nivelul disciplinei, ariei curriculare, mai multor arii curriculare).",
        "I. PRIMAR ȘI GIMNAZIAL: 1. Curriculum aprofundat (în limita maximului din plaja orară, recuperare, aceeași rubrică în catalog); 2. Curriculum extins (obiective/conținuturi cu asterisc *, aceeași rubrică în catalog); 3. Opțional la nivelul disciplinei (rubrică nouă); 4. Opțional la nivelul ariei curriculare (cel puțin 2 discipline din aceeași arie, rubrică nouă); 5. Opțional la nivelul mai multor arii curriculare (cel puțin 2 discipline din arii diferite, rubrică nouă).",
        "II. LICEAL: 1. Curriculum aprofundat (aceeași rubrică în catalog); 2. Curriculum extins (rubrică nouă); 3. Opțional ca disciplină nouă (rubrică nouă); 4. Opțional integrat (rubrică nouă).",
        "III. PROGRAMA DE OPȚIONAL: Argument (max. 1 pag.), Obiective de referință/competențe specifice (5–6), Activități de învățare, Conținuturi, Modalități de evaluare, Bibliografie. Avizată obligatoriu de inspectorul de specialitate după aprobarea în Consiliul de administrație.",
        "IV. MĂSURI PENTRU CREȘTEREA ȘANSELOR: calitatea orelor de trunchi comun, relația profesor-elev, dotarea bazei sportive, sistem competițional intern, lărgirea ariei de specializare, popularizare, programare stabilă, participarea la competiții.",
        "CALENDARUL DISCIPLINELOR OPȚIONALE: Ianuarie (alegere și proiect); Februarie (afișare/comunicare); Martie (informare/consultare, ofertă publică); Aprilie (fișă de opțiuni; IX în prima săptămână după rezultatele finale ale admiterii); Iunie (avizare CA și aprobare I.S.J.)."
      ],
      "flashcards": [
        {
          "q": "Curriculum aprofundat vs. extins",
          "a": "Aprofundat: recuperare/diversificare (aceeași rubrică); Extins: conținuturi cu asterisc (*) (primar/gimnaziu: aceeași rubrică; liceu: rubrică nouă)."
        },
        {
          "q": "Opțional integrat",
          "a": "Disciplină nouă structurată în jurul unei teme integratoare pentru una sau mai multe arii curriculare."
        },
        {
          "q": "Avizarea programei de opțional",
          "a": "Aprobare în Consiliul de administrație + aviz obligatoriu al inspectorului de specialitate (I.S.J.)."
        },
        {
          "q": "Aprilie (calendar opționale)",
          "a": "Depunerea fișei de opțiuni (opționalul devine obligatoriu); clasa IX în prima săptămână după rezultatele finale ale admiterii."
        },
        {
          "q": "Iunie (calendar opționale)",
          "a": "Avizarea de consiliile de administrație și aprobarea de către I.S.J. a programelor."
        },
        {
          "q": "Măsură cheie pentru ore CDS",
          "a": "Calitatea procesului didactic din orele de trunchi comun și dotarea/programarea bazei sportive."
        }
      ],
      "cloze": [
        "1. Curriculumul ______ se aplică la disciplinele cu elemente marcate cu asterisc (*). [extins] — Explicație: Capitolul 24.II.",
        "2. Programa de opțional este aprobată în ______ de administrație. [Consiliul] — Explicație: Al unității școlare.",
        "3. În luna ______ se realizează informarea și consultarea elevilor și părinților. [martie] — Explicație: Calendarul opționalelor.",
        "4. Din momentul prezentării fișei de opțiuni, disciplina opțională devine ______. [obligatorie] — Explicație: Aprilie.",
        "5. Opționalul la nivelul mai multor arii curriculare implică cel puțin două discipline din arii ______. [diferite] — Explicație: Capitolul 24.II.",
        "6. În luna ______ se face avizarea CA și aprobarea programelor de către I.S.J. [iunie] — Explicație: Calendarul opționalelor.",
        "7. Argumentul programei de opțional conține maximum o ______. [pagină] — Explicație: Capitolul 24.II."
      ],
      "quiz": [
        "1. În învățământul primar și gimnazial, curriculumul aprofundat se notează în catalog: a) nu se notează; b) la purtare; c) la aceeași rubrică cu disciplina sursă; d) la rubrică nouă — Răspuns: c. Explicație: Capitolul 24.II.",
        "2. Curriculumul extins vizează în special obiectivele și conținuturile marcate cu: a) bold; b) italic; c) paranteze; d) asterisc (*) — Răspuns: d. Explicație: Capitolul 24.II.",
        "3. Opționalul la nivelul ariei curriculare implică cel puțin: a) o disciplină; b) două discipline din aceeași arie; c) cinci arii; d) niciuna — Răspuns: b. Explicație: Capitolul 24.II.",
        "4. Argumentul programei de opțional are maximum: a) o pagină; b) 5 rânduri; c) 10 pagini; d) 3 volume — Răspuns: a. Explicație: Capitolul 24.II.",
        "5. Avizarea programei de opțional se face obligatoriu de: a) portar; b) primar; c) elevi; d) inspectorul de specialitate — Răspuns: d. Explicație: După aprobarea în Consiliul de administrație.",
        "6. În calendarul opționalelor, afișarea și comunicarea listei ofertelor are loc în: a) septembrie; b) noiembrie; c) februarie; d) august — Răspuns: c. Explicație: Capitolul 24.II.",
        "7. Elevii din clasa a IX-a prezintă opțiunile în aprilie: a) în prima săptămână după rezultatele finale ale admiterii; b) în mai; c) în decembrie; d) în septembrie — Răspuns: a. Explicație: Capitolul 24.II.",
        "8. Aprobarea programelor de opțional de către I.S.J. are loc în: a) martie; b) iunie; c) octombrie; d) ianuarie — Răspuns: b. Explicație: Capitolul 24.II.",
        "9. Opționalul integrat este structurat în jurul: a) unui catalog; b) unui singur exercițiu; c) unei note; d) unei teme integratoare — Răspuns: d. Explicație: Poate viza una sau mai multe arii curriculare.",
        "10. O programă de opțional conține de regulă: a) 2; b) 50; c) 5–6 obiective de referință; d) 0 — Răspuns: c. Explicație: Capitolul 24.II.",
        "11. La liceu, curriculumul extins se notează în catalog: a) la absențe; b) la rubrică nouă; c) la aceeași rubrică; d) nu se notează — Răspuns: b. Explicație: Conform tabelului de la p. 135.",
        "12. În ianuarie are loc: a) alegerea disciplinei opționale și întocmirea proiectului; b) vacanța de vară; c) examenul; d) festivitatea — Răspuns: a. Explicație: Capitolul 24.II."
      ],
      "mistakes": [
        {
          "question": "1. În învățământul primar și gimnazial, curriculumul aprofundat se notează în catalog: a) nu se notează; b) la purtare; c) la aceeași rubrică cu disciplina sursă; d) la rubrică nouă",
          "wrong_option": "d) la rubrică nouă",
          "correct_option": "c) la aceeași rubrică cu disciplina sursă",
          "explanation": "Capitolul 24.II."
        },
        {
          "question": "2. Curriculumul extins vizează în special obiectivele și conținuturile marcate cu: a) bold; b) italic; c) paranteze; d) asterisc (*)",
          "wrong_option": "c) paranteze",
          "correct_option": "d) asterisc (*)",
          "explanation": "Capitolul 24.II."
        },
        {
          "question": "3. Opționalul la nivelul ariei curriculare implică cel puțin: a) o disciplină; b) două discipline din aceeași arie; c) cinci arii; d) niciuna",
          "wrong_option": "a) o disciplină",
          "correct_option": "b) două discipline din aceeași arie",
          "explanation": "Capitolul 24.II."
        },
        {
          "question": "4. Argumentul programei de opțional are maximum: a) o pagină; b) 5 rânduri; c) 10 pagini; d) 3 volume",
          "wrong_option": "c) 10 pagini",
          "correct_option": "a) o pagină",
          "explanation": "Capitolul 24.II."
        },
        {
          "question": "5. Avizarea programei de opțional se face obligatoriu de: a) portar; b) primar; c) elevi; d) inspectorul de specialitate",
          "wrong_option": "b) primar",
          "correct_option": "d) inspectorul de specialitate",
          "explanation": "După aprobarea în Consiliul de administrație."
        },
        {
          "question": "6. În calendarul opționalelor, afișarea și comunicarea listei ofertelor are loc în: a) septembrie; b) noiembrie; c) februarie; d) august",
          "wrong_option": "d) august",
          "correct_option": "c) februarie",
          "explanation": "Capitolul 24.II."
        },
        {
          "question": "7. Elevii din clasa a IX-a prezintă opțiunile în aprilie: a) în prima săptămână după rezultatele finale ale admiterii; b) în mai; c) în decembrie; d) în septembrie",
          "wrong_option": "d) în septembrie",
          "correct_option": "a) în prima săptămână după rezultatele finale ale admiterii",
          "explanation": "Capitolul 24.II."
        },
        {
          "question": "8. Aprobarea programelor de opțional de către I.S.J. are loc în: a) martie; b) iunie; c) octombrie; d) ianuarie",
          "wrong_option": "d) ianuarie",
          "correct_option": "b) iunie",
          "explanation": "Capitolul 24.II."
        },
        {
          "question": "9. Opționalul integrat este structurat în jurul: a) unui catalog; b) unui singur exercițiu; c) unei note; d) unei teme integratoare",
          "wrong_option": "b) unui singur exercițiu",
          "correct_option": "d) unei teme integratoare",
          "explanation": "Poate viza una sau mai multe arii curriculare."
        },
        {
          "question": "10. O programă de opțional conține de regulă: a) 2; b) 50; c) 5–6 obiective de referință; d) 0",
          "wrong_option": "b) 50",
          "correct_option": "c) 5–6 obiective de referință",
          "explanation": "Capitolul 24.II."
        },
        {
          "question": "11. La liceu, curriculumul extins se notează în catalog: a) la absențe; b) la rubrică nouă; c) la aceeași rubrică; d) nu se notează",
          "wrong_option": "c) la aceeași rubrică",
          "correct_option": "b) la rubrică nouă",
          "explanation": "Conform tabelului de la p. 135."
        },
        {
          "question": "12. În ianuarie are loc: a) alegerea disciplinei opționale și întocmirea proiectului; b) vacanța de vară; c) examenul; d) festivitatea",
          "wrong_option": "c) examenul",
          "correct_option": "a) alegerea disciplinei opționale și întocmirea proiectului",
          "explanation": "Capitolul 24.II."
        }
      ],
      "theoryBlocks": [
        {
          "type": "def",
          "runs": [
            {
              "b": "CURRICULUM-UL LA DECIZIA ȘCOLII CUPRINDE:"
            },
            {
              "text": " Curriculum nucleu aprofundat; Curriculum extins; Curriculum elaborat în școală (opționale la nivelul disciplinei, ariei curriculare, mai multor arii curriculare)."
            }
          ]
        },
        {
          "type": "h3",
          "text": "I. Învățământul primar și gimnazial"
        },
        {
          "type": "p",
          "runs": [
            {
              "b": "I. PRIMAR ȘI GIMNAZIAL:"
            },
            {
              "text": " 1. Curriculum aprofundat (în limita maximului din plaja orară, recuperare, aceeași rubrică în catalog); 2. Curriculum extins (obiective/conținuturi cu asterisc *, aceeași rubrică în catalog); 3. Opțional la nivelul disciplinei (rubrică nouă); 4. Opțional la nivelul ariei curriculare (cel puțin 2 discipline din aceeași arie, rubrică nouă); 5. Opțional la nivelul mai multor arii curriculare (cel puțin 2 discipline din arii diferite, rubrică nouă)."
            }
          ]
        },
        {
          "type": "h3",
          "text": "II. Învățământul liceal"
        },
        {
          "type": "p",
          "runs": [
            {
              "b": "II. LICEAL:"
            },
            {
              "text": " 1. Curriculum aprofundat (aceeași rubrică în catalog); 2. Curriculum extins (rubrică nouă); 3. Opțional ca disciplină nouă (rubrică nouă); 4. Opțional integrat (rubrică nouă)."
            }
          ]
        },
        {
          "type": "h3",
          "text": "III. Programa de opțional"
        },
        {
          "type": "p",
          "runs": [
            {
              "b": "III. PROGRAMA DE OPȚIONAL:"
            },
            {
              "text": " Argument (max. 1 pag.), Obiective de referință/competențe specifice (5–6), Activități de învățare, Conținuturi, Modalități de evaluare, Bibliografie. Avizată obligatoriu de inspectorul de specialitate după aprobarea în Consiliul de administrație."
            }
          ]
        },
        {
          "type": "h3",
          "text": "IV. Măsuri pentru creșterea șanselor"
        },
        {
          "type": "p",
          "runs": [
            {
              "b": "IV. MĂSURI PENTRU CREȘTEREA ȘANSELOR:"
            },
            {
              "text": " calitatea orelor de trunchi comun, relația profesor-elev, dotarea bazei sportive, sistem competițional intern, lărgirea ariei de specializare, popularizare, programare stabilă, participarea la competiții."
            }
          ]
        },
        {
          "type": "h3",
          "text": "Calendarul disciplinelor opționale"
        },
        {
          "type": "def",
          "runs": [
            {
              "b": "CALENDARUL DISCIPLINELOR OPȚIONALE:"
            },
            {
              "text": " Ianuarie (alegere și proiect); Februarie (afișare/comunicare); Martie (informare/consultare, ofertă publică); Aprilie (fișă de opțiuni; IX în prima săptămână după rezultatele finale ale admiterii); Iunie (avizare CA și aprobare I.S.J.)."
            }
          ]
        }
      ]
    },
    {
      "code": "25",
      "title": "25. Lovitura de atac pe direcția elanului (Volei) — Însușirea unui procedeu de atac",
      "theory": [
        "1. Volei — Lovitura de atac și Blocajul (p. 137)",
        "25. LOVITURA DE ATAC PE DIRECȚIA ELANULUI (VOLEI) — ÎNSUȘIREA UNUI PROCEDEU DE ATAC: LOVITURA DE ATAC PE DIRECȚIA ELANULUI este utilizată cel mai frecvent, mai ales la nivelul de bază al instruirii, având ca efect trimiterea mingii după lovire pe direcția elanului. Momentele componente ale loviturii de atac sunt: elanul, bătaia, săritura (zborul), lucrul brațelor, lovirea mingii, aterizarea și acțiunea de după aterizare (deplasarea pentru fazele următoare).",
        "Succesiunea exercițiilor",
        "1. Formații de lucru: coloane câte 5; în fața unor linii trasate se execută sărituri cu ducerea brațelor sus, având grijă la aterizare să nu se calce liniile (sărituri cât mai înalte și apropiate de vertical). Dozare 2x8–10 execuții, pauza 30 sec.",
        "2. Formații de lucru: în toată sala, cu fața la perete, fiecare cu o minge; își aruncă mingea în perete, înalt, elan, săritura și prinderea mingii cu brațele întinse sus, pentru obișnuirea lovirii ei la punctul maxim al săriturii și menținerea momentului de plutire; Dozare: 3x8–10 execuții, pauza 2 minute.",
        "3. Formații de lucru: coloane câte 5, execuția elanului stâng–drept (dreptaci), bătaie săritură, pe distanță de 10 m. Dozare: 2–3x10 execuții, pauza 1 minut.",
        "4. Formații de lucru: în toată sala, cu fața la perete, fiecare cu o minge; lovitura de atac doar din brațe, fără elan, din minge ținută cu brațul neîndemânatic oblic sus. Dozare 2–3x8–10 execuții de fiecare, pauza 1 minut.",
        "5. Formații de lucru: șiruri de 3–4 elevi, la fiecare scara fixă, pe care este fixată o minge, la cca 2 m de sol; execută alternativ de la 2 m de scară, elan, bătaie, săritură și lovirea mingii; Dozare: 2–3x10 execuții, pauza 1 minut. Accent pe coordonarea elanului de brațe cu cel de picioare.",
        "6. Formații de lucru: elevii pe două șiruri în zona 4 a fiecărei jumătăți de teren; atac la fileu la o minge susținută de coleg, deasupra fileului (așezat pe un scaun în terenul advers). La început cu fileul la 2,10 m, 2,15 m, 2,24 m; Dozare: 2x8–10 execuții cu schimbarea zonei de atac, respectiv din zona 2.",
        "7. Lovitura de atac din zona 4 și zona 2, din minge ridicată de un jucător din zona 3; 2x1 min, pauza 1 min.",
        "Ordine metodică (fără numerotare)",
        "Sărituri pe loc în fața liniilor trasate cu ducerea brațelor sus și evitarea călcării liniilor la aterizare.",
        "Lovitură de atac doar din brațe, fără elan, din minge ținută oblic sus cu brațul neîndemânatic.",
        "Aruncarea mingii înalt în perete, elan, săritură și prindere cu brațele întinse la punctul maxim.",
        "Execuția elanului stâng–drept (dreptaci) cu bătaie și săritură pe distanța de 10 m.",
        "Elan, bătaie, săritură și lovirea mingii fixate la scara fixă (cca 2 m de sol).",
        "Atac la fileu din zona 4 și zona 2 la minge susținută de pe scaun (2,10 m, 2,15 m, 2,24 m).",
        "Lovitură de atac din zona 4 și zona 2 din minge ridicată de jucătorul din zona 3.",
        "Greșeli frecvente / Repere de corectare (ultimelecapitole-v4.docx)",
        "Călcarea liniilor la aterizare după săritura de atac (evitată prin sărituri apropiate de verticală).",
        "Lipsa coordonării dintre elanul brațelor și cel al picioarelor la desprindere."
      ],
      "theoryBlocks": [
        {
          "type": "h3",
          "text": "1. Volei — Lovitura de atac și Blocajul (p. 137)"
        },
        {
          "type": "def",
          "runs": [
            {
              "b": "25. LOVITURA DE ATAC PE DIRECȚIA ELANULUI (VOLEI) — ÎNSUȘIREA UNUI PROCEDEU DE ATAC:"
            },
            {
              "text": " LOVITURA DE ATAC PE DIRECȚIA ELANULUI este utilizată cel mai frecvent, mai ales la nivelul de bază al instruirii, având ca efect trimiterea mingii după lovire pe direcția elanului. Momentele componente ale loviturii de atac sunt: elanul, bătaia, săritura (zborul), lucrul brațelor, lovirea mingii, aterizarea și acțiunea de după aterizare (deplasarea pentru fazele următoare)."
            }
          ]
        },
        {
          "type": "h4",
          "text": "Succesiunea exercițiilor"
        },
        {
          "type": "ol",
          "items": [
            {
              "runs": [
                {
                  "b": "Formații de lucru: "
                },
                {
                  "text": "coloane câte 5; în fața unor linii trasate se execută sărituri cu ducerea brațelor sus, având grijă la aterizare să nu se calce liniile (sărituri cât mai înalte și apropiate de vertical). Dozare 2x8–10 execuții, pauza 30 sec."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Formații de lucru: "
                },
                {
                  "text": "în toată sala, cu fața la perete, fiecare cu o minge; își aruncă mingea în perete, înalt, elan, săritura și prinderea mingii cu brațele întinse sus, pentru obișnuirea lovirii ei la punctul maxim al săriturii și menținerea momentului de plutire; Dozare: 3x8–10 execuții, pauza 2 minute."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Formații de lucru: "
                },
                {
                  "text": "coloane câte 5, execuția elanului stâng–drept (dreptaci), bătaie săritură, pe distanță de 10 m. Dozare: 2–3x10 execuții, pauza 1 minut."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Formații de lucru: "
                },
                {
                  "text": "în toată sala, cu fața la perete, fiecare cu o minge; lovitura de atac doar din brațe, fără elan, din minge ținută cu brațul neîndemânatic oblic sus. Dozare 2–3x8–10 execuții de fiecare, pauza 1 minut."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Formații de lucru: "
                },
                {
                  "text": "șiruri de 3–4 elevi, la fiecare scara fixă, pe care este fixată o minge, la cca 2 m de sol; execută alternativ de la 2 m de scară, elan, bătaie, săritură și lovirea mingii; Dozare: 2–3x10 execuții, pauza 1 minut. Accent pe coordonarea elanului de brațe cu cel de picioare."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Formații de lucru: "
                },
                {
                  "text": "elevii pe două șiruri în zona 4 a fiecărei jumătăți de teren; atac la fileu la o minge susținută de coleg, deasupra fileului (așezat pe un scaun în terenul advers). La început cu fileul la 2,10 m, 2,15 m, 2,24 m; Dozare: 2x8–10 execuții cu schimbarea zonei de atac, respectiv din zona 2."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Lovitura de atac din zona 4 și zona 2, din minge ridicată de un jucător din zona 3; 2x1 min, pauza 1 min."
                }
              ]
            }
          ]
        },
        {
          "type": "h4",
          "text": "Ordine metodică (fără numerotare)"
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "text": "Sărituri pe loc în fața liniilor trasate cu ducerea brațelor sus și evitarea călcării liniilor la aterizare."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Lovitură de atac doar din brațe, fără elan, din minge ținută oblic sus cu brațul neîndemânatic."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Aruncarea mingii înalt în perete, elan, săritură și prindere cu brațele întinse la punctul maxim."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Execuția elanului stâng–drept (dreptaci) cu bătaie și săritură pe distanța de 10 m."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Elan, bătaie, săritură și lovirea mingii fixate la scara fixă (cca 2 m de sol)."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Atac la fileu din zona 4 și zona 2 la minge susținută de pe scaun (2,10 m, 2,15 m, 2,24 m)."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Lovitură de atac din zona 4 și zona 2 din minge ridicată de jucătorul din zona 3."
                }
              ]
            }
          ]
        },
        {
          "type": "h4",
          "text": "Greșeli frecvente / Repere de corectare (ultimelecapitole-v4.docx)"
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "text": "Călcarea liniilor la aterizare după săritura de atac (evitată prin sărituri apropiate de verticală)."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Lipsa coordonării dintre elanul brațelor și cel al picioarelor la desprindere."
                }
              ]
            }
          ]
        }
      ],
      "flashcards": [
        {
          "front": "Momentele loviturii de atac",
          "back": "Elanul, bătaia, săritura (zborul), lucrul brațelor, lovirea mingii, aterizarea, acțiunea de după aterizare."
        },
        {
          "front": "Înălțimea fileului la inițiere (atac)",
          "back": "2,10 m, 2,15 m, 2,24 m."
        },
        {
          "front": "Efectul loviturii de atac pe direcția elanului",
          "back": "Trimiterea mingii după lovire pe direcția elanului."
        },
        {
          "front": "Elanul pentru dreptaci",
          "back": "Stâng–drept, bătaie și săritură."
        },
        {
          "front": "Mingea la scara fixă",
          "back": "Fixată la cca 2 m de sol."
        }
      ],
      "cloze": [
        "1. Lovitura de atac pe direcția elanului are ca efect trimiterea mingii după lovire pe direcția __________. [elanului]",
        "2. La atacul pe scaun, înălțimile inițiale ale fileului sunt 2,10 m, 2,15 m și __________ m. [2,24]",
        "3. În exercițiul 5 la atac, mingea este fixată pe scara fixă la cca __________ m de sol. [2]",
        "4. Momentele loviturii de atac sunt: elanul, bătaia, săritura, lucrul brațelor, lovirea mingii, __________ și acțiunea de după aterizare. [aterizarea]",
        "5. La execuția elanului pentru dreptaci se folosește succesiunea __________–drept. [stâng]"
      ],
      "quiz": [
        "1. Care este primul moment al loviturii de atac? a) Elanul; b) Bătaia; c) Aterizarea — Răspuns: a — Explicație: Succesiunea începe cu elanul, urmat de bătaie, zbor și lovire.",
        "2. Ce înălțimi inițiale ale fileului sunt menționate la atac? a) 1,80–2,00 m; b) 2,10 m, 2,15 m, 2,24 m; c) 2,43 m fix — Răspuns: b — Explicație: Sunt trecute explicit în exercițiul 6.",
        "3. La ce înălțime este fixată mingea pe scara fixă în ex. 5 atac? a) 1 m; b) 3 m; c) ~2 m — Răspuns: c — Explicație: Mingea este fixată la aproximativ 2 m de sol.",
        "4. Ce se urmărește la aterizarea în ex. 1 atac? a) Să nu se calce liniile; b) Să se cadă pe spate; c) Să se alerge înapoi — Răspuns: a — Explicație: Sinteză editorială din textul lecției (ex. 1): la aterizare se urmărește să nu se calce liniile trasate.",
        "5. Din ce zone se execută atacul în ex. 7? a) Zonele 1 și 6; b) Zonele 4 și 2; c) Zona 5 — Răspuns: b — Explicație: Sinteză editorială din textul lecției (ex. 7): atacul se execută din zona 4 și zona 2, din minge ridicată din zona 3.",
        "6. Ce este lovitura de atac pe direcția elanului? a) Un procedeu rar; b) Doar pentru liberi; c) Cel mai frecvent procedeu la nivel de bază — Răspuns: c — Explicație: Sinteză editorială din textul lecției: procedeul este utilizat cel mai frecvent, mai ales la nivelul de bază al instruirii."
      ],
      "mistakes": [
        {
          "question": "1. Care este primul moment al loviturii de atac? a) Elanul; b) Bătaia; c) Aterizarea",
          "wrong_option": "b) Bătaia",
          "correct_option": "a) Elanul",
          "explanation": "Succesiunea începe cu elanul, urmat de bătaie, zbor și lovire."
        },
        {
          "question": "2. Ce înălțimi inițiale ale fileului sunt menționate la atac? a) 1,80–2,00 m; b) 2,10 m, 2,15 m, 2,24 m; c) 2,43 m fix",
          "wrong_option": "c) 2,43 m fix",
          "correct_option": "b) 2,10 m, 2,15 m, 2,24 m",
          "explanation": "Sunt trecute explicit în exercițiul 6."
        },
        {
          "question": "3. La ce înălțime este fixată mingea pe scara fixă în ex. 5 atac? a) 1 m; b) 3 m; c) ~2 m",
          "wrong_option": "a) 1 m",
          "correct_option": "c) ~2 m",
          "explanation": "Mingea este fixată la aproximativ 2 m de sol."
        },
        {
          "question": "4. Ce se urmărește la aterizarea în ex. 1 atac? a) Să nu se calce liniile; b) Să se cadă pe spate; c) Să se alerge înapoi",
          "wrong_option": "b) Să se cadă pe spate",
          "correct_option": "a) Să nu se calce liniile",
          "explanation": "Sinteză editorială din textul lecției (ex. 1): la aterizare se urmărește să nu se calce liniile trasate."
        },
        {
          "question": "5. Din ce zone se execută atacul în ex. 7? a) Zonele 1 și 6; b) Zonele 4 și 2; c) Zona 5",
          "wrong_option": "c) Zona 5",
          "correct_option": "b) Zonele 4 și 2",
          "explanation": "Sinteză editorială din textul lecției (ex. 7): atacul se execută din zona 4 și zona 2, din minge ridicată din zona 3."
        },
        {
          "question": "6. Ce este lovitura de atac pe direcția elanului? a) Un procedeu rar; b) Doar pentru liberi; c) Cel mai frecvent procedeu la nivel de bază",
          "wrong_option": "a) Un procedeu rar",
          "correct_option": "c) Cel mai frecvent procedeu la nivel de bază",
          "explanation": "Sinteză editorială din textul lecției: procedeul este utilizat cel mai frecvent, mai ales la nivelul de bază al instruirii."
        }
      ]
    },
    {
      "code": "26",
      "title": "26. Blocajul (Volei) — Însușirea unui procedeu tehnic de apărare",
      "theory": [
        "1. Volei — Lovitura de atac și Blocajul (p. 137)",
        "26. BLOCAJUL (VOLEI) — ÎNSUȘIREA UNUI PROCEDEU TEHNIC DE APĂRARE:",
        "Succesiunea exercițiilor",
        "1. Formație de lucru: în linie câte 5; sărituri la blocaj fără minge, la fileu, de pe loc și apoi cu deplasare cu pas adăugat, spre stânga și spre dreapta, paralel cu fileul, lucru frontal; 2x8–10 execuții, pauză 1 min.",
        "2. Formația de lucru: în coloană câte doi. Elevii se deplasează în jurul terenului (alergare ușoară), la semnal sonor se grupează câte doi și execută săritură ca pentru blocaj, cu bătaia palmelor sus; 2x1 min, pauză mers 30 sec.",
        "3. Formația de lucru: câte doi jucători la fileu, pe două zone apropiate, sar la blocaj, se retrag, oblic la linia de 3 m, cu spatele și schimbă locurile reluând săriturile la blocaj, dar pe zona cealaltă; 2x8–10 execuții, pauză 30 sec.",
        "4. Formația de lucru: pe perechi, cu o minge, de o parte și de alta a fileului; blocaj efectuat la minge aruncată de coleg și inversarea rolurilor; 2–3x8–10 execuții, pauză 1 min.",
        "5. Formația de lucru: în coloană câte unul; pe două scări fixe, se așază câte o minge în golul din scară, la 2 m de sol, unde pe rând, fiecare elev execută de 6–8 ori blocaj cu deplasare stânga–dreapta la fiecare scară; două serii, pauză pasivă 1 min.",
        "6. Formația de lucru: în coloană câte unul. Blocaj la minge ținută de partener deasupra fileului, cu deplasare spre dreapta din zona 4 (și invers spre stânga din zona 2); 2x2x1 min, pauză 1 min cu schimbarea rolurilor în terenul A și B.",
        "7. Pasă la ridicător, ridicare, atac dirijat, blocaj în 2 pe zona 2 a terenului A și blocaj individual în zona 2 a terenului B; cel care a atacat rămâne la blocaj (sau rotează spre dreapta) și trece la coada șirului opus, 2–3x3 min, pauză 2 min.",
        "Ordine metodică (fără numerotare)",
        "Sărituri la blocaj fără minge, de pe loc și cu pas adăugat paralel cu fileul.",
        "Alergare ușoară în jurul terenului, grupare câte doi la semnal și săritură cu bătaia palmelor sus.",
        "Blocaj la minge ținută de partener deasupra fileului cu deplasare din zona 4 și zona 2.",
        "Blocaj la minge aruncată de coleg de o parte și de alta a fileului, cu inversarea rolurilor.",
        "Sărituri la blocaj cu retragere oblică cu spatele la linia de 3 m și schimbarea zonei.",
        "Blocaj cu deplasare stânga–dreapta la două scări fixe (minge la 2 m).",
        "Structură de joc: pasă la ridicător, ridicare, atac dirijat, blocaj în 2 și blocaj individual.",
        "Greșeli frecvente / Repere de corectare (ultimelecapitole-v4.docx)",
        "Încrucișarea picioarelor sau pierderea orientării frontale la deplasarea laterală pentru blocaj."
      ],
      "theoryBlocks": [
        {
          "type": "h3",
          "text": "1. Volei — Lovitura de atac și Blocajul (p. 137)"
        },
        {
          "type": "def",
          "runs": [
            {
              "b": "26. BLOCAJUL (VOLEI) — ÎNSUȘIREA UNUI PROCEDEU TEHNIC DE APĂRARE:"
            }
          ]
        },
        {
          "type": "h4",
          "text": "Succesiunea exercițiilor"
        },
        {
          "type": "ol",
          "items": [
            {
              "runs": [
                {
                  "text": "Formație de lucru: în linie câte 5; sărituri la blocaj fără minge, la fileu, de pe loc și apoi cu deplasare cu pas adăugat, spre stânga și spre dreapta, paralel cu fileul, lucru frontal; 2x8–10 execuții, pauză 1 min."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Formația de lucru: "
                },
                {
                  "text": "în coloană câte doi. Elevii se deplasează în jurul terenului (alergare ușoară), la semnal sonor se grupează câte doi și execută săritură ca pentru blocaj, cu bătaia palmelor sus; 2x1 min, pauză mers 30 sec."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Formația de lucru: "
                },
                {
                  "text": "câte doi jucători la fileu, pe două zone apropiate, sar la blocaj, se retrag, oblic la linia de 3 m, cu spatele și schimbă locurile reluând săriturile la blocaj, dar pe zona cealaltă; 2x8–10 execuții, pauză 30 sec."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Formația de lucru: "
                },
                {
                  "text": "pe perechi, cu o minge, de o parte și de alta a fileului; blocaj efectuat la minge aruncată de coleg și inversarea rolurilor; 2–3x8–10 execuții, pauză 1 min."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Formația de lucru: "
                },
                {
                  "text": "în coloană câte unul; pe două scări fixe, se așază câte o minge în golul din scară, la 2 m de sol, unde pe rând, fiecare elev execută de 6–8 ori blocaj cu deplasare stânga–dreapta la fiecare scară; două serii, pauză pasivă 1 min."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Formația de lucru: "
                },
                {
                  "text": "în coloană câte unul. Blocaj la minge ținută de partener deasupra fileului, cu deplasare spre dreapta din zona 4 (și invers spre stânga din zona 2); 2x2x1 min, pauză 1 min cu schimbarea rolurilor în terenul A și B."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Pasă la ridicător, ridicare, atac dirijat, blocaj în 2 pe zona 2 a terenului A și blocaj individual în zona 2 a terenului B; cel care a atacat rămâne la blocaj (sau rotează spre dreapta) și trece la coada șirului opus, 2–3x3 min, pauză 2 min."
                }
              ]
            }
          ]
        },
        {
          "type": "h4",
          "text": "Ordine metodică (fără numerotare)"
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "text": "Sărituri la blocaj fără minge, de pe loc și cu pas adăugat paralel cu fileul."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Alergare ușoară în jurul terenului, grupare câte doi la semnal și săritură cu bătaia palmelor sus."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Blocaj la minge ținută de partener deasupra fileului cu deplasare din zona 4 și zona 2."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Blocaj la minge aruncată de coleg de o parte și de alta a fileului, cu inversarea rolurilor."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Sărituri la blocaj cu retragere oblică cu spatele la linia de 3 m și schimbarea zonei."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Blocaj cu deplasare stânga–dreapta la două scări fixe (minge la 2 m)."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Structură de joc: pasă la ridicător, ridicare, atac dirijat, blocaj în 2 și blocaj individual."
                }
              ]
            }
          ]
        },
        {
          "type": "h4",
          "text": "Greșeli frecvente / Repere de corectare (ultimelecapitole-v4.docx)"
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "text": "Încrucișarea picioarelor sau pierderea orientării frontale la deplasarea laterală pentru blocaj."
                }
              ]
            }
          ]
        }
      ],
      "flashcards": [
        {
          "front": "Deplasarea la blocaj",
          "back": "Pas adăugat paralel cu fileul, lucru frontal."
        },
        {
          "front": "Retragerea după blocaj (ex. 3)",
          "back": "Oblic la linia de 3 m, cu spatele, schimbând zona."
        },
        {
          "front": "Blocajul în zonă (ex. 6)",
          "back": "Deplasare spre dreapta din zona 4 și invers spre stânga din zona 2."
        }
      ],
      "cloze": [
        "1. Deplasarea la blocaj se face cu pas __________. [adăugat]",
        "2. În exercițiul 3 la blocaj, retragerea se face oblic la linia de __________ m. [3]"
      ],
      "quiz": [
        "1. Cu ce deplasare se lucrează la blocaj pe lângă fileu? a) Pas adăugat; b) Pas încrucișat; c) Pas săltat — Răspuns: a — Explicație: Pasul adăugat menține orientarea frontală spre fileu.",
        "2. Cum se retrage blocantul în exercițiul 3? a) În alergare spre linia de fund; b) Cu spatele, oblic la linia de 3 m; c) Nu se retrage — Răspuns: b — Explicație: Retragerea oblică cu spatele păstrează controlul vizual.",
        "3. Care este pauza în ex. 4 blocaj? a) 10 sec; b) 5 min; c) 1 min — Răspuns: c — Explicație: Sinteză editorială din textul lecției (ex. 4): dozarea este 2–3×8–10 execuții, pauză 1 min.",
        "4. Ce se exersează în ex. 2 blocaj? a) Săritura cu bătaia palmelor sus; b) Serviciul de sus; c) Preluarea de jos — Răspuns: a — Explicație: Sinteză editorială din textul lecției (ex. 2): la semnal sonor elevii se grupează câte doi și execută săritură ca pentru blocaj, cu bătaia palmelor sus."
      ],
      "mistakes": [
        {
          "question": "1. Cu ce deplasare se lucrează la blocaj pe lângă fileu? a) Pas adăugat; b) Pas încrucișat; c) Pas săltat",
          "wrong_option": "b) Pas încrucișat",
          "correct_option": "a) Pas adăugat",
          "explanation": "Pasul adăugat menține orientarea frontală spre fileu."
        },
        {
          "question": "2. Cum se retrage blocantul în exercițiul 3? a) În alergare spre linia de fund; b) Cu spatele, oblic la linia de 3 m; c) Nu se retrage",
          "wrong_option": "c) Nu se retrage",
          "correct_option": "b) Cu spatele, oblic la linia de 3 m",
          "explanation": "Retragerea oblică cu spatele păstrează controlul vizual."
        },
        {
          "question": "3. Care este pauza în ex. 4 blocaj? a) 10 sec; b) 5 min; c) 1 min",
          "wrong_option": "a) 10 sec",
          "correct_option": "c) 1 min",
          "explanation": "Sinteză editorială din textul lecției (ex. 4): dozarea este 2–3×8–10 execuții, pauză 1 min."
        },
        {
          "question": "4. Ce se exersează în ex. 2 blocaj? a) Săritura cu bătaia palmelor sus; b) Serviciul de sus; c) Preluarea de jos",
          "wrong_option": "b) Serviciul de sus",
          "correct_option": "a) Săritura cu bătaia palmelor sus",
          "explanation": "Sinteză editorială din textul lecției (ex. 2): la semnal sonor elevii se grupează câte doi și execută săritură ca pentru blocaj, cu bătaia palmelor sus."
        }
      ]
    },
    {
      "code": "27",
      "title": "27. Săritura în lungime cu elan de 1½ pași (Atletism) — Învățare",
      "theory": [
        "2. Atletism — Săritura în lungime cu elan de 1½ pași și Alergarea de rezistență (pp. 137–139)",
        "27. SĂRITURA ÎN LUNGIME CU ELAN CU 1½ PAȘI — ÎNVĂȚARE (Succesiunea predării săriturii în lungime cu 1 1/2):",
        "Succesiunea predării săriturii în lungime cu 1½ pași",
        "1. Formația de lucru: în coloană câte trei, bătaie și desprindere repetate, precedate de trei, apoi de cinci pași de alergare, cu aterizare pe piciorul de avântare, 4–6x; pauză pasivă 45 sec; se va lucra pe lățimea gropii;",
        "2. Formația de lucru: în linie pe trei rânduri, trecere cu pas sărit peste linii trasate pe sol sau peste diferite obstacole joase (10–12 linii; bețe), 3–4x; pauză pasivă 45 sec;",
        "3. Formația de lucru: în linie pe două rânduri, din alergare la interval de trei–cinci pași execută pas săltat cu desprindere înaltă, 3x10–15 m; pauză pasivă 30 sec.",
        "4. Formația de lucru: în coloană câte unul, cu elan de 5–7 pași, sărituri peste diferite obstacole cu înălțimea de 40–60 cm și aterizare pe ambele picioare în groapa de nisip (sau pe saltele), 4–5x; pauză pasivă 30 sec.",
        "5. Formația de lucru: în coloană câte unul, cu elan de 7–9 pași, desprindere cu aterizare în groapa de nisip în ghemuit, 3–4x; pauză pasivă 30 sec;",
        "6. Formația de lucru: în coloană câte unul, cu elan de 5–7, 9–11, 13–15 pași de alergare, săritură cu bătaie liberă, zbor și aterizare în poziția «fandat». Se insistă, pe lângă «avântare» și «impulsie», pe poziția avansată a bazinului, contactul cu nisipul fiind luat în primul rând pe piciorul pendulant, apoi aproape în același timp pe piciorul de bătaie. 3–4x; pauză pasivă 30–40 sec;",
        "7. Formația de lucru: în coloană câte unul «Cine totalizează cele mai multe puncte»: se efectuează sărituri cu elan complet și aterizare într-o zonă cât mai îndepărtată. În groapa de nisip se trasează linii din 30 în 30 cm, care delimitează anumite zone: prima zonă are un punct, a doua două puncte etc. Câștigă cine a acumulat cele mai multe puncte, 3–4x; pauză pasivă 30 sec;",
        "8. Formația de lucru: în coloană câte unul, sărituri în lungime cu elan complet de 13–15 pași cu accent pe ritmul ultimilor pași și bătaie pe prag, apoi cu accent pe accelerarea uniformă a alergării pe lungimea elanului 3–4x; pauză pasivă 30 sec.",
        "Ordine metodică (fără numerotare)",
        "Bătaie și desprindere repetate precedate de 3–5 pași, cu aterizare pe piciorul de avântare.",
        "Trecere cu pas sărit peste 10–12 linii sau obstacole joase.",
        "Pas săltat cu desprindere înaltă din alergare (3x10–15 m).",
        "Sărituri cu elan de 5–7 pași peste obstacole de 40–60 cm, aterizare pe ambele picioare.",
        "Desprindere cu elan de 7–9 pași și aterizare în ghemuit.",
        "Săritură cu elan variabil (5–15 pași) și aterizare în poziția «fandat».",
        "Concurs «Cine totalizează cele mai multe puncte» pe zone de 30 cm.",
        "Sărituri cu elan complet de 13–15 pași cu accent pe ritmul ultimilor pași și bătaia pe prag.",
        "Greșeli frecvente / Repere de corectare (ultimelecapitole-v4.docx)",
        "Căderea înapoi la aterizarea în groapa de nisip (corectată prin banda elastică la ~20 cm).",
        "Notă sursă: ultimelecapitole-v4.docx menționează «banda elastică la ~20 cm» fără a preciza exact dacă reprezintă înălțimea față de nisip/sol sau distanța față de un alt reper."
      ],
      "theoryBlocks": [
        {
          "type": "h3",
          "text": "2. Atletism — Săritura în lungime cu elan de 1½ pași și Alergarea de rezistență (pp. 137–139)"
        },
        {
          "type": "def",
          "runs": [
            {
              "b": "27. SĂRITURA ÎN LUNGIME CU ELAN CU 1½ PAȘI — ÎNVĂȚARE (Succesiunea predării săriturii în lungime cu 1 1/2):"
            }
          ]
        },
        {
          "type": "h4",
          "text": "Succesiunea predării săriturii în lungime cu 1½ pași"
        },
        {
          "type": "ol",
          "items": [
            {
              "runs": [
                {
                  "b": "Formația de lucru: "
                },
                {
                  "text": "în coloană câte trei, bătaie și desprindere repetate, precedate de trei, apoi de cinci pași de alergare, cu aterizare pe piciorul de avântare, 4–6x; pauză pasivă 45 sec; se va lucra pe lățimea gropii;"
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Formația de lucru: "
                },
                {
                  "text": "în linie pe trei rânduri, trecere cu pas sărit peste linii trasate pe sol sau peste diferite obstacole joase (10–12 linii; bețe), 3–4x; pauză pasivă 45 sec;"
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Formația de lucru: "
                },
                {
                  "text": "în linie pe două rânduri, din alergare la interval de trei–cinci pași execută pas săltat cu desprindere înaltă, 3x10–15 m; pauză pasivă 30 sec."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Formația de lucru: "
                },
                {
                  "text": "în coloană câte unul, cu elan de 5–7 pași, sărituri peste diferite obstacole cu înălțimea de 40–60 cm și aterizare pe ambele picioare în groapa de nisip (sau pe saltele), 4–5x; pauză pasivă 30 sec."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Formația de lucru: "
                },
                {
                  "text": "în coloană câte unul, cu elan de 7–9 pași, desprindere cu aterizare în groapa de nisip în ghemuit, 3–4x; pauză pasivă 30 sec;"
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Formația de lucru: "
                },
                {
                  "text": "în coloană câte unul, cu elan de 5–7, 9–11, 13–15 pași de alergare, săritură cu bătaie liberă, zbor și aterizare în poziția «fandat». Se insistă, pe lângă «avântare» și «impulsie», pe poziția avansată a bazinului, contactul cu nisipul fiind luat în primul rând pe piciorul pendulant, apoi aproape în același timp pe piciorul de bătaie. 3–4x; pauză pasivă 30–40 sec;"
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Formația de lucru: "
                },
                {
                  "text": "în coloană câte unul «Cine totalizează cele mai multe puncte»: se efectuează sărituri cu elan complet și aterizare într-o zonă cât mai îndepărtată. În groapa de nisip se trasează linii din 30 în 30 cm, care delimitează anumite zone: prima zonă are un punct, a doua două puncte etc. Câștigă cine a acumulat cele mai multe puncte, 3–4x; pauză pasivă 30 sec;"
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Formația de lucru: "
                },
                {
                  "text": "în coloană câte unul, sărituri în lungime cu elan complet de 13–15 pași cu accent pe ritmul ultimilor pași și bătaie pe prag, apoi cu accent pe accelerarea uniformă a alergării pe lungimea elanului 3–4x; pauză pasivă 30 sec."
                }
              ]
            }
          ]
        },
        {
          "type": "h4",
          "text": "Ordine metodică (fără numerotare)"
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "text": "Bătaie și desprindere repetate precedate de 3–5 pași, cu aterizare pe piciorul de avântare."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Trecere cu pas sărit peste 10–12 linii sau obstacole joase."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Pas săltat cu desprindere înaltă din alergare (3x10–15 m)."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Sărituri cu elan de 5–7 pași peste obstacole de 40–60 cm, aterizare pe ambele picioare."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Desprindere cu elan de 7–9 pași și aterizare în ghemuit."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Săritură cu elan variabil (5–15 pași) și aterizare în poziția «fandat»."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Concurs «Cine totalizează cele mai multe puncte» pe zone de 30 cm."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Sărituri cu elan complet de 13–15 pași cu accent pe ritmul ultimilor pași și bătaia pe prag."
                }
              ]
            }
          ]
        },
        {
          "type": "h4",
          "text": "Greșeli frecvente / Repere de corectare (ultimelecapitole-v4.docx)"
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "text": "Căderea înapoi la aterizarea în groapa de nisip (corectată prin banda elastică la ~20 cm)."
                }
              ]
            }
          ]
        },
        {
          "type": "p",
          "runs": [
            {
              "b": "Notă sursă: "
            },
            {
              "text": "ultimelecapitole-v4.docx menționează «banda elastică la ~20 cm» fără a preciza exact dacă reprezintă înălțimea față de nisip/sol sau distanța față de un alt reper."
            }
          ]
        }
      ],
      "flashcards": [
        {
          "front": "Elanul la săritura în lungime (ex. 8)",
          "back": "13–15 pași, accent pe ritmul ultimilor pași și bătaie pe prag."
        },
        {
          "front": "Aterizarea în ex. 6 (lungime)",
          "back": "Poziția «fandat»; contactul cu nisipul pe piciorul pendulant, apoi aproape simultan pe cel de bătaie."
        },
        {
          "front": "Banda elastică la aterizare (lungime)",
          "back": "Așezată la ~20 cm pentru a obliga ridicarea picioarelor."
        },
        {
          "front": "Zonele de punctaj (ex. 7)",
          "back": "Linii trasate din 30 în 30 cm."
        }
      ],
      "cloze": [
        "1. La săritura în lungime cu elan complet (ex. 8), elanul are __________ pași. [13–15]",
        "2. Banda elastică la aterizare se așază la aproximativ __________ cm. [20]",
        "3. În exercițiul 6, aterizarea se face în poziția «__________». [fandat]"
      ],
      "quiz": [
        "1. Ce elan are exercițiul 8 la săritura în lungime? a) 3–5 pași; b) 13–15 pași; c) 30 pași — Răspuns: b — Explicație: Exercițiul 8 folosește elan complet de 13–15 pași.",
        "2. Care este poziția de aterizare în ex. 6 lungime? a) Pe spate; b) Pe genunchi; c) «Fandat» — Răspuns: c — Explicație: Sinteză editorială din textul lecției (ex. 6): aterizare în poziția «fandat», contactul inițial fiind pe piciorul pendulant.",
        "3. Ce accent are ex. 8 lungime? a) Ritmul ultimilor pași și bătaia pe prag; b) Oprirea bruscă; c) Mersul — Răspuns: a — Explicație: Sinteză editorială din textul lecției (ex. 8): accent pe ritmul ultimilor pași și bătaie pe prag, apoi pe accelerarea uniformă a elanului.",
        "4. Ce se urmărește în ex. 7 lungime? a) Timpul; b) Punctajul pe zone de 30 cm; c) Stilul liber — Răspuns: b — Explicație: Sinteză editorială din textul lecției (ex. 7): «Cine totalizează cele mai multe puncte», cu linii din 30 în 30 cm în groapa de nisip.",
        "5. La ce interval se trasează liniile în concursul din ex. 7? a) 10 cm; b) 30 cm; c) 100 cm — Răspuns: b — Explicație: Din 30 în 30 cm."
      ],
      "mistakes": [
        {
          "question": "1. Ce elan are exercițiul 8 la săritura în lungime? a) 3–5 pași; b) 13–15 pași; c) 30 pași",
          "wrong_option": "c) 30 pași",
          "correct_option": "b) 13–15 pași",
          "explanation": "Exercițiul 8 folosește elan complet de 13–15 pași."
        },
        {
          "question": "2. Care este poziția de aterizare în ex. 6 lungime? a) Pe spate; b) Pe genunchi; c) «Fandat»",
          "wrong_option": "a) Pe spate",
          "correct_option": "c) «Fandat»",
          "explanation": "Sinteză editorială din textul lecției (ex. 6): aterizare în poziția «fandat», contactul inițial fiind pe piciorul pendulant."
        },
        {
          "question": "3. Ce accent are ex. 8 lungime? a) Ritmul ultimilor pași și bătaia pe prag; b) Oprirea bruscă; c) Mersul",
          "wrong_option": "b) Oprirea bruscă",
          "correct_option": "a) Ritmul ultimilor pași și bătaia pe prag",
          "explanation": "Sinteză editorială din textul lecției (ex. 8): accent pe ritmul ultimilor pași și bătaie pe prag, apoi pe accelerarea uniformă a elanului."
        },
        {
          "question": "4. Ce se urmărește în ex. 7 lungime? a) Timpul; b) Punctajul pe zone de 30 cm; c) Stilul liber",
          "wrong_option": "c) Stilul liber",
          "correct_option": "b) Punctajul pe zone de 30 cm",
          "explanation": "Sinteză editorială din textul lecției (ex. 7): «Cine totalizează cele mai multe puncte», cu linii din 30 în 30 cm în groapa de nisip."
        },
        {
          "question": "5. La ce interval se trasează liniile în concursul din ex. 7? a) 10 cm; b) 30 cm; c) 100 cm",
          "wrong_option": "a) 10 cm",
          "correct_option": "b) 30 cm",
          "explanation": "Din 30 în 30 cm."
        }
      ]
    },
    {
      "code": "28",
      "title": "28. Exerciții pentru însușirea alergării de rezistență (Pasul alergător lansat de semifond–fond)",
      "theory": [
        "28. EXERCIȚII PENTRU ÎNSUȘIREA ALERGĂRII DE REZISTENȚĂ (Pasul alergător lansat de semifond–fond)",
        "Descriere / Conținut: Include exerciții de respirație, controlul brațelor, alternări de tempo, alergare în grup și învățarea startului înalt.",
        "Notă sursă (capitole25-34.docx): Introducerea menționează «învățarea startului înalt», însă cele 8 exerciții transmise nu includ exerciții dedicate pentru startul înalt. Sintezele suplimentare din v28 pentru alergarea de viteză și săritura în înălțime (material parțial) sunt păstrate separat în pachetul de sinteză parțială pentru subtemele rămase din cap-33.",
        "Exerciții (numerotare originală)",
        "1. Formația de lucru: în linie câte 6–8 elevi, de pe loc și din mers - exerciții de respirație - 2 timpi inspirație - 2 timpi expirație - 2 timpi inspirație - 3 timpi expirație - 3 timpi inspirație - 3 timpi expirație. Execuția se face la semnal sonor, 2x3 min, pauză pasivă 30 sec.",
        "2. Formația de lucru: în linie câte 6–8 elevi, la semnal sonor, de pe loc, din mers și din alergare controlul mișcării brațelor (economică și corectă); 3x1 min–1 min 30 sec, pauză pasivă 30 sec.",
        "3. Formația de lucru: în linie câte 6–8 elevi, mers cu pasul întins și trecere în alergare ușoară, 2–3x, pauză pasivă 30 sec–1 min. Se efectuează sub formă de alternări cu trecere de la mersul obișnuit la cel cu pasul întins mărind frecvența până la limita supertabilității și drept consecință trecerea în alergare cu același tempo, apoi revenire la mers.",
        "4. Formația de lucru: în șir câte 6–8 elevi, alergare cu schimbarea repetată a tempoului pe teren împărțit în 3 zone a câte 40 m fiecare, cu plecare la semnal vizual - în prima zonă alergare ușoară, în a doua zonă alergare în tempo susținut, în a treia zonă mers cu exerciții de respirație, 2–3x, pauză activă 1–1,30 min;",
        "5. Formația de lucru: în linie câte 6–8 elevi, alergare cu menținerea tempoului pe distanțe ce cresc progresiv - 50 m în 18 sec, 100 m în 36 sec, 150 m în 54 sec, 200 m în 72 sec, 2–3x, pauză activă 1–2 min, plecare la semnal sonor;",
        "6. Formația de lucru: în linie câte 6–8 elevi, alergare pe linia marcată a culoarului (se va atrage atenția asupra așezării tălpilor - paralel cu axa alergării), tempo 2/4, 3–4x50 m, pauză 1 min (revenire în mers la linia de plecare), plecare la semnal sonor;",
        "7. Formația de lucru: grupe de 6–8 elevi „Ghicește timpul realizat” - alergare în tempo moderat pe distanța de 100–200 m. La sfârșitul fiecărei porțiuni elevii trebuie să aprecieze timpul realizat. Plecarea se face la semnal sonor, 3–4x, pauză 1–1,30 min;",
        "8. Formația de lucru: grupe de 6–8 elevi, alergare în tempo moderat pe distanța de 100 m tempo 2/4 - plecare la semnal sonor, 4–5x, pauză (mers) 1 min. Accent pe coordonarea intersegmentară încrucișată a brațelor cu picioarele.",
        "Ordine metodică (fără numerotare)",
        "Exerciții de respirație (2/2, 2/3, 3/3 timpi) de pe loc și din mers.",
        "Controlul mișcării brațelor de pe loc, din mers și din alergare.",
        "Alternări mers obișnuit – pas întins – alergare ușoară.",
        "Alergare pe 3 zone de 40 m cu schimbarea tempoului și respirație.",
        "Menținerea tempoului pe distanțe progresive (50 m, 100 m, 150 m, 200 m).",
        "Alergare pe linia marcată cu tălpile paralele cu axa alergării.",
        "Jocul «Ghicește timpul realizat» (100–200 m) și alergare în grup (100 m, tempo 2/4).",
        "Greșeli frecvente / Repere de corectare (ultimelecapitole-v4.docx)",
        "Alergarea sărită în cadrul exercițiilor de rezistență (80–150 m)."
      ],
      "theoryBlocks": [
        {
          "type": "h3",
          "text": "28. EXERCIȚII PENTRU ÎNSUȘIREA ALERGĂRII DE REZISTENȚĂ (Pasul alergător lansat de semifond–fond)"
        },
        {
          "type": "def",
          "runs": [
            {
              "b": "Descriere / Conținut: "
            },
            {
              "text": "Include exerciții de respirație, controlul brațelor, alternări de tempo, alergare în grup și învățarea startului înalt."
            }
          ]
        },
        {
          "type": "p",
          "runs": [
            {
              "b": "Notă sursă (capitole25-34.docx): "
            },
            {
              "text": "Introducerea menționează «învățarea startului înalt», însă cele 8 exerciții transmise nu includ exerciții dedicate pentru startul înalt. Sintezele suplimentare din v28 pentru alergarea de viteză și săritura în înălțime (material parțial) sunt păstrate separat în pachetul de sinteză parțială pentru subtemele rămase din cap-33."
            }
          ]
        },
        {
          "type": "h4",
          "text": "Exerciții (numerotare originală)"
        },
        {
          "type": "ol",
          "items": [
            {
              "runs": [
                {
                  "b": "Formația de lucru: "
                },
                {
                  "text": "în linie câte 6–8 elevi, de pe loc și din mers - exerciții de respirație - 2 timpi inspirație - 2 timpi expirație - 2 timpi inspirație - 3 timpi expirație - 3 timpi inspirație - 3 timpi expirație. Execuția se face la semnal sonor, 2x3 min, pauză pasivă 30 sec."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Formația de lucru: "
                },
                {
                  "text": "în linie câte 6–8 elevi, la semnal sonor, de pe loc, din mers și din alergare controlul mișcării brațelor (economică și corectă); 3x1 min–1 min 30 sec, pauză pasivă 30 sec."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Formația de lucru: "
                },
                {
                  "text": "în linie câte 6–8 elevi, mers cu pasul întins și trecere în alergare ușoară, 2–3x, pauză pasivă 30 sec–1 min. Se efectuează sub formă de alternări cu trecere de la mersul obișnuit la cel cu pasul întins mărind frecvența până la limita supertabilității și drept consecință trecerea în alergare cu același tempo, apoi revenire la mers."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Formația de lucru: "
                },
                {
                  "text": "în șir câte 6–8 elevi, alergare cu schimbarea repetată a tempoului pe teren împărțit în 3 zone a câte 40 m fiecare, cu plecare la semnal vizual - în prima zonă alergare ușoară, în a doua zonă alergare în tempo susținut, în a treia zonă mers cu exerciții de respirație, 2–3x, pauză activă 1–1,30 min;"
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Formația de lucru: "
                },
                {
                  "text": "în linie câte 6–8 elevi, alergare cu menținerea tempoului pe distanțe ce cresc progresiv - 50 m în 18 sec, 100 m în 36 sec, 150 m în 54 sec, 200 m în 72 sec, 2–3x, pauză activă 1–2 min, plecare la semnal sonor;"
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Formația de lucru: "
                },
                {
                  "text": "în linie câte 6–8 elevi, alergare pe linia marcată a culoarului (se va atrage atenția asupra așezării tălpilor - paralel cu axa alergării), tempo 2/4, 3–4x50 m, pauză 1 min (revenire în mers la linia de plecare), plecare la semnal sonor;"
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Formația de lucru: "
                },
                {
                  "text": "grupe de 6–8 elevi „Ghicește timpul realizat” - alergare în tempo moderat pe distanța de 100–200 m. La sfârșitul fiecărei porțiuni elevii trebuie să aprecieze timpul realizat. Plecarea se face la semnal sonor, 3–4x, pauză 1–1,30 min;"
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Formația de lucru: "
                },
                {
                  "text": "grupe de 6–8 elevi, alergare în tempo moderat pe distanța de 100 m tempo 2/4 - plecare la semnal sonor, 4–5x, pauză (mers) 1 min. Accent pe coordonarea intersegmentară încrucișată a brațelor cu picioarele."
                }
              ]
            }
          ]
        },
        {
          "type": "h4",
          "text": "Ordine metodică (fără numerotare)"
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "text": "Exerciții de respirație (2/2, 2/3, 3/3 timpi) de pe loc și din mers."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Controlul mișcării brațelor de pe loc, din mers și din alergare."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Alternări mers obișnuit – pas întins – alergare ușoară."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Alergare pe 3 zone de 40 m cu schimbarea tempoului și respirație."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Menținerea tempoului pe distanțe progresive (50 m, 100 m, 150 m, 200 m)."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Alergare pe linia marcată cu tălpile paralele cu axa alergării."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Jocul «Ghicește timpul realizat» (100–200 m) și alergare în grup (100 m, tempo 2/4)."
                }
              ]
            }
          ]
        },
        {
          "type": "h4",
          "text": "Greșeli frecvente / Repere de corectare (ultimelecapitole-v4.docx)"
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "text": "Alergarea sărită în cadrul exercițiilor de rezistență (80–150 m)."
                }
              ]
            }
          ]
        }
      ],
      "flashcards": [
        {
          "front": "Respirația la rezistență",
          "back": "2/3 timpi inspirație–expirație; la distanțe lungi expirația este mai lungă."
        },
        {
          "front": "Joc metodic la rezistență",
          "back": "«Ghicește timpul realizat» pe 100–200 m."
        },
        {
          "front": "Coordonarea la alergare",
          "back": "Încrucișată a brațelor cu picioarele; contact pe pingea sau toată talpa."
        },
        {
          "front": "Așezarea tălpilor (ex. 6)",
          "back": "Paralel cu axa alergării."
        }
      ],
      "cloze": [
        "1. La rezistență, ritmul respirator se învață când distanțele depășesc __________ m. [200]",
        "2. Jocul metodic de rezistență pe 100–200 m se numește «Ghicește __________ realizat». [timpul]",
        "3. Tălpile se așază __________ cu axa alergării. [paralel]"
      ],
      "quiz": [
        "1. Ce se evită la alergarea de rezistență (80–150 m)? a) Alergarea sărită; b) Controlul pașilor; c) Respirația — Răspuns: a",
        "2. La ce distanță se învață ritmul respirator? a) Sub 50 m; b) Peste 200 m; c) 10 m — Răspuns: b",
        "3. Cum se așază tălpile pe linia marcată (ex. 6 rezistență)? a) Perpendicular; b) Pe călcâi; c) Paralel cu axa alergării — Răspuns: c",
        "4. Ce coordonare se subliniază la rezistență? a) Brațele pe lângă corp; b) Încrucișată a brațelor cu picioarele; c) Fără brațe — Răspuns: b",
        "5. Ce distanțe sunt folosite în ex. 7? a) 10–20 m; b) 100–200 m; c) 1000 m — Răspuns: b — Explicație: «Ghicește timpul realizat» pe 100–200 m."
      ],
      "mistakes": [
        {
          "question": "1. Ce se evită la alergarea de rezistență (80–150 m)? a) Alergarea sărită; b) Controlul pașilor; c) Respirația",
          "wrong_option": "b) Controlul pașilor",
          "correct_option": "a) Alergarea sărită",
          "explanation": ""
        },
        {
          "question": "2. La ce distanță se învață ritmul respirator? a) Sub 50 m; b) Peste 200 m; c) 10 m",
          "wrong_option": "a) Sub 50 m",
          "correct_option": "b) Peste 200 m",
          "explanation": ""
        },
        {
          "question": "3. Cum se așază tălpile pe linia marcată (ex. 6 rezistență)? a) Perpendicular; b) Pe călcâi; c) Paralel cu axa alergării",
          "wrong_option": "a) Perpendicular",
          "correct_option": "c) Paralel cu axa alergării",
          "explanation": ""
        },
        {
          "question": "4. Ce coordonare se subliniază la rezistență? a) Brațele pe lângă corp; b) Încrucișată a brațelor cu picioarele; c) Fără brațe",
          "wrong_option": "a) Brațele pe lângă corp",
          "correct_option": "b) Încrucișată a brațelor cu picioarele",
          "explanation": ""
        },
        {
          "question": "5. Ce distanțe sunt folosite în ex. 7? a) 10–20 m; b) 100–200 m; c) 1000 m",
          "wrong_option": "a) 10–20 m",
          "correct_option": "b) 100–200 m",
          "explanation": "«Ghicește timpul realizat» pe 100–200 m."
        }
      ]
    },
    {
      "code": "29",
      "title": "29. Săritura cu sprijin depărtat la capra de gimnastică — Învățare",
      "theory": [
        "29. SĂRITURA CU SPRIJIN DEPĂRTAT LA CAPRA DE GIMNASTICĂ — ÎNVĂȚARE",
        "Descriere tehnică și ajutor: Descrierea tehnică: după bătaie, brațele se întind spre capră, corpul se înclină înainte aproximativ 45° față de sol; la așezarea mâinilor picioarele se depărtează, bazinul se ridică ușor înapoi, urmează împingerea energică și scurtă cu mâinile, ridicarea umerilor și presarea bazinului înainte, extensia corpului și apropierea picioarelor înainte de aterizare. Ajutorul: profesorul stă în fața caprei pe saltea și apucă săritorul de brațe, aproape de umeri.",
        "Exerciții (numerotare originală)",
        "1. Formații de lucru: coloana câte unul; cu sprijinul mâinilor pe capră, bătăi succesive pe trambulină cu depărtarea picioarelor. 8–10x",
        "2. Formații de lucru: coloana câte unul; cu sprijinul mâinilor pe capră, bătaie pe trambulină și trecere în șezând pe capră. Coborâre cu împingere în brațe; 2–3x8",
        "3. Formații de lucru: coloana câte unul; săritura în sprijin depărtat peste un partener care stă cu trunchiul îndoit înainte (capra vie); 4x, pauza 30 sec.",
        "4. Formații de lucru: coloana câte unul; săritura în sprijin depărtat peste capră în lățime, cu înălțime mică 3–4x, pauza 30 sec.",
        "5. Formații de lucru: coloana câte unul; săritura peste capră în lungime cu înălțime medie; 3x; pauza 30 sec.",
        "6. Formații de lucru: coloana câte unul; săritura în sprijin depărtat peste capră cu bătaie pe trambulină; 3–4x; pauza 30 sec.",
        "7. Formații de lucru: coloana câte unul; elan de 4–5 pași de alergare, bătaie pe trambulină și săritură în sprijin depărtat peste capră; 3–4x, pauza 30 sec.",
        "8. Formații de lucru: coloana câte unul; elan de 7–9 pași de alergare, bătaie pe trambulină (distanță mărită față de capră) săritură în sprijin depărtat peste capră (înălțime mărită). Ajutorul – profesorul stă în fața caprei, apucă săritorul aproape de umeri și-l trage peste capră.",
        "Ordine metodică (fără numerotare)",
        "Bătăi succesive pe trambulină cu sprijinul mâinilor pe capră și depărtarea picioarelor.",
        "Bătaie pe trambulină cu trecere în șezând pe capră și coborâre prin împingere în brațe.",
        "Săritura în sprijin depărtat peste «capra vie».",
        "Săritura peste capră în lățime (înălțime mică) și în lungime (înălțime medie).",
        "Săritura cu bătaie pe trambulină și elan progresiv de 4–5, apoi 7–9 pași.",
        "Greșeli frecvente / Repere de corectare (ultimelecapitole-v4.docx)",
        "Împingere insuficientă în brațe la capră sau întârzierea apropierii picioarelor."
      ],
      "theoryBlocks": [
        {
          "type": "h3",
          "text": "29. SĂRITURA CU SPRIJIN DEPĂRTAT LA CAPRA DE GIMNASTICĂ — ÎNVĂȚARE"
        },
        {
          "type": "def",
          "runs": [
            {
              "b": "Descriere tehnică și ajutor: "
            },
            {
              "text": "Descrierea tehnică: după bătaie, brațele se întind spre capră, corpul se înclină înainte aproximativ 45° față de sol; la așezarea mâinilor picioarele se depărtează, bazinul se ridică ușor înapoi, urmează împingerea energică și scurtă cu mâinile, ridicarea umerilor și presarea bazinului înainte, extensia corpului și apropierea picioarelor înainte de aterizare. Ajutorul: profesorul stă în fața caprei pe saltea și apucă săritorul de brațe, aproape de umeri."
            }
          ]
        },
        {
          "type": "h4",
          "text": "Exerciții (numerotare originală)"
        },
        {
          "type": "ol",
          "items": [
            {
              "runs": [
                {
                  "b": "Formații de lucru: "
                },
                {
                  "text": "coloana câte unul; cu sprijinul mâinilor pe capră, bătăi succesive pe trambulină cu depărtarea picioarelor. 8–10x"
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Formații de lucru: "
                },
                {
                  "text": "coloana câte unul; cu sprijinul mâinilor pe capră, bătaie pe trambulină și trecere în șezând pe capră. Coborâre cu împingere în brațe; 2–3x8"
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Formații de lucru: "
                },
                {
                  "text": "coloana câte unul; săritura în sprijin depărtat peste un partener care stă cu trunchiul îndoit înainte (capra vie); 4x, pauza 30 sec."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Formații de lucru: "
                },
                {
                  "text": "coloana câte unul; săritura în sprijin depărtat peste capră în lățime, cu înălțime mică 3–4x, pauza 30 sec."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Formații de lucru: "
                },
                {
                  "text": "coloana câte unul; săritura peste capră în lungime cu înălțime medie; 3x; pauza 30 sec."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Formații de lucru: "
                },
                {
                  "text": "coloana câte unul; săritura în sprijin depărtat peste capră cu bătaie pe trambulină; 3–4x; pauza 30 sec."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Formații de lucru: "
                },
                {
                  "text": "coloana câte unul; elan de 4–5 pași de alergare, bătaie pe trambulină și săritură în sprijin depărtat peste capră; 3–4x, pauza 30 sec."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Formații de lucru: "
                },
                {
                  "text": "coloana câte unul; elan de 7–9 pași de alergare, bătaie pe trambulină (distanță mărită față de capră) săritură în sprijin depărtat peste capră (înălțime mărită). Ajutorul – profesorul stă în fața caprei, apucă săritorul aproape de umeri și-l trage peste capră."
                }
              ]
            }
          ]
        },
        {
          "type": "h4",
          "text": "Ordine metodică (fără numerotare)"
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "text": "Bătăi succesive pe trambulină cu sprijinul mâinilor pe capră și depărtarea picioarelor."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Bătaie pe trambulină cu trecere în șezând pe capră și coborâre prin împingere în brațe."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Săritura în sprijin depărtat peste «capra vie»."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Săritura peste capră în lățime (înălțime mică) și în lungime (înălțime medie)."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Săritura cu bătaie pe trambulină și elan progresiv de 4–5, apoi 7–9 pași."
                }
              ]
            }
          ]
        },
        {
          "type": "h4",
          "text": "Greșeli frecvente / Repere de corectare (ultimelecapitole-v4.docx)"
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "text": "Împingere insuficientă în brațe la capră sau întârzierea apropierii picioarelor."
                }
              ]
            }
          ]
        }
      ],
      "flashcards": [
        {
          "front": "Înclinarea corpului",
          "back": "Aproximativ 45° față de sol după bătaie."
        },
        {
          "front": "Ajutorul",
          "back": "Din față pe saltea, apucând săritorul de brațe aproape de umeri."
        }
      ],
      "cloze": [
        "1. După bătaie, corpul se înclină înainte aproximativ __________ grade. [45]",
        "2. Ajutorul la capră se acordă apucând săritorul de brațe, aproape de __________. [umeri]"
      ],
      "quiz": [
        "1. Ce înclinare are corpul spre capră după bătaie? a) ~45°; b) 90°; c) 10° — Răspuns: a — Explicație: Descrierea tehnică precizează ~45° față de sol.",
        "2. Unde apucă profesorul săritorul la capră? a) De glezne; b) De brațe, aproape de umeri; c) De talie — Răspuns: b — Explicație: Ajutorul se acordă din față pe saltea.",
        "3. Ce este «capra vie»? a) Partener cu trunchiul îndoit înainte; b) Aparat mobil; c) Bancă — Răspuns: a",
        "4. Ce se urmărește în ex. 8 capră? a) Înălțime mărită; b) Culcat; c) Rostogolire — Răspuns: a"
      ],
      "mistakes": [
        {
          "question": "1. Ce înclinare are corpul spre capră după bătaie? a) ~45°; b) 90°; c) 10°",
          "wrong_option": "b) 90°",
          "correct_option": "a) ~45°",
          "explanation": "Descrierea tehnică precizează ~45° față de sol."
        },
        {
          "question": "2. Unde apucă profesorul săritorul la capră? a) De glezne; b) De brațe, aproape de umeri; c) De talie",
          "wrong_option": "a) De glezne",
          "correct_option": "b) De brațe, aproape de umeri",
          "explanation": "Ajutorul se acordă din față pe saltea."
        },
        {
          "question": "3. Ce este «capra vie»? a) Partener cu trunchiul îndoit înainte; b) Aparat mobil; c) Bancă",
          "wrong_option": "b) Aparat mobil",
          "correct_option": "a) Partener cu trunchiul îndoit înainte",
          "explanation": ""
        },
        {
          "question": "4. Ce se urmărește în ex. 8 capră? a) Înălțime mărită; b) Culcat; c) Rostogolire",
          "wrong_option": "b) Culcat",
          "correct_option": "a) Înălțime mărită",
          "explanation": ""
        }
      ]
    },
    {
      "code": "30",
      "title": "30. Exerciții pentru învățarea aruncării mingii de oină",
      "theory": [
        "30. EXERCIȚII PENTRU ÎNVĂȚAREA ARUNCĂRII MINGII DE OINĂ",
        "Succesiunea predării: Succesiunea predării începe cu tehnica aruncării fără elan și apoi se predă tehnica aruncării cu elan.",
        "Notă sursă (capitole25-34.docx): În exercițiul 3 este păstrată forma exactă transmisă: «8–10 pauza pasivă 30 sec.» (fără «x» după 8–10).",
        "Exerciții (numerotare originală)",
        "1. Pe perechi; prinderea și aruncarea mingilor mici (în vederea dobândirii îndemânării elevilor în manuirea mingilor), 10–12x, pauza pasivă 30 sec.",
        "2. Formația de lucru: în linie pe două rânduri; învățarea mișcării de azvârlire fără și cu obiecte ușoare (pietricele, bulgări de zăpadă); 10–12x, pauza pasivă 30 sec.",
        "3. Formația de lucru: în linie pe două rânduri; aruncarea mingii de oină din stând, din șezând, din stând pe genunchi (din partea brațului aruncător) și cu celălalt îndoit în față, 8–10 pauza pasivă 30 sec. Atenția la eliberarea mingii deasupra umărului.",
        "4. Formația de lucru: în linie pe două rânduri; aruncarea mingii de oină din poziția stând cu fața spre direcția de aruncare; 6–8x, pauza pasivă 30 sec. Exclusiv prin acțiunea brațului aruncător.",
        "5. Formația de lucru: în linie pe două rânduri; aruncarea mingii de oină din stând cu piciorul opus brațului de aruncare în față; angajarea picioarelor, trunchiul răsucindu-se spre direcția de aruncare, mingea eliberată deasupra umărului; 5–6x pauza pasivă 30 sec.",
        "6. Formația de lucru: în linie pe două rânduri; din mers, ducerea brațului cu mingea înapoi, aruncare din poziția cu piciorul opus brațului aruncător în față și continuarea mersului; 4–6x pauza pasivă 30 sec.",
        "7. Formația de lucru: în linie pe două rânduri; aruncarea mingii de oină cu elan de 3 pași (stângul, dreptul încrucișat, stângul cu «blocaj» și aruncare); 4–5x, pauza 30 sec.",
        "8. Formația de lucru: în linie pe două rânduri; aruncarea mingii de oină cu elan de 4 pași (dreptul... stângul... drept, stâng și aruncare). 4–5x, pauza 30 sec. Sub formă de concurs.",
        "Ordine metodică (fără numerotare)",
        "Prinderea și aruncarea mingilor mici pe perechi.",
        "Mișcarea de azvârlire fără și cu obiecte ușoare.",
        "Aruncarea din stând, șezând și pe genunchi, cu eliberare deasupra umărului.",
        "Aruncarea din stând cu piciorul opus în față și angajarea trunchiului.",
        "Aruncarea din mers cu continuarea deplasării.",
        "Aruncarea cu elan de 3 pași (cu «blocaj» pe stângul) și 4 pași sub formă de concurs.",
        "Greșeli frecvente / Repere de corectare (ultimelecapitole-v4.docx)",
        "Eliberarea mingii de oină prea jos sau lipsa «blocajului» pe piciorul din față."
      ],
      "theoryBlocks": [
        {
          "type": "h3",
          "text": "30. EXERCIȚII PENTRU ÎNVĂȚAREA ARUNCĂRII MINGII DE OINĂ"
        },
        {
          "type": "def",
          "runs": [
            {
              "b": "Succesiunea predării: "
            },
            {
              "text": "Succesiunea predării începe cu tehnica aruncării fără elan și apoi se predă tehnica aruncării cu elan."
            }
          ]
        },
        {
          "type": "p",
          "runs": [
            {
              "b": "Notă sursă (capitole25-34.docx): "
            },
            {
              "text": "În exercițiul 3 este păstrată forma exactă transmisă: «8–10 pauza pasivă 30 sec.» (fără «x» după 8–10)."
            }
          ]
        },
        {
          "type": "h4",
          "text": "Exerciții (numerotare originală)"
        },
        {
          "type": "ol",
          "items": [
            {
              "runs": [
                {
                  "text": "Pe perechi; prinderea și aruncarea mingilor mici (în vederea dobândirii îndemânării elevilor în manuirea mingilor), 10–12x, pauza pasivă 30 sec."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Formația de lucru: "
                },
                {
                  "text": "în linie pe două rânduri; învățarea mișcării de azvârlire fără și cu obiecte ușoare (pietricele, bulgări de zăpadă); 10–12x, pauza pasivă 30 sec."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Formația de lucru: "
                },
                {
                  "text": "în linie pe două rânduri; aruncarea mingii de oină din stând, din șezând, din stând pe genunchi (din partea brațului aruncător) și cu celălalt îndoit în față, 8–10 pauza pasivă 30 sec. Atenția la eliberarea mingii deasupra umărului."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Formația de lucru: "
                },
                {
                  "text": "în linie pe două rânduri; aruncarea mingii de oină din poziția stând cu fața spre direcția de aruncare; 6–8x, pauza pasivă 30 sec. Exclusiv prin acțiunea brațului aruncător."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Formația de lucru: "
                },
                {
                  "text": "în linie pe două rânduri; aruncarea mingii de oină din stând cu piciorul opus brațului de aruncare în față; angajarea picioarelor, trunchiul răsucindu-se spre direcția de aruncare, mingea eliberată deasupra umărului; 5–6x pauza pasivă 30 sec."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Formația de lucru: "
                },
                {
                  "text": "în linie pe două rânduri; din mers, ducerea brațului cu mingea înapoi, aruncare din poziția cu piciorul opus brațului aruncător în față și continuarea mersului; 4–6x pauza pasivă 30 sec."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Formația de lucru: "
                },
                {
                  "text": "în linie pe două rânduri; aruncarea mingii de oină cu elan de 3 pași (stângul, dreptul încrucișat, stângul cu «blocaj» și aruncare); 4–5x, pauza 30 sec."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Formația de lucru: "
                },
                {
                  "text": "în linie pe două rânduri; aruncarea mingii de oină cu elan de 4 pași (dreptul... stângul... drept, stâng și aruncare). 4–5x, pauza 30 sec. Sub formă de concurs."
                }
              ]
            }
          ]
        },
        {
          "type": "h4",
          "text": "Ordine metodică (fără numerotare)"
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "text": "Prinderea și aruncarea mingilor mici pe perechi."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Mișcarea de azvârlire fără și cu obiecte ușoare."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Aruncarea din stând, șezând și pe genunchi, cu eliberare deasupra umărului."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Aruncarea din stând cu piciorul opus în față și angajarea trunchiului."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Aruncarea din mers cu continuarea deplasării."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Aruncarea cu elan de 3 pași (cu «blocaj» pe stângul) și 4 pași sub formă de concurs."
                }
              ]
            }
          ]
        },
        {
          "type": "h4",
          "text": "Greșeli frecvente / Repere de corectare (ultimelecapitole-v4.docx)"
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "text": "Eliberarea mingii de oină prea jos sau lipsa «blocajului» pe piciorul din față."
                }
              ]
            }
          ]
        }
      ],
      "flashcards": [
        {
          "front": "Eliberarea mingii",
          "back": "Deasupra umărului."
        },
        {
          "front": "Elanul de 3 pași",
          "back": "Stângul, dreptul încrucișat, stângul cu «blocaj»."
        }
      ],
      "cloze": [
        "1. În elanul de 3 pași, pasul al doilea este __________. [încrucișat]",
        "2. Mingea de oină se eliberează deasupra __________. [umărului]",
        "3. Așezarea piciorului stâng la finalul elanului la oină se numește __________. [blocaj]"
      ],
      "quiz": [
        "1. Unde se eliberează mingea de oină? a) Sub genunchi; b) La șold; c) Deasupra umărului — Răspuns: c — Explicație: Eliberarea deasupra umărului maximizează amplitudinea.",
        "2. Ce picior este în față la aruncarea din stând (ex. 5)? a) Același picior; b) Piciorul opus brațului aruncător; c) Ambele lipite — Răspuns: b",
        "3. Cum se predă aruncarea mingii de oină? a) Direct cu elan maxim; b) Doar din șezând; c) Fără elan, apoi cu elan — Răspuns: c",
        "4. Ce se execută la pasul al doilea în elanul de 3 pași? a) Pas încrucișat; b) Săritură; c) Oprire — Răspuns: a",
        "5. Ce este «blocajul» la oină? a) Prinderea mingii; b) Așezarea piciorului stâng pentru frânare/lansare; c) Fault — Răspuns: b — Explicație: Permite transferul energiei spre brațul aruncător.",
        "6. Ce elan are exercițiul 8 la oină? a) 1 pas; b) 10 pași; c) 4 pași — Răspuns: c"
      ],
      "mistakes": [
        {
          "question": "1. Unde se eliberează mingea de oină? a) Sub genunchi; b) La șold; c) Deasupra umărului",
          "wrong_option": "a) Sub genunchi",
          "correct_option": "c) Deasupra umărului",
          "explanation": "Eliberarea deasupra umărului maximizează amplitudinea."
        },
        {
          "question": "2. Ce picior este în față la aruncarea din stând (ex. 5)? a) Același picior; b) Piciorul opus brațului aruncător; c) Ambele lipite",
          "wrong_option": "a) Același picior",
          "correct_option": "b) Piciorul opus brațului aruncător",
          "explanation": ""
        },
        {
          "question": "3. Cum se predă aruncarea mingii de oină? a) Direct cu elan maxim; b) Doar din șezând; c) Fără elan, apoi cu elan",
          "wrong_option": "a) Direct cu elan maxim",
          "correct_option": "c) Fără elan, apoi cu elan",
          "explanation": ""
        },
        {
          "question": "4. Ce se execută la pasul al doilea în elanul de 3 pași? a) Pas încrucișat; b) Săritură; c) Oprire",
          "wrong_option": "b) Săritură",
          "correct_option": "a) Pas încrucișat",
          "explanation": ""
        },
        {
          "question": "5. Ce este «blocajul» la oină? a) Prinderea mingii; b) Așezarea piciorului stâng pentru frânare/lansare; c) Fault",
          "wrong_option": "a) Prinderea mingii",
          "correct_option": "b) Așezarea piciorului stâng pentru frânare/lansare",
          "explanation": "Permite transferul energiei spre brațul aruncător."
        },
        {
          "question": "6. Ce elan are exercițiul 8 la oină? a) 1 pas; b) 10 pași; c) 4 pași",
          "wrong_option": "a) 1 pas",
          "correct_option": "c) 4 pași",
          "explanation": ""
        }
      ]
    },
    {
      "code": "31-33",
      "title": "31. Capacități coordinative, 32. Banca de gimnastică și 33. Scara fixă",
      "theory": [
        "NOTĂ DE INTEGRARE: Pachet complet actualizat din capitole25-34.docx. Tema 32 (banca de gimnastică) nu are ID propriu în cuprins și este integrată integral aici alături de tema 31 (cap-30) și tema 33 (cap-31), fără a inventa un capitol nou.",
        "31. EXERCIȚII PENTRU DEZVOLTAREA CAPACITĂȚII COORDINATIVE (ÎNDEMÂNĂRII)",
        "Structuri de ștafetă și exerciții aplicative cu mingi medicinale, mingi de baschet, bănci de gimnastică și joc de glezne.",
        "Exerciții (numerotare originală) — Tema 31",
        "1. Colectivul împărțit în șase–opt echipe de 3–4 elevi; deplasare cu ridicarea alternativă a genunchilor și atingerea mingilor sub genunchi până la mingea medicinală, predarea ștafetei; 2–3x, pauză 30 sec.",
        "2. Colectivul împărțit în patru șiruri de 6–8 elevi, stând depărtat; transmiterea mingii deasupra capului și parcurgerea «tunelului» printre picioare; 2–3x, pauză 20 sec.",
        "3. Colectivul împărțit în 6–8 echipe de 4–5 elevi; alergare cu dribling cu mâna dreaptă, continuare pe bancă, întoarcere cu dribling cu mâna stângă; 2–3x, pauză 20 sec.",
        "4. Colectivul împărțit în 4–6 șiruri de 3–4 elevi; mers pe banca așezată longitudinal cu partea îngustă sus, întoarcere 360° la jumătate; 3–5x.",
        "5. Colectivul în coloană din așezat cu o minge fixată între glezne; aruncarea mingii cu picioarele și prinderea cu mâinile, 2x8–10 repetări, pauză 20 sec.",
        "6. Colectivul răspândit în sală, cu spatele la perete; aruncarea mingii printre picioare în perete, întoarcere 180° și prindere între genunchi, 2x8–10 repetări.",
        "7. Colectivul în coloană; alergare cu joc de glezne simultan cu rotirea brațelor înainte, apoi înapoi, 2x20 sec.",
        "8. Colectivul împărțit în 6–8 echipe de 4–5 elevi; ștafetă cu dribling pe bancă (dreapta la dus, stânga la întors), 2–3x, pauză 20 sec.",
        "Ordine metodică (fără numerotare) — Tema 31",
        "Ștafetă cu mingi de cauciuc și mingi medicinale.",
        "Transmiterea mingii peste cap și parcurgerea «tunelului».",
        "Mers pe bancă cu întoarcere 360° la jumătate.",
        "Aruncarea mingii cu picioarele și prinderea între genunchi după întoarcere 180°.",
        "Joc de glezne combinat cu rotirea brațelor și ștafetă cu dribling pe bancă.",
        "32. EXERCIȚII PENTRU DEZVOLTARE FIZICĂ ARMONIOASĂ, EXECUTATE LA BANCA DE GIMNASTICĂ",
        "Exerciții grupate pe brațe și centura scapulară, musculatura spatelui, musculatura abdominală și musculatura membrelor inferioare.",
        "Notă sursă (capitole25-34.docx): Exercițiile 7 și 8 nu au dozări/pauze specificate în documentul transmis. În exercițiul cu cuvinte lipsă al temei 32, forma cu eroare de tipar «[armonicoasă]» din sursă este corectată la «[armonioasă]» (păstrată ca în v28).",
        "Exerciții (numerotare originală) — Tema 32",
        "1. Brațe și centura scapulară — Formații de lucru: câte 3 executanți la o bancă; stând pe genunchi la 3–4 lungimi de talpă față de bancă, arcuiri de trunchi cu sprijinul palmelor; 2x8, pauză 30 sec.",
        "2. Brațe și centura scapulară — Formații de lucru: câte 3 executanți la o bancă; sprijin culcat la nivelul coapsei peste bancă în lățime, îndoirea și întinderea brațelor; 2x8, pauză 30 sec.",
        "3. Musculatura spatelui — Formații de lucru: câte 3–4 executanți la o bancă; îndoirea laterală a trunchiului spre bancă cu ducerea brațelor; 3x8.",
        "4. Musculatura spatelui — Formații de lucru: câte 3 executanți la o bancă; șezând pe bancă în lățime, îndoirea trunchiului înainte cu ducerea unui braț la vârful piciorului opus; 3x8.",
        "5. Musculatura spatelui — Formații de lucru: pe perechi, călare șezând spate în spate pe bancă, aplecare înainte cu ridicarea partenerului; 3x8.",
        "6. Musculatura abdominală — Formații de lucru: pe perechi, gleznele sub bancă, coborârea trunchiului până atinge solul cu capul și revenire; 2x8, pauză 30 sec.",
        "7. Musculatura abdominală — Formații de lucru: câte 3 executanți la o bancă; așezat cu fața spre bancă, coborârea și ridicarea trunchiului.",
        "8. Musculatura abdominală — Formații de lucru: câte 3–4 executanți la o bancă; picioarele în echer, îndoirea și întinderea alternativă a picioarelor.",
        "9. Musculatura membrelor inferioare — Formații de lucru: coloana câte doi; sărituri cu desprindere pe ambele picioare peste bancă și înapoi; 1x8.",
        "10. Musculatura membrelor inferioare — Formații de lucru: grupe de 3–5 executanți; îndoirea răsucită a trunchiului, ridicarea băncii deasupra capului, revenire în stând; 3x8, pauză 30 sec.",
        "Ordine metodică (fără numerotare) — Tema 32",
        "Exerciții pentru brațe și centura scapulară (arcuiri și flotări cu sprijin pe bancă).",
        "Exerciții pentru musculatura spatelui (îndoiri laterale, răsuciri, ridicări pe perechi).",
        "Exerciții pentru musculatura abdominală (coborâri/ridicări de trunchi, echer).",
        "Exerciții pentru membrele inferioare (sărituri peste bancă, ridicarea băncii).",
        "33. EXERCIȚII PENTRU DEZVOLTAREA FIZICĂ ARMONIOASĂ, EXECUTATE LA SCARA FIXĂ",
        "Exerciții în atârnat, urcare/coborâre din treaptă în treaptă, ridicare genunchi/picioare în echer și genuflexiuni la scara fixă.",
        "Exerciții (numerotare originală) — Tema 33",
        "1. Formație de lucru: câte unul la scara fixă; menținut în atârnat; 10–25 sec.",
        "2. Formație de lucru: câte unul la scara fixă; culcat facial cu fața la scara fixă, urcare din treaptă în treaptă doar cu ajutorul brațelor; 1x8, pauză 40 sec.",
        "3. Formație de lucru: atârnat cu fața la scara fixă, coborâre din treaptă în treaptă până în stând pe genunchi; 1x8, pauză 40 sec.",
        "4. Formație de lucru: din atârnat cu spatele spre scară, ridicarea genunchilor la piept și coborâre; 2x8, pauză 30 sec.",
        "5. Formație de lucru: atârnat cu spatele spre scară, ridicarea picioarelor întinse în echer înainte și coborâre lentă; 1x8, pauză 30 sec.",
        "6. Formație de lucru: pe perechi, executant atârnat, partenerul îl apucă de glezne și îl îndepărtează de scară; 1x8.",
        "7. Formație de lucru: stând lateral față de scara fixă, genuflexiune pe piciorul din interior; 2x8, pauză 40 sec.",
        "8. Formație de lucru: stând cu fața la scara fixă, întinderea și îndoirea genunchilor pe scară; 3x8, pauză 30 sec.",
        "Ordine metodică (fără numerotare) — Tema 33",
        "Menținere în atârnat (10–25 sec) și urcare/coborâre prin tracțiune în brațe.",
        "Ridicarea genunchilor la piept și a picioarelor în echer din atârnat.",
        "Tracțiuni cu partener și genuflexiuni cu sprijin la scară.",
        "Greșeli frecvente / Repere de corectare (ultimelecapitole-v4.docx)",
        "Pierderea echilibrului la întoarcerea de 360° pe partea îngustă a băncii.",
        "Balansarea necontrolată în atârnat la scara fixă."
      ],
      "theoryBlocks": [
        {
          "type": "def",
          "runs": [
            {
              "b": "NOTĂ DE INTEGRARE: "
            },
            {
              "text": "Pachet complet actualizat din capitole25-34.docx. Tema 32 (banca de gimnastică) nu are ID propriu în cuprins și este integrată integral aici alături de tema 31 (cap-30) și tema 33 (cap-31), fără a inventa un capitol nou."
            }
          ]
        },
        {
          "type": "h3",
          "text": "31. EXERCIȚII PENTRU DEZVOLTAREA CAPACITĂȚII COORDINATIVE (ÎNDEMÂNĂRII)"
        },
        {
          "type": "p",
          "runs": [
            {
              "text": "Structuri de ștafetă și exerciții aplicative cu mingi medicinale, mingi de baschet, bănci de gimnastică și joc de glezne."
            }
          ]
        },
        {
          "type": "h4",
          "text": "Exerciții (numerotare originală) — Tema 31"
        },
        {
          "type": "ol",
          "items": [
            {
              "runs": [
                {
                  "text": "Colectivul împărțit în șase–opt echipe de 3–4 elevi; deplasare cu ridicarea alternativă a genunchilor și atingerea mingilor sub genunchi până la mingea medicinală, predarea ștafetei; 2–3x, pauză 30 sec."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Colectivul împărțit în patru șiruri de 6–8 elevi, stând depărtat; transmiterea mingii deasupra capului și parcurgerea «tunelului» printre picioare; 2–3x, pauză 20 sec."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Colectivul împărțit în 6–8 echipe de 4–5 elevi; alergare cu dribling cu mâna dreaptă, continuare pe bancă, întoarcere cu dribling cu mâna stângă; 2–3x, pauză 20 sec."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Colectivul împărțit în 4–6 șiruri de 3–4 elevi; mers pe banca așezată longitudinal cu partea îngustă sus, întoarcere 360° la jumătate; 3–5x."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Colectivul în coloană din așezat cu o minge fixată între glezne; aruncarea mingii cu picioarele și prinderea cu mâinile, 2x8–10 repetări, pauză 20 sec."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Colectivul răspândit în sală, cu spatele la perete; aruncarea mingii printre picioare în perete, întoarcere 180° și prindere între genunchi, 2x8–10 repetări."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Colectivul în coloană; alergare cu joc de glezne simultan cu rotirea brațelor înainte, apoi înapoi, 2x20 sec."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Colectivul împărțit în 6–8 echipe de 4–5 elevi; ștafetă cu dribling pe bancă (dreapta la dus, stânga la întors), 2–3x, pauză 20 sec."
                }
              ]
            }
          ]
        },
        {
          "type": "h4",
          "text": "Ordine metodică (fără numerotare) — Tema 31"
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "text": "Ștafetă cu mingi de cauciuc și mingi medicinale."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Transmiterea mingii peste cap și parcurgerea «tunelului»."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Mers pe bancă cu întoarcere 360° la jumătate."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Aruncarea mingii cu picioarele și prinderea între genunchi după întoarcere 180°."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Joc de glezne combinat cu rotirea brațelor și ștafetă cu dribling pe bancă."
                }
              ]
            }
          ]
        },
        {
          "type": "h3",
          "text": "32. EXERCIȚII PENTRU DEZVOLTARE FIZICĂ ARMONIOASĂ, EXECUTATE LA BANCA DE GIMNASTICĂ"
        },
        {
          "type": "p",
          "runs": [
            {
              "text": "Exerciții grupate pe brațe și centura scapulară, musculatura spatelui, musculatura abdominală și musculatura membrelor inferioare."
            }
          ]
        },
        {
          "type": "p",
          "runs": [
            {
              "b": "Notă sursă (capitole25-34.docx): "
            },
            {
              "text": "Exercițiile 7 și 8 nu au dozări/pauze specificate în documentul transmis. În exercițiul cu cuvinte lipsă al temei 32, forma cu eroare de tipar «[armonicoasă]» din sursă este corectată la «[armonioasă]» (păstrată ca în v28)."
            }
          ]
        },
        {
          "type": "h4",
          "text": "Exerciții (numerotare originală) — Tema 32"
        },
        {
          "type": "ol",
          "items": [
            {
              "runs": [
                {
                  "b": "Brațe și centura scapulară — Formații de lucru: "
                },
                {
                  "text": "câte 3 executanți la o bancă; stând pe genunchi la 3–4 lungimi de talpă față de bancă, arcuiri de trunchi cu sprijinul palmelor; 2x8, pauză 30 sec."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Brațe și centura scapulară — Formații de lucru: "
                },
                {
                  "text": "câte 3 executanți la o bancă; sprijin culcat la nivelul coapsei peste bancă în lățime, îndoirea și întinderea brațelor; 2x8, pauză 30 sec."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Musculatura spatelui — Formații de lucru: "
                },
                {
                  "text": "câte 3–4 executanți la o bancă; îndoirea laterală a trunchiului spre bancă cu ducerea brațelor; 3x8."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Musculatura spatelui — Formații de lucru: "
                },
                {
                  "text": "câte 3 executanți la o bancă; șezând pe bancă în lățime, îndoirea trunchiului înainte cu ducerea unui braț la vârful piciorului opus; 3x8."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Musculatura spatelui — Formații de lucru: "
                },
                {
                  "text": "pe perechi, călare șezând spate în spate pe bancă, aplecare înainte cu ridicarea partenerului; 3x8."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Musculatura abdominală — Formații de lucru: "
                },
                {
                  "text": "pe perechi, gleznele sub bancă, coborârea trunchiului până atinge solul cu capul și revenire; 2x8, pauză 30 sec."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Musculatura abdominală — Formații de lucru: "
                },
                {
                  "text": "câte 3 executanți la o bancă; așezat cu fața spre bancă, coborârea și ridicarea trunchiului."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Musculatura abdominală — Formații de lucru: "
                },
                {
                  "text": "câte 3–4 executanți la o bancă; picioarele în echer, îndoirea și întinderea alternativă a picioarelor."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Musculatura membrelor inferioare — Formații de lucru: "
                },
                {
                  "text": "coloana câte doi; sărituri cu desprindere pe ambele picioare peste bancă și înapoi; 1x8."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Musculatura membrelor inferioare — Formații de lucru: "
                },
                {
                  "text": "grupe de 3–5 executanți; îndoirea răsucită a trunchiului, ridicarea băncii deasupra capului, revenire în stând; 3x8, pauză 30 sec."
                }
              ]
            }
          ]
        },
        {
          "type": "h4",
          "text": "Ordine metodică (fără numerotare) — Tema 32"
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "text": "Exerciții pentru brațe și centura scapulară (arcuiri și flotări cu sprijin pe bancă)."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Exerciții pentru musculatura spatelui (îndoiri laterale, răsuciri, ridicări pe perechi)."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Exerciții pentru musculatura abdominală (coborâri/ridicări de trunchi, echer)."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Exerciții pentru membrele inferioare (sărituri peste bancă, ridicarea băncii)."
                }
              ]
            }
          ]
        },
        {
          "type": "h3",
          "text": "33. EXERCIȚII PENTRU DEZVOLTAREA FIZICĂ ARMONIOASĂ, EXECUTATE LA SCARA FIXĂ"
        },
        {
          "type": "p",
          "runs": [
            {
              "text": "Exerciții în atârnat, urcare/coborâre din treaptă în treaptă, ridicare genunchi/picioare în echer și genuflexiuni la scara fixă."
            }
          ]
        },
        {
          "type": "h4",
          "text": "Exerciții (numerotare originală) — Tema 33"
        },
        {
          "type": "ol",
          "items": [
            {
              "runs": [
                {
                  "b": "Formație de lucru: "
                },
                {
                  "text": "câte unul la scara fixă; menținut în atârnat; 10–25 sec."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Formație de lucru: "
                },
                {
                  "text": "câte unul la scara fixă; culcat facial cu fața la scara fixă, urcare din treaptă în treaptă doar cu ajutorul brațelor; 1x8, pauză 40 sec."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Formație de lucru: "
                },
                {
                  "text": "atârnat cu fața la scara fixă, coborâre din treaptă în treaptă până în stând pe genunchi; 1x8, pauză 40 sec."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Formație de lucru: "
                },
                {
                  "text": "din atârnat cu spatele spre scară, ridicarea genunchilor la piept și coborâre; 2x8, pauză 30 sec."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Formație de lucru: "
                },
                {
                  "text": "atârnat cu spatele spre scară, ridicarea picioarelor întinse în echer înainte și coborâre lentă; 1x8, pauză 30 sec."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Formație de lucru: "
                },
                {
                  "text": "pe perechi, executant atârnat, partenerul îl apucă de glezne și îl îndepărtează de scară; 1x8."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Formație de lucru: "
                },
                {
                  "text": "stând lateral față de scara fixă, genuflexiune pe piciorul din interior; 2x8, pauză 40 sec."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Formație de lucru: "
                },
                {
                  "text": "stând cu fața la scara fixă, întinderea și îndoirea genunchilor pe scară; 3x8, pauză 30 sec."
                }
              ]
            }
          ]
        },
        {
          "type": "h4",
          "text": "Ordine metodică (fără numerotare) — Tema 33"
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "text": "Menținere în atârnat (10–25 sec) și urcare/coborâre prin tracțiune în brațe."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Ridicarea genunchilor la piept și a picioarelor în echer din atârnat."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Tracțiuni cu partener și genuflexiuni cu sprijin la scară."
                }
              ]
            }
          ]
        },
        {
          "type": "h4",
          "text": "Greșeli frecvente / Repere de corectare (ultimelecapitole-v4.docx)"
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "text": "Pierderea echilibrului la întoarcerea de 360° pe partea îngustă a băncii."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Balansarea necontrolată în atârnat la scara fixă."
                }
              ]
            }
          ]
        }
      ],
      "flashcards": [
        {
          "front": "Menținerea în atârnat (scara fixă)",
          "back": "10–25 secunde."
        },
        {
          "front": "Întoarcerea pe bancă",
          "back": "360° la jumătatea băncii."
        },
        {
          "front": "Scopul exercițiilor la bancă/scară",
          "back": "Dezvoltare fizică armonioasă (brațe, spate, abdomen, membre inferioare)."
        },
        {
          "front": "Prinderea în ex. 6",
          "back": "Între genunchi, după întoarcere 180°."
        },
        {
          "front": "Grupe musculare vizate",
          "back": "Brațe/centura scapulară, spate, abdomen, membre inferioare."
        }
      ],
      "cloze": [
        "1. Menținerea în atârnat la scara fixă durează __________ secunde. [10–25]",
        "2. Pe bancă, la jumătate se execută o întoarcere de __________°. [360]",
        "3. Exercițiile la bancă și scară urmăresc dezvoltarea fizică __________. [armonioasă]",
        "4. În exercițiul 5 coordinare, mingea este fixată între __________. [glezne]",
        "5. În exercițiul 6 coordinare, mingea se prinde între __________. [genunchi]"
      ],
      "quiz": [
        "1. Cât durează menținerea în atârnat la scara fixă? a) 2 min; b) 10–25 sec; c) 5 sec — Răspuns: b — Explicație: Este indicat în exercițiul 1 la scara fixă.",
        "2. Ce întoarcere se face pe bancă în ex. 4? a) 90°; b) 180°; c) 360° — Răspuns: c — Explicație: Se execută la jumătatea băncii, apoi se continuă deplasarea.",
        "3. Ce se fixează între glezne în ex. 5? a) O minge; b) Un baston; c) O saltea — Răspuns: a",
        "4. Ce grupă este vizată în ex. 6–8 la bancă? a) Gâtul; b) Musculatura abdominală; c) Antebrațul — Răspuns: b — Explicație: Include coborâri și ridicări de trunchi și echer.",
        "5. Cum se prinde mingea în ex. 6 (după întoarcere 180°)? a) Cu un deget; b) Pe cap; c) Între genunchi — Răspuns: c",
        "6. Ce poziție este la ex. 1 scara fixă? a) Atârnat; b) Culcat; c) Șezând — Răspuns: a",
        "7. Ce se exersează în ex. 3 coordinare? a) Aruncarea discului; b) Dribling pe bancă; c) Garduri — Răspuns: b",
        "8. Ce rol au exercițiile la bancă și scară? a) Arbitraj; b) Cronometrare; c) Dezvoltare fizică armonioasă — Răspuns: c",
        "9. Din ce poziție se urcă pe scară în ex. 2? a) Culcat facial; b) Stând pe cap; c) Ghemuit — Răspuns: a",
        "10. Ce se lucrează în ex. 9–10 la bancă? a) Spatele; b) Membrele inferioare; c) Brațele — Răspuns: b"
      ],
      "mistakes": [
        {
          "question": "1. Cât durează menținerea în atârnat la scara fixă? a) 2 min; b) 10–25 sec; c) 5 sec",
          "wrong_option": "a) 2 min",
          "correct_option": "b) 10–25 sec",
          "explanation": "Este indicat în exercițiul 1 la scara fixă."
        },
        {
          "question": "2. Ce întoarcere se face pe bancă în ex. 4? a) 90°; b) 180°; c) 360°",
          "wrong_option": "a) 90°",
          "correct_option": "c) 360°",
          "explanation": "Se execută la jumătatea băncii, apoi se continuă deplasarea."
        },
        {
          "question": "3. Ce se fixează între glezne în ex. 5? a) O minge; b) Un baston; c) O saltea",
          "wrong_option": "b) Un baston",
          "correct_option": "a) O minge",
          "explanation": ""
        },
        {
          "question": "4. Ce grupă este vizată în ex. 6–8 la bancă? a) Gâtul; b) Musculatura abdominală; c) Antebrațul",
          "wrong_option": "a) Gâtul",
          "correct_option": "b) Musculatura abdominală",
          "explanation": "Include coborâri și ridicări de trunchi și echer."
        },
        {
          "question": "5. Cum se prinde mingea în ex. 6 (după întoarcere 180°)? a) Cu un deget; b) Pe cap; c) Între genunchi",
          "wrong_option": "a) Cu un deget",
          "correct_option": "c) Între genunchi",
          "explanation": ""
        },
        {
          "question": "6. Ce poziție este la ex. 1 scara fixă? a) Atârnat; b) Culcat; c) Șezând",
          "wrong_option": "b) Culcat",
          "correct_option": "a) Atârnat",
          "explanation": ""
        },
        {
          "question": "7. Ce se exersează în ex. 3 coordinare? a) Aruncarea discului; b) Dribling pe bancă; c) Garduri",
          "wrong_option": "a) Aruncarea discului",
          "correct_option": "b) Dribling pe bancă",
          "explanation": ""
        },
        {
          "question": "8. Ce rol au exercițiile la bancă și scară? a) Arbitraj; b) Cronometrare; c) Dezvoltare fizică armonioasă",
          "wrong_option": "a) Arbitraj",
          "correct_option": "c) Dezvoltare fizică armonioasă",
          "explanation": ""
        },
        {
          "question": "9. Din ce poziție se urcă pe scară în ex. 2? a) Culcat facial; b) Stând pe cap; c) Ghemuit",
          "wrong_option": "b) Stând pe cap",
          "correct_option": "a) Culcat facial",
          "explanation": ""
        },
        {
          "question": "10. Ce se lucrează în ex. 9–10 la bancă? a) Spatele; b) Membrele inferioare; c) Brațele",
          "wrong_option": "a) Spatele",
          "correct_option": "b) Membrele inferioare",
          "explanation": ""
        }
      ]
    },
    {
      "code": "34",
      "title": "34. Exerciții pentru învățarea stândului pe cap din ghemuit",
      "theory": [
        "34. EXERCIȚII PENTRU ÎNVĂȚAREA STANDULUI PE CAP DIN GHEMUIT",
        "Ajutorul și fixarea poziției: Ajutorul se acordă din lateral cu o mână la nivelul bazinului și cealaltă la gleznă, pentru ridicarea picioarelor și fixarea poziției la verticală.",
        "Exerciții (numerotare originală)",
        "1. Formație de lucru: culcat facial pe lada de gimnastică, coborâri și ridicări ale picioarelor în extensie maximă; 8–10x.",
        "2. Formație de lucru: câte 3 la o saltea; sprijin ghemuit, așezarea mâinilor și capului pe sol și revenire; 8–10x.",
        "3. Formație de lucru: câte 3 la o saltea; mișcări circulare ale capului în ambele sensuri, păstrând contact permanent pe sol; 2x8.",
        "4. Formație de lucru: câte 1 la o saltea; sprijin ghemuit, desprinderea picioarelor cu menținerea echilibrului (triunghiul); 3–4x, menținere 5–6 sec.",
        "5. Formație de lucru: câte 1 la scara fixă; sprijin ghemuit cu spatele la scară, urcarea alternativă a picioarelor la verticală; 3–4x.",
        "6. Formație de lucru: câte 1 la scara fixă; stând pe cap cu sprijinirea spatelui sau picioarelor la scară; 3–4x.",
        "7. Formație de lucru: câte 1 la o saltea; stând pe cap cu ajutor și fără, apoi introducerea în combinații simple; 3–4x.",
        "Ordine metodică (fără numerotare)",
        "Coborâri și ridicări ale picioarelor din culcat facial pe ladă.",
        "Așezarea mâinilor și capului pe sol (triunghiul) și mișcări circulare controlate.",
        "Desprinderea picioarelor în ghemuit cu menținerea echilibrului.",
        "Urcare la verticală cu sprijin la scara fixă/perete, apoi cu și fără ajutor pe saltea.",
        "Repere contextuale / Greșeli frecvente (ultimelecapitole-v4.docx)",
        "La stând pe cap, capul și mâinile formează un triunghi echilateral; verticala din centrul de greutate cade în centrul poligonului.",
        "Așezarea capului pe creștet sau bărbia în piept la stând pe cap."
      ],
      "theoryBlocks": [
        {
          "type": "h3",
          "text": "34. EXERCIȚII PENTRU ÎNVĂȚAREA STANDULUI PE CAP DIN GHEMUIT"
        },
        {
          "type": "def",
          "runs": [
            {
              "b": "Ajutorul și fixarea poziției: "
            },
            {
              "text": "Ajutorul se acordă din lateral cu o mână la nivelul bazinului și cealaltă la gleznă, pentru ridicarea picioarelor și fixarea poziției la verticală."
            }
          ]
        },
        {
          "type": "h4",
          "text": "Exerciții (numerotare originală)"
        },
        {
          "type": "ol",
          "items": [
            {
              "runs": [
                {
                  "b": "Formație de lucru: "
                },
                {
                  "text": "culcat facial pe lada de gimnastică, coborâri și ridicări ale picioarelor în extensie maximă; 8–10x."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Formație de lucru: "
                },
                {
                  "text": "câte 3 la o saltea; sprijin ghemuit, așezarea mâinilor și capului pe sol și revenire; 8–10x."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Formație de lucru: "
                },
                {
                  "text": "câte 3 la o saltea; mișcări circulare ale capului în ambele sensuri, păstrând contact permanent pe sol; 2x8."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Formație de lucru: "
                },
                {
                  "text": "câte 1 la o saltea; sprijin ghemuit, desprinderea picioarelor cu menținerea echilibrului (triunghiul); 3–4x, menținere 5–6 sec."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Formație de lucru: "
                },
                {
                  "text": "câte 1 la scara fixă; sprijin ghemuit cu spatele la scară, urcarea alternativă a picioarelor la verticală; 3–4x."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Formație de lucru: "
                },
                {
                  "text": "câte 1 la scara fixă; stând pe cap cu sprijinirea spatelui sau picioarelor la scară; 3–4x."
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "Formație de lucru: "
                },
                {
                  "text": "câte 1 la o saltea; stând pe cap cu ajutor și fără, apoi introducerea în combinații simple; 3–4x."
                }
              ]
            }
          ]
        },
        {
          "type": "h4",
          "text": "Ordine metodică (fără numerotare)"
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "text": "Coborâri și ridicări ale picioarelor din culcat facial pe ladă."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Așezarea mâinilor și capului pe sol (triunghiul) și mișcări circulare controlate."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Desprinderea picioarelor în ghemuit cu menținerea echilibrului."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Urcare la verticală cu sprijin la scara fixă/perete, apoi cu și fără ajutor pe saltea."
                }
              ]
            }
          ]
        },
        {
          "type": "h4",
          "text": "Repere contextuale / Greșeli frecvente (ultimelecapitole-v4.docx)"
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "text": "La stând pe cap, capul și mâinile formează un triunghi echilateral; verticala din centrul de greutate cade în centrul poligonului."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Așezarea capului pe creștet sau bărbia în piept la stând pe cap."
                }
              ]
            }
          ]
        }
      ],
      "flashcards": [
        {
          "front": "Ajutorul la stând pe cap",
          "back": "Din lateral: o mână la bazin, cealaltă la gleznă."
        }
      ],
      "cloze": [
        "1. Ajutorul se acordă din lateral, cu o mână la bazin și cealaltă la __________. [gleznă]",
        "2. La stând pe cap, capul și mâinile formează un triunghi __________. [echilateral]"
      ],
      "quiz": [
        "1. Unde se acordă ajutorul la stând pe cap? a) Din lateral (bazin și gleznă); b) Din față; c) De umeri — Răspuns: a — Explicație: Fixează poziția la verticală.",
        "2. Ce se evită la stând pe cap? a) Așezarea pe creștet; b) Triunghiul; c) Echilibrul — Răspuns: a",
        "3. Ce formă geometrică realizează capul și mâinile la stând pe cap? a) Pătrat; b) Dreptunghi; c) Triunghi echilateral — Răspuns: c — Explicație: Asigură baza stabilă de susținere."
      ],
      "mistakes": [
        {
          "question": "1. Unde se acordă ajutorul la stând pe cap? a) Din lateral (bazin și gleznă); b) Din față; c) De umeri",
          "wrong_option": "b) Din față",
          "correct_option": "a) Din lateral (bazin și gleznă)",
          "explanation": "Fixează poziția la verticală."
        },
        {
          "question": "2. Ce se evită la stând pe cap? a) Așezarea pe creștet; b) Triunghiul; c) Echilibrul",
          "wrong_option": "b) Triunghiul",
          "correct_option": "a) Așezarea pe creștet",
          "explanation": ""
        },
        {
          "question": "3. Ce formă geometrică realizează capul și mâinile la stând pe cap? a) Pătrat; b) Dreptunghi; c) Triunghi echilateral",
          "wrong_option": "a) Pătrat",
          "correct_option": "c) Triunghi echilateral",
          "explanation": "Asigură baza stabilă de susținere."
        }
      ]
    },
    {
      "code": "34-28M",
      "title": "28. Metodica gimnastică, Gimnastică acrobatică și Atletism — viteză / înălțime (material parțial — rezumat)",
      "theory": [
        "NOTĂ DE INTEGRARE (MATERIAL PARȚIAL — ÎN PREGĂTIRE): Tema 34 («Stând pe cap din ghemuit», cap-32 și cap-33-sub-010) și tema 28 («Alergarea de rezistență», cap-27) sunt acum active integral ca lecții separate (codurile 34 și 28). Sursa capitole25-34.docx NU conține materialul complet pentru celelalte 41 de subteme din cap-33 (cap-33-sub-001–009 și cap-33-sub-011–042: săritură peste ladă, poduri, sfori, cumpene, stând pe omoplați/mâini, rostogoliri, cilindru, roata laterală, alergare de viteză, săritura în lungime/înălțime, forme complementare), acestea rămânând «În pregătire».",
        "5. Gimnastică — Stând pe cap din ghemuit, Sărituri cu sprijin și Gimnastică acrobatică (pp. 142–147)",
        "34. EXERCIȚII PENTRU ÎNVĂȚAREA STANDULUI PE CAP DIN GHEMUIT (1–7, ajutor din lateral cu o mână la bazin și cealaltă la gleznă).",
        "28. METODICA ÎNVĂȚĂRII PRINCIPALELOR ELEMENTE ȘI PROCEDEE TEHNICE DIN GIMNASTICĂ: Bazele metodice ale învățării săriturilor cu sprijin (succesiunea fazelor: aterizare, elan, pasul sărit și bătaia, primul zbor și sprijinul mâinilor, zborul al doilea), indicații metodice generale, 1. SĂRITURA ÎN SPRIJIN DEPĂRTAT PESTE CAPRĂ, 2. SĂRITURĂ CU ROSTOGOLIRE ÎNAINTE PESTE LADA ÎN LUNGIME.",
        "GIMNASTICĂ ACROBATICĂ: 1. Elemente statice cu caracter de mare mobilitate — PODUL DE JOS (din culcat dorsal), PODUL DE SUS (din stând depărtat), PODUL DIN STÂND PE MÂINI, D) SFOARA ÎNAINTE (și semisfoara), E) SFOARA LATERALĂ; 3. Elemente acrobatice statice cu caracter de echilibru — A) CUMPĂNA ÎNAINTE, CUMPĂNA ÎNAPOI; 4. Elemente statice cu caracter de echilibru și forță — STÂND PE OMOPLAȚI, a) Stând pe cap, STÂND PE CAP DIN GHEMUIT.",
        "6. Continuare Gimnastică acrobatică, Atletism, Forme complementare și Jocuri de mișcare (pp. 148–161)",
        "Include transcrierea integrală a paginilor 148–161 (stând pe cap din ghemuit/pe un picior/din forță, stând pe mâini, rulări și rostogoliri, cilindrul, roata laterală, alergări de rezistență și viteză, săritura în lungime, săritura în înălțime prin rostogolire ventrală și Fosbury, gimnastica zilnică/compensatorie/de înviorare, recreația organizată, momentul de educație fizică, activități turistice, competiții, serbări și jocurile de mișcare).",
        "Completări sintetice din ultimelecapitole-v4.docx (pp. 142–154)",
        "Include elementele statice și dinamice din gimnastica acrobatică: podul de jos, podul de sus, podul din stând pe mâini, sfoara înainte / semisfoara, sfoara laterală, cumpăna înainte și înapoi, stând pe omoplați, stând pe cap (din ghemuit, pe un picior, din forță), stând pe mâini (din elan, din forță), gruparea, rulările, rostogolirile (înainte, înapoi, depărtat, apropiat, din săritură), cilindrul și roata laterală.",
        "Stând pe cap: capul și mâinile formează un triunghi echilateral; verticala din centrul de greutate cade în centrul poligonului; ajutor din lateral (bazin/gleznă) sau din față (coapse, la forță).",
        "Stând pe mâini: unghiul brațe–trunchi ~180°, mâinile la lățimea umerilor, ajutor din lateral la glezne.",
        "Rostogoliri & cilindru: grupare strânsă, spate rotunjit, cilindrul se oprește în sprijin înainte culcat.",
        "Roata laterală: așezarea succesivă a palmelor, ajutor din spate de la mijloc (talie), ridicare în plan frontal.",
        "Greșeli frecvente / Repere de corectare (ultimelecapitole-v4.docx)",
        "Așezarea capului pe creștet sau bărbia în piept la stând pe cap.",
        "Brațele îndoite și unghiul sub 180° la stând pe mâini.",
        "Deschiderea grupării la rostogoliri sau forfecarea picioarelor la roata laterală.",
        "Sinteză parțială păstrată din v28 — Atletism (viteză și înălțime, pp. 154–159)",
        "Viteză: accelerare 20–30 m apoi 40–60 m (inițial 80–90%, apoi 95–100%); pas lansat cu contact exclusiv pe pingea, trunchi drept, brațe la unghi drept, continuare 5–6 m după sosire.",
        "Înălțime (Rostogolire ventrală & Fosbury): atenție la suprafața de aterizare, prevenirea stării de inhibiție, rotație în jurul axei longitudinale la elan/bătaie Fosbury, aterizare pe spate (regiunea toracală).",
        "Atingerea vitezei maxime la începutul accelerării înainte de corectarea tehnicii trebuie evitată."
      ],
      "theoryBlocks": [
        {
          "type": "def",
          "runs": [
            {
              "b": "NOTĂ DE INTEGRARE (MATERIAL PARȚIAL — ÎN PREGĂTIRE):"
            },
            {
              "text": " Tema 34 («Stând pe cap din ghemuit», cap-32 și cap-33-sub-010) și tema 28 («Alergarea de rezistență», cap-27) sunt acum active integral ca lecții separate (codurile 34 și 28). Sursa capitole25-34.docx NU conține materialul complet pentru celelalte 41 de subteme din cap-33 (cap-33-sub-001–009 și cap-33-sub-011–042: săritură peste ladă, poduri, sfori, cumpene, stând pe omoplați/mâini, rostogoliri, cilindru, roata laterală, alergare de viteză, săritura în lungime/înălțime, forme complementare), acestea rămânând «În pregătire»."
            }
          ]
        },
        {
          "type": "h3",
          "text": "5. Gimnastică — Stând pe cap din ghemuit, Sărituri cu sprijin și Gimnastică acrobatică (pp. 142–147)"
        },
        {
          "type": "p",
          "runs": [
            {
              "text": "34. EXERCIȚII PENTRU ÎNVĂȚAREA STANDULUI PE CAP DIN GHEMUIT (1–7, ajutor din lateral cu o mână la bazin și cealaltă la gleznă)."
            }
          ]
        },
        {
          "type": "p",
          "runs": [
            {
              "text": "28. METODICA ÎNVĂȚĂRII PRINCIPALELOR ELEMENTE ȘI PROCEDEE TEHNICE DIN GIMNASTICĂ: Bazele metodice ale învățării săriturilor cu sprijin (succesiunea fazelor: aterizare, elan, pasul sărit și bătaia, primul zbor și sprijinul mâinilor, zborul al doilea), indicații metodice generale, 1. SĂRITURA ÎN SPRIJIN DEPĂRTAT PESTE CAPRĂ, 2. SĂRITURĂ CU ROSTOGOLIRE ÎNAINTE PESTE LADA ÎN LUNGIME."
            }
          ]
        },
        {
          "type": "p",
          "runs": [
            {
              "text": "GIMNASTICĂ ACROBATICĂ: 1. Elemente statice cu caracter de mare mobilitate — PODUL DE JOS (din culcat dorsal), PODUL DE SUS (din stând depărtat), PODUL DIN STÂND PE MÂINI, D) SFOARA ÎNAINTE (și semisfoara), E) SFOARA LATERALĂ; 3. Elemente acrobatice statice cu caracter de echilibru — A) CUMPĂNA ÎNAINTE, CUMPĂNA ÎNAPOI; 4. Elemente statice cu caracter de echilibru și forță — STÂND PE OMOPLAȚI, a) Stând pe cap, STÂND PE CAP DIN GHEMUIT."
            }
          ]
        },
        {
          "type": "h3",
          "text": "6. Continuare Gimnastică acrobatică, Atletism, Forme complementare și Jocuri de mișcare (pp. 148–161)"
        },
        {
          "type": "p",
          "runs": [
            {
              "text": "Include transcrierea integrală a paginilor 148–161 (stând pe cap din ghemuit/pe un picior/din forță, stând pe mâini, rulări și rostogoliri, cilindrul, roata laterală, alergări de rezistență și viteză, săritura în lungime, săritura în înălțime prin rostogolire ventrală și Fosbury, gimnastica zilnică/compensatorie/de înviorare, recreația organizată, momentul de educație fizică, activități turistice, competiții, serbări și jocurile de mișcare)."
            }
          ]
        },
        {
          "type": "h3",
          "text": "Completări sintetice din ultimelecapitole-v4.docx (pp. 142–154)"
        },
        {
          "type": "p",
          "runs": [
            {
              "text": "Include elementele statice și dinamice din gimnastica acrobatică: podul de jos, podul de sus, podul din stând pe mâini, sfoara înainte / semisfoara, sfoara laterală, cumpăna înainte și înapoi, stând pe omoplați, stând pe cap (din ghemuit, pe un picior, din forță), stând pe mâini (din elan, din forță), gruparea, rulările, rostogolirile (înainte, înapoi, depărtat, apropiat, din săritură), cilindrul și roata laterală."
            }
          ]
        },
        {
          "type": "p",
          "runs": [
            {
              "text": "Stând pe cap: capul și mâinile formează un triunghi echilateral; verticala din centrul de greutate cade în centrul poligonului; ajutor din lateral (bazin/gleznă) sau din față (coapse, la forță)."
            }
          ]
        },
        {
          "type": "p",
          "runs": [
            {
              "text": "Stând pe mâini: unghiul brațe–trunchi ~180°, mâinile la lățimea umerilor, ajutor din lateral la glezne."
            }
          ]
        },
        {
          "type": "p",
          "runs": [
            {
              "text": "Rostogoliri & cilindru: grupare strânsă, spate rotunjit, cilindrul se oprește în sprijin înainte culcat."
            }
          ]
        },
        {
          "type": "p",
          "runs": [
            {
              "text": "Roata laterală: așezarea succesivă a palmelor, ajutor din spate de la mijloc (talie), ridicare în plan frontal."
            }
          ]
        },
        {
          "type": "h4",
          "text": "Greșeli frecvente / Repere de corectare (ultimelecapitole-v4.docx)"
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "text": "Așezarea capului pe creștet sau bărbia în piept la stând pe cap."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Brațele îndoite și unghiul sub 180° la stând pe mâini."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Deschiderea grupării la rostogoliri sau forfecarea picioarelor la roata laterală."
                }
              ]
            }
          ]
        },
        {
          "type": "h3",
          "text": "Sinteză parțială păstrată din v28 — Atletism (viteză și înălțime, pp. 154–159)"
        },
        {
          "type": "p",
          "runs": [
            {
              "text": "Viteză: accelerare 20–30 m apoi 40–60 m (inițial 80–90%, apoi 95–100%); pas lansat cu contact exclusiv pe pingea, trunchi drept, brațe la unghi drept, continuare 5–6 m după sosire."
            }
          ]
        },
        {
          "type": "p",
          "runs": [
            {
              "text": "Înălțime (Rostogolire ventrală & Fosbury): atenție la suprafața de aterizare, prevenirea stării de inhibiție, rotație în jurul axei longitudinale la elan/bătaie Fosbury, aterizare pe spate (regiunea toracală)."
            }
          ]
        },
        {
          "type": "p",
          "runs": [
            {
              "text": "Atingerea vitezei maxime la începutul accelerării înainte de corectarea tehnicii trebuie evitată."
            }
          ]
        }
      ],
      "flashcards": [
        {
          "front": "Succesiunea fazelor la sărituri cu sprijin",
          "back": "Aterizare, elan, pasul sărit și bătaia, primul zbor și sprijinul, zborul al doilea."
        },
        {
          "front": "Ajutorul la podul de sus",
          "back": "Din lateral; contraindicat ajutorul în regiunea lombară."
        },
        {
          "front": "Cumpăna înainte",
          "back": "Menținere ~3 secunde, piciorul din spate peste orizontală."
        },
        {
          "front": "Stând pe omoplați",
          "back": "Călcâiele, șezuta și umerii pe aceeași linie verticală."
        },
        {
          "front": "Fosbury — aterizare",
          "back": "Pe spate, regiunea toracală, cu corpul în echer."
        },
        {
          "front": "Stând pe mâini — unghi",
          "back": "Aproximativ 180° între brațe și trunchi."
        },
        {
          "front": "Cilindrul",
          "back": "Rostogolire înapoi peste umăr în plan sagital, cu oprire în sprijin înainte culcat."
        },
        {
          "front": "Pasul alergător lansat de viteză",
          "back": "Contact exclusiv pe pingea, trunchi drept, brațe la unghi drept, continuare 5–6 m."
        }
      ],
      "cloze": [
        "1. La podul de sus este contraindicat ajutorul în regiunea __________. [lombară]",
        "2. Cumpăna înainte se menține aproximativ __________ secunde. [3]",
        "3. La Fosbury, aterizarea se face pe __________. [spate]",
        "4. La stând pe cap, capul și mâinile formează un triunghi __________. [echilateral]",
        "5. La roata laterală, ajutorul se acordă din spatele executantului, de la __________. [mijloc (talie)]",
        "6. La alergarea de viteză, contactul cu solul se face exclusiv pe __________. [pingea]",
        "7. După linia de sosire, alergarea continuă pe încă __________ m. [5–6]"
      ],
      "quiz": [
        "1. Care este prima fază în succesiunea săriturilor cu sprijin? a) Zborul; b) Elanul; c) Aterizarea — Răspuns: c — Explicație: Ordinea menționată în text începe cu aterizarea.",
        "2. Ce ajutor este contraindicat la podul de sus? a) La nivelul regiunii lombare; b) La braț; c) La omoplați — Răspuns: a — Explicație: Se intervine din lateral la braț și omoplați.",
        "3. Cât se menține cumpăna înainte? a) 30 secunde; b) ~3 secunde; c) 1 minut — Răspuns: b",
        "4. Ce segmente sunt aliniate la stând pe omoplați? a) Doar genunchii; b) Doar coatele; c) Călcâiele, șezuta și umerii — Răspuns: c",
        "5. Cum se aterizează la Fosbury? a) Pe spate (regiunea toracală); b) Pe burtă; c) Pe mâini — Răspuns: a — Explicație: Aterizarea se face pe saltea în regiunea toracală.",
        "6. Ce este semisfoara? a) Săritură; b) Variantă mai ușoară a sforii; c) Rularea — Răspuns: b",
        "7. Din ce poziție pornește podul de jos? a) Stând; b) Pe genunchi; c) Culcat dorsal — Răspuns: c",
        "8. Ce se evită la stând pe cap? a) Așezarea pe creștet; b) Triunghiul; c) Echilibrul — Răspuns: a",
        "9. Ce mișcare este cilindrul? a) Salt; b) Rostogolire înapoi peste umăr; c) Sfoară — Răspuns: b",
        "10. Unde se acordă ajutorul la roata laterală? a) Din față; b) De gleznă; c) Din spate, de mijloc/talie — Răspuns: c — Explicație: Se apucă talia cu mâna corespunzătoare direcției.",
        "11. Ce formă geometrică realizează capul și mâinile la stând pe cap? a) Pătrat; b) Dreptunghi; c) Triunghi echilateral — Răspuns: c — Explicație: Asigură baza stabilă de susținere.",
        "12. Ce este «Ghicește timpul realizat»? a) Probă de viteză; b) Săritură; c) Joc metodic la rezistență — Răspuns: c — Explicație: Se aplică pe distanțe de 100–200 m în tempo moderat.",
        "13. Ce este «pasul ștrengarului»? a) Desprindere cu atingerea unui obiect suspendat; b) Start de jos; c) Sosire — Răspuns: a",
        "14. Cum este contactul cu solul la pasul alergător lansat de viteză? a) Exclusiv și permanent pe pingea; b) Pe călcâi; c) Pe marginea externă — Răspuns: a — Explicație: Asigură frecvență și elasticitate maximă.",
        "15. Cât se continuă alergarea în viteză după linia de sosire? a) 1–2 m; b) 5–6 m; c) 50 m — Răspuns: b — Explicație: Previne frânarea bruscă și accidentările."
      ],
      "mistakes": [
        {
          "question": "1. Care este prima fază în succesiunea săriturilor cu sprijin? a) Zborul; b) Elanul; c) Aterizarea",
          "wrong_option": "a) Zborul",
          "correct_option": "c) Aterizarea",
          "explanation": "Ordinea menționată în text începe cu aterizarea."
        },
        {
          "question": "2. Ce ajutor este contraindicat la podul de sus? a) La nivelul regiunii lombare; b) La braț; c) La omoplați",
          "wrong_option": "b) La braț",
          "correct_option": "a) La nivelul regiunii lombare",
          "explanation": "Se intervine din lateral la braț și omoplați."
        },
        {
          "question": "3. Cât se menține cumpăna înainte? a) 30 secunde; b) ~3 secunde; c) 1 minut",
          "wrong_option": "a) 30 secunde",
          "correct_option": "b) ~3 secunde",
          "explanation": ""
        },
        {
          "question": "4. Ce segmente sunt aliniate la stând pe omoplați? a) Doar genunchii; b) Doar coatele; c) Călcâiele, șezuta și umerii",
          "wrong_option": "a) Doar genunchii",
          "correct_option": "c) Călcâiele, șezuta și umerii",
          "explanation": ""
        },
        {
          "question": "5. Cum se aterizează la Fosbury? a) Pe spate (regiunea toracală); b) Pe burtă; c) Pe mâini",
          "wrong_option": "b) Pe burtă",
          "correct_option": "a) Pe spate (regiunea toracală)",
          "explanation": "Aterizarea se face pe saltea în regiunea toracală."
        },
        {
          "question": "6. Ce este semisfoara? a) Săritură; b) Variantă mai ușoară a sforii; c) Rularea",
          "wrong_option": "a) Săritură",
          "correct_option": "b) Variantă mai ușoară a sforii",
          "explanation": ""
        },
        {
          "question": "7. Din ce poziție pornește podul de jos? a) Stând; b) Pe genunchi; c) Culcat dorsal",
          "wrong_option": "a) Stând",
          "correct_option": "c) Culcat dorsal",
          "explanation": ""
        },
        {
          "question": "8. Ce se evită la stând pe cap? a) Așezarea pe creștet; b) Triunghiul; c) Echilibrul",
          "wrong_option": "b) Triunghiul",
          "correct_option": "a) Așezarea pe creștet",
          "explanation": ""
        },
        {
          "question": "9. Ce mișcare este cilindrul? a) Salt; b) Rostogolire înapoi peste umăr; c) Sfoară",
          "wrong_option": "a) Salt",
          "correct_option": "b) Rostogolire înapoi peste umăr",
          "explanation": ""
        },
        {
          "question": "10. Unde se acordă ajutorul la roata laterală? a) Din față; b) De gleznă; c) Din spate, de mijloc/talie",
          "wrong_option": "a) Din față",
          "correct_option": "c) Din spate, de mijloc/talie",
          "explanation": "Se apucă talia cu mâna corespunzătoare direcției."
        },
        {
          "question": "11. Ce formă geometrică realizează capul și mâinile la stând pe cap? a) Pătrat; b) Dreptunghi; c) Triunghi echilateral",
          "wrong_option": "a) Pătrat",
          "correct_option": "c) Triunghi echilateral",
          "explanation": "Asigură baza stabilă de susținere."
        },
        {
          "question": "12. Ce este «Ghicește timpul realizat»? a) Probă de viteză; b) Săritură; c) Joc metodic la rezistență",
          "wrong_option": "a) Probă de viteză",
          "correct_option": "c) Joc metodic la rezistență",
          "explanation": "Se aplică pe distanțe de 100–200 m în tempo moderat."
        },
        {
          "question": "13. Ce este «pasul ștrengarului»? a) Desprindere cu atingerea unui obiect suspendat; b) Start de jos; c) Sosire",
          "wrong_option": "b) Start de jos",
          "correct_option": "a) Desprindere cu atingerea unui obiect suspendat",
          "explanation": ""
        },
        {
          "question": "14. Cum este contactul cu solul la pasul alergător lansat de viteză? a) Exclusiv și permanent pe pingea; b) Pe călcâi; c) Pe marginea externă",
          "wrong_option": "b) Pe călcâi",
          "correct_option": "a) Exclusiv și permanent pe pingea",
          "explanation": "Asigură frecvență și elasticitate maximă."
        },
        {
          "question": "15. Cât se continuă alergarea în viteză după linia de sosire? a) 1–2 m; b) 5–6 m; c) 50 m",
          "wrong_option": "a) 1–2 m",
          "correct_option": "b) 5–6 m",
          "explanation": "Previne frânarea bruscă și accidentările."
        }
      ]
    },
    {
      "code": "23-FC",
      "title": "Forme complementare și 23. Jocurile de mișcare (material parțial — rezumat)",
      "theory": [
        "NOTĂ: Material parțial din ultimelecapitole-v3.docx (nu reprezintă transcrierea integrală).",
        "6. Continuare Gimnastică acrobatică, Atletism, Forme complementare și Jocuri de mișcare (pp. 148–161)",
        "Include transcrierea integrală a paginilor 148–161 (stând pe cap din ghemuit/pe un picior/din forță, stând pe mâini, rulări și rostogoliri, cilindrul, roata laterală, alergări de rezistență și viteză, săritura în lungime, săritura în înălțime prin rostogolire ventrală și Fosbury, gimnastica zilnică/compensatorie/de înviorare, recreația organizată, momentul de educație fizică, activități turistice, competiții, serbări și jocurile de mișcare).",
        "Completări sintetice din ultimelecapitole-v4.docx (pp. 159–161)",
        "Forme complementare: gimnastica zilnică (Hotărârea M.Î. din 1972, 5–10 min), gimnastica compensatorie (3–4 min), gimnastica de înviorare (6–8 exerciții, 8–10 min), recreația organizată (15–20 min), momentul/minutul de educație fizică (1–1,30 min), activități turistice, competiții („OLIMPIADA SPORTULUI ȘCOLAR”), serbări.",
        "Jocurile de mișcare: activitate complexă motrică și emoțională; jocul dinamic are funcție triplă (metodă, mijloc, formă de organizare); algoritmul realizării (1–7), inclusiv jocul probă și arbitrajul.",
        "Durata jocului: 4–6' grupa mică, 7–8' grupa mare, 8–10' clasa I–IV.",
        "Ponderea jocului în învățământul preprimar și clasele I–II: aproximativ 60–70% din activitate.",
        "Greșeli frecvente / Repere de corectare (ultimelecapitole-v4.docx)",
        "Explicații lungi și neclare sau echipe dezechilibrate valoric.",
        "Dozarea necorespunzătoare a efortului în raport cu vârsta și spațiul."
      ],
      "theoryBlocks": [
        {
          "type": "def",
          "runs": [
            {
              "b": "NOTĂ DE INTEGRARE (MATERIAL PARȚIAL — ACTUALIZAT CU v4):"
            },
            {
              "text": " Pachet actualizat din ultimelecapitole-v4.docx păstrând tot conținutul din v27. Sursa v4 oferă detalii sintetice utile (durate, funcție triplă, pondere 60–70%, OLIMPIADA SPORTULUI ȘCOLAR), dar NU conține integral algoritmul 1–7, sarcinile jocurilor, cerințele metodice generale și toate detaliile formelor complementare. Capitolul rămâne «În pregătire»."
            }
          ]
        },
        {
          "type": "h3",
          "text": "6. Continuare Gimnastică acrobatică, Atletism, Forme complementare și Jocuri de mișcare (pp. 148–161)"
        },
        {
          "type": "p",
          "runs": [
            {
              "text": "Include transcrierea integrală a paginilor 148–161 (stând pe cap din ghemuit/pe un picior/din forță, stând pe mâini, rulări și rostogoliri, cilindrul, roata laterală, alergări de rezistență și viteză, săritura în lungime, săritura în înălțime prin rostogolire ventrală și Fosbury, gimnastica zilnică/compensatorie/de înviorare, recreația organizată, momentul de educație fizică, activități turistice, competiții, serbări și jocurile de mișcare)."
            }
          ]
        },
        {
          "type": "h3",
          "text": "Completări sintetice din ultimelecapitole-v4.docx (pp. 159–161)"
        },
        {
          "type": "p",
          "runs": [
            {
              "text": "Forme complementare: gimnastica zilnică (Hotărârea M.Î. din 1972, 5–10 min), gimnastica compensatorie (3–4 min), gimnastica de înviorare (6–8 exerciții, 8–10 min), recreația organizată (15–20 min), momentul/minutul de educație fizică (1–1,30 min), activități turistice, competiții („OLIMPIADA SPORTULUI ȘCOLAR”), serbări."
            }
          ]
        },
        {
          "type": "p",
          "runs": [
            {
              "text": "Jocurile de mișcare: activitate complexă motrică și emoțională; jocul dinamic are funcție triplă (metodă, mijloc, formă de organizare); algoritmul realizării (1–7), inclusiv jocul probă și arbitrajul."
            }
          ]
        },
        {
          "type": "p",
          "runs": [
            {
              "text": "Durata jocului: 4–6' grupa mică, 7–8' grupa mare, 8–10' clasa I–IV."
            }
          ]
        },
        {
          "type": "p",
          "runs": [
            {
              "text": "Ponderea jocului în învățământul preprimar și clasele I–II: aproximativ 60–70% din activitate."
            }
          ]
        },
        {
          "type": "h4",
          "text": "Greșeli frecvente / Repere de corectare (ultimelecapitole-v4.docx)"
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "text": "Explicații lungi și neclare sau echipe dezechilibrate valoric."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Dozarea necorespunzătoare a efortului în raport cu vârsta și spațiul."
                }
              ]
            }
          ]
        }
      ],
      "flashcards": [
        {
          "front": "Gimnastica zilnică",
          "back": "Hotărârea M.Î. din 1972; 5–10 min."
        },
        {
          "front": "Gimnastica compensatorie",
          "back": "Învățământ profesional; 3–4 min."
        },
        {
          "front": "Funcția triplă a jocului dinamic",
          "back": "Metodă de instruire, mijloc de consolidare/dezvoltare, formă de organizare."
        },
        {
          "front": "Ponderea jocului (clasele I–II)",
          "back": "Aproximativ 60–70% din activitate."
        }
      ],
      "cloze": [
        "1. Gimnastica zilnică a fost introdusă prin Hotărârea M.Î. din __________. [1972]",
        "2. Gimnastica compensatorie durează __________ minute. [3–4]",
        "3. Jocul dinamic îndeplinește o funcție __________. [triplă]",
        "4. În clasele I–II, jocul reprezintă aproximativ __________% din activitate. [60–70]",
        "5. Durata jocului pentru clasele I–IV este de __________ minute. [8–10]"
      ],
      "quiz": [
        "1. În ce an a fost introdusă gimnastica zilnică? a) 1972; b) 1990; c) 2005 — Răspuns: a — Explicație: Prin Hotărârea M.Î. din 1972.",
        "2. Care este durata gimnasticii compensatorii? a) 20 minute; b) 3–4 minute; c) 1 oră — Răspuns: b",
        "3. Ce funcție are jocul dinamic? a) Unică; b) Dublă; c) Triplă — Răspuns: c — Explicație: Metodă, mijloc și formă de organizare.",
        "4. Care este ponderea jocului în clasele I–II? a) 60–70%; b) 10%; c) 100% — Răspuns: a",
        "5. Care este durata jocului în clasele I–IV? a) 2 minute; b) 8–10 minute; c) 30 minute — Răspuns: b",
        "6. Ce cuprinde arbitrajul? a) Doar scor; b) Doar fluier; c) Începere, desfășurare, câștigători, sancțiuni/recompense — Răspuns: c",
        "7. Ce caracter are gimnastica de înviorare? a) Igienic; b) Competitiv; c) Terapeutic — Răspuns: a",
        "8. Cât durează recreația organizată? a) 1 minut; b) 15–20 minute; c) 60 minute — Răspuns: b",
        "9. Ce etapă precede jocul propriu-zis? a) Premierea; b) Clasamentul; c) Jocul probă — Răspuns: c — Explicație: Verifică înțelegerea regulilor.",
        "10. Ce intră în activitățile turistice? a) Campionate; b) Gimnastică; c) Plimbări, drumeții, excursii — Răspuns: c"
      ],
      "mistakes": [
        {
          "question": "1. În ce an a fost introdusă gimnastica zilnică? a) 1972; b) 1990; c) 2005",
          "wrong_option": "b) 1990",
          "correct_option": "a) 1972",
          "explanation": "Prin Hotărârea M.Î. din 1972."
        },
        {
          "question": "2. Care este durata gimnasticii compensatorii? a) 20 minute; b) 3–4 minute; c) 1 oră",
          "wrong_option": "c) 1 oră",
          "correct_option": "b) 3–4 minute",
          "explanation": ""
        },
        {
          "question": "3. Ce funcție are jocul dinamic? a) Unică; b) Dublă; c) Triplă",
          "wrong_option": "a) Unică",
          "correct_option": "c) Triplă",
          "explanation": "Metodă, mijloc și formă de organizare."
        },
        {
          "question": "4. Care este ponderea jocului în clasele I–II? a) 60–70%; b) 10%; c) 100%",
          "wrong_option": "b) 10%",
          "correct_option": "a) 60–70%",
          "explanation": ""
        },
        {
          "question": "5. Care este durata jocului în clasele I–IV? a) 2 minute; b) 8–10 minute; c) 30 minute",
          "wrong_option": "c) 30 minute",
          "correct_option": "b) 8–10 minute",
          "explanation": ""
        },
        {
          "question": "6. Ce cuprinde arbitrajul? a) Doar scor; b) Doar fluier; c) Începere, desfășurare, câștigători, sancțiuni/recompense",
          "wrong_option": "a) Doar scor",
          "correct_option": "c) Începere, desfășurare, câștigători, sancțiuni/recompense",
          "explanation": ""
        },
        {
          "question": "7. Ce caracter are gimnastica de înviorare? a) Igienic; b) Competitiv; c) Terapeutic",
          "wrong_option": "b) Competitiv",
          "correct_option": "a) Igienic",
          "explanation": ""
        },
        {
          "question": "8. Cât durează recreația organizată? a) 1 minut; b) 15–20 minute; c) 60 minute",
          "wrong_option": "c) 60 minute",
          "correct_option": "b) 15–20 minute",
          "explanation": ""
        },
        {
          "question": "9. Ce etapă precede jocul propriu-zis? a) Premierea; b) Clasamentul; c) Jocul probă",
          "wrong_option": "a) Premierea",
          "correct_option": "c) Jocul probă",
          "explanation": "Verifică înțelegerea regulilor."
        },
        {
          "question": "10. Ce intră în activitățile turistice? a) Campionate; b) Gimnastică; c) Plimbări, drumeții, excursii",
          "wrong_option": "a) Campionate",
          "correct_option": "c) Plimbări, drumeții, excursii",
          "explanation": ""
        }
      ]
    }
  ],
  "lesson_item_map": {
    "cap-02-sub-001": "1.1",
    "cap-02-sub-006": "1.2",
    "cap-02-sub-009": "1.3",
    "cap-02-sub-010": "1.4",
    "cap-02-sub-013": "1.5",
    "cap-02-sub-014": "1.6",
    "cap-02-sub-015": "1.7",
    "cap-02-sub-016": "1.8",
    "cap-02-sub-017": "1.9",
    "cap-02-sub-018": "1.10",
    "cap-02-sub-019": "1.11",
    "cap-02-sub-020": "1.12",
    "cap-02-sub-021": "1.13",
    "cap-02-sub-022": "1.14",
    "cap-02-sub-023": "1.15",
    "cap-02-sub-024": "1.16",
    "cap-02-sub-025": "1.17",
    "cap-02-sub-026": "1.18",
    "cap-02-sub-027": "1.19",
    "cap-02-sub-028": "1.20",
    "cap-02-sub-029": "1.21",
    "cap-02-sub-030": "1.22",
    "cap-02-sub-031": "1.23",
    "cap-03-sub-001": "2",
    "cap-03-sub-002": "2",
    "cap-03-sub-003": "2",
    "cap-03-sub-004": "2. Școli de gândire",
    "cap-04-sub-001": "3",
    "cap-05-sub-001": "4",
    "cap-05-sub-002": "4",
    "cap-05-sub-003": "4",
    "cap-05-sub-004": "4",
    "cap-05-sub-005": "4",
    "cap-05-sub-006": "4",
    "cap-05-sub-007": "4",
    "cap-05-sub-008": "4",
    "cap-05-sub-009": "4",
    "cap-05-sub-010": "4",
    "cap-05-sub-011": "4",
    "cap-06-sub-001": "5",
    "cap-06-sub-002": "5",
    "cap-06-sub-003": "5",
    "cap-06-sub-004": "5",
    "cap-06-sub-005": "5",
    "cap-06-sub-006": "5",
    "cap-06-sub-007": "5",
    "cap-06-sub-008": "5",
    "cap-06-sub-009": "5",
    "cap-06-sub-010": "5",
    "cap-07-sub-001": "6",
    "cap-07-sub-002": "6",
    "cap-07-sub-003": "6",
    "cap-08-sub-001": "7",
    "cap-08-sub-002": "7",
    "cap-08-sub-003": "7",
    "cap-08-sub-004": "7",
    "cap-08-sub-005": "7",
    "cap-08-sub-006": "7",
    "cap-08-sub-007": "7",
    "cap-08-sub-008": "7",
    "cap-08-sub-009": "7",
    "cap-08-sub-010": "7",
    "cap-08-sub-011": "7",
    "cap-08-sub-012": "7",
    "cap-08-sub-013": "7",
    "cap-08-sub-014": "7",
    "cap-08-sub-015": "7",
    "cap-08-sub-016": "7",
    "cap-08-sub-017": "7",
    "cap-08-sub-018": "7",
    "cap-09-sub-001": "8",
    "cap-09-sub-002": "8",
    "cap-09-sub-003": "8",
    "cap-09-sub-004": "8",
    "cap-09-sub-005": "8",
    "cap-09-sub-006": "8",
    "cap-09-sub-007": "8",
    "cap-09-sub-008": "8",
    "cap-09-sub-009": "8",
    "cap-09-sub-010": "8",
    "cap-09-sub-011": "8",
    "cap-10-sub-001": "9",
    "cap-10-sub-002": "9",
    "cap-10-sub-003": "9",
    "cap-10-sub-004": "9",
    "cap-10-sub-005": "9",
    "cap-11-sub-025": "10. Ridicare și transport",
    "cap-11-sub-026": "10. Echilibrul",
    "cap-11-sub-027": "10. Parcursuri aplicative",
    "cap-11-sub-028": "10. Parcursuri aplicative",
    "cap-11-sub-029": "10. Parcursuri aplicative",
    "cap-11-sub-030": "10. Parcursuri aplicative",
    "cap-11-sub-031": "10. Parcursuri aplicative",
    "cap-11-sub-032": "10. Parcursuri aplicative",
    "cap-11-sub-033": "10. Parcursuri aplicative",
    "cap-11-sub-034": "10. Parcursuri aplicative",
    "cap-11-sub-035": "10. Relație priceperi–deprinderi",
    "cap-11-sub-036": "10.2",
    "cap-11-sub-037": "10.2",
    "cap-11-sub-038": "10.2",
    "cap-11-sub-039": "10.2",
    "cap-11-sub-040": "10.2",
    "cap-12-sub-001": "11",
    "cap-12-sub-002": "11",
    "cap-12-sub-003": "11.1",
    "cap-12-sub-004": "11.1",
    "cap-12-sub-005": "11.1",
    "cap-12-sub-006": "11.1",
    "cap-12-sub-007": "11.1",
    "cap-12-sub-008": "11.1",
    "cap-12-sub-009": "11.1",
    "cap-12-sub-010": "11.1",
    "cap-12-sub-011": "11.1",
    "cap-12-sub-012": "11.1",
    "cap-12-sub-013": "11.1",
    "cap-12-sub-014": "11.1",
    "cap-12-sub-015": "11.1",
    "cap-12-sub-016": "11.1",
    "cap-12-sub-017": "11.1",
    "cap-12-sub-018": "11.1",
    "cap-12-sub-020": "11.1",
    "cap-12-sub-021": "11.2",
    "cap-12-sub-022": "11.2",
    "cap-12-sub-023": "11.2",
    "cap-12-sub-025": "11.2",
    "cap-12-sub-026": "11.2",
    "cap-12-sub-028": "11.2",
    "cap-12-sub-029": "11.3",
    "cap-12-sub-030": "11.3",
    "cap-12-sub-031": "11.3",
    "cap-12-sub-033": "11.3",
    "cap-12-sub-034": "11.3",
    "cap-12-sub-035": "11.3",
    "cap-12-sub-036": "11.3",
    "cap-12-sub-037": "11.3",
    "cap-12-sub-039": "11.3",
    "cap-12-sub-041": "11.3",
    "cap-12-sub-042": "11.4",
    "cap-12-sub-043": "11.4",
    "cap-12-sub-044": "11.4",
    "cap-12-sub-046": "11.4",
    "cap-12-sub-047": "11.4",
    "cap-12-sub-048": "11.4",
    "cap-12-sub-049": "11.4",
    "cap-12-sub-050": "11.4",
    "cap-12-sub-051": "11.5",
    "cap-12-sub-052": "11.5",
    "cap-12-sub-053": "11.5",
    "cap-12-sub-055": "11.5",
    "cap-12-sub-056": "11.5",
    "cap-12-sub-057": "11.5",
    "cap-13-sub-001": "12",
    "cap-13-sub-002": "12",
    "cap-13-sub-003": "12",
    "cap-13-sub-004": "12",
    "cap-13-sub-005": "12",
    "cap-13-sub-006": "12",
    "cap-13-sub-007": "12",
    "cap-13-sub-008": "12",
    "cap-13-sub-010": "12",
    "cap-13-sub-011": "12",
    "cap-13-sub-012": "12",
    "cap-13-sub-013": "12",
    "cap-13-sub-014": "12",
    "cap-13-sub-015": "12",
    "cap-13-sub-016": "12",
    "cap-13-sub-017": "12",
    "cap-14-sub-001": "13.1",
    "cap-14-sub-002": "13.1",
    "cap-14-sub-003": "13.1",
    "cap-14-sub-004": "13.1",
    "cap-14-sub-005": "13.1",
    "cap-14-sub-006": "13.2",
    "cap-14-sub-007": "13.2",
    "cap-14-sub-008": "13.2",
    "cap-14-sub-009": "13.2",
    "cap-14-sub-010": "13.2",
    "cap-14-sub-011": "13.2",
    "cap-15-sub-001": "14",
    "cap-15-sub-002": "14",
    "cap-15-sub-003": "14",
    "cap-15-sub-004": "14",
    "cap-15-sub-006": "14",
    "cap-15-sub-007": "14",
    "cap-15-sub-008": "14",
    "cap-16-sub-001": "15",
    "cap-16-sub-005": "15",
    "cap-16-sub-006": "15",
    "cap-16-sub-007": "15",
    "cap-16-sub-008": "15",
    "cap-16-sub-009": "15",
    "cap-16-sub-010": "15",
    "cap-16-sub-011": "15",
    "cap-16-sub-012": "15",
    "cap-16-sub-013": "15",
    "cap-16-sub-014": "15",
    "cap-16-sub-016": "15",
    "cap-16-sub-017": "15",
    "cap-16-sub-019": "15",
    "cap-16-sub-020": "15",
    "cap-16-sub-021": "15",
    "cap-16-sub-022": "15",
    "cap-16-sub-024": "15",
    "cap-16-sub-026": "15",
    "cap-16-sub-027": "15",
    "cap-16-sub-028": "15",
    "cap-16-sub-030": "15",
    "cap-16-sub-034": "15",
    "cap-16-sub-035": "15",
    "cap-17-sub-001": "16",
    "cap-17-sub-002": "16",
    "cap-17-sub-003": "16",
    "cap-17-sub-004": "16",
    "cap-17-sub-005": "16",
    "cap-17-sub-006": "16",
    "cap-18-sub-001": "17",
    "cap-18-sub-002": "17",
    "cap-18-sub-003": "17",
    "cap-18-sub-004": "17",
    "cap-18-sub-008": "17",
    "cap-18-sub-009": "17",
    "cap-18-sub-012": "17",
    "cap-18-sub-013": "17",
    "cap-18-sub-016": "17",
    "cap-18-sub-019": "17",
    "cap-18-sub-020": "17",
    "cap-18-sub-022": "17",
    "cap-18-sub-023": "17",
    "cap-19-sub-001": "18",
    "cap-19-sub-002": "18",
    "cap-19-sub-004": "18",
    "cap-19-sub-006": "18",
    "cap-19-sub-007": "18",
    "cap-19-sub-008": "18",
    "cap-19-sub-009": "18",
    "cap-19-sub-010": "18",
    "cap-19-sub-012": "18",
    "cap-19-sub-013": "18",
    "cap-19-sub-016": "18",
    "cap-20-sub-001": "19",
    "cap-20-sub-002": "19",
    "cap-21-sub-004": "20",
    "cap-21-sub-009": "20",
    "cap-21-sub-013": "20",
    "cap-21-sub-014": "20",
    "cap-21-sub-015": "20",
    "cap-21-sub-016": "20",
    "cap-21-sub-018": "20",
    "cap-21-sub-019": "20",
    "cap-22-sub-001": "21",
    "cap-22-sub-002": "21",
    "cap-22-sub-003": "21",
    "cap-22-sub-004": "21",
    "cap-22-sub-005": "21",
    "cap-22-sub-006": "21",
    "cap-22-sub-007": "21",
    "cap-22-sub-008": "21",
    "cap-22-sub-009": "21",
    "cap-22-sub-010": "21",
    "cap-22-sub-011": "21",
    "cap-22-sub-012": "21",
    "cap-22-sub-013": "21",
    "cap-22-sub-018": "21",
    "cap-22-sub-019": "22",
    "cap-22-sub-020": "22",
    "cap-22-sub-021": "22",
    "cap-22-sub-023": "22",
    "cap-22-sub-024": "22",
    "cap-22-sub-025": "22",
    "cap-22-sub-027": "22",
    "cap-22-sub-028": "22",
    "cap-22-sub-029": "22",
    "cap-22-sub-030": "22",
    "cap-22-sub-032": "22",
    "cap-22-sub-033": "22",
    "cap-22-sub-034": "22",
    "cap-22-sub-039": "22",
    "cap-22-sub-040": "22",
    "cap-22-sub-041": "22",
    "cap-22-sub-042": "22",
    "cap-22-sub-043": "22",
    "cap-23-sub-001": "24.II",
    "cap-23-sub-002": "24.II",
    "cap-23-sub-003": "24.II",
    "cap-23-sub-004": "24.II",
    "cap-23-sub-005": "24.II",
    "cap-23-sub-006": "24.II",
    "cap-23-sub-007": "24.II",
    "cap-23-sub-008": "24.II",
    "cap-23-sub-009": "24.II",
    "cap-23-sub-010": "24.II",
    "cap-23-sub-011": "24.II",
    "cap-23-sub-012": "24.II",
    "cap-23-sub-013": "24.II",
    "cap-23-sub-014": "24.II",
    "cap-23-sub-015": "24.II",
    "cap-23-sub-016": "24.II",
    "cap-24": "25",
    "cap-25": "26",
    "cap-26": "27",
    "cap-27": "28",
    "cap-28": "29",
    "cap-29": "30",
    "cap-30": "31-33",
    "cap-31": "31-33",
    "cap-32": "34",
    "cap-33-sub-010": "34"
  },
  "theory_item_map": {
    "cap-02-sub-002": "1.1",
    "cap-02-sub-003": "1.1",
    "cap-02-sub-004": "1.1",
    "cap-02-sub-005": "1.1",
    "cap-02-sub-007": "1.2",
    "cap-02-sub-008": "1.2",
    "cap-02-sub-010": "1.4",
    "cap-02-sub-011": "1.4"
  },
  "theory_sections": {
    "cap-02-sub-002": {
      "parent": "1.1",
      "heading": "CARACTERISTICI FUNDAMENTALE",
      "lines": [
        "CARACTERISTICI FUNDAMENTALE:",
        "este fiziologică prin natura exercițiilor;",
        "este pedagogică prin metodă;",
        "este biologică prin efecte;",
        "este socială prin organizare."
      ],
      "theoryBlocks": [
        {
          "type": "h3",
          "text": "CARACTERISTICI FUNDAMENTALE:"
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "text": "este "
                },
                {
                  "b": "fiziologică"
                },
                {
                  "text": " prin natura exercițiilor;"
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "este "
                },
                {
                  "b": "pedagogică"
                },
                {
                  "text": " prin metodă;"
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "este "
                },
                {
                  "b": "biologică"
                },
                {
                  "text": " prin efecte;"
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "este "
                },
                {
                  "b": "socială"
                },
                {
                  "text": " prin organizare."
                }
              ]
            }
          ]
        }
      ]
    },
    "cap-02-sub-003": {
      "parent": "1.1",
      "heading": "PARTICULARITĂȚI",
      "lines": [
        "PARTICULARITĂȚI:",
        "-Se desfășoară în două modalități: ca proces instructiv educativ bilateral și ca activitate independentă unde este necesară prezența celor doi factori: educatorul și educații;",
        "- Cele mai multe referiri teoretico-metodice vizează educația fizică ca proces instructiv-educativ bilateral.",
        "Ca proces instructiv-educativ bilateral, educația fizică se desfășoară în timp, permanent și sistematic. Acest proces are o \"intrare\" și o \"ieșire\", între care se desfășoară activitatea propriu-zisă, adică are loc prelucrarea subiecților. Prelucrarea este realizată de către cel care conduce procesul instructiv-educativ, în majoritatea cazurilor acesta fiind profesor de specialitate. Conducătorul are responsabilități precise asupra acestui proces. El trebuie să fie competent, să fie capacitat cu cunoștințe și metodologie pentru a putea să facă o prelucrare cât mai corectă a subiecților intrați în procesul respectiv. Elevii, trebuie să fie atenți și să încerce prin efort fizic și intelectual să-și însușească ceea ce este transmis de conducătorul procesului instructiv-educativ. Aceasta nu se poate realiza decât prin participarea conștientă și activă a subiecților.",
        "Ca activitate independentă realizată individual sau în grup, educația fizică se desfășoară numai în timpul liber al subiecților și în absența fizică a conducătorului procesului bilateral. Această activitate independentă de educație fizică trebuie, însă, să fie bine pregătită în cadrul procesului instructiv-educativ .",
        "- urmărește \"cultivarea\", creșterea, educarea, formarea, învățarea, consolidarea, perfecționarea capacităților fizice ale oamenilor;",
        "- Educatia fizica are un caracter predominant formativ (în sensul ca, face pregatire pentru \"viata\"), nefiind exclus - ba chiar recomandat, din ce în ce mai mult - caracterul competitiv"
      ],
      "theoryBlocks": [
        {
          "type": "h3",
          "text": "PARTICULARITĂȚI:"
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "text": "Se desfășoară în două modalități: ca "
                },
                {
                  "b": "proces instructiv educativ bilateral"
                },
                {
                  "text": " și ca "
                },
                {
                  "b": "activitate independentă"
                },
                {
                  "text": " unde este necesară prezența celor doi factori: educatorul și educații;"
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Cele mai multe referiri teoretico-metodice vizează educația fizică ca "
                },
                {
                  "b": "proces instructiv-educativ bilateral"
                },
                {
                  "text": "."
                }
              ]
            }
          ]
        },
        {
          "type": "p",
          "runs": [
            {
              "b": "Ca proces instructiv-educativ bilateral,"
            },
            {
              "text": " educația fizică se desfășoară în timp, permanent și sistematic. Acest proces are o \"intrare\" și o \"ieșire\", între care se desfășoară activitatea propriu-zisă, adică are loc prelucrarea subiecților."
            }
          ]
        },
        {
          "type": "p",
          "runs": [
            {
              "text": "Prelucrarea este realizată de către cel care conduce procesul instructiv-educativ, în majoritatea cazurilor acesta fiind profesor de specialitate. "
            },
            {
              "b": "Conducătorul"
            },
            {
              "text": " are responsabilități precise asupra acestui proces. El trebuie să fie competent, să fie capacitat cu cunoștințe și metodologie pentru a putea să facă o prelucrare cât mai corectă a subiecților intrați în procesul respectiv."
            }
          ]
        },
        {
          "type": "p",
          "runs": [
            {
              "b": "Elevii,"
            },
            {
              "text": " trebuie să fie atenți și să încerce prin efort fizic și intelectual să-și însușească ceea ce este transmis de conducătorul procesului instructiv-educativ. Aceasta nu se poate realiza decât prin "
            },
            {
              "b": "participarea conștientă și activă"
            },
            {
              "text": " a subiecților."
            }
          ]
        },
        {
          "type": "p",
          "runs": [
            {
              "b": "Ca activitate independentă realizată individual sau în grup,"
            },
            {
              "text": " educația fizică se desfășoară numai în timpul liber al subiecților și în absența fizică a conducătorului procesului bilateral. Această activitate independentă de educație fizică trebuie, însă, să fie bine pregătită în cadrul procesului instructiv-educativ ."
            }
          ]
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "text": "urmărește \"cultivarea\", creșterea, educarea, formarea, învățarea, consolidarea, perfecționarea "
                },
                {
                  "b": "capacităților fizice ale oamenilor"
                },
                {
                  "text": ";"
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Educatia fizica are un "
                },
                {
                  "b": "caracter predominant formativ"
                },
                {
                  "text": " (în sensul ca, face pregatire pentru \"viata\"), nefiind exclus - ba chiar recomandat, din ce în ce mai mult - "
                },
                {
                  "b": "caracterul competitiv"
                }
              ]
            }
          ]
        }
      ]
    },
    "cap-02-sub-004": {
      "parent": "1.1",
      "heading": "SUBSISTEME",
      "lines": [
        "SUBSISTEME",
        "Educația fizică are mai multe subsisteme, determinate, în principal, de ontogeneza umană. Este vorba de:",
        "educația fizică a tinerei generații (preșcolară, școlară și universitară);",
        "educația fizică militară;",
        "educația fizică profesională;",
        "educația fizică a adulților;",
        "educația fizică a vârstei a treia;",
        "educația fizică independent (autoeducatia)."
      ],
      "theoryBlocks": [
        {
          "type": "h3",
          "text": "SUBSISTEME"
        },
        {
          "type": "p",
          "runs": [
            {
              "text": "Educația fizică are mai multe subsisteme, determinate, în principal, de "
            },
            {
              "b": "ontogeneza umană"
            },
            {
              "text": ". Este vorba de:"
            }
          ]
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "b": "educația fizică a tinerei generații "
                },
                {
                  "text": "(preșcolară, școlară și universitară);"
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "educația fizică militară"
                },
                {
                  "text": ";"
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "educația fizică profesională"
                },
                {
                  "text": ";"
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "educația fizică a adulților"
                },
                {
                  "text": ";"
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "educația fizică a vârstei a treia"
                },
                {
                  "text": ";"
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "educația fizică independent "
                },
                {
                  "text": "(autoeducatia)."
                }
              ]
            }
          ]
        }
      ]
    },
    "cap-02-sub-005": {
      "parent": "1.1",
      "heading": "ALTE CARACTERISTICI",
      "lines": [
        "ALTE CARACTERISTICI",
        "Alte câteva caracteristici ale educației fizice trebuie să fie menționate, pentru o analiză comparativă cu celelalte activități motrice fundamentale din domeniu (antrenament sportiv, activități competițional-sportive, activități specifice de timp liber, activități motrice recuperatorii sau, mai bine preventive etc.).",
        "-Educația fizică este accesibilă tuturor oamenilor, indiferent de starea de sănătate, vârstă, ocupație, sex, rasă, credință religioasă, apartenență politică, etnie, zonă social-economică sau geografică etc.",
        "-Educația fizică are un predominant caracter formativ, în sensul că pregătește subiecții pentru viață, pentru necesitățile existenței cotidiene din ontogeneză. Ea se adresează, cu precădere, corpului uman (în sens de armonie a dezvoltării, rezistenței cardio-respiratorii la eforturile fizice etc.), calităților motrice ale practicantului exercițiilor fizice, deprinderilor și priceperilor motrice de bază și utilitar-aplicative, sau probelor sportive",
        "-Educația fizică dispune de un număr foarte mare de exerciții fizice. În diferitele sale forme de organizare, educația fizică \"operează\" cu: exerciții pentru influențarea dezvoltării corecte și armonioase a corpului subiecților, exerciții pentru dezvoltarea calităților motrice, exerciții din deprinderile și priceperile motrice, exerciții din gimnastica aerobică, exerciții de stretching, exerciții din dansuri populare sau sportive etc."
      ],
      "theoryBlocks": [
        {
          "type": "h3",
          "text": "ALTE CARACTERISTICI"
        },
        {
          "type": "p",
          "runs": [
            {
              "text": "Alte câteva caracteristici ale educației fizice trebuie să fie menționate, pentru o analiză comparativă cu celelalte activități motrice fundamentale din domeniu (antrenament sportiv, activități competițional-sportive, activități specifice de timp liber, activități motrice recuperatorii sau, mai bine preventive etc.)."
            }
          ]
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "text": "Educația fizică este "
                },
                {
                  "b": "accesibilă tuturor oamenilor"
                },
                {
                  "text": ", indiferent de starea de sănătate, vârstă, ocupație, sex, rasă, credință religioasă, apartenență politică, etnie, zonă social-economică sau geografică etc."
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Educația fizică are un "
                },
                {
                  "b": "predominant caracter formativ"
                },
                {
                  "text": ", în sensul că pregătește subiecții pentru viață, pentru necesitățile existenței cotidiene din ontogeneză. Ea se adresează, cu precădere, corpului uman (în sens de armonie a dezvoltării, rezistenței cardio-respiratorii la eforturile fizice etc.), calităților motrice ale practicantului exercițiilor fizice, deprinderilor și priceperilor motrice de bază și utilitar-aplicative, sau probelor sportive"
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "Educația fizică dispune de un "
                },
                {
                  "b": "număr foarte mare de exerciții fizice"
                },
                {
                  "text": ". În diferitele sale forme de organizare, educația fizică \"operează\" cu: exerciții pentru influențarea dezvoltării corecte și armonioase a corpului subiecților, exerciții pentru dezvoltarea calităților motrice, exerciții din deprinderile și priceperile motrice, exerciții din gimnastica aerobică, exerciții de stretching, exerciții din dansuri populare sau sportive etc."
                }
              ]
            }
          ]
        }
      ]
    },
    "cap-02-sub-007": {
      "parent": "1.2",
      "heading": "CA STRUCTURĂ",
      "lines": [
        "Sportul este deosebit de complex, atât sub aspectul structurii cat și al funcțiilor:",
        "CA STRUCTURA:",
        "remarcăm cele patru subsisteme ale sale:",
        "1. sportul pentru tineret;",
        "2. sportul pentru toti;",
        "3. sportul de competitie;",
        "4. sportul de inalt nivel (profesionist).",
        "Intre cele patru subsisteme exista legături evidențe și logice, dar și Diferențe specifice, inclusiv din punct de vedere al caracteristicilor competitiei."
      ],
      "theoryBlocks": [
        {
          "type": "p",
          "runs": [
            {
              "text": "Sportul este deosebit de complex, atât sub aspectul structurii cat și al funcțiilor:"
            }
          ]
        },
        {
          "type": "h3",
          "text": "CA STRUCTURA:"
        },
        {
          "type": "p",
          "runs": [
            {
              "text": "remarcăm cele patru subsisteme ale sale:"
            }
          ]
        },
        {
          "type": "ol",
          "start": 1,
          "items": [
            {
              "runs": [
                {
                  "b": "sportul pentru tineret"
                },
                {
                  "text": ";"
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "sportul pentru toti"
                },
                {
                  "text": ";"
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "sportul de competitie"
                },
                {
                  "text": ";"
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "sportul de inalt nivel (profesionist)"
                },
                {
                  "text": "."
                }
              ]
            }
          ]
        },
        {
          "type": "p",
          "runs": [
            {
              "text": "Intre cele patru subsisteme exista legături evidențe și logice, dar și Diferențe specifice, inclusiv din punct de vedere al caracteristicilor competitiei."
            }
          ]
        }
      ]
    },
    "cap-02-sub-008": {
      "parent": "1.2",
      "heading": "CA FUNCȚII ALE SPORTULUI",
      "lines": [
        "CA FUNCȚII ALE SPORTULUI:",
        "mentionam următoarele:",
        "contribuțiile la dezvoltarea fizică armoniaosa a practicantilor (daca fenomenul este dirijat științific);",
        "contributie la dezvoltarea gustului specific și specializat al omului – practicant sau spectator – pentru mișcare și practicare a unor ramuri sau probe sportive;",
        "contributie la integrarea socială a practicantilor.",
        "Sportul are ca trăsătura fundamentala competitia.",
        "El are prin aceasta un caracter preponderent competitiv, nefiind exclus însă caracterul formativ.",
        "Competitia este prezentă în toate subsistemele sau eșaloanele sportului, având caracteristici diferențiale."
      ],
      "theoryBlocks": [
        {
          "type": "h3",
          "text": "CA FUNCȚII ALE SPORTULUI:"
        },
        {
          "type": "p",
          "runs": [
            {
              "text": "mentionam următoarele:"
            }
          ]
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "text": "contribuțiile la "
                },
                {
                  "b": "dezvoltarea fizică armoniaosa"
                },
                {
                  "text": " a practicantilor (daca fenomenul este dirijat științific);"
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "contributie la "
                },
                {
                  "b": "dezvoltarea gustului specific și specializat"
                },
                {
                  "text": " al omului – practicant sau spectator – pentru mișcare și practicare a unor ramuri sau probe sportive;"
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "contributie la "
                },
                {
                  "b": "integrarea socială"
                },
                {
                  "text": " a practicantilor."
                }
              ]
            }
          ]
        },
        {
          "type": "p",
          "runs": [
            {
              "text": "Sportul are ca trăsătura fundamentala "
            },
            {
              "b": "competitia"
            },
            {
              "text": "."
            }
          ]
        },
        {
          "type": "p",
          "runs": [
            {
              "text": "El are prin aceasta un "
            },
            {
              "b": "caracter preponderent competitiv"
            },
            {
              "text": ", nefiind exclus însă "
            },
            {
              "b": "caracterul formativ"
            },
            {
              "text": "."
            }
          ]
        },
        {
          "type": "p",
          "runs": [
            {
              "text": "Competitia este prezentă în toate subsistemele sau eșaloanele sportului, având caracteristici diferențiale."
            }
          ]
        }
      ]
    },
    "cap-02-sub-010": {
      "parent": "1.4",
      "heading": "CATEGORII DE INDICI",
      "lines": [
        "CATEGORII DE INDICI:",
        "Dezvoltarea fizică/corporală presupune, două categorii de indici:",
        "1. somatici/morfologici - care se văd, se observă cu \"ochiul liber\" sau se obțin prin măsurare: înălțimea corporală, greutatea corporală, perimetrele și diametrele la anumite niveluri corporale, lungimea segmentelor corpului etc.;",
        "2. funcționali/fiziologici - care nu se văd cu \"ochiul liber\", dar care constituie \"motorul\" organismului uman (dacă pe ceilalți indici îi acceptăm, metodologic vorbind, în postura de \"caroserie\" a organismului uman!) și care se obțin numai prin măsurare: frecvența cardiacă, frecvența respiratorie, capacitatea vitală/respiratorie, tensiunea arterială etc."
      ],
      "theoryBlocks": [
        {
          "type": "h3",
          "text": "CATEGORII DE INDICI:"
        },
        {
          "type": "p",
          "runs": [
            {
              "text": "Dezvoltarea fizică/corporală presupune, două categorii de indici:"
            }
          ]
        },
        {
          "type": "ol",
          "start": 1,
          "items": [
            {
              "runs": [
                {
                  "b": "somatici/morfologici"
                },
                {
                  "text": " - care se văd, se observă cu \"ochiul liber\" sau se obțin prin măsurare: înălțimea corporală, greutatea corporală, perimetrele și diametrele la anumite niveluri corporale, lungimea segmentelor corpului etc.;"
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "funcționali/fiziologici"
                },
                {
                  "text": " - care nu se văd cu \"ochiul liber\", dar care constituie \"motorul\" organismului uman (dacă pe ceilalți indici îi acceptăm, metodologic vorbind, în postura de \"caroserie\" a organismului uman!) și care se obțin numai prin măsurare: frecvența cardiacă, frecvența respiratorie, capacitatea vitală/respiratorie, tensiunea arterială etc."
                }
              ]
            }
          ]
        }
      ]
    },
    "cap-02-sub-011": {
      "parent": "1.4",
      "heading": "OBIECTIVE PRINCIPALE",
      "lines": [
        "OBIECTIVE PRINCIPALE:",
        "armonie între cele două categoric de indici;",
        "armonie/proporționalitate în interiorul indicilor somatici/morfologici (raportul dintre înălțimea și greutatea corporală);",
        "armonie între indicii funcționali/fiziologici;",
        "menținerea unui tonus muscular optim",
        "obținerea și menținerea unei atitudini corporale corecte, atât în actele motrice statice, cât și în cele dinamice;",
        "prevenirea atitudinilor și deficiențelor fizice;",
        "corectarea tuturor atitudinilor fizice deficiente și a unor deficiențe fizice",
        "educarea marilor funcții ale organismului, dar în mod special a funcției respiratorii"
      ],
      "theoryBlocks": [
        {
          "type": "h3",
          "text": "OBIECTIVE PRINCIPALE:"
        },
        {
          "type": "ul",
          "items": [
            {
              "runs": [
                {
                  "b": "armonie între cele două categoric de indici"
                },
                {
                  "text": ";"
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "armonie/proporționalitate"
                },
                {
                  "text": " în interiorul indicilor somatici/morfologici (raportul dintre înălțimea și greutatea corporală);"
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "armonie între indicii funcționali/fiziologici"
                },
                {
                  "text": ";"
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "menținerea unui "
                },
                {
                  "b": "tonus muscular optim"
                }
              ]
            },
            {
              "runs": [
                {
                  "text": "obținerea și menținerea unei "
                },
                {
                  "b": "atitudini corporale corecte"
                },
                {
                  "text": ", atât în actele motrice statice, cât și în cele dinamice;"
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "prevenirea"
                },
                {
                  "text": " atitudinilor și deficiențelor fizice;"
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "corectarea"
                },
                {
                  "text": " tuturor atitudinilor fizice deficiente și a unor deficiențe fizice"
                }
              ]
            },
            {
              "runs": [
                {
                  "b": "educarea marilor funcții ale organismului"
                },
                {
                  "text": ", dar în mod special a "
                },
                {
                  "b": "funcției respiratorii"
                }
              ]
            }
          ]
        }
      ]
    }
  },
  "source_content_extra": "Idealul si functiile educatiei fizice.docx",
  "source_content_extra_cap3_6": "Capitole 3-6.docx",
  "source_content_extra_cap7_9": "capitole7-9.docx",
  "source_content_extra_cap10": "capitol10.docx",
  "source_content_extra_cap11": "capitol11_V2.docx",
  "source_content_extra_cap12_13": "capitolele_12_13.docx",
  "source_content_extra_cap14_20": "capitole_14-20-v3.docx",
  "source_content_extra_cap21_22_24": "capitol21-22.docx",
  "source_content_extra_ultimele_v3": "ultimelecapitole-v3.docx",
  "source_content_extra_ultimele_v4": "ultimelecapitole-v4.docx",
  "source_content_extra_cap25_34": "capitole25-34.docx"
};
