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


// --- Integrare completă Cuprins & Capitol 1 (1.1-1.22) ---
window.ITIT_INTEGRAT = {
  "source_cuprins": "cuprins-fara-pagini.docx",
  "source_content": "notiuni-fundamentale i titu.docx",
  "cuprins": [
    {
      "id": "1",
      "title": "1. NOȚIUNILE FUNDAMENTALE ÎN EDUCAȚIE FIZICĂ ȘI SPORT (CONCEPTE)",
      "subs": [
        "1.1 Educația fizică",
        "caracteristici fundamentale",
        "Particularități",
        "subsisteme",
        "Alte caracteristici",
        "1.2. Sportul",
        "Ca structura",
        "Ca funcții ale sportului",
        "1.3. Antrenamentul Sportiv",
        "1.4. Dezvoltarea fizică",
        "Categorii de indici",
        "obiective principale",
        "1.5. Capacitatea motrică",
        "1.6. Deprinderile motrice",
        "1.7. Priceperile motrice",
        "1.8. Calitățile motrice",
        "1.9. Exercițiul fizic",
        "1.10. Mișcarea omului (motricitatea)",
        "1.11. Cultura fizică",
        "1.12. Efort fizic",
        "1.13. Act motric",
        "1.14. Acțiunea motrica",
        "1.15. Activitatea motrica",
        "1.16. Psihomotricitatea",
        "1.17. Performanta",
        "1.18. Capacitatea de performanta",
        "1.19. Competiția sportiva",
        "1.20 Aptitudinile",
        "1.21 Antrenamentul sportiv",
        "1.22 DEPRINDERILE MOTRICE"
      ]
    },
    {
      "id": "2",
      "title": "2. IDEALUL ȘI FUNCȚIILE EDUCAȚIEI FIZICE ȘI SPORTULUI",
      "subs": [
        "Idealul educației fizice",
        "idei fundamentale care definesc conceptia pe plan național",
        "Funcțiile educației fizice",
        "ȘCOLI DE GÂNDIRE care au influentat evolutia educatiei fizice"
      ]
    },
    {
      "id": "3",
      "title": "3. CONCEPȚII ACTUALE DESPRE EDUCAȚIE FIZICĂ ȘI SPORT ȘCOLAR",
      "subs": [
        "Concepția de bază a educației fizice școlare"
      ]
    },
    {
      "id": "4",
      "title": "4. OBIECTIVELE EDUCAȚIEI FIZICĂ ȘI SPORTULUI",
      "subs": [
        "clasificare a obiectivelor",
        "A. DUPĂ GRADUL DE GENERALITATE",
        "A1. OBIECTIVE GENERALE",
        "A2. OBIECTIVE SPECIFICE(DE REFERINTA)",
        "A3. OBIECTIVE OPERAȚIONALE",
        "B. DUPĂ SFERA DE INFLUENȚĂ ȘI TIPUL DE COMPORTAMENT VIZAT",
        "B1. OBIECTIVE DE DEZVOLTARE STRUCTURAL-FUNCȚIONALĂ A ORGANISMULUI",
        "B2. OBIECTIVE ÎN PLAN MOTRIC",
        "B3. OBIECTIVE PSIHOMOTORII",
        "B4. OBIECTIVE COGNITIVE",
        "B5. OBIECTIVE ÎN PLAN MOTIVAȚIONAL ȘI AFECTIV-VOLITIV"
      ]
    },
    {
      "id": "5",
      "title": "5. SUBSISTEMELE EDUCAȚIEI FIZICE",
      "subs": [
        "A) Subsistemul educației fizice a generației tinere",
        "obiective",
        "b) Subsistemul educației fizice profesionale",
        "obiective",
        "c) Subsistemul educației fizice militare",
        "obiective",
        "d) Subsistemului educației fizice a vârstnicilor",
        "obiective",
        "e) Subsistemul activităților fizice independente (autoeducației fizice)",
        "obiective"
      ]
    },
    {
      "id": "6",
      "title": "6. FORMELE DE ORGANIZARE A EDUCAȚIEI FIZICE ȘI SPORTULUI ȘCOLAR",
      "subs": [
        "Formele de organizare a activității de educatie fizica in ciclul primar",
        "FORME DE ORGANIZARE a activității de educatie fizica ÎN ÎNVĂȚĂMÂNTUL GIMNAZIAL",
        "FORME DE ORGANIZARE a activității de educatie fizica ÎN ÎNVĂȚĂMÂNTUL LICEAL"
      ]
    },
    {
      "id": "7",
      "title": "7. CARACTERISTICILE MOTRICITĂȚII LA VÂRSTELE ȘCOLARITĂȚII",
      "subs": []
    },
    {
      "id": "1",
      "title": "1. Vârsta antepubertară (școlară mică-clasele I-V; 6-11 ani)",
      "subs": [
        "1.1. Particularități morfologice (somatice)",
        "1.2. Particularități funcționale",
        "1.3. Particularități psihice",
        "1.4. Particularități motrice",
        "Aplicatii practice"
      ]
    },
    {
      "id": "2",
      "title": "2. Vârsta pubertară (școlară mijlocie-clasele V-IX; 11-14 ani)",
      "subs": [
        "2.1. Particularități morfologice (somatice)",
        "2.2. Particularități funcționale",
        "2.3. Particularități psihice",
        "2.4. Particularități motrice",
        "Aplicatii practice"
      ]
    },
    {
      "id": "3",
      "title": "3. Vârsta postpubertară (școlară mare-clasele IX-XII; 14-18)",
      "subs": [
        "3.1. Particularități morfologice (somatice)",
        "3.2. Particularități funcționale",
        "2.3. Particularități psihice",
        "2.4. Particularități motrice",
        "Aplicatii practice"
      ]
    },
    {
      "id": "8",
      "title": "8. ÎNVĂȚAREA MOTRICĂ (FORMAREA DEPRINDERILOR MOTRICE)",
      "subs": [
        "Definitie",
        "sarcini formative concrete ale învățării motrice",
        "tipuri de învățare motrică",
        "a) După modul în care se administrează \"experiența umană\" care urmează să fie însușită",
        "b) După modul de abordare a deprinderilor motrice",
        "c) După tipul de învățare a deprinderilor motrice",
        "etape in formarea deprinderilor motrice"
      ]
    },
    {
      "id": "1",
      "title": "1. ETAPA INITIERII",
      "subs": []
    },
    {
      "id": "2",
      "title": "2. ETAPA CONSOLIDĂRII DEPRINDERILOR MOTRICE",
      "subs": []
    },
    {
      "id": "3",
      "title": "3. ETAPA PERFECȚIONĂRII DEPRINDERILOR MOTRICE",
      "subs": [
        "Transferul și interferenta în învățarea motrică"
      ]
    },
    {
      "id": "9",
      "title": "9. CUNOȘTINȚELE DE SPECIALITATE",
      "subs": [
        "Definiție",
        "Tipuri (categorii) de cunoștințe teoretice care pot fi transmise in procesul practicării exercițiilor fizice",
        "Metodologia formarii cunoștințelor de specialitate",
        "Metode",
        "Cerințe"
      ]
    },
    {
      "id": "10",
      "title": "10. DEPRINDERILE ȘI PRICEPERILE MOTRICE",
      "subs": [
        "10.1. Deprinderile motrice",
        "DEFINITIE",
        "Caracteristici",
        "Etapele formării deprinderilor motrice, principalele lor obiective SI Caracteristici ale exersării (metodele de instruire) (Gh.Cârstea,2000)"
      ]
    },
    {
      "id": "1",
      "title": "1. Etapa inițierii în bazele tehnice de execuție a deprinderii motrice",
      "subs": []
    },
    {
      "id": "2",
      "title": "2. Etapa consolidării deprinderii motric",
      "subs": []
    },
    {
      "id": "3",
      "title": "3. Etapa perfecționării deprinderii motrice",
      "subs": [
        "Tipurile sau categoriile de deprinderi motrice - se pot stabili după mai multe criterii",
        "După nivelul automatizării",
        "După finalitatea folosirii",
        "După nivelul participării sistemului nervos la formarea și valorificarea deprinderilor",
        "Transferul și interferența în procesul de formare a deprinderilor",
        "Transfer, influența pozitivă a deprinderii vechi asupra celei noi",
        "Interferență, influența negativă, când procesul nou este împiedicat de cel vechi",
        "Slăbirea și stingerea deprinderilor motrice",
        "DEPRINDERI MOTRICE DE BAZĂ",
        "MERSUL",
        "ALERGAREA",
        "SĂRITURA",
        "ARUNCAREA ȘI PRINDEREA",
        "DEPRINDERI MOTRICE APLICATIV-UTILITARE",
        "TÂRÂREA",
        "CĂȚĂRARE/ESCALADARE",
        "TRACȚIUNE-ÎMPINGERE",
        "RIDICARE ȘI TRANSPORT DE GREUTĂȚI",
        "ECHILIBRUL",
        "PARCURSURILE APLICATIV- UTILITARE",
        "DEFINIȚIE",
        "CARACTERISTICI",
        "CERINȚE ORGANIZATORICE",
        "CERINȚE METODICE",
        "POSIBILITĂȚI DE DOZARE PRIN REGLAREA",
        "PROCEDEELE DE ORGANIZARE A PARCURSURILOR",
        "LOCUL PARCURSURILOR APLICATIVE ÎN LECȚIA DE EDUCAȚIE FIZICĂ",
        "Relatia intre priceperi motrice elementare, deprinderi motrice si priceperi motrice complexe",
        "10.2. PRICEPERILE motrice",
        "DEFINITIE",
        "Caracteristici",
        "Clasificare",
        "factori"
      ]
    },
    {
      "id": "11",
      "title": "11. APTITUDINILE/ CALITĂȚILE MOTRICE",
      "subs": [
        "DEFINITIE",
        "Dezvoltarea calităților motrice – rol și importanță",
        "11.1. VITEZA",
        "Definiție",
        "Forme de manifestare",
        "a) Viteza de reacție",
        "b) Viteza de execuție",
        "c) Viteza de repetiție(frecvența mișcărilor)",
        "d) Viteza de deplasare",
        "e) Viteza de accelerare",
        "f) Viteza in regimul altor calități motrice",
        "Factori ce condiționează viteza",
        "Factorul nervos",
        "Factorul muscular",
        "Factor osos",
        "Factorul psihic",
        "Factorul motric",
        "Procedee metodice de dezvoltare – educare a vitezei",
        "EXEMPLE DE EXERCIȚII SI PROCEDEUL METODIC APLICAT IN DEZV V.",
        "Cerințe în instruire",
        "11.2. CAPACITĂȚILE COORDINATIVE (ÎNDEMÂNAREA)",
        "Definiție",
        "elemente componente",
        "Forme de manifestare a capacităților coordinative",
        "Factorii de condiționare a capacităților coordinaative",
        "Procedee metodice de dezvoltare-educare a indemanarii",
        "EXEMPLE DE EXERCIȚII SI PROCEDEUL METODIC APLICAT IN DEZV. INDEMANARII",
        "Cerințe în instruire",
        "11.3 FORȚA",
        "Definiție",
        "FORMELE DE MANIFESTARE ALE FORȚEI",
        "FACTORI CE CONDIȚIONEAZĂ FORȚA",
        "PROCEDEE METODICE DE DEZVOLTARE- EDUCARE A FORTEI"
      ]
    },
    {
      "id": "1",
      "title": "1. Procedeul „ cu greutăți” ( inclusiv propriul corp)",
      "subs": []
    },
    {
      "id": "2",
      "title": "2. Procedeul în circuit",
      "subs": []
    },
    {
      "id": "3",
      "title": "3. Procedeul izometriei",
      "subs": []
    },
    {
      "id": "4",
      "title": "4. Procedeul Power – Trening",
      "subs": []
    },
    {
      "id": "5",
      "title": "5. Procedeul contracțiilor musculare izotonice intense și rapide",
      "subs": []
    },
    {
      "id": "6",
      "title": "6. Procedeul eforturilor repetate până la refuz",
      "subs": [
        "EXEMPLE DE EXERCIȚII SI PROCEDEUL METODIC APLICAT IN DEZV. F.",
        "Cerințe în instruire",
        "11.4 REZISTENȚA",
        "Definiție",
        "Forme de manifestare",
        "Factorii de condiționare ai rezistenței (A.Dragnea)",
        "Procedee metodice de dezvoltare- educare a rezistentei",
        "Cerințe în instruire",
        "Cerinte ce trebuie avute in vedere când prin jocul sportiv se urmărește educarea rezistenței",
        "Principii",
        "Rolul respirației în educarea rezistenței",
        "11.5. SUPLEȚEA",
        "DEFINIȚIE",
        "Formele de manifestare ale supleței",
        "Factori de condiționare ai supleței",
        "Metodica dezvoltării supleței in educatie fizica",
        "Metode, procedee metodice și mijloace pentru dezvoltarea supleței",
        "Cerințe in instruire"
      ]
    },
    {
      "id": "12",
      "title": "12. EXERCIȚIUL FIZIC ȘI CELELALTE MIJLOACE ALE EDUCAȚIEI FIZICE ȘCOLARE",
      "subs": [
        "I. Mijloace specifice",
        "A) exercițiul fizic-mijloc specific",
        "DEFINITIE",
        "CONTINUTUL EXERCIȚIULUI FIZIC",
        "Esența conținutului fizic",
        "Forma exercițiului fizic",
        "Factori Pentru aprecierea formei exercițiului fizic",
        "Relația între conținutul și forma exercițiului fizic",
        "CLASIFICAREA EXERCITIILOR FIZICE",
        "B) Aparatura de specialitate",
        "c) Mijloacele si măsurile de refacere a capacității de efort a subiecților",
        "II. Mijloace nespecifice",
        "Conditii igienice",
        "Factori naturali de calire",
        "Mijloace nespecifice din domeniul audio-vizual si informatiei",
        "Mijloace nespecifice din domeniul medical",
        "Mijloace nespecifice imprumutate din alte laturi ale educatiei generale"
      ]
    },
    {
      "id": "13",
      "title": "13. EFORTUL ÎN LECȚIA DE EDUCAȚIE FIZICĂ",
      "subs": []
    },
    {
      "id": "1",
      "title": "1. Parametrii efortului",
      "subs": []
    },
    {
      "id": "2",
      "title": "2. Dinamica efortului în lecția de educație fizică",
      "subs": []
    },
    {
      "id": "3",
      "title": "3. Dirijarea efortului în lecția de educație fizică",
      "subs": [
        "Modalitățile principale de dirijare a efortului în lecție"
      ]
    },
    {
      "id": "4",
      "title": "4. Reglarea efortului în lecția de educație fizică",
      "subs": []
    },
    {
      "id": "5",
      "title": "5. Densitatea in lectia de educatie fizica",
      "subs": [
        "Tipuri (forme)de densitate și criteriile corespunzătoare",
        "Cauzele care duc la o slaba densitate sunt",
        "Masuri pentru imbunatatirea densitatii"
      ]
    },
    {
      "id": "6",
      "title": "6. Oboseala",
      "subs": []
    },
    {
      "id": "7",
      "title": "7. Odihna",
      "subs": []
    },
    {
      "id": "14",
      "title": "14. STATUTUL ȘI ROLUL PROFESORULUI DE EDUCAȚIE FIZICĂ ȘI SPORT",
      "subs": [
        "Statutul",
        "Rolul",
        "14.1 Competența profesională a profesorului de educație fizică",
        "14.2. Aptitudinea pedagogică",
        "Aptitudini ale profesiei de cadru didactic- aptitudini transpuse pe specialitatea activităților corporale",
        "14.3. Autonomia și creativitatea profesională",
        "14.3.1. Autonomia profesională",
        "14.3.2. Creativitatea profesională"
      ]
    },
    {
      "id": "15",
      "title": "15. LECȚIA DE EDUCAȚIE FIZICĂ – ASPECTE TEORETICE",
      "subs": [
        "Caracteristicile lectiei de educatie fizica",
        "Cerintele didactice generale a lectiei de educatie fizica",
        "CONȚINUTUL LECȚIEI DE EDUCAȚIE FIZICĂ",
        "I. TIPOLOGIE(clasificarea LECTIIIILOR DE EFS)",
        "II. STRUCTURA LECTIEI DE EDUCATIE FIZICA",
        "VERIGILE, OBIECTIVELE CONȚINUTUL ELEMENTELOR DE STRUCTURĂ ALE LECȚIEI DE EDUCAȚIE FIZICĂ si formatiile de lucru"
      ]
    },
    {
      "id": "1",
      "title": "1. Organizarea colectivului de elevi 1-5 min",
      "subs": []
    },
    {
      "id": "2",
      "title": "2. Pregătirea organismului pentru efort 4-7 min",
      "subs": []
    },
    {
      "id": "3",
      "title": "3. Influențarea selectivă a aparatului locomotor 8-10 min",
      "subs": []
    },
    {
      "id": "4",
      "title": "4. Dezvoltarea calităților motrice viteza sau îndemânarea 7-10 min",
      "subs": []
    },
    {
      "id": "5",
      "title": "5. Însușirea, consolidarea, perfecționarea sau verificarea deprinderilor și-sau priceperilor motrice 10-20 min",
      "subs": []
    },
    {
      "id": "6",
      "title": "6. Dezvoltarea calităților motrice forța sau rezistența 5-10 min",
      "subs": []
    },
    {
      "id": "7",
      "title": "7. Revenirea organismului după efort 3-4 min",
      "subs": []
    },
    {
      "id": "8",
      "title": "8. Aprecieri și recomandări 1-2 min",
      "subs": [
        "Reusita lectiei de efs",
        "ORGANIZAREA ACTIVITĂȚII ÎN LECȚIA DE EDUCAȚIE FIZICĂ"
      ]
    },
    {
      "id": "1",
      "title": "1. METODELE ȘI PROCEDEELE DE ORGANIZARE",
      "subs": []
    },
    {
      "id": "1",
      "title": "1. organizare materială",
      "subs": []
    },
    {
      "id": "2",
      "title": "2. organizarea colectivului de elevi",
      "subs": []
    },
    {
      "id": "3",
      "title": "3. organizarea exersării",
      "subs": [
        "Metoda frontală",
        "Metoda lucrului pe grupe",
        "Metoda lucrului la stații pe bandă rulantă",
        "Metoda lucrului în circuit",
        "Procedeul individual"
      ]
    },
    {
      "id": "2",
      "title": "2. CONDUCEREA CLASEI",
      "subs": [
        "PLASAMENTUL PROFESORULUI",
        "REZOLVAREA SITUAȚIILOR DE INDISCIPLINĂ"
      ]
    },
    {
      "id": "3",
      "title": "3. MOTIVAREA ELEVILOR PENTRU PARTICIPAREA LA LECȚII",
      "subs": []
    },
    {
      "id": "4",
      "title": "4. PARTICULARITĂȚI ALE LECȚIEI DE EDUCAȚIE FIZICA",
      "subs": []
    },
    {
      "id": "1",
      "title": "1. Particularități ale lecției de educație fizică în învățământul primar",
      "subs": []
    },
    {
      "id": "2",
      "title": "2. Particularitățile lecției de educație fizică în învățământul gimnazial",
      "subs": []
    },
    {
      "id": "3",
      "title": "3. Particularitățile lecției de educație fizică în învățământul liceal",
      "subs": []
    },
    {
      "id": "4",
      "title": "4. Particularitățile ale lecției desfășurate în AER LIBER pe timp friguros( sezon rece)",
      "subs": []
    },
    {
      "id": "5",
      "title": "5. Particularitățile ale lecției desfășurată în spații improvizate din INTERIOR, pe timp friguros( sezon rece)",
      "subs": []
    },
    {
      "id": "16",
      "title": "16. PRINCIPIILE DIDACTICE (DE INSTRUIRE)",
      "subs": []
    },
    {
      "id": "1",
      "title": "1. PRINCIPIUL INTUIȚIEI",
      "subs": []
    },
    {
      "id": "2",
      "title": "2. PRINCIPIUL PARTICIPĂRII ACTIVE ȘI CONȘTIENTE",
      "subs": []
    },
    {
      "id": "3",
      "title": "3. PRINCIPIUL ACCESIBILITĂȚII",
      "subs": []
    },
    {
      "id": "4",
      "title": "4. PRINCIPIUL SISTEMATIZĂRII ȘI CONTINUITĂȚII",
      "subs": []
    },
    {
      "id": "5",
      "title": "5. PRINCIPIUL ÎNSUȘIRII TEMEINICE",
      "subs": []
    },
    {
      "id": "6",
      "title": "6. Principiul legării instruirii de cerințele activității practice (MODELARII)",
      "subs": []
    },
    {
      "id": "17",
      "title": "17. METODELE DE ÎNVĂȚĂMÂNT",
      "subs": [
        "Conceptul de metodă de învățământ"
      ]
    },
    {
      "id": "1",
      "title": "1. Metode de instruire propriu-zisă",
      "subs": [
        "1.1. Metode verbale",
        "a) Expunerea verbală",
        "b) Conversația",
        "c) Studiul individual",
        "d) Brain storming-ul",
        "1.2. Metodele intuitive",
        "a) Demonstrația",
        "b) Folosirea unor materiale iconografice",
        "c) Observarea execuției altor subiecți",
        "1.3. Metodele practice",
        "1.3.1. Exersarea",
        "Procedee metodice de dezvoltare – educare A VITEZEI",
        "Procedee metodice de dezvoltare-educare a indemanarii",
        "PROCEDEE METODICE DE DEZVOLTARE- EDUCARE A FORTEI"
      ]
    },
    {
      "id": "1",
      "title": "1. Procedeul „ cu greutăți” ( inclusiv propriul corp)",
      "subs": []
    },
    {
      "id": "2",
      "title": "2. Procedeul în circuit",
      "subs": []
    },
    {
      "id": "3",
      "title": "3. Procedeul izometriei",
      "subs": []
    },
    {
      "id": "4",
      "title": "4. Procedeul Power – Trening",
      "subs": []
    },
    {
      "id": "5",
      "title": "5. Procedeul contracțiilor musculare izotonice intense și rapide",
      "subs": []
    },
    {
      "id": "6",
      "title": "6. Procedeul eforturilor repetate până la refuz",
      "subs": [
        "Procedee metodice de dezvoltare- educare a rezistentei"
      ]
    },
    {
      "id": "18",
      "title": "18. PROIECTAREA ACTIVITĂȚII DIDACTICE LA DISCIPLINA EDUCAȚIE FIZICĂ",
      "subs": [
        "18.1. PROIECTAREA DIDACTICĂ",
        "ETAPELE PROIECTĂRII DIDACTICE",
        "cerinte pt planificarea activitatii didactice",
        "18.1.2 Planul tematic anual (EȘALONAREA ANUALĂ a unitatii de invatare)",
        "Etape și cerințe pentru realizarea eșalonării anuale a unităților de învățare",
        "Teme abordate intr-o lectie",
        "18.1.3 Planul calendaristic semestrial",
        "18.1.4 UNITATEA DE ÎNVĂȚARE",
        "18.1.5 PROIECTUL DIDACTIC",
        "Algoritmul procedural pentru proiectarea lecției pe baza unor întrebări(dupa Jinga I.)",
        "ETAPA I - CE VOI FACE ?",
        "ETAPA A II-A - CU CE VOI FACE ?",
        "ETAPA A III-A - CUM VOI FACE ?",
        "ETAPA A IV-A- CUM VOI ȘTI DACĂ CEEA CE TREBUIA FĂCUT A FOST REALIZAT ?",
        "Acțiunea \"operația\" I.",
        "REGULI PENTRU FORMULAREA OBIECTIVELOR OPERAȚIONALE",
        "Acțiunea \"operația\" a II-a",
        "Acțiunea\"operați\" a III-a"
      ]
    },
    {
      "id": "19",
      "title": "19. EVIDENȚA ÎN DOMENIUL EDUCAȚIEI FIZICE ȘCOLARE",
      "subs": [
        "Tipuri (forme)de evidență",
        "Documente de evidență"
      ]
    },
    {
      "id": "20",
      "title": "20. EVALUAREA LA DISCIPLINA EDUCAȚIE FIZICĂ",
      "subs": [
        "funcțiile evaluării",
        "Tipologia evaluării se poate analiza după mai multe criterii",
        "Conținutul evaluării",
        "Functiile notarii"
      ]
    },
    {
      "id": "1",
      "title": "1. Criteriile de evaluare",
      "subs": [
        "Metode de evaluare",
        "A. Metode de verificare",
        "b. Metode de apreciere și notare sau acordare de calificative",
        "SISTEMUL NATIONAL DE EVALUARE",
        "Metodologia de aplicare a SISTEMULui NATIONAL DE EVALUARE",
        "Modalități de aplicare a sistemului de evaluare",
        "Calitatea motrică – forța",
        "Calitatea motrică – viteza",
        "La gimnastică",
        "La gimnastică acrobatică notarea se face astfel",
        "La jocurile sportive",
        "Notarea elevilor se realizează astfel",
        "DESCRIEREA PROBELOR ce se vor evalua",
        "Factorii perturbatori ai aprecierilor (NOTARILOR)"
      ]
    },
    {
      "id": "21",
      "title": "21. COMPONENTELE CURRICULUMU-LUI NAȚIONAL",
      "subs": [
        "Conceptul de curriculum",
        "Componentele Curriculum-ul Național",
        "concept",
        "TIPURI DE CURRICULUM",
        "DOCUMENTE CURRICULARE",
        "PLANURI – CADRU DE ÎNVĂȚĂMÂNT",
        "ARIA CURRICULARĂ",
        "TRUNCHI COMUN",
        "CICLURILE CURRICULARE",
        "PROGRAMA ȘCOLARĂ",
        "CARACTERISITICI",
        "Eficiența procesului de predare-învățare în educație fizică este condiționată de",
        "STRUCTURA PROGRAMEI ȘCOLARE",
        "a. Obiective de referință (specifice)",
        "b. Activitățile de învățare",
        "c. Conținuturile instruirii",
        "d. Standardele curriculare de performanță",
        "CONTINUTUL PROGRAMEI ȘCOLARE",
        "I. Finalitățile educaționale în ÎNVĂȚĂMÂNTUL PRIMAR",
        "Cicluri curriculare",
        "Obiectivele cadru",
        "Obiective de referință sunt specifice fiecărei clase",
        "II. CONȚINUTUL PROGRAMEI",
        "III. FORMELE DE ORGANIZARE A ACTIVITĂȚII DE E.F. ÎN CICLUL PRIMAR",
        "STANDARDE CURRICULARE DE PERFORMANȚĂ pentru învățământul primar",
        "I. STRUCTURA CURRICULUMULUI ÎN ÎNVĂȚĂMÂNTUL GIMNAZIAL",
        "II. FINALITĂȚILE ÎNVĂȚĂMÂNTULUI GIMNAZIAL",
        "Obiective cadru",
        "Obiective de referință (specifice)",
        "III. CONȚINUTURILE INSTRUIRII",
        "IV. Standardele curriculare de performanță",
        "V. FORME DE ORGANIZARE ALE ACTIVITĂȚII",
        "I. STRUCTURA CURRICULUMULUI ÎN ÎNVĂȚĂMÂNTUL LICEAL",
        "TIPURI DE C.D.S.",
        "OPȚIONALUL DE APROFUNDARE",
        "OPȚIONALUL DE EXTINDERE",
        "OPȚIONALUL CA DISCIPLINĂ NOUĂ",
        "OPȚIONALUL INTEGRAT",
        "PROGRAMA PENTRU OPȚIONAL",
        "PENTRU CLASA a-IX-a",
        "PENTRU CLASELE a- X-a -a-XII-a",
        "II. FINALITĂȚILE LICEULUI",
        "III. cicluri curriculare (liceu)"
      ]
    },
    {
      "id": "24",
      "title": "24. II. CURRICULUMULUI LA DECIZIA ȘCOLII, LA EFS - ELABORAREA ȘI UTILIZAREA",
      "subs": [
        "CURRICULUM-UL LA DECIZIA ȘCOLII CUPRINDE",
        "Curriculum elaborat în școală care cuprinde oferta de opționale",
        "I. CURRICULUM LA DECIZIA ȘCOLII ÎN Învățământul primar și gimnazial"
      ]
    },
    {
      "id": "1",
      "title": "1. Curriculum aprofundat",
      "subs": []
    },
    {
      "id": "2",
      "title": "2. Curriculum extins",
      "subs": []
    },
    {
      "id": "3",
      "title": "3. Opțional la nivelul disciplinei",
      "subs": []
    },
    {
      "id": "4",
      "title": "4. Opțional la nivelul ariei curriculare",
      "subs": []
    },
    {
      "id": "5",
      "title": "5. Opțional la nivelul mai multor arii curriculare",
      "subs": [
        "II. CURRICULUM LA DECIZIA ȘCOLII ÎN Învățământul liceal"
      ]
    },
    {
      "id": "1",
      "title": "1. Curriculum aprofundat",
      "subs": []
    },
    {
      "id": "2",
      "title": "2. Curriculum extins",
      "subs": []
    },
    {
      "id": "3",
      "title": "3. Opțional ca disciplină nouă",
      "subs": []
    },
    {
      "id": "4",
      "title": "4. Opțional integrat",
      "subs": [
        "III. Programa de opțional",
        "IV. Măsuri pentru creșterea șanselor de acordare a orelor din C.D.S. la educație fizică",
        "Calendarul disciplinelor opționale"
      ]
    },
    {
      "id": "25",
      "title": "25. LOVITURA DE ATAC PE DIRECȚIA ELANULUI(VOLEI) - ÎNSUȘIREA UNUI PROCEDEU TEHNIC DE ATAC",
      "subs": []
    },
    {
      "id": "26",
      "title": "26. BLOCAJUL(volei) - ÎNSUȘIREA UNUI PROCEDEU TEHNIC DE APARARE",
      "subs": []
    },
    {
      "id": "27",
      "title": "27. SĂRITURa ÎN LUNGIME CU ELAN CU 1 ½ PASI - INVATARE",
      "subs": []
    },
    {
      "id": "28",
      "title": "28. EXERCIȚII, PENTRU ÎNSUȘIREA ALERGĂRII DE REZISTENȚĂ",
      "subs": []
    },
    {
      "id": "29",
      "title": "29. SĂRITURA CU SPRIJIN DEPĂRTAT LA CAPRA DE GIMNASTICĂ - invatare",
      "subs": []
    },
    {
      "id": "30",
      "title": "30. EXERCIȚII, PENTRU ÎNVĂȚAREA ARUNCĂRII MINGII DE OINĂ",
      "subs": []
    },
    {
      "id": "31",
      "title": "31. EXERCIȚII PENTRU DEZVOLTAREA CAPACITĂȚII COORDINATIVE (ÎNDEMÂNĂRII)",
      "subs": []
    },
    {
      "id": "33",
      "title": "33. EXERCITII, PENTRU DEZVOLTAREA FIZICA ARMONIOASA, EXECUTATE LA SCARA FIXA",
      "subs": []
    },
    {
      "id": "34",
      "title": "34. EXERCITII, PENTRU INVATAREA STANDULUI PE CAP DIN GHEMUIT",
      "subs": []
    },
    {
      "id": "28",
      "title": "28. METODICA ÎNVĂȚĂRII PRINCIPALELOR ELEMENTE ȘI PROCEDEE TEHNICE DIN GIMNASTICĂ",
      "subs": []
    },
    {
      "id": "2",
      "title": "2. SĂRITURĂ CU ROSTOGOLIRE ÎNAINTE PESTE LADA ÎN LUNGIME",
      "subs": [
        "Podul de jos ( din culcat dorsal )",
        "Podul de sus, din stând depărtat",
        "Podul din stând pe mâini",
        "d) Sfoara înainte",
        "e) Sfoara laterală",
        "a) Cumpăna înainte",
        "Cumpăna înapoi",
        "Stând pe omoplați",
        "Stând pe cap din ghemuit",
        "Stând pe cap din sprijin ghemuit pe un picior, cu elan",
        "Stând pe cap din sprijin depărtat, din forță",
        "Stând pe mâini cu elan, din poziția stând",
        "Stând pe mâini din forță cu plecare din sprijin depărtat",
        "RULĂRILE",
        "a) Rostogolire înainte DIN GHEMUIT IN GHEMUIT(cu corpul grupat )",
        "Rostogolire înainte din săritură",
        "Rostogolire înapoi DIN GHEMUIT IN GHEMUIT",
        "Rostogolire înapoi cu picioarele depărtate",
        "Rostogolire înapoi cu picioarele apropiate",
        "Rostogolire înainte cu picioarele depărtate",
        "Rostogoliri înapoi peste umăr ( cilindrul)",
        "RĂSTURNĂRI",
        "Roata laterală",
        "METODICA ÎNVĂȚĂRII PRINCIPALELOR ELEMENTE ȘI PROCEDEE TEHNICE ATLETISM",
        "ALergare REZISTENTA",
        "a) Pasul alergător, lansat în tempo moderat ( pasul alergător de semifond și fond )",
        "ALERGARE DE VITEZA",
        "Pasul alergător de accelerare",
        "Pasul alergător lansat de viteză",
        "Startul de jos și lansarea de la start"
      ]
    },
    {
      "id": "4",
      "title": "4. SĂRITURA ÎN LUNGIME",
      "subs": []
    },
    {
      "id": "5",
      "title": "5. SĂRITURA ÎN ÎNĂLȚIME PRIN ROSTOGOURE VENTRALĂ",
      "subs": []
    },
    {
      "id": "6",
      "title": "6. SĂRITURA ÎN ÎNĂLȚIME CU RĂSTURNARE DORSALĂ",
      "subs": [
        "GIMNASTICA ZILNICĂ",
        "GIMNASTICA COMPENSATORIE",
        "GIMNASTICA DE ÎNVIORARE",
        "RECREAȚIA ORGANIZATĂ",
        "MOMENTUL DE EDUCAȚIE FIZICĂ, minutul de educație fizică",
        "ACTIVITĂȚI TURISTICE",
        "ACTIVITĂȚI COMPETIȚIONALE \"PENTRU TOȚI\"",
        "SERBĂRI"
      ]
    },
    {
      "id": "23",
      "title": "23. JOCURILE DE MIȘCARE ÎN LECȚIA DE EDUCAȚIE FIZICĂ",
      "subs": [
        "SARCINILE JOCURILOR",
        "CERINȚE METODICE GENERALE",
        "LOCUL JOCULUI în lecția de educație fizică"
      ]
    }
  ],
  "capitol_1_sections": [
    {
      "code": "1.1",
      "title": "1.1 EDUCAȚIA FIZICĂ",
      "theory_lines": [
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
          "q": "<w:tblPr><w:tblStyle w:val=\"TableGrid\"/><w:tblW w:type=\"auto\" w:w=\"0\"/><w:tblLook w:firstColumn=\"1\" w:firstRow=\"1\" w:lastColumn=\"0\" w:lastRow=\"0\" w:noHBand=\"0\" w:noVBand=\"1\" w:val=\"04A0\"/></w:tblPr><w:tblGrid><w:gridCol w:w=\"4968\"/><w:gridCol w:w=\"4968\"/></w:tblGrid><w:tr><w:tc><w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/><w:shd w:val=\"clear\" w:color=\"auto\" w:fill=\"DBEAFE\"/></w:tcPr><w:p><w:r><w:rPr><w:b/><w:sz w:val=\"19\"/></w:rPr><w:t>Față (Concept / Întrebare)",
          "a": "<w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/><w:shd w:val=\"clear\" w:color=\"auto\" w:fill=\"DBEAFE\"/></w:tcPr><w:p><w:r><w:rPr><w:b/><w:sz w:val=\"19\"/></w:rPr><w:t>Verso (Răspuns)"
        },
        {
          "q": "<w:tc><w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Definiția educației fizice",
          "a": "<w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Activitatea care valorifică sistematic ansamblul formelor de practicare a exercițiilor fizice în scopul măririi, în principal, a potențialului biologic al omului conform cerințelor sociale."
        },
        {
          "q": "<w:tc><w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Caracteristici fundamentale",
          "a": "<w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Fiziologică (natura exercițiilor), pedagogică (metodă), biologică (efecte), socială (organizare)."
        },
        {
          "q": "<w:tc><w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Modalități de desfășurare",
          "a": "<w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Proces instructiv-educativ bilateral și activitate independentă."
        },
        {
          "q": "<w:tc><w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Caracterul predominant",
          "a": "<w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Formativ (pregătire pentru viață), fără a exclude caracterul competitiv."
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
      ]
    },
    {
      "code": "1.2",
      "title": "1.2. SPORTUL",
      "theory_lines": [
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
          "q": "<w:tblPr><w:tblStyle w:val=\"TableGrid\"/><w:tblW w:type=\"auto\" w:w=\"0\"/><w:tblLook w:firstColumn=\"1\" w:firstRow=\"1\" w:lastColumn=\"0\" w:lastRow=\"0\" w:noHBand=\"0\" w:noVBand=\"1\" w:val=\"04A0\"/></w:tblPr><w:tblGrid><w:gridCol w:w=\"4968\"/><w:gridCol w:w=\"4968\"/></w:tblGrid><w:tr><w:tc><w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/><w:shd w:val=\"clear\" w:color=\"auto\" w:fill=\"DBEAFE\"/></w:tcPr><w:p><w:r><w:rPr><w:b/><w:sz w:val=\"19\"/></w:rPr><w:t>Față (Concept / Întrebare)",
          "a": "<w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/><w:shd w:val=\"clear\" w:color=\"auto\" w:fill=\"DBEAFE\"/></w:tcPr><w:p><w:r><w:rPr><w:b/><w:sz w:val=\"19\"/></w:rPr><w:t>Verso (Răspuns)"
        },
        {
          "q": "<w:tc><w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Trăsătura fundamentală a sportului",
          "a": "<w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Competiția (caracter preponderent competitiv, fără a exclude caracterul formativ)."
        },
        {
          "q": "<w:tc><w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Cele 4 subsisteme ale sportului",
          "a": "<w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Sportul pentru tineret, sportul pentru toți, sportul de competiție, sportul de înalt nivel (profesionist)."
        },
        {
          "q": "<w:tc><w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Sporturi naționale menționate",
          "a": "<w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Oina și trânta."
        },
        {
          "q": "<w:tc><w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Sporturi cu caracter amotric",
          "a": "<w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Șah, aeromodelism etc."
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
      ]
    },
    {
      "code": "1.3",
      "title": "1.3. ANTRENAMENTUL SPORTIV",
      "theory_lines": [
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
          "q": "<w:tblPr><w:tblStyle w:val=\"TableGrid\"/><w:tblW w:type=\"auto\" w:w=\"0\"/><w:tblLook w:firstColumn=\"1\" w:firstRow=\"1\" w:lastColumn=\"0\" w:lastRow=\"0\" w:noHBand=\"0\" w:noVBand=\"1\" w:val=\"04A0\"/></w:tblPr><w:tblGrid><w:gridCol w:w=\"4968\"/><w:gridCol w:w=\"4968\"/></w:tblGrid><w:tr><w:tc><w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/><w:shd w:val=\"clear\" w:color=\"auto\" w:fill=\"DBEAFE\"/></w:tcPr><w:p><w:r><w:rPr><w:b/><w:sz w:val=\"19\"/></w:rPr><w:t>Față (Concept / Întrebare)",
          "a": "<w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/><w:shd w:val=\"clear\" w:color=\"auto\" w:fill=\"DBEAFE\"/></w:tcPr><w:p><w:r><w:rPr><w:b/><w:sz w:val=\"19\"/></w:rPr><w:t>Verso (Răspuns)"
        },
        {
          "q": "<w:tc><w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Antrenamentul sportiv",
          "a": "<w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Proces instructiv-educativ bilateral, sistematic și continuu gradat de adaptare la eforturi intense pentru rezultate înalte."
        },
        {
          "q": "<w:tc><w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Laturile antrenamentului",
          "a": "<w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Instruirea și educația."
        },
        {
          "q": "<w:tc><w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Tendință contemporană",
          "a": "<w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Creșterea intensității eforturilor, utilizarea simulatoarelor și conducerea de către o echipă de specialiști."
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
      ]
    },
    {
      "code": "1.4",
      "title": "1.4. DEZVOLTAREA FIZICĂ",
      "theory_lines": [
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
          "q": "<w:tblPr><w:tblStyle w:val=\"TableGrid\"/><w:tblW w:type=\"auto\" w:w=\"0\"/><w:tblLook w:firstColumn=\"1\" w:firstRow=\"1\" w:lastColumn=\"0\" w:lastRow=\"0\" w:noHBand=\"0\" w:noVBand=\"1\" w:val=\"04A0\"/></w:tblPr><w:tblGrid><w:gridCol w:w=\"4968\"/><w:gridCol w:w=\"4968\"/></w:tblGrid><w:tr><w:tc><w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/><w:shd w:val=\"clear\" w:color=\"auto\" w:fill=\"DBEAFE\"/></w:tcPr><w:p><w:r><w:rPr><w:b/><w:sz w:val=\"19\"/></w:rPr><w:t>Față (Concept / Întrebare)",
          "a": "<w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/><w:shd w:val=\"clear\" w:color=\"auto\" w:fill=\"DBEAFE\"/></w:tcPr><w:p><w:r><w:rPr><w:b/><w:sz w:val=\"19\"/></w:rPr><w:t>Verso (Răspuns)"
        },
        {
          "q": "<w:tc><w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Indicii somatici/morfologici",
          "a": "<w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Înălțimea, greutatea, perimetrele, diametrele, lungimea segmentelor."
        },
        {
          "q": "<w:tc><w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Indicii funcționali/fiziologici",
          "a": "<w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Frecvența cardiacă, frecvența respiratorie, capacitatea vitală, tensiunea arterială."
        },
        {
          "q": "<w:tc><w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Obiectiv principal",
          "a": "<w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Armonia între indici, atitudine corporală corectă și prevenirea/corectarea deficiențelor."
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
      ]
    },
    {
      "code": "1.5",
      "title": "1.5. CAPACITATEA MOTRICĂ",
      "theory_lines": [
        "DEFINITIE:",
        "Prin capacitatea motrică se înțelege ansamblul posibilităților motrice naturale și dobândite prin care se pot realiza eforturi variate că structură și dozare. Capacitatea motrică este un potențial uman dinamic (progresiv sau regresiv în ontogeneză) dat de unitatea dialectică dintre calitățile și deprinderile sau priceperile motrice \".",
        "Capacitatea motrică mai este denumită și “capacitate fizică” sau capacitate psiho-motrică"
      ],
      "flashcards": [
        {
          "q": "<w:tblPr><w:tblStyle w:val=\"TableGrid\"/><w:tblW w:type=\"auto\" w:w=\"0\"/><w:tblLook w:firstColumn=\"1\" w:firstRow=\"1\" w:lastColumn=\"0\" w:lastRow=\"0\" w:noHBand=\"0\" w:noVBand=\"1\" w:val=\"04A0\"/></w:tblPr><w:tblGrid><w:gridCol w:w=\"4968\"/><w:gridCol w:w=\"4968\"/></w:tblGrid><w:tr><w:tc><w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/><w:shd w:val=\"clear\" w:color=\"auto\" w:fill=\"DBEAFE\"/></w:tcPr><w:p><w:r><w:rPr><w:b/><w:sz w:val=\"19\"/></w:rPr><w:t>Față (Concept / Întrebare)",
          "a": "<w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/><w:shd w:val=\"clear\" w:color=\"auto\" w:fill=\"DBEAFE\"/></w:tcPr><w:p><w:r><w:rPr><w:b/><w:sz w:val=\"19\"/></w:rPr><w:t>Verso (Răspuns)"
        },
        {
          "q": "<w:tc><w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Capacitatea motrică",
          "a": "<w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Ansamblul posibilităților motrice naturale și dobândite pentru eforturi variate."
        },
        {
          "q": "<w:tc><w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Dinamica ei",
          "a": "<w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Potențial dinamic (progresiv sau regresiv în ontogeneză)."
        },
        {
          "q": "<w:tc><w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Sinonime",
          "a": "<w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Capacitate fizică sau capacitate psiho-motrică."
        }
      ],
      "quiz": [
        "1. Capacitatea motrică este un potențial: a) static; b) dinamic; c) fix; d) ereditar exclusiv — Răspuns: b. Explicație: Poate fi progresiv sau regresiv în ontogeneză.",
        "2. Este dată de unitatea dintre calități și: a) reguli; b) deprinderi/priceperi motrice; c) arbitri; d) echipament — Răspuns: b. Explicație: Unitate dialectică.",
        "3. Altă denumire menționată este: a) capacitate psiho-motrică; b) forță absolută; c) rezistență; d) viteză — Răspuns: a. Explicație: Menționată în text."
      ],
      "cloze": [
        "1. Capacitatea motrică este un potențial uman ______. [dinamic] — Explicație: Progresiv sau regresiv."
      ]
    },
    {
      "code": "1.6",
      "title": "1.6. DEPRINDERILE MOTRICE",
      "theory_lines": [
        "DEFINITIE",
        "Sunt acțiuni motrice umane însușite pe parcursul vieții individuale (ontogeneză), prin exersare conștientă și sistematică.",
        "Se formează/însușesc atât în practica vieții (mai ales unele din deprinderile de bază și utilitar-aplicative: mers, alergare, transport de obiecte/ \"greutăți\", săritură etc.), dar și în procese instructiv-educative special organizate, de tip educație fizică sau antrenament sportiv (mai ales deprinderile specifice sporturilor: pase, dribling, rostogoliri, aruncări la poartă sau la coș, șuturi la poartă, lovituri de atac la volei etc.)."
      ],
      "flashcards": [
        {
          "q": "<w:tblPr><w:tblStyle w:val=\"TableGrid\"/><w:tblW w:type=\"auto\" w:w=\"0\"/><w:tblLook w:firstColumn=\"1\" w:firstRow=\"1\" w:lastColumn=\"0\" w:lastRow=\"0\" w:noHBand=\"0\" w:noVBand=\"1\" w:val=\"04A0\"/></w:tblPr><w:tblGrid><w:gridCol w:w=\"4968\"/><w:gridCol w:w=\"4968\"/></w:tblGrid><w:tr><w:tc><w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/><w:shd w:val=\"clear\" w:color=\"auto\" w:fill=\"DBEAFE\"/></w:tcPr><w:p><w:r><w:rPr><w:b/><w:sz w:val=\"19\"/></w:rPr><w:t>Față (Concept / Întrebare)",
          "a": "<w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/><w:shd w:val=\"clear\" w:color=\"auto\" w:fill=\"DBEAFE\"/></w:tcPr><w:p><w:r><w:rPr><w:b/><w:sz w:val=\"19\"/></w:rPr><w:t>Verso (Răspuns)"
        },
        {
          "q": "<w:tc><w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Deprinderile motrice",
          "a": "<w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Acțiuni motrice însușite în ontogeneză prin exersare conștientă și sistematică."
        },
        {
          "q": "<w:tc><w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Exemple de bază/utilitar-aplicative",
          "a": "<w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Mers, alergare, transport de greutăți, săritură."
        }
      ],
      "quiz": [
        "1. Deprinderile motrice se însușesc prin: a) hazard; b) exersare conștientă și sistematică; c) imitație pasivă; d) repaus — Răspuns: b. Explicație: Definiția explicită.",
        "2. Exemplu de deprindere specifică sporturilor: a) respirație; b) dribling; c) digestie; d) somn — Răspuns: b. Explicație: Menționat în text.",
        "3. Se formează în ontogeneză, adică: a) în filogeneză; b) pe parcursul vieții individuale; c) la naștere; d) doar la bătrânețe — Răspuns: b. Explicație: Dezvoltare individuală."
      ],
      "cloze": [
        "1. Deprinderile motrice se însușesc prin exersare ______ și sistematică. [conștientă] — Explicație: Alături de caracterul sistematic."
      ]
    },
    {
      "code": "1.7",
      "title": "1.7. PRICEPERILE MOTRICE",
      "theory_lines": [
        "DEFINITIE:",
        "Priceperile motrice denumite și “abilitati” sunt actiuni motrice insusite in ontogeneza umana, prin exersare sistemamtica, constand in capacitatea de folosire eficienta a deprinderilor motrice cunoscute in conditii variabile si neprevazute. Exprima maiestria motrica a indivizilor umani, mai ales in situatii competitive.",
        "Priceperile motrice sunt componente neautomatizate ale activității motrice voluntare umane, deoarece sunt dependente de condiții variabile, nestandardizate. Principala cale de formare a priceperilor motrice este de tip euristic, modalitatea cea mai frecvent folosită fiind problematizarea."
      ],
      "flashcards": [
        {
          "q": "<w:tblPr><w:tblStyle w:val=\"TableGrid\"/><w:tblW w:type=\"auto\" w:w=\"0\"/><w:tblLook w:firstColumn=\"1\" w:firstRow=\"1\" w:lastColumn=\"0\" w:lastRow=\"0\" w:noHBand=\"0\" w:noVBand=\"1\" w:val=\"04A0\"/></w:tblPr><w:tblGrid><w:gridCol w:w=\"4968\"/><w:gridCol w:w=\"4968\"/></w:tblGrid><w:tr><w:tc><w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/><w:shd w:val=\"clear\" w:color=\"auto\" w:fill=\"DBEAFE\"/></w:tcPr><w:p><w:r><w:rPr><w:b/><w:sz w:val=\"19\"/></w:rPr><w:t>Față (Concept / Întrebare)",
          "a": "<w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/><w:shd w:val=\"clear\" w:color=\"auto\" w:fill=\"DBEAFE\"/></w:tcPr><w:p><w:r><w:rPr><w:b/><w:sz w:val=\"19\"/></w:rPr><w:t>Verso (Răspuns)"
        },
        {
          "q": "<w:tc><w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Priceperile motrice (abilități)",
          "a": "<w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Capacitatea de folosire eficientă a deprinderilor în condiții variabile și neprevăzute."
        },
        {
          "q": "<w:tc><w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Calea principală de formare",
          "a": "<w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Euristică (frecvent problematizarea)."
        }
      ],
      "quiz": [
        "1. Priceperile motrice sunt componente: a) automatizate; b) neautomatizate; c) reflexe; d) involuntare — Răspuns: b. Explicație: Depind de condiții variabile.",
        "2. Modalitatea frecventă de formare este: a) dictarea; b) problematizarea; c) memorarea; d) cronometrarea — Răspuns: b. Explicație: Abordare euristică.",
        "3. Exprimă în special: a) măiestria motrică; b) forța maximă; c) suplețea; d) statura — Răspuns: a. Explicație: Mai ales în situații competitive."
      ],
      "cloze": [
        "1. Priceperile motrice sunt componente ______ ale activității motrice. [neautomatizate] — Explicație: Se adaptează la neprevăzut."
      ]
    },
    {
      "code": "1.8",
      "title": "1.8. CALITĂȚILE MOTRICE",
      "theory_lines": [
        "DEFINITIE",
        "Sunt însușiri ale organismului uman, care se pot dezvolta/educa în ontogeneză. Se mai numesc și \"calități fizice\". Sunt de două categorii: de bază și specifice.",
        "Calitățile motrice sunt de două feluri:",
        "de bază: viteza, îndemânarea, rezistența și forța (codificat V1RF!); unii autori adaugă mobilitatea și suplețea; alți autori (puțini ca număr și fragili în stăpânirea terminologiei românești!) nu includ îndemânarea în această categorie",
        "specifice cele implicate prioritar în practicarea ramurilor și probelor sportive."
      ],
      "flashcards": [
        {
          "q": "<w:tblPr><w:tblStyle w:val=\"TableGrid\"/><w:tblW w:type=\"auto\" w:w=\"0\"/><w:tblLook w:firstColumn=\"1\" w:firstRow=\"1\" w:lastColumn=\"0\" w:lastRow=\"0\" w:noHBand=\"0\" w:noVBand=\"1\" w:val=\"04A0\"/></w:tblPr><w:tblGrid><w:gridCol w:w=\"4968\"/><w:gridCol w:w=\"4968\"/></w:tblGrid><w:tr><w:tc><w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/><w:shd w:val=\"clear\" w:color=\"auto\" w:fill=\"DBEAFE\"/></w:tcPr><w:p><w:r><w:rPr><w:b/><w:sz w:val=\"19\"/></w:rPr><w:t>Față (Concept / Întrebare)",
          "a": "<w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/><w:shd w:val=\"clear\" w:color=\"auto\" w:fill=\"DBEAFE\"/></w:tcPr><w:p><w:r><w:rPr><w:b/><w:sz w:val=\"19\"/></w:rPr><w:t>Verso (Răspuns)"
        },
        {
          "q": "<w:tc><w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Calitățile motrice de bază",
          "a": "<w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Viteza, îndemânarea, rezistența și forța (V1RF)."
        },
        {
          "q": "<w:tc><w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Calitățile motrice specifice",
          "a": "<w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Cele implicate prioritar în ramuri și probe sportive."
        }
      ],
      "quiz": [
        "1. Codificarea V1RF desemnează: a) 4 calități de bază; b) 4 sporturi; c) 4 sisteme; d) 4 etape — Răspuns: a. Explicație: Viteza, îndemânarea, rezistența, forța.",
        "2. Calitățile motrice se pot: a) dezvolta/educa în ontogeneză; b) doar moșteni; c) elimina; d) ignora — Răspuns: a. Explicație: Sunt educabile.",
        "3. Categoriile principale sunt: a) de bază și specifice; b) interne și externe; c) active și pasive; d) teoretice și practice — Răspuns: a. Explicație: Două categorii."
      ],
      "cloze": [
        "1. Calitățile motrice de bază sunt: viteza, îndemânarea, rezistența și ______. [forța] — Explicație: Codificat V1RF."
      ]
    },
    {
      "code": "1.9",
      "title": "1.9. EXERCIȚIUL FIZIC",
      "theory_lines": [
        "DEFINITIE:",
        "Se mai numește și \"gest motric\", el este un act motric repetat sistematic si constient in vererea realizarii obiectivelor educatiei fizice si sportului (Carstea) sau actiunea motrica cu valoare instrumental conceputa si programata in vederea realizarii obiectivelor educatiei fizice si sportului (Dragnea)",
        "Exercițiul fizic, pentru a fi deosebit de alte acte motrice umane, se efectuează conștient și sistematic, după reguli metodologice riguros științifice, numai pentru a fi îndeplinite obiectivele specifice activităților motrice din domeniu."
      ],
      "flashcards": [
        {
          "q": "<w:tblPr><w:tblStyle w:val=\"TableGrid\"/><w:tblW w:type=\"auto\" w:w=\"0\"/><w:tblLook w:firstColumn=\"1\" w:firstRow=\"1\" w:lastColumn=\"0\" w:lastRow=\"0\" w:noHBand=\"0\" w:noVBand=\"1\" w:val=\"04A0\"/></w:tblPr><w:tblGrid><w:gridCol w:w=\"4968\"/><w:gridCol w:w=\"4968\"/></w:tblGrid><w:tr><w:tc><w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/><w:shd w:val=\"clear\" w:color=\"auto\" w:fill=\"DBEAFE\"/></w:tcPr><w:p><w:r><w:rPr><w:b/><w:sz w:val=\"19\"/></w:rPr><w:t>Față (Concept / Întrebare)",
          "a": "<w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/><w:shd w:val=\"clear\" w:color=\"auto\" w:fill=\"DBEAFE\"/></w:tcPr><w:p><w:r><w:rPr><w:b/><w:sz w:val=\"19\"/></w:rPr><w:t>Verso (Răspuns)"
        },
        {
          "q": "<w:tc><w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Exercițiul fizic",
          "a": "<w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Act/acțiune motrică repetată conștient și sistematic pentru realizarea obiectivelor EFS."
        },
        {
          "q": "<w:tc><w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Sinonime/repere",
          "a": "<w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Gest motric (Cârștea); acțiune motrică instrumentală (Dragnea)."
        }
      ],
      "quiz": [
        "1. Exercițiul fizic se efectuează: a) întâmplător; b) conștient și sistematic; c) inconștient; d) fără reguli — Răspuns: b. Explicație: Respectă reguli metodologice.",
        "2. La Cârștea se mai numește: a) gest motric; b) reflex; c) loisir; d) record — Răspuns: a. Explicație: Menționat în definiție.",
        "3. Scopul său este: a) realizarea obiectivelor EFS; b) oboseala; c) izolarea; d) improvizația — Răspuns: a. Explicație: Subordonat obiectivelor."
      ],
      "cloze": [
        "1. Exercițiul fizic se mai numește și ______ motric. [gest] — Explicație: Conform lui Cârștea."
      ]
    },
    {
      "code": "1.10",
      "title": "1.10. MIȘCAREA OMULUI (MOTRICITATEA)",
      "theory_lines": [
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
          "q": "<w:tblPr><w:tblStyle w:val=\"TableGrid\"/><w:tblW w:type=\"auto\" w:w=\"0\"/><w:tblLook w:firstColumn=\"1\" w:firstRow=\"1\" w:lastColumn=\"0\" w:lastRow=\"0\" w:noHBand=\"0\" w:noVBand=\"1\" w:val=\"04A0\"/></w:tblPr><w:tblGrid><w:gridCol w:w=\"4968\"/><w:gridCol w:w=\"4968\"/></w:tblGrid><w:tr><w:tc><w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/><w:shd w:val=\"clear\" w:color=\"auto\" w:fill=\"DBEAFE\"/></w:tcPr><w:p><w:r><w:rPr><w:b/><w:sz w:val=\"19\"/></w:rPr><w:t>Față (Concept / Întrebare)",
          "a": "<w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/><w:shd w:val=\"clear\" w:color=\"auto\" w:fill=\"DBEAFE\"/></w:tcPr><w:p><w:r><w:rPr><w:b/><w:sz w:val=\"19\"/></w:rPr><w:t>Verso (Răspuns)"
        },
        {
          "q": "<w:tc><w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Cele 3 categorii componente",
          "a": "<w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Acte motrice, acțiuni motrice, activități motrice."
        },
        {
          "q": "<w:tc><w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Tipuri de mișcare",
          "a": "<w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Ciclică, aciclică, activă, pasivă, voluntară, involuntară, uniformă, neuniformă."
        }
      ],
      "quiz": [
        "1. Un act motric special este: a) recordul; b) exercițiul fizic; c) arbitrajul; d) clasamentul — Răspuns: b. Explicație: Menționat la punctul 1.",
        "2. Acțiunile motrice reprezentative sunt: a) deprinderile și priceperile motrice; b) pulsul; c) tensiunea; d) regulile — Răspuns: a. Explicație: Menționat la punctul 2.",
        "3. Activitățile motrice includ: a) educația fizică; b) somnul; c) digestia; d) lectura — Răspuns: a. Explicație: Printre activitățile fundamentale."
      ],
      "cloze": [
        "1. Elementele motricității sunt grupate în acte, acțiuni și ______ motrice. [activități] — Explicație: Trei niveluri de structurare."
      ]
    },
    {
      "code": "1.11",
      "title": "1.11. CULTURA FIZICĂ",
      "theory_lines": [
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
          "q": "<w:tblPr><w:tblStyle w:val=\"TableGrid\"/><w:tblW w:type=\"auto\" w:w=\"0\"/><w:tblLook w:firstColumn=\"1\" w:firstRow=\"1\" w:lastColumn=\"0\" w:lastRow=\"0\" w:noHBand=\"0\" w:noVBand=\"1\" w:val=\"04A0\"/></w:tblPr><w:tblGrid><w:gridCol w:w=\"4968\"/><w:gridCol w:w=\"4968\"/></w:tblGrid><w:tr><w:tc><w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/><w:shd w:val=\"clear\" w:color=\"auto\" w:fill=\"DBEAFE\"/></w:tcPr><w:p><w:r><w:rPr><w:b/><w:sz w:val=\"19\"/></w:rPr><w:t>Față (Concept / Întrebare)",
          "a": "<w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/><w:shd w:val=\"clear\" w:color=\"auto\" w:fill=\"DBEAFE\"/></w:tcPr><w:p><w:r><w:rPr><w:b/><w:sz w:val=\"19\"/></w:rPr><w:t>Verso (Răspuns)"
        },
        {
          "q": "<w:tc><w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Cultura fizică",
          "a": "<w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Componentă a culturii universale ce sintetizează valorile materiale și spirituale puse în slujba omului."
        },
        {
          "q": "<w:tc><w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Categorii de valori",
          "a": "<w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Organizatorice/științifice, filogenetice, directe/spectacol, spirituale."
        }
      ],
      "quiz": [
        "1. Cultura fizică este o componentă a: a) culturii universale; b) economiei; c) dreptului; d) meteorologiei — Răspuns: a. Explicație: Definiția din text.",
        "2. Regulamentele competiționale intră la: a) valori de organizare superioară; b) valori amotrice; c) oboseală; d) odihnă — Răspuns: a. Explicație: Categoria a.",
        "3. Valori de ordin spiritual includ: a) gânduri și reflecții scrise; b) cronometre; c) mingi; d) stadioane — Răspuns: a. Explicație: Categoria d."
      ],
      "cloze": [
        "1. Cultura fizică sintetizează valori materiale și ______. [spirituale] — Explicație: În slujba dezvoltării personalității."
      ]
    },
    {
      "code": "1.12",
      "title": "1.12. EFORT FIZIC",
      "theory_lines": [
        "DEFINITIE:",
        "Efortul este un proces de învingere conștientă a solicitărilor, în vederea atingerii unui bun nivel de pregătire (A.Dragnea); componentă a activității fizice sau intelectuale, reprezintă capacitatea psiho-fizică a omului de a presta activități caracterizate prin indici superiori de solicitare."
      ],
      "flashcards": [
        {
          "q": "<w:tblPr><w:tblStyle w:val=\"TableGrid\"/><w:tblW w:type=\"auto\" w:w=\"0\"/><w:tblLook w:firstColumn=\"1\" w:firstRow=\"1\" w:lastColumn=\"0\" w:lastRow=\"0\" w:noHBand=\"0\" w:noVBand=\"1\" w:val=\"04A0\"/></w:tblPr><w:tblGrid><w:gridCol w:w=\"4968\"/><w:gridCol w:w=\"4968\"/></w:tblGrid><w:tr><w:tc><w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/><w:shd w:val=\"clear\" w:color=\"auto\" w:fill=\"DBEAFE\"/></w:tcPr><w:p><w:r><w:rPr><w:b/><w:sz w:val=\"19\"/></w:rPr><w:t>Față (Concept / Întrebare)",
          "a": "<w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/><w:shd w:val=\"clear\" w:color=\"auto\" w:fill=\"DBEAFE\"/></w:tcPr><w:p><w:r><w:rPr><w:b/><w:sz w:val=\"19\"/></w:rPr><w:t>Verso (Răspuns)"
        },
        {
          "q": "<w:tc><w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Efortul (A. Dragnea)",
          "a": "<w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Proces de învingere conștientă a solicitărilor pentru atingerea unui bun nivel de pregătire."
        }
      ],
      "quiz": [
        "1. Efortul presupune: a) învingere conștientă a solicitărilor; b) pasivitate; c) somn; d) absența scopului — Răspuns: a. Explicație: Definiția lui A. Dragnea.",
        "2. Poate fi componentă a activității: a) doar fizice; b) fizice sau intelectuale; c) doar estetice; d) doar sociale — Răspuns: b. Explicație: Menționat explicit.",
        "3. Reprezintă capacitatea: a) psiho-fizică; b) financiară; c) juridică; d) tehnică — Răspuns: a. Explicație: De a presta activități cu indici superiori."
      ],
      "cloze": [
        "1. Efortul este un proces de ______ conștientă a solicitărilor. [învingere] — Explicație: Conform lui A. Dragnea."
      ]
    },
    {
      "code": "1.13",
      "title": "1.13. ACT MOTRIC",
      "theory_lines": [
        "DEFINITIE:",
        "– reprezintă faptul simplu de comportare realizat prin mușchii scheletici in vederea obținerii unui efect elementar de adaptare sau de construire a unei acțiuni motrice. Producerea unui act motric voluntar se bazează pe trei sisteme mari: informațional, reglator, efector.",
        "exemple de acte motrice: extensia gambei pe coapsa, flexia antebratului pe brat, strangerea degetelor in pumn etc"
      ],
      "flashcards": [
        {
          "q": "<w:tblPr><w:tblStyle w:val=\"TableGrid\"/><w:tblW w:type=\"auto\" w:w=\"0\"/><w:tblLook w:firstColumn=\"1\" w:firstRow=\"1\" w:lastColumn=\"0\" w:lastRow=\"0\" w:noHBand=\"0\" w:noVBand=\"1\" w:val=\"04A0\"/></w:tblPr><w:tblGrid><w:gridCol w:w=\"4968\"/><w:gridCol w:w=\"4968\"/></w:tblGrid><w:tr><w:tc><w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/><w:shd w:val=\"clear\" w:color=\"auto\" w:fill=\"DBEAFE\"/></w:tcPr><w:p><w:r><w:rPr><w:b/><w:sz w:val=\"19\"/></w:rPr><w:t>Față (Concept / Întrebare)",
          "a": "<w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/><w:shd w:val=\"clear\" w:color=\"auto\" w:fill=\"DBEAFE\"/></w:tcPr><w:p><w:r><w:rPr><w:b/><w:sz w:val=\"19\"/></w:rPr><w:t>Verso (Răspuns)"
        },
        {
          "q": "<w:tc><w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Actul motric",
          "a": "<w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Fapt simplu de comportare prin mușchii scheletici pentru un efect elementar."
        },
        {
          "q": "<w:tc><w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>3 sisteme la actul voluntar",
          "a": "<w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Informațional, reglator, efector."
        }
      ],
      "quiz": [
        "1. Care NU este sistem al actului motric voluntar? a) informațional; b) reglator; c) efector; d) digestiv — Răspuns: d. Explicație: Sunt trei sisteme: informațional, reglator, efector.",
        "2. Exemplu de act motric: a) flexia antebrațului pe braț; b) un meci întreg; c) un turneu; d) un cantonament — Răspuns: a. Explicație: Mișcare simplă.",
        "3. Se realizează prin: a) mușchii scheletici; b) oase; c) nervi izolați; d) ligamente — Răspuns: a. Explicație: Definiția din text."
      ],
      "cloze": [
        "1. Actul motric voluntar se bazează pe sistemele informațional, reglator și ______. [efector] — Explicație: Al treilea sistem."
      ]
    },
    {
      "code": "1.14",
      "title": "1.14. ACȚIUNEA MOTRICA",
      "theory_lines": [
        "DEFINITIE:",
        "-este un ansamblu de acte motrice astfel structurate încât realizează un tot unitar in scopul rezolvării unor sarcini imediate care pot fi izolate sau înglobate în cadrul unei activitati motrice. Acțiunile motrice se „clădesc” pe acte motrice precise si automatizate. Dezvoltarea acțiunilor motrice se bazează pe: combinarea actelor motrice, exersarea si coordonarea actelor motrice in condiții standard si apoi schimbătoare. Acțiunile motrice au structuri bine definite, fiind grupate sub forma deprinderilor motrice."
      ],
      "flashcards": [
        {
          "q": "<w:tblPr><w:tblStyle w:val=\"TableGrid\"/><w:tblW w:type=\"auto\" w:w=\"0\"/><w:tblLook w:firstColumn=\"1\" w:firstRow=\"1\" w:lastColumn=\"0\" w:lastRow=\"0\" w:noHBand=\"0\" w:noVBand=\"1\" w:val=\"04A0\"/></w:tblPr><w:tblGrid><w:gridCol w:w=\"4968\"/><w:gridCol w:w=\"4968\"/></w:tblGrid><w:tr><w:tc><w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/><w:shd w:val=\"clear\" w:color=\"auto\" w:fill=\"DBEAFE\"/></w:tcPr><w:p><w:r><w:rPr><w:b/><w:sz w:val=\"19\"/></w:rPr><w:t>Față (Concept / Întrebare)",
          "a": "<w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/><w:shd w:val=\"clear\" w:color=\"auto\" w:fill=\"DBEAFE\"/></w:tcPr><w:p><w:r><w:rPr><w:b/><w:sz w:val=\"19\"/></w:rPr><w:t>Verso (Răspuns)"
        },
        {
          "q": "<w:tc><w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Acțiunea motrică",
          "a": "<w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Ansamblu unitar de acte motrice pentru rezolvarea unor sarcini imediate."
        },
        {
          "q": "<w:tc><w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Dezvoltarea ei",
          "a": "<w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Combinare, exersare și coordonare în condiții standard și apoi schimbătoare."
        }
      ],
      "quiz": [
        "1. Acțiunile motrice se „clădesc” pe: a) acte motrice precise și automatizate; b) reguli; c) arbitri; d) statistici — Răspuns: a. Explicație: Definiția din text.",
        "2. Condițiile de coordonare evoluează de la standard la: a) schimbătoare; b) statice; c) absente; d) fixe — Răspuns: a. Explicație: Adaptare progresivă.",
        "3. Sunt grupate sub forma: a) deprinderilor motrice; b) recordurilor; c) bugetelor; d) clasamentelor — Răspuns: a. Explicație: Structuri bine definite."
      ],
      "cloze": [
        "1. Acțiunile motrice rezolvă sarcini ______. [imediate] — Explicație: Izolate sau integrate."
      ]
    },
    {
      "code": "1.15",
      "title": "1.15. ACTIVITATEA MOTRICA",
      "theory_lines": [
        "DEFINITIE:",
        "-desemnează ansamblul de acțiuni motrice încadrate într-un sistem de idei, reguli si forme de organizare, în vederea obținerii unui efect complex de adaptare a organismului si de perfecționare a dinamismului acestuia. Activitatea motrica releva forma de organizare, conținutul si finalitățile pe care le au de îndeplinit E.F.S.",
        "exemple de activitati motrice: educatia fizica, antrenamentul sportive, activitatea competitionala, etc."
      ],
      "flashcards": [
        {
          "q": "<w:tblPr><w:tblStyle w:val=\"TableGrid\"/><w:tblW w:type=\"auto\" w:w=\"0\"/><w:tblLook w:firstColumn=\"1\" w:firstRow=\"1\" w:lastColumn=\"0\" w:lastRow=\"0\" w:noHBand=\"0\" w:noVBand=\"1\" w:val=\"04A0\"/></w:tblPr><w:tblGrid><w:gridCol w:w=\"4968\"/><w:gridCol w:w=\"4968\"/></w:tblGrid><w:tr><w:tc><w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/><w:shd w:val=\"clear\" w:color=\"auto\" w:fill=\"DBEAFE\"/></w:tcPr><w:p><w:r><w:rPr><w:b/><w:sz w:val=\"19\"/></w:rPr><w:t>Față (Concept / Întrebare)",
          "a": "<w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/><w:shd w:val=\"clear\" w:color=\"auto\" w:fill=\"DBEAFE\"/></w:tcPr><w:p><w:r><w:rPr><w:b/><w:sz w:val=\"19\"/></w:rPr><w:t>Verso (Răspuns)"
        },
        {
          "q": "<w:tc><w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Activitatea motrică",
          "a": "<w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Ansamblu de acțiuni motrice într-un sistem de idei, reguli și forme de organizare."
        },
        {
          "q": "<w:tc><w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Exemple",
          "a": "<w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Educația fizică, antrenamentul sportiv, activitatea competițională."
        }
      ],
      "quiz": [
        "1. Activitatea motrică relevă: a) forma de organizare și finalitățile EFS; b) doar pulsul; c) doar greutatea; d) nimic — Răspuns: a. Explicație: Menționat în definiție.",
        "2. Exemplele includ: a) antrenamentul sportiv; b) somnul; c) respirația bazală; d) digestia — Răspuns: a. Explicație: Activități structurate.",
        "3. Efectul urmărit este: a) complex de adaptare; b) nul; c) izolat; d) pasiv — Răspuns: a. Explicație: Perfecționarea dinamismului organismului."
      ],
      "cloze": [
        "1. Activitatea motrică relevă forma de organizare, conținutul și ______ EFS. [finalitățile] — Explicație: Obiectivele de îndeplinit."
      ]
    },
    {
      "code": "1.16",
      "title": "1.16. PSIHOMOTRICITATEA",
      "theory_lines": [
        "DEFINITIE:",
        "explică importanta motricitatii in dezvoltarea somatica si psihica. Manifestarea psihica si cea motrica reprezintă elementele fundamentale ale adaptării sistemului. Dezvoltarea psihomotricității este un proces extrem de complex ce are ca factori determinanți predispozițiile si plasticitatea S.N.C (moștenite genetic) si educația.",
        "Dupa Dragnea motricitatea poate fi privita din doua perspective:-ca fenomen observant din exterior ai caror fapte si procese sunt explorate descriptiv si explicativ printr-un demers interdisciplinar, si – ca process privit din interior de catre subiectul implicat, care simte, allege, decide, comunica, ataca, riposteaza."
      ],
      "flashcards": [
        {
          "q": "<w:tblPr><w:tblStyle w:val=\"TableGrid\"/><w:tblW w:type=\"auto\" w:w=\"0\"/><w:tblLook w:firstColumn=\"1\" w:firstRow=\"1\" w:lastColumn=\"0\" w:lastRow=\"0\" w:noHBand=\"0\" w:noVBand=\"1\" w:val=\"04A0\"/></w:tblPr><w:tblGrid><w:gridCol w:w=\"4968\"/><w:gridCol w:w=\"4968\"/></w:tblGrid><w:tr><w:tc><w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/><w:shd w:val=\"clear\" w:color=\"auto\" w:fill=\"DBEAFE\"/></w:tcPr><w:p><w:r><w:rPr><w:b/><w:sz w:val=\"19\"/></w:rPr><w:t>Față (Concept / Întrebare)",
          "a": "<w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/><w:shd w:val=\"clear\" w:color=\"auto\" w:fill=\"DBEAFE\"/></w:tcPr><w:p><w:r><w:rPr><w:b/><w:sz w:val=\"19\"/></w:rPr><w:t>Verso (Răspuns)"
        },
        {
          "q": "<w:tc><w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Factorii dezvoltării psihomotricității",
          "a": "<w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Predispozițiile și plasticitatea SNC (moștenite genetic) și educația."
        },
        {
          "q": "<w:tc><w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Perspectivele la Dragnea",
          "a": "<w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Din exterior (observant, interdisciplinar) și din interior (subiectul implicat)."
        }
      ],
      "quiz": [
        "1. Factorii determinanți ai psihomotricității sunt: a) SNC și educația; b) clima; c) echipamentul; d) arbitrajul — Răspuns: a. Explicație: Predispoziții, plasticitate SNC și educație.",
        "2. Perspectiva interioară presupune că subiectul: a) simte, alege, decide; b) doarme; c) este absent; d) este cronometrat — Răspuns: a. Explicație: Conform lui Dragnea.",
        "3. Explică importanța motricității în dezvoltarea: a) somatică și psihică; b) economică; c) juridică; d) tehnică — Răspuns: a. Explicație: Definiția din text."
      ],
      "cloze": [
        "1. Dezvoltarea psihomotricității depinde de plasticitatea SNC și de ______. [educație] — Explicație: Factor determinant."
      ]
    },
    {
      "code": "1.17",
      "title": "1.17. PERFORMANTA",
      "theory_lines": [
        "DEFINITIE:",
        "este un rezultat valoros individual sau colectiv, obținut intr-o competiție, sportiva si exprimata in cifre absolute, după sistemul locurilor oficiale sau prin locul ocupat in clasament. Performanta sportiva mai poate fi definita ca o valoare bio-psiho-sociala realizata in cadrul unor competiții oficiale, ca rezultat a unei capacitați multiplu determinate si apreciate pe baza unor criterii sau baremuri riguros stabilite."
      ],
      "flashcards": [
        {
          "q": "<w:tblPr><w:tblStyle w:val=\"TableGrid\"/><w:tblW w:type=\"auto\" w:w=\"0\"/><w:tblLook w:firstColumn=\"1\" w:firstRow=\"1\" w:lastColumn=\"0\" w:lastRow=\"0\" w:noHBand=\"0\" w:noVBand=\"1\" w:val=\"04A0\"/></w:tblPr><w:tblGrid><w:gridCol w:w=\"4968\"/><w:gridCol w:w=\"4968\"/></w:tblGrid><w:tr><w:tc><w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/><w:shd w:val=\"clear\" w:color=\"auto\" w:fill=\"DBEAFE\"/></w:tcPr><w:p><w:r><w:rPr><w:b/><w:sz w:val=\"19\"/></w:rPr><w:t>Față (Concept / Întrebare)",
          "a": "<w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/><w:shd w:val=\"clear\" w:color=\"auto\" w:fill=\"DBEAFE\"/></w:tcPr><w:p><w:r><w:rPr><w:b/><w:sz w:val=\"19\"/></w:rPr><w:t>Verso (Răspuns)"
        },
        {
          "q": "<w:tc><w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Performanța sportivă",
          "a": "<w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Rezultat valoros individual/colectiv în competiție, exprimat în cifre, locuri oficiale sau clasament."
        }
      ],
      "quiz": [
        "1. Performanța sportivă se obține în: a) competiții; b) pauze; c) somn; d) lecții teoretice — Răspuns: a. Explicație: Cadru competițional.",
        "2. Poate fi exprimată prin: a) locul ocupat în clasament; b) culoarea echipamentului; c) vârstă; d) naționalitate — Răspuns: a. Explicație: Sau cifre absolute / locuri oficiale.",
        "3. Este apreciată pe baza: a) unor criterii sau baremuri riguroase; b) hazardului; c) impresiilor; d) zvonurilor — Răspuns: a. Explicație: Evaluare obiectivă."
      ],
      "cloze": [
        "1. Performanța sportivă este o valoare bio-psiho-______. [socială] — Explicație: Realizată în competiții oficiale."
      ]
    },
    {
      "code": "1.18",
      "title": "1.18. CAPACITATEA DE PERFORMANTA",
      "theory_lines": [
        "DEFINITIE:",
        "rezultatul interacțiunii operaționale a unor sisteme bio-psiho-educagene, concretizata in valori recunoscute si clasificate pe baza unor criterii elaborate social istoric. Capacitatea de performanta este manifestarea complexa a disponibilităților individului, materializata in valori obiective sau obiectivitatea in pct. locuri, clasamente, etc. capacitatea de performanta este determinata de interacțiunea a patru factori: aptitudinile, atitudinile, ambianta si antrenament. La aceștia se adaugă si alți factori mai îndepărtați fără acțiune directă, cum ar fi: religia, tradițiile, etc."
      ],
      "flashcards": [
        {
          "q": "<w:tblPr><w:tblStyle w:val=\"TableGrid\"/><w:tblW w:type=\"auto\" w:w=\"0\"/><w:tblLook w:firstColumn=\"1\" w:firstRow=\"1\" w:lastColumn=\"0\" w:lastRow=\"0\" w:noHBand=\"0\" w:noVBand=\"1\" w:val=\"04A0\"/></w:tblPr><w:tblGrid><w:gridCol w:w=\"4968\"/><w:gridCol w:w=\"4968\"/></w:tblGrid><w:tr><w:tc><w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/><w:shd w:val=\"clear\" w:color=\"auto\" w:fill=\"DBEAFE\"/></w:tcPr><w:p><w:r><w:rPr><w:b/><w:sz w:val=\"19\"/></w:rPr><w:t>Față (Concept / Întrebare)",
          "a": "<w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/><w:shd w:val=\"clear\" w:color=\"auto\" w:fill=\"DBEAFE\"/></w:tcPr><w:p><w:r><w:rPr><w:b/><w:sz w:val=\"19\"/></w:rPr><w:t>Verso (Răspuns)"
        },
        {
          "q": "<w:tc><w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Cei 4 factori direcți",
          "a": "<w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Aptitudinile, atitudinile, ambianța și antrenamentul."
        },
        {
          "q": "<w:tc><w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Factori îndepărtați",
          "a": "<w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Religia, tradițiile etc."
        },
        {
          "q": "<w:tblPr><w:tblStyle w:val=\"TableGrid\"/><w:tblW w:type=\"auto\" w:w=\"0\"/><w:tblLook w:firstColumn=\"1\" w:firstRow=\"1\" w:lastColumn=\"0\" w:lastRow=\"0\" w:noHBand=\"0\" w:noVBand=\"1\" w:val=\"04A0\"/></w:tblPr><w:tblGrid><w:gridCol w:w=\"4968\"/><w:gridCol w:w=\"4968\"/></w:tblGrid><w:tr><w:tc><w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/><w:shd w:val=\"clear\" w:color=\"auto\" w:fill=\"DBEAFE\"/></w:tcPr><w:p><w:r><w:rPr><w:b/><w:sz w:val=\"19\"/></w:rPr><w:t>Față (Concept / Întrebare)",
          "a": "<w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/><w:shd w:val=\"clear\" w:color=\"auto\" w:fill=\"DBEAFE\"/></w:tcPr><w:p><w:r><w:rPr><w:b/><w:sz w:val=\"19\"/></w:rPr><w:t>Verso (Răspuns)"
        },
        {
          "q": "<w:tc><w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Competiția sportivă",
          "a": "<w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Formă de organizare a întrecerii pentru compararea performanțelor după reguli și normative."
        },
        {
          "q": "<w:tc><w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Roluri",
          "a": "<w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Stimulativ, punct nodal al antrenamentului, factor social și economic."
        },
        {
          "q": "<w:tblPr><w:tblStyle w:val=\"TableGrid\"/><w:tblW w:type=\"auto\" w:w=\"0\"/><w:tblLook w:firstColumn=\"1\" w:firstRow=\"1\" w:lastColumn=\"0\" w:lastRow=\"0\" w:noHBand=\"0\" w:noVBand=\"1\" w:val=\"04A0\"/></w:tblPr><w:tblGrid><w:gridCol w:w=\"4968\"/><w:gridCol w:w=\"4968\"/></w:tblGrid><w:tr><w:tc><w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/><w:shd w:val=\"clear\" w:color=\"auto\" w:fill=\"DBEAFE\"/></w:tcPr><w:p><w:r><w:rPr><w:b/><w:sz w:val=\"19\"/></w:rPr><w:t>Față (Concept / Întrebare)",
          "a": "<w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/><w:shd w:val=\"clear\" w:color=\"auto\" w:fill=\"DBEAFE\"/></w:tcPr><w:p><w:r><w:rPr><w:b/><w:sz w:val=\"19\"/></w:rPr><w:t>Verso (Răspuns)"
        },
        {
          "q": "<w:tc><w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Aptitudinile (Dragnea, 1996)",
          "a": "<w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Sisteme de procese fizice și psihice organizate original pentru rezultate înalte."
        }
      ],
      "quiz": [
        "1. Care NU este unul dintre cei 4 factori direcți? a) aptitudinile; b) atitudinile; c) ambianța; d) arbitrajul — Răspuns: d. Explicație: Sunt aptitudinile, atitudinile, ambianța, antrenamentul.",
        "2. Este rezultatul interacțiunii unor sisteme: a) bio-psiho-educogene; b) financiare; c) geografice; d) tehnice — Răspuns: a. Explicație: Definiția din text.",
        "3. Factor îndepărtat menționat: a) tradițiile; b) viteza; c) forța; d) tehnica — Răspuns: a. Explicație: Fără acțiune directă.",
        "1. Obiectivul principal al competiției sportive este: a) compararea performanțelor; b) odihna; c) selecția arbitrilor; d) publicitatea — Răspuns: a. Explicație: Conform regulilor și normativelor.",
        "2. Schimbul de informații are loc între: a) antrenor, sportiv, adversar, public, media; b) doar arbitri; c) doar spectatori; d) nimeni — Răspuns: a. Explicație: Factor de reglare socială.",
        "3. La cel mai înalt nivel, competiția are și rol: a) economic; b) medical; c) secret; d) ocazional — Răspuns: a. Explicație: Factor de profit pentru cei implicați.",
        "1. Aptitudinile sunt sisteme de procese: a) fizice și psihice; b) doar financiare; c) doar anatomice; d) externe — Răspuns: a. Explicație: Organizate în mod original.",
        "2. Scopul lor este: a) rezultate înalte; b) oboseala; c) pasivitatea; d) excluderea — Răspuns: a. Explicație: În efectuarea activității.",
        "3. Autorul citat este: a) Dragnea (1996); b) Lafon; c) Wallon; d) Proteau — Răspuns: a. Explicație: Menționat în definiție."
      ],
      "cloze": [
        "1. Capacitatea de performanță este determinată de aptitudini, atitudini, ambianță și ______. [antrenament] — Explicație: Al patrulea factor.",
        "1.19.COMPETIȚIA SPORTIVA",
        "DEFINITIE:",
        "este o forma de organizare a întrecerii, intre sportivii de diferite categorii, ce are ca obiect principal compararea performantelor (rezultatelor) conform unor reguli precise si unor normative stabilite anterior.",
        "Caracteristici ale competiției:",
        "- sunt forme de organizare stimulative pt. sportivi, încununându-le întreaga activitate de pregătire.",
        "- sunt puncte nodale ale întregului proces de antrenament programat pe termen lung;",
        "- competiția constituie mijloace de dezvoltare integrala a capacității de performanta;",
        "- competițiile fac posibil schimbul de informații în numeroase direcții (antrenor, sportiv, adversar, public, media), motiv pt. care sunt considerate ca adevărați factori de reglare si dezvoltare sociala;",
        "- competiția se constituie ca părți componente ale vieții social-culturale;",
        "- competiția la care participa sportivii de cel mai înalt nivel se constituie ca factori economici, de profit pt. cei implicați.",
        "1. Competiția compară performanțele conform unor reguli precise și ______. [normative] — Explicație: Stabilite anterior.",
        "1.20APTITUDINILE",
        "DEFINITIE:",
        "Aptitudinile sunt sisteme de procese fizice și psihice organizate în mod original pentru efectuarea cu rezultate înalte a activității (Dragnea, 1996).",
        "1. Aptitudinile sunt organizate în mod ______ pentru rezultate înalte. [original] — Explicație: Conform lui Dragnea."
      ]
    },
    {
      "code": "1.21",
      "title": "1.21 ANTRENAMENTUL SPORTIV",
      "theory_lines": [
        "DEFINIȚIE:",
        "„proces pedagogic desfășurat sistematic cu scopul creșterii adaptării organismului la eforturi psihofizice intense implicate la participarea la concursuri” (Dragnea, 1996)."
      ],
      "flashcards": [
        {
          "q": "<w:tblPr><w:tblStyle w:val=\"TableGrid\"/><w:tblW w:type=\"auto\" w:w=\"0\"/><w:tblLook w:firstColumn=\"1\" w:firstRow=\"1\" w:lastColumn=\"0\" w:lastRow=\"0\" w:noHBand=\"0\" w:noVBand=\"1\" w:val=\"04A0\"/></w:tblPr><w:tblGrid><w:gridCol w:w=\"4968\"/><w:gridCol w:w=\"4968\"/></w:tblGrid><w:tr><w:tc><w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/><w:shd w:val=\"clear\" w:color=\"auto\" w:fill=\"DBEAFE\"/></w:tcPr><w:p><w:r><w:rPr><w:b/><w:sz w:val=\"19\"/></w:rPr><w:t>Față (Concept / Întrebare)",
          "a": "<w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/><w:shd w:val=\"clear\" w:color=\"auto\" w:fill=\"DBEAFE\"/></w:tcPr><w:p><w:r><w:rPr><w:b/><w:sz w:val=\"19\"/></w:rPr><w:t>Verso (Răspuns)"
        },
        {
          "q": "<w:tc><w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Definiție (Dragnea, 1996)",
          "a": "<w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Proces pedagogic sistematic pentru adaptarea la eforturi psihofizice intense la concursuri."
        }
      ],
      "quiz": [
        "1. Eforturile vizate sunt: a) psihofizice intense; b) minime; c) doar statice; d) ocazionale — Răspuns: a. Explicație: Implicate la concursuri.",
        "2. Este un proces: a) pedagogic sistematic; b) aleatoriu; c) spontan; d) neplanificat — Răspuns: a. Explicație: Definiția din text.",
        "3. Scopul este: a) adaptarea organismului; b) abandonul; c) izolarea; d) sedentarismul — Răspuns: a. Explicație: Pentru participarea la concursuri."
      ],
      "cloze": [
        "1. Antrenamentul vizează adaptarea la eforturi ______ intense. [psihofizice] — Explicație: Conform lui Dragnea."
      ]
    },
    {
      "code": "1.22",
      "title": "1.22 DEPRINDERILE MOTRICE",
      "theory_lines": [
        "DEFINIȚIE:",
        "Sunt acțiuni motrice umane însușite pe parcursul vieții individuale (ontogeneză), prin exersare conștientă și sistematică.",
        "Se formează/însușesc atât în practica vieții (mai ales unele din deprinderile de bază și utilitar-aplicative: mers, alergare, transport de obiecte/ \"greutăți\", săritură etc.), dar și în procese instructiv-educative special organizate, de tip educație fizică sau antrenament sportiv (mai ales deprinderile specifice sporturilor: pase, dribling, rostogoliri, aruncări la poartă sau la coș, șuturi la poartă, lovituri de atac la volei etc.)."
      ],
      "flashcards": [
        {
          "q": "<w:tblPr><w:tblStyle w:val=\"TableGrid\"/><w:tblW w:type=\"auto\" w:w=\"0\"/><w:tblLook w:firstColumn=\"1\" w:firstRow=\"1\" w:lastColumn=\"0\" w:lastRow=\"0\" w:noHBand=\"0\" w:noVBand=\"1\" w:val=\"04A0\"/></w:tblPr><w:tblGrid><w:gridCol w:w=\"4968\"/><w:gridCol w:w=\"4968\"/></w:tblGrid><w:tr><w:tc><w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/><w:shd w:val=\"clear\" w:color=\"auto\" w:fill=\"DBEAFE\"/></w:tcPr><w:p><w:r><w:rPr><w:b/><w:sz w:val=\"19\"/></w:rPr><w:t>Față (Concept / Întrebare)",
          "a": "<w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/><w:shd w:val=\"clear\" w:color=\"auto\" w:fill=\"DBEAFE\"/></w:tcPr><w:p><w:r><w:rPr><w:b/><w:sz w:val=\"19\"/></w:rPr><w:t>Verso (Răspuns)"
        },
        {
          "q": "<w:tc><w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Deprinderile specifice sporturilor",
          "a": "<w:tcPr><w:tcW w:type=\"dxa\" w:w=\"4968\"/></w:tcPr><w:p><w:r><w:rPr><w:sz w:val=\"19\"/></w:rPr><w:t>Pase, dribling, rostogoliri, aruncări, șuturi, lovituri de atac la volei."
        }
      ],
      "quiz": [
        "1. Deprinderile specifice sporturilor se formează mai ales în: a) educație fizică / antrenament sportiv; b) somn; c) plimbări ocazionale; d) lectură — Răspuns: a. Explicație: Procese instructiv-educative organizate.",
        "2. Exemplu de deprindere la volei: a) lovitura de atac; b) aruncarea la coș; c) driblingul; d) șutul la poartă — Răspuns: a. Explicație: Menționat în text.",
        "3. Însușirea lor presupune: a) exersare conștientă și sistematică; b) noroc; c) lipsa repetării; d) imobilitate — Răspuns: a. Explicație: În ontogeneză."
      ],
      "cloze": [
        "1. Lovitura de atac la ______ este exemplificată ca deprindere specifică. [volei] — Explicație: Menționată în text."
      ]
    }
  ]
};
