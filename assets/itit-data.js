// Date și configurație integrală iTitularizare (slug-uri curate, fără t2012-)
const EXAM_DURATION_SEC = 4 * 60 * 60;
const READ_DURATION_SEC = 30 * 60;
const SIM_KEY = "itit_sim_30_4h_v1";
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

const SIM_TESTS = [
  {"id": "test-01", "area": "TEFS", "title": "Simulare 01 — Domeniu și subsisteme (TEFS)", "prompt": "Definiți educația fizică, sportul, antrenamentul sportiv și cultura fizică; delimitați actul, acțiunea și activitatea motrică.", "barem": ["Definirea corectă a fiecărui subsistem", "Delimitarea act / acțiune / activitate motrică", "Exemple relevante pentru EFS"]},
  {"id": "test-02", "area": "TEFS", "title": "Simulare 02 — Psihomotricitatea (TEFS)", "prompt": "Prezentați componentele psihomotricității și rolul lor în formarea deprinderilor motrice la elevi.", "barem": ["Schema corporală, lateralitate, coordonare", "Organizare și orientare spațio-temporală", "Aplicații în lecția de EFS"]},
  {"id": "test-03", "area": "TEFS", "title": "Simulare 03 — Dezvoltarea fizică (TEFS)", "prompt": "Explicați obiectivele dezvoltării fizice armonioase și indicii somatometrici/fiziologici utilizați la școală.", "barem": ["Obiective morfologice și funcționale", "Indici de evaluare și interpretare", "Adaptarea pe niveluri de vârstă"]},
  {"id": "test-04", "area": "TEFS", "title": "Simulare 04 — Capacitatea motrică (TEFS)", "prompt": "Analizați structura capacității motrice (generală vs. specifică) și relația cu aptitudinile și performanța.", "barem": ["Structura capacității motrice", "Relația aptitudini — deprinderi — performanță", "Exemple de transfer"]},
  {"id": "test-05", "area": "TEFS", "title": "Simulare 05 — Competiția sportivă (TEFS)", "prompt": "Caracterizați competiția sportivă ca subsistem și rolul ei educativ în mediul școlar.", "barem": ["Funcții educative și formative", "Riscuri ale suprasolicitării", "Principii de organizare"]},
  {"id": "test-06", "area": "TEFS", "title": "Simulare 06 — Exercițiul fizic (TEFS)", "prompt": "Distingeți conținutul de forma exercițiului fizic și prezentați criteriile de sistematizare.", "barem": ["Conținut (mișcări, efort, relații)", "Formă (durată, intensitate, tempo, poziții)", "Sistematizare metodică"]},
  {"id": "test-07", "area": "TEFS", "title": "Simulare 07 — Deprinderi și priceperi motrice (TEFS)", "prompt": "Explicați mecanismele formării deprinderilor motrice și diferența față de priceperile motrice.", "barem": ["Etapele formării deprinderilor", "Transfer și interferență", "Rolul automatizării"]},
  {"id": "test-08", "area": "TEFS", "title": "Simulare 08 — Viteza și coordonarea (TEFS)", "prompt": "Prezentați formele de manifestare a vitezei și îndemânării/coordonării și reperele de dezvoltare.", "barem": ["Forme de manifestare (reacție, execuție, repetiție)", "Coordonare spațio-temporală și ritmică", "Dozare și pauze de refacere"]},
  {"id": "test-09", "area": "TEFS", "title": "Simulare 09 — Forța, rezistența și mobilitatea (TEFS)", "prompt": "Detaliați regimurile de lucru pentru forță, rezistență și mobilitate și precauțiile la elevi.", "barem": ["Regimuri de efort și sisteme energetice", "Dozare pe cicluri curriculare", "Prevenirea accidentărilor"]},
  {"id": "test-10", "area": "TEFS", "title": "Simulare 10 — Efortul fizic și adaptarea (TEFS)", "prompt": "Analizați parametrii efortului fizic, mecanismele de adaptare și dinamica efortului în lecție.", "barem": ["Volum, intensitate, complexitate, densitate, pauze", "Compensare și supracompensare", "Curba efortului în lecție"]},
  {"id": "test-11", "area": "Didactică & Metodică", "title": "Simulare 11 — Programe școlare și CDȘ (Didactică)", "prompt": "Prezentați structura programei școlare de EFS și modalitățile de valorificare a CDȘ.", "barem": ["Competențe generale/specifice, conținuturi", "Opționale / CDȘ adaptate bazei materiale", "Corelare cu evaluarea"]},
  {"id": "test-12", "area": "Didactică & Metodică", "title": "Simulare 12 — Planificarea calendaristică (Didactică)", "prompt": "Elaborați principiile întocmirii planificării calendaristice și legătura cu unitățile de învățare.", "barem": ["Eșalonare pe intervale de învățare", "Repartizarea orelor pe domenii", "Flexibilitate și actualizare"]},
  {"id": "test-13", "area": "Didactică & Metodică", "title": "Simulare 13 — Unitatea de învățare (Didactică)", "prompt": "Definiți unitatea de învățare și prezentați elementele componente ale unui proiect de unitate.", "barem": ["Caracter unitar și tematic", "Resurse materiale și temporale", "Instrumente de evaluare"]},
  {"id": "test-14", "area": "Didactică & Metodică", "title": "Simulare 14 — Proiectul de lecție (Didactică)", "prompt": "Structurați un proiect didactic pentru o lecție de EFS, precizând obiectivele operaționale și verigile.", "barem": ["Obiective / competențe vizate", "Verigi, formații, dozare", "Măsuri de securitate"]},
  {"id": "test-15", "area": "Didactică & Metodică", "title": "Simulare 15 — Verigile lecției de EFS (Didactică)", "prompt": "Descrieți succesiunea verigilor lecției de EFS și rolul fiecăreia în atingerea scopului.", "barem": ["Organizare, pregătire organism, influențare", "Învățare/consolidare, revenire, aprecieri", "Tranziții eficiente"]},
  {"id": "test-16", "area": "Didactică & Metodică", "title": "Simulare 16 — Tipuri și clasificarea lecțiilor (Didactică)", "prompt": "Clasificați lecțiile de EFS după scopul didactic și modul de organizare; dați exemple concrete.", "barem": ["Lecții de transmitere, consolidare, verificare, mixte", "Specificul lecției de antrenament/bilanț", "Adecvarea la programa școlară"]},
  {"id": "test-17", "area": "Didactică & Metodică", "title": "Simulare 17 — Densitatea lecției (Didactică)", "prompt": "Definiți densitatea motrică și pedagogică; analizați cauzele densității slabe și soluțiile de remediere.", "barem": ["Formule și interpretare", "Cauze organizatorice și metodice", "Optimizarea formațiilor de lucru"]},
  {"id": "test-18", "area": "Didactică & Metodică", "title": "Simulare 18 — Etapele învățării motrice (Didactică)", "prompt": "Prezentați cele trei etape ale învățării motrice și sarcinile cadrului didactic în fiecare etapă.", "barem": ["Inițiere/orientare, aprofundare, perfecționare", "Greșeli tipice pe etape", "Feedback adecvat"]},
  {"id": "test-19", "area": "Didactică & Metodică", "title": "Simulare 19 — Principii și metode didactice (Didactică)", "prompt": "Analizați metodele verbale, intuitive și practice în predarea EFS și criteriile de selecție.", "barem": ["Explicație, demonstrație, exersare", "Lucru în grupe/circuite/parcurs", "Adaptare la vârsta elevilor"]},
  {"id": "test-20", "area": "Didactică & Metodică", "title": "Simulare 20 — Evaluarea în EFS (Didactică)", "prompt": "Prezentați metodele și instrumentele de evaluare, criteriile și descriptorii/baremele adaptate clasei.", "barem": ["Evaluare inițială, continuă, sumativă", "Probe motrice și criterii de progres", "Obiectivitate și feedback"]},
  {"id": "test-21", "area": "Metodica Ramuri", "title": "Simulare 21 — Atletism: Săritura în lungime (1 ½ pași)", "prompt": "Elaborați succesiunea metodică la săritura în lungime cu elan (1 ½ pași), etalonarea și corecția greșelilor.", "barem": ["Aterizare → bătaie → zbor → elan → cuplare", "Etalonare 20–30 m și zbor 30–40 cm", "Corecții la frânare și aterizare"]},
  {"id": "test-22", "area": "Metodica Ramuri", "title": "Simulare 22 — Atletism: Alergarea de viteză", "prompt": "Prezentați metodica învățării startului de pe blocstart și a alergării lansate pe distanțe scurte.", "barem": ["Poziții la comandă și reacție", "Frecvență și amplitudine", "Greșeli și exerciții corective"]},
  {"id": "test-23", "area": "Metodica Ramuri", "title": "Simulare 23 — Atletism: Alergarea de rezistență", "prompt": "Structurați progresia metodică pentru alergarea de durată și reglarea ritmului respirator.", "barem": ["Dozare progresivă și pacing", "Respirație și postură", "Prevenirea suprasolicitării"]},
  {"id": "test-24", "area": "Metodica Ramuri", "title": "Simulare 24 — Atletism: Aruncarea mingii de oină", "prompt": "Detaliați etapele de învățare la aruncarea mingii de oină cu elan și măsurile de securitate.", "barem": ["Priza, zvârlirea, blocajul", "Coordonare segmentară", "Organizarea spațiului de aruncare"]},
  {"id": "test-25", "area": "Metodica Ramuri", "title": "Simulare 25 — Gimnastică: Acrobatică de bază", "prompt": "Prezentați structura metodică pentru rostogolirea înainte/înapoi, pod și stând pe mâini cu asigurare.", "barem": ["Poziții de ajutor și priză", "Exerciții pregătitoare", "Corectarea devierilor"]},
  {"id": "test-26", "area": "Metodica Ramuri", "title": "Simulare 26 — Gimnastică: Sărituri la aparate", "prompt": "Elaborați metodica săriturilor la ladă/capră (apropiat, depărtat), incluzând trambulina și aterizarea.", "barem": ["Elan, bătaie pe trambulină, respingere", "Asigurare și sprijin", "Amortizare și ținută"]},
  {"id": "test-27", "area": "Metodica Ramuri", "title": "Simulare 27 — Gimnastică: Ritmică și dans", "prompt": "Structurați un complex de exerciții libere / dans tematic pe muzică pentru ciclul gimnazial.", "barem": ["Ritmicitate, tempo, expresivitate", "Structuri de mișcare", "Adaptare la colectiv"]},
  {"id": "test-28", "area": "Metodica Ramuri", "title": "Simulare 28 — Handbal: Elemente tehnico-tactice", "prompt": "Prezentați metodica pasei, prinderii și aruncării la poartă din alergare, plus tranziția atac-apărare.", "barem": ["Tehnică individuală și în perechi", "Circuite și joc condiționat", "Reguli adaptate școlii"]},
  {"id": "test-29", "area": "Metodica Ramuri", "title": "Simulare 29 — Baschet: Dribling și aruncare", "prompt": "Detaliați învățarea driblingului cu schimbare de direcție, pivotării și aruncării la coș din oprire/deplasare.", "barem": ["Controlul mingii și protecția ei", "Mecanică de aruncare", "Sisteme de exerciții"]},
  {"id": "test-30", "area": "Metodica Ramuri", "title": "Simulare 30 — Volei / Fotbal: Structuri de joc", "prompt": "Elaborați un sistem de exerciții pentru preluare/pasă și acțiuni tactice de grup, cu trecere spre jocul școală.", "barem": ["Execuții de bază și precizie", "Cooperare și spațiere", "Arbitraj și disciplină de joc"]}
];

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
