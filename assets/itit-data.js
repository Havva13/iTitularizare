// Date și configurație integrală iTitularizare (fără tăieri)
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

const FREE_SLUGS = new Set(["concepte-legaturi","notiuni-fundamentale","calitati-motrice","calitati-motrice-general","lectia-efs","atletism-lungime","sablon-lectie","mre"]);

const SIM_TESTS = [{"id": "test-01", "area": "TEFS", "title": "Simulare 01 — Domeniu și subsisteme (TEFS)", "prompt": "Definiți educația fizică, sportul, antrenamentul sportiv și cultura fizică; delimitați actul, acțiunea și activitatea motrică.", "barem": ["Definirea corectă a fiecărui subsistem", "Delimitarea act / acțiune / activitate motrică", "Exemple relevante pentru EFS"]}, {"id": "test-02", "area": "TEFS", "title": "Simulare 02 — Psihomotricitatea (TEFS)", "prompt": "Prezentați componentele psihomotricității și rolul lor în formarea deprinderilor motrice la elevi.", "barem": ["Schema corporală, lateralitate, coordonare", "Organizare și orientare spațio-temporală", "Aplicații în lecția de EFS"]}, {"id": "test-03", "area": "TEFS", "title": "Simulare 03 — Dezvoltarea fizică (TEFS)", "prompt": "Explicați obiectivele dezvoltării fizice armonioase și indicii somatometrici/fiziologici utilizați la școală.", "barem": ["Obiective morfologice și funcționale", "Indici de evaluare și interpretare", "Adaptarea pe niveluri de vârstă"]}, {"id": "test-04", "area": "TEFS", "title": "Simulare 04 — Capacitatea motrică (TEFS)", "prompt": "Analizați structura capacității motrice (generală vs. specifică) și relația cu aptitudinile și performanța.", "barem": ["Structura capacității motrice", "Relația aptitudini — deprinderi — performanță", "Exemple de transfer"]}, {"id": "test-05", "area": "TEFS", "title": "Simulare 05 — Competiția sportivă (TEFS)", "prompt": "Caracterizați competiția sportivă ca subsistem și rolul ei educativ în mediul școlar.", "barem": ["Funcții educative și formative", "Riscuri ale suprasolicitării", "Principii de organizare"]}, {"id": "test-06", "area": "TEFS", "title": "Simulare 06 — Exercițiul fizic (TEFS)", "prompt": "Distingeți conținutul de forma exercițiului fizic și prezentați criteriile de sistematizare.", "barem": ["Conținut (mișcări, efort, relații)", "Formă (durată, intensitate, tempo, poziții)", "Sistematizare metodică"]}, {"id": "test-07", "area": "TEFS", "title": "Simulare 07 — Deprinderi și priceperi motrice (TEFS)", "prompt": "Explicați mecanismele formării deprinderilor motrice și diferența față de priceperile motrice.", "barem": ["Etapele formării deprinderilor", "Transfer și interferență", "Rolul automatizării"]}, {"id": "test-08", "area": "TEFS", "title": "Simulare 08 — Viteza și coordonarea (TEFS)", "prompt": "Prezentați formele de manifestare a vitezei și îndemânării/coordonării și reperele de dezvoltare.", "barem": ["Forme de manifestare (reacție, execuție, repetiție)", "Coordonare spațio-temporală și ritmică", "Dozare și pauze de refacere"]}, {"id": "test-09", "area": "TEFS", "title": "Simulare 09 — Forța, rezistența și mobilitatea (TEFS)", "prompt": "Detaliați regimurile de lucru pentru forță, rezistență și mobilitate și precauțiile la elevi.", "barem": ["Regimuri de efort și sisteme energetice", "Dozare pe cicluri curriculare", "Prevenirea accidentărilor"]}, {"id": "test-10", "area": "TEFS", "title": "Simulare 10 — Efortul fizic și adaptarea (TEFS)", "prompt": "Analizați parametrii efortului fizic, mecanismele de adaptare și dinamica efortului în lecție.", "barem": ["Volum, intensitate, complexitate, densitate, pauze", "Compensare și supracompensare", "Curba efortului în lecție"]}, {"id": "test-11", "area": "Didactică & Metodică", "title": "Simulare 11 — Programe școlare și CDȘ (Didactică)", "prompt": "Prezentați structura programei școlare de EFS și modalitățile de valorificare a CDȘ.", "barem": ["Competențe generale/specifice, conținuturi", "Opționale / CDȘ adaptate bazei materiale", "Corelare cu evaluarea"]}, {"id": "test-12", "area": "Didactică & Metodică", "title": "Simulare 12 — Planificarea calendaristică (Didactică)", "prompt": "Elaborați principiile întocmirii planificării calendaristice și legătura cu unitățile de învățare.", "barem": ["Eșalonare pe intervale de învățare", "Repartizarea orelor pe domenii", "Flexibilitate și actualizare"]}, {"id": "test-13", "area": "Didactică & Metodică", "title": "Simulare 13 — Unitatea de învățare (Didactică)", "prompt": "Definiți unitatea de învățare și prezentați elementele componente ale unui proiect de unitate.", "barem": ["Caracter unitar și tematic", "Resurse materiale și temporale", "Instrumente de evaluare"]}, {"id": "test-14", "area": "Didactică & Metodică", "title": "Simulare 14 — Proiectul de lecție (Didactică)", "prompt": "Structurați un proiect didactic pentru o lecție de EFS, precizând obiectivele operaționale și verigile.", "barem": ["Obiective / competențe vizate", "Verigi, formații, dozare", "Măsuri de securitate"]}, {"id": "test-15", "area": "Didactică & Metodică", "title": "Simulare 15 — Verigile lecției de EFS (Didactică)", "prompt": "Descrieți succesiunea verigilor lecției de EFS și rolul fiecăreia în atingerea scopului.", "barem": ["Organizare, pregătire organism, influențare", "Învățare/consolidare, revenire, aprecieri", "Tranziții eficiente"]}, {"id": "test-16", "area": "Didactică & Metodică", "title": "Simulare 16 — Tipuri și clasificarea lecțiilor (Didactică)", "prompt": "Clasificați lecțiile de EFS după scopul didactic și modul de organizare; dați exemple concrete.", "barem": ["Lecții de transmitere, consolidare, verificare, mixte", "Specificul lecției de antrenament/bilanț", "Adecvarea la programa școlară"]}, {"id": "test-17", "area": "Didactică & Metodică", "title": "Simulare 17 — Densitatea lecției (Didactică)", "prompt": "Definiți densitatea motrică și pedagogică; analizați cauzele densității slabe și soluțiile de remediere.", "barem": ["Formule și interpretare", "Cauze organizatorice și metodice", "Optimizarea formațiilor de lucru"]}, {"id": "test-18", "area": "Didactică & Metodică", "title": "Simulare 18 — Etapele învățării motrice (Didactică)", "prompt": "Prezentați cele trei etape ale învățării motrice și sarcinile cadrului didactic în fiecare etapă.", "barem": ["Inițiere/orientare, aprofundare, perfecționare", "Greșeli tipice pe etape", "Feedback adecvat"]}, {"id": "test-19", "area": "Didactică & Metodică", "title": "Simulare 19 — Principii și metode didactice (Didactică)", "prompt": "Analizați metodele verbale, intuitive și practice în predarea EFS și criteriile de selecție.", "barem": ["Explicație, demonstrație, exersare", "Lucru în grupe/circuite/parcurs", "Adaptare la vârsta elevilor"]}, {"id": "test-20", "area": "Didactică & Metodică", "title": "Simulare 20 — Evaluarea în EFS (Didactică)", "prompt": "Prezentați metodele și instrumentele de evaluare, criteriile și descriptorii/baremele adaptate clasei.", "barem": ["Evaluare inițială, continuă, sumativă", "Probe motrice și criterii de progres", "Obiectivitate și feedback"]}, {"id": "test-21", "area": "Metodica Ramuri", "title": "Simulare 21 — Atletism: Săritura în lungime (1 ½ pași)", "prompt": "Elaborați succesiunea metodică la săritura în lungime cu elan (1 ½ pași), etalonarea și corecția greșelilor.", "barem": ["Aterizare → bătaie → zbor → elan → cuplare", "Etalonare 20–30 m și zbor 30–40 cm", "Corecții la frânare și aterizare"]}, {"id": "test-22", "area": "Metodica Ramuri", "title": "Simulare 22 — Atletism: Alergarea de viteză", "prompt": "Prezentați metodica învățării startului de pe blocstart și a alergării lansate pe distanțe scurte.", "barem": ["Poziții la comandă și reacție", "Frecvență și amplitudine", "Greșeli și exerciții corective"]}, {"id": "test-23", "area": "Metodica Ramuri", "title": "Simulare 23 — Atletism: Alergarea de rezistență", "prompt": "Structurați progresia metodică pentru alergarea de durată și reglarea ritmului respirator.", "barem": ["Dozare progresivă și pacing", "Respirație și postură", "Prevenirea suprasolicitării"]}, {"id": "test-24", "area": "Metodica Ramuri", "title": "Simulare 24 — Atletism: Aruncarea mingii de oină", "prompt": "Detaliați etapele de învățare la aruncarea mingii de oină cu elan și măsurile de securitate.", "barem": ["Priza, zvârlirea, blocajul", "Coordonare segmentară", "Organizarea spațiului de aruncare"]}, {"id": "test-25", "area": "Metodica Ramuri", "title": "Simulare 25 — Gimnastică: Acrobatică de bază", "prompt": "Prezentați structura metodică pentru rostogolirea înainte/înapoi, pod și stând pe mâini cu asigurare.", "barem": ["Poziții de ajutor și priză", "Exerciții pregătitoare", "Corectarea devierilor"]}, {"id": "test-26", "area": "Metodica Ramuri", "title": "Simulare 26 — Gimnastică: Sărituri la aparate", "prompt": "Elaborați metodica săriturilor la ladă/capră (apropiat, depărtat), incluzând trambulina și aterizarea.", "barem": ["Elan, bătaie pe trambulină, respingere", "Asigurare și sprijin", "Amortizare și ținută"]}, {"id": "test-27", "area": "Metodica Ramuri", "title": "Simulare 27 — Gimnastică: Ritmică și dans", "prompt": "Structurați un complex de exerciții libere / dans tematic pe muzică pentru ciclul gimnazial.", "barem": ["Ritmicitate, tempo, expresivitate", "Structuri de mișcare", "Adaptare la colectiv"]}, {"id": "test-28", "area": "Metodica Ramuri", "title": "Simulare 28 — Handbal: Elemente tehnico-tactice", "prompt": "Prezentați metodica pasei, prinderii și aruncării la poartă din alergare, plus tranziția atac-apărare.", "barem": ["Tehnică individuală și în perechi", "Circuite și joc condiționat", "Reguli adaptate școlii"]}, {"id": "test-29", "area": "Metodica Ramuri", "title": "Simulare 29 — Baschet: Dribling și aruncare", "prompt": "Detaliați învățarea driblingului cu schimbare de direcție, pivotării și aruncării la coș din oprire/deplasare.", "barem": ["Controlul mingii și protecția ei", "Mecanică de aruncare", "Sisteme de exerciții"]}, {"id": "test-30", "area": "Metodica Ramuri", "title": "Simulare 30 — Volei / Fotbal: Structuri de joc", "prompt": "Elaborați un sistem de exerciții pentru preluare/pasă și acțiuni tactice de grup, cu trecere spre jocul școală.", "barem": ["Execuții de bază și precizie", "Cooperare și spațiere", "Arbitraj și disciplină de joc"]}];
const CUPRINS = [
      {"slug": "concepte-legaturi", "num": "0", "title": "Concepte & legături", "group": "Start", "status": "ready", "tier": "free"},
      {"slug": "notiuni-fundamentale", "num": "1", "title": "Noțiuni fundamentale în EFS", "group": "TEFS", "status": "ready", "tier": "free"},
      {"slug": "ideal-functii-obiective", "num": "2–4", "title": "Ideal, funcții, concepții și obiective", "group": "TEFS", "status": "draft", "tier": "vip"},
      {"slug": "subsisteme-organizare", "num": "5–6", "title": "Subsisteme și forme de organizare", "group": "TEFS", "status": "draft", "tier": "vip"},
      {"slug": "varste-invatare", "num": "7–8", "title": "Vârstele școlare și învățarea motrică", "group": "TEFS", "status": "draft", "tier": "vip"},
      {"slug": "deprinderi-priceperi", "num": "9–10", "title": "Cunoștințe, deprinderi și priceperi", "group": "TEFS", "status": "draft", "tier": "vip"},
      {"slug": "calitati-motrice", "num": "11", "title": "Calități motrice", "group": "TEFS", "status": "ready", "tier": "free", "pages": [
        {"slug": "calitati-motrice-general", "num": "11.0", "title": "Generalități", "status": "ready", "tier": "free"},
        {"slug": "cm-viteza", "num": "11.1", "title": "Viteza", "status": "ready", "tier": "vip"},
        {"slug": "cm-indemanarea", "num": "11.2", "title": "Îndemânarea", "status": "ready", "tier": "vip"},
        {"slug": "cm-rezistenta", "num": "11.3", "title": "Rezistența", "status": "ready", "tier": "vip"},
        {"slug": "cm-forta", "num": "11.4", "title": "Forța", "status": "ready", "tier": "vip"},
        {"slug": "cm-supletea", "num": "11.5", "title": "Suplețea", "status": "ready", "tier": "vip"},
        {"slug": "cm-jocuri-miscare", "num": "11.6", "title": "Jocuri de mișcare", "status": "ready", "tier": "vip"}
      ]},
      {"slug": "mijloace-efort", "num": "12–13", "title": "Exercițiul fizic, mijloace și efort", "group": "TEFS", "status": "draft", "tier": "vip"},
      {"slug": "profesor-lectie", "num": "14–15", "title": "Profesorul și lecția de EFS", "group": "Didactică", "status": "draft", "tier": "vip"},
      {"slug": "lectia-efs", "num": "15+", "title": "Lecția de educație fizică (pagină dedicată)", "group": "Didactică", "status": "ready", "tier": "free"},
      {"slug": "organizare-principii-metode", "num": "16–17", "title": "Organizare, principii și metode", "group": "Didactică", "status": "draft", "tier": "vip"},
      {"slug": "proiectare-evidenta-evaluare", "num": "18–20", "title": "Proiectare, evidență și evaluare", "group": "Didactică", "status": "draft", "tier": "vip"},
      {"slug": "curriculum-cds", "num": "21–24", "title": "Curriculum național și CDS", "group": "Didactică", "status": "draft", "tier": "vip"},
      {"slug": "metodica-ramuri-2012", "num": "25–34", "title": "Metodica ramurilor și gimnastică/atletism", "group": "Ramuri", "status": "draft", "tier": "vip"},
      {"slug": "atletism-lungime", "num": "34+", "title": "Atletism — Lungime (1 ½ pași)", "group": "Ramuri", "status": "ready", "tier": "free"},
      {"slug": "sablon-lectie", "num": "S", "title": "Șablon lecție", "group": "Instrumente", "status": "ready", "tier": "free"},
      {"slug": "simulari-4h", "num": "30", "title": "Simulări 4h (30)", "group": "Instrumente", "status": "ready", "tier": "vip"},
      {"slug": "variante-rezolvare", "num": "VR", "title": "Variante de rezolvare (4h)", "group": "Instrumente", "status": "ready", "tier": "vip"},
      {"slug": "mre", "num": "MRE", "title": "MRE (Metodica ramurilor / evaluare)", "group": "Instrumente", "status": "ready", "tier": "free"}
    ];
const CHAPTERS_MAP = {
      "notiuni-fundamentale": {"slug": "notiuni-fundamentale", "title": "Noțiuni fundamentale în Teoria Educației Fizice și Sportului", "sub": "Pilonul 1 • TEFS — Text integral din imagini + Flashcarduri + Cuvinte lipsă + Grilă + Ordine clasificări + Greșeli + Barem", "theorySections": [{"heading": "Introducere & Motricitatea", "paragraphs": ["Un element important al oricarui demers stiintific il reprezinta definirea clara a conceptelor si termenilor utilizati, prin reunirea sintetica a principalelor puncte de vedere din literatura de specialitate.", "Motricitatea. Conceptul de motricitate este definit ca exprimand o insusire a fiintei umane innascuta si dobandita de a reactiona cu ajutorul aparatului locomotor la stimuli externi si interni, sub forma unei miscari. Este vorba de actele motrice realizate prin contractia muschilor scheletici. Motricitatea reprezinta ansamblul de procese si mecanisme prin care corpul uman sau segmentele sale se deplaseaza, detasandu-se de un reper, prin contractii musculare fazice sau dinamice ori isi mentin o anumita postura prin contractii tonice."]}, {"heading": "Structura motricității (actul, acțiunea, activitatea motrică)", "paragraphs": ["Actul motric. Este definit ca fiind elementul de baza al oricarei miscari, efectuat in scopul adaptarii imediate sau al construirii de actiuni motrice. Acesta se prezinta de regula ca act reflex, instinctual (miscarea de impingere a mingii in sol, in cazul driblingului, sau retragerea brusca a unui segment la atingerea unei suprafete fierbinti).", "Actiunea motrica. Desemneaza un sistem de acte motrice prin care se atinge un scop imediat, unic sau integrat intr-o activitate motrica (mersul, alergarea, driblingul, contraatacul, toate procedeele tehnice). Actiunea motrica are caracteristici de constanta (posibilitatea de a realiza o anumita sarcina motrica in repetate randuri, de exemplu, scrisul) sau de unicitate (miscarea nu se repeta niciodata identic, ci exista mici variatii ale ei, la fiecare repetare).", "Activitatea motrica. Reprezinta ansamblul de actiuni motrice, articulate sistemic, pe baza unor idei, reguli, forme organizatorice, avand drept rezultanta atingerea unui scop. Activitatea motrica este unitara, constienta, bazata pe anticipare si sustinuta de o motivatie consistenta. Ea este un fenomen complex, de mare amplitudine care in cele mai dese situatii poarta „marca” personalitatii individului."]}, {"heading": "Capacitatea motrică", "paragraphs": ["Capacitatea motrica. In perspectiva in care motricitatea reprezinta o caracteristica comuna tuturor, precizam ca ceea ce deosebeste indivizii intre ei este nivelul la care aceasta functie se realizeaza, masura in care ea face individul adaptat si adaptabil la situatiile complexe si variate ale mediului. Acest nivel este reprezentat de capacitatea motrica.", "Capacitatea motrica reprezinta ansamblul posibilitatilor motrice naturale si dobandite prin care se pot realiza eforturi variate ca structura si dozare (Terminologia educatiei fizice si sportului, 1978).", "Capacitatea motrica reprezinta un complex de manifestari preponderent motrice (priceperi si deprinderi), conditionat de nivelul de dezvoltare a calitatilor motrice, indicii morfo-functionali, procesele psihice (cognitive, afective, motivationale) si procesele biochimice metabolice, toate insumate, corelate si reciproc conditionate, avand ca rezultat efectuarea eficienta a actiunilor si actelor solicitate de conditiile specifice in care se practica activitatile motrice (A. Dragnea, 1984)."], "bullets": ["Componente stabile: aptitudini, calitati motrice, deprinderi motrice, structuri operationale, cunostinte, experienta.", "Componente de stare: motivatie, stari emotionale, care pot favoriza, reduce sau bloca exprimarea capacitatii motrice."]}, {"heading": "Psihomotricitatea, lateralitatea, schema corporală, ideomotricitatea și inteligența motrică", "paragraphs": ["Psihomotricitatea. Termenul de psihomotricitate desemneaza ansamblul comportamentelor motrice, considerate in functie de legatura lor cu psihismul (Dictionar de psihologie, Larousse, 1991).", "R. Lafon (1963) defineste psihomotricitatea ca rezultatul integrarii functiilor motrice si psihice, sub efectul maturizarii sistemului nervos, ce vizeaza raportul subiectului cu propriul corp.", "Componentele functiei psihomotrice. V. Horghidan (1998) identifica urmatoarele elemente ale psihomotricitatii: schema corporala; lateralitatea; ideomotricitatea; inteligenta motrica.", "Conceptul de lateralitate. Lafon considera lateralitatea ca fiind inegalitatea functionala a partii (jumatatii) drepte sau stangi a corpului. U. Schiopu (1997) defineste lateralitatea ca fiind predominanta functionala a unei parti a corpului asupra alteia, rezultand din utilizarea diferentiata a acesteia. Datele prezentate in literatura de specialitate mentioneaza ca 90% din oameni sunt mai indemanatici cu dreapta decat cu stanga, iar specializarea emisferei stangi pentru functiile verbale se observa intr-o proportie de acelasi ordin de marime.", "Conceptul de schema corporala. Pentru desemnarea conceptului de schema corporala in literatura de specialitate s-au folosit o serie de termeni sinonimi, cum ar fi: imaginea corpului, reprezentarea corpului propriu, schema posturala, imaginea de sine insusi, si au fost emise o serie de definitii. A. Porot (1960) considera schema corporala ca fiind imaginea pe care o are fiecare despre corpul sau, imagine totala sau partiala, perceputa in stare statica sau dinamica sau in raporturile partilor corpului intre ele si, mai ales, in raporturile acestuia cu spatiul si mediul inconjurator.", "U. Schiopu (1997) o defineste drept reprezentarea pe care o are fiecare individ asupra propriului sau corp si care serveste ca reper spatial in miscarile cele mai simple si in imaginea de sine.", "H. Wallon (1975) o considera un element de baza in formarea personalitatii copilului. Schema corporala in conceptia acestui autor este reprezentarea mai mult sau mai putin globala, mai mult sau mai putin stiintifica si diferentiata pe care copilul o are despre propriul sau corp.", "Conceptul de ideomotricitate. Reprezentarile ideomotorii sunt un anumit tip de reprezentari ale miscarilor pentru care exista experienta motrica anterioara, rezultate din si prin experienta de miscare a propriului corp si a segmentelor sale. Principalele caracteristici ale reprezentarilor ideomotorii sunt: se imbunatatesc si se precizeaza pe baza miscarilor, sursa lor fiind reprezentata de miscarile corpului si ale segmentelor lui; in momentul activarii lor sunt insotite de acte ideomotorii (acestea reprezinta micro-acte declansate spontan, in momentul activarii reprezentarii date). Teoria ideomotricitatii reprezinta baza intelegerii rolului miscarilor in perfectionarea imaginii mentale si a rolului imaginii mentale in programarea, desfasurarea si controlul realizarii actelor motrice. Prin comanda verbala (datorita functiei simbolice a cuvantului), sunt declansate imagini-reprezentari ideomotorii care antreneaza la randul lor, acte ideomotorii.", "Conceptul de inteligenta motrica. Inteligenta motrica exprima rezultatul interdependentei intre motricitate si rationament. V. Horghidan (2000) descrie principalele atribute ale inteligentei motrice: intuitie si operativitate in alegerea programului motor adecvat situatiei; rapiditatea compararii alternativelor; capacitatea de a prelucra in timp scurt o cantitate mare de informatii senzoriale; capacitatea de intelegere a sarcinii motrice; usurinta transferului; creativitatea motrica; capacitatea de anticipare."]}, {"heading": "Performanța, competiția, educația fizică și sportul", "paragraphs": ["Performanta motrica. Performanta motrica desemneaza rezultatul efectuarii unui anumit act motric (actiuni motrice) ce poate fi evaluat dupa anumite criterii, norme stabilite.", "Capacitatea de performanta. Se defineste ca rezultat al interactiunii operationale a unor sisteme bio-psiho-educogene concretizata in valori recunoscute si clasificate pe baza unor criterii elaborate social-istoric.", "Performanta sportiva. Este un rezultat valoros, individual sau colectiv, obtinut intr-o competitie sportiva si exprimata in cifre absolute, dupa sistemul locurilor oficiale sau prin locul ocupat in clasament.", "Competitia (in sens larg) reprezinta o activitate si o sinteza a diferitelor forme de organizare specifice unei activitati, care scoate in evidenta, pe baza unor reguli, rezultatele obtinute si ierarhizarea acestora (Enciclopedia educatiei fizice si sportului, 2004).", "Competitia sportiva este o forma de organizare a intrecerii intre sportivii de diferite categorii, ce are ca obiectiv principal compararea performantelor (rezultatelor) conform unor reguli precise si unor normative stabilite anterior.", "Educatia fizica este o componenta a educatiei globale. Prin continutul si sarcinile sale specifice, prin influentele sale sistemice asupra individului, atat in plan motric, cat si fizic, intelectual, afectiv, estetic, etc., ea se constituie intr-o cale spre educatia generala.", "Conceptul de educatie fizica reprezinta o abstractizare si o generalizare a experientei acumulate in acest domeniu, incepand din cele mai vechi timpuri si pana in zilele noastre (Terminologia educatiei fizice si sportului, 1974).", "Conceptia despre educatia fizica reprezinta valorificarea conceptului de educatie fizica, prin aplicarea lui la conditiile concrete ale anumitor societati. In Romania, expresia acestei conceptii se materializeaza in „Legea educatiei fizice si sportului”.", "Conform acestui document, educatia fizica si sportul sunt activitati de interes national, sprijinite de stat. Prin educatie fizica si sport se intelege toate formele de activitate fizica menite, printr-o participare organizata sau independenta, sa exprime sau sa amelioreze conditia fizica si confortul spiritual, sa stabileasca relatii sociale civilizate si sa conduca la obtinerea de rezultate in competitii de orice nivel.", "Practicarea educatiei fizice si sportului este un drept al persoanei, fara nici o discriminare, garantat de stat, iar autoritatile administrative, institutiile de invatamant si institutiile sportive au obligatia de a sprijini educatia fizica, sportul pentru toti si sportul de performanta si de a asigura conditiile de practicare a acestora (Legea Educatiei Fizice si Sportului, 2000).", "In viziunea lui Kretchmar (1994) valorile create si promovate de educatia fizica sunt reprezentate de: cunoastere, fitness, deprinderi motrice si satisfactie (placere): educatia fizica contribuie la transmiterea unor cunostinte (informatii) despre organismul uman, exercitiul fizic, igiena efortului, biomecanica miscarii, regulamentele ramurilor sportive, etc.; fitness-ul (aptitudinile sau calitatile motrice) reprezinta un vector important al influentei educatiei fizice; deprinderile motrice, achizitionate in numar cat mai mare, determina cresterea posibilitatilor de miscare; educatia fizica presupune un continut emotional important, generand satisfactii si bucurii.", "Educatia fizica este „un proces deliberat construit si dirijat, in vederea perfectionarii dezvoltarii fizice, a capacitatii motrice, in concordanta cu particularitatile de varsta, de sex, cu cerintele de integrare sociala a tinerilor, cu solicitarile fizice ale profesiilor si cu mentinerea conditiei fizice” (I. Siclovann, 1979).", "Educatia fizica este „o activitate care valorifica sistematic ansamblul formelor de practicare a exercitiului fizic, in scopul maririi in principal a potentialului biologic al omului, in concordanta cu cerintele sociale” (Terminologia educatiei fizice si sportului, 1974).", "Perspectivele lui A. Dragnea asupra educatiei fizice: 1. a teoriei actiunii (activitate motrica-biologica); 2. a didacticii (proces instructiv-educativ); 3. a teoriei sistemelor (sistem de concepte si actiuni); 4. a managementului educatiei (forma de organizare); 5. a sociologiei (factor de integrare socio-culturala).", "Sportul presupune competitie (intrecere, lupta, forma de organizare) si competenta (capacitate dobandita pentru intretinere, lupta, participare). Pentru G. Proteau, sportul este un joc care constrange individul la o tripla lupta: contra lui insusi, contra altor indivizi si contra naturii. In viziunea lui Magnane sportul reprezinta o activitate de loisir a carei dominanta este efortul fizic practicat in maniera competitionala. Se diferentiaza trei moduri fundamentale de conduita motrica sportiva: 1. rezultat demonstrabil, obiectiv (timp, distanta, incarcatura); 2. optimizarea calitativa si gradata a miscarii (gimnastica, patinaj, dans); 3. avantaj asupra unui adversar direct prin comparatie directa (lupte, jocuri sportive). M. Epuran (1990) afirma ca sportul este competitie, intrecere cu spatiul, timpul, gravitatia, natura, altii si sine (Carta Europeana a Sporturilor)."]}], "flashcards": [{"q": "Ce este motricitatea?", "a": "Însușire a ființei umane înnăscută și dobândită de a reacționa cu ajutorul aparatului locomotor la stimuli externi și interni sub forma unei mișcări (contracții fazice/dinamice sau tonice)."}, {"q": "Ce este actul motric?", "a": "Elementul de bază al oricărei mișcări, de regulă reflex/instinctual (ex. împingerea mingii în dribling, retragerea la suprafețe fierbinți)."}, {"q": "Ce caracteristici are acțiunea motrică?", "a": "Constanța (repetarea sarcinii) și unicitatea (mici variații la fiecare repetare)."}, {"q": "Ce este activitatea motrică?", "a": "Ansamblul de acțiuni motrice articulate sistemic, unitar, conștient, bazat pe anticipare și susținut motivațional, purtând „marca” personalității."}, {"q": "Care sunt componentele stabile vs. de stare ale capacității motrice?", "a": "Stabile: aptitudini, calități motrice, deprinderi motrice, structuri operaționale, cunoștințe, experiență. De stare: motivație, stări emoționale."}, {"q": "Ce definește A. Dragnea (1984) la capacitatea motrică?", "a": "Complex de manifestări preponderent motrice condiționat de calități motrice, indici morfo-funcționali, procese psihice și biochimice metabolice."}, {"q": "Care sunt cele 4 elemente ale psihomotricității la V. Horghidan (1998)?", "a": "Schema corporală, lateralitatea, ideomotricitatea și inteligența motrică."}, {"q": "Ce procent de oameni sunt mai îndemânatici cu dreapta conform textului?", "a": "Aproximativ 90% (corelat cu specializarea emisferei stângi pentru funcțiile verbale)."}, {"q": "Ce sunt actele ideomotorii?", "a": "Micro-acte declanșate spontan în momentul activării reprezentărilor ideomotorii."}, {"q": "Care sunt cele 5 perspective ale educației fizice la A. Dragnea?", "a": "1. Teoria acțiunii; 2. Didactica; 3. Teoria sistemelor; 4. Managementul educației; 5. Sociologia."}, {"q": "Care sunt cele 3 moduri fundamentale de conduită motrică sportivă?", "a": "1. Rezultat obiectiv măsurabil; 2. Optimizarea calitativă a mișcării; 3. Avantaj prin comparație directă cu adversarul."}], "cloze": {"segments": ["Motricitatea este o însușire ", {"answer": "înnăscută și dobândită", "hint": "origine"}, " a ființei umane. Actul motric este elementul de ", {"answer": "bază", "hint": "unitate"}, ", iar acțiunea motrică are caracteristici de constanță și ", {"answer": "unicitate", "hint": "variații"}, ". Capacitatea motrică are componente stabile și componente de ", {"answer": "stare", "hint": "motivație/emoții"}, ". V. Horghidan (1998) indică schema corporală, lateralitatea, ", {"answer": "ideomotricitatea", "hint": "reprezentări"}, " și inteligența motrică. Conform A. Dragnea, perspectivele educației fizice sunt: teoria acțiunii, didacticii, ", {"answer": "teoriei sistemelor", "hint": "concepte/acțiuni"}, ", managementului educației și sociologiei."]}, "quiz": [{"q": "1. Care autor definește capacitatea motrică (1984) ca un complex de manifestări condiționat de indici morfo-funcționali, procese psihice și biochimice metabolice?", "opts": ["I. Sîclovan", "A. Dragnea", "H. Wallon", "G. Proteau"], "ans": 1}, {"q": "2. Ce reprezintă micro-actele declanșate spontan în momentul activării reprezentării ideomotorii?", "opts": ["Acte ideomotorii", "Competiții sportive", "Norme somatometrice", "Calități specifice"], "ans": 0}, {"q": "3. Care perspectivă la A. Dragnea privește educația fizică ca „forma de organizare”?", "opts": ["Sociologia", "Didactica", "Managementul educației", "Teoria acțiunii"], "ans": 2}, {"q": "4. Care este al doilea mod fundamental de conduită motrică sportivă?", "opts": ["Rezultat obiectiv măsurabil", "Optimizarea calitativă și gradată a mișcării", "Avantaj asupra adversarului direct", "Niciunul"], "ans": 1}, {"q": "5. Care este definiția educației fizice dată de I. Sîclovan (1979)?", "opts": ["Proces deliberat construit și dirijat", "Activitate de loisir exclusiv", "Sistem de arbitraj", "Formă de reabilitare"], "ans": 0}], "cards": [{"id": "1", "title": "1. Teoria acțiunii (A. Dragnea)", "focus": "Activitate motrică-biologică"}, {"id": "2", "title": "2. Didactica (A. Dragnea)", "focus": "Proces instructiv-educativ"}, {"id": "3", "title": "3. Teoria sistemelor (A. Dragnea)", "focus": "Sistem de concepte și acțiuni"}, {"id": "4", "title": "4. Managementul educației (A. Dragnea)", "focus": "Formă de organizare"}, {"id": "5", "title": "5. Sociologia (A. Dragnea)", "focus": "Factor de integrare socio-culturală"}], "errors": [{"err": "Prescurtarea sau omiterea autorilor (Lafon, Horghidan, Dragnea, Sîclovan, Epuran)", "fix": "Păstrează autorii și anii menționați în notițe."}, {"err": "Confundarea constanței cu unicitatea la acțiunea motrică", "fix": "Constanța = repetarea sarcinii; unicitatea = mici variații la fiecare execuție."}, {"err": "Amestecarea perspectivelor lui A. Dragnea", "fix": "Respectă ordinea celor 5 perspective: acțiune, didactică, sisteme, management, sociologie."}], "barem": ["Motricitate & structură (act, acțiune, activitate)", "Capacitatea motrică (Terminologia 1978, Dragnea 1984, componente stabile/de stare)", "Psihomotricitate (Lafon, Horghidan, lateralitate, schemă corporală, ideomotricitate, inteligență motrică)", "Performanță & competiție", "Educația fizică (Lege, Kretchmar, Sîclovan, Dragnea) & Sportul (3 moduri, Epuran)"]},
      "calitati-motrice": {
        slug: "calitati-motrice",
        title: "Calități motrice (acces gratuit)",
        sub: "Pilonul 1 • TEFS — Pagină gratuită: alege Generalități, Viteza, Îndemânarea, Rezistența, Forța, Suplețea sau Jocuri de mișcare.",
        theorySections: [
          {
            heading: "1. Definiție și încadrare în TEFS",
            paragraphs: [
              "Calitățile motrice reprezintă însușiri ale organismului uman, structurate pe baza interacțiunii dintre factorii genetici (înnăscuți) și cei dobândiți prin exersare sistematică, conștientă și dirijată.",
              "În literatura de specialitate din domeniul Educației Fizice și Sportului, calitățile motrice sunt împărțite în calități motrice de bază (viteza, îndemânarea, rezistența, forța, suplețea) și calități motrice specifice unor ramuri și probe sportive."
            ],
            bullets: [
              "Calități motrice de bază: viteza, îndemânarea, rezistența, forța și suplețea — stau la baza oricărei activități corporale.",
              "Calități motrice specifice: forme particularizate cerute de regulamentul, biomecanica și profilul energetic al fiecărei discipline."
            ]
          },
          {
            heading: "2. Relația cu deprinderile motrice și efortul",
            paragraphs: [
              "Acțiunile motrice se efectuează în principal cu prezența calităților motrice de bază și pe seama formelor lor de manifestare. Dezvoltarea lor se realizează corelat cu etapele învățării motrice, vârsta biologică și parametrii efortului (volum, intensitate, complexitate, densitate, pauze)."
            ]
          }
        ],
        flashcards: [
          { q: "Care sunt cele 5 calități motrice de bază?", a: "Viteza, îndemânarea, rezistența, forța și suplețea." }
        ],
        cloze: { segments: ["Calitățile motrice de bază sunt ", { answer: "5", hint: "număr" }, " la număr."] },
        quiz: [
          { q: "1. Care dintre acestea este calitate motrică de bază?", opts: ["Viteza", "Arbitrajul", "Cronometrarea", "Regulamentul"], ans: 0 }
        ],
        cards: [
          { id: "1", title: "Generalități", focus: "11.0" },
          { id: "2", title: "Viteza", focus: "11.1" },
          { id: "3", title: "Îndemânarea", focus: "11.2" },
          { id: "4", title: "Rezistența", focus: "11.3" }
        ],
        errors: [],
        barem: ["Clasificare generală", "Forme de manifestare", "Aplicații în lecția de EFS"]
      },
      "calitati-motrice-general": {
        slug: "calitati-motrice-general",
        title: "Calități motrice — Generalități (Teorie completă)",
        sub: "Pilonul 1 • TEFS — Clasificare, delimitări, relația cu acțiunile motrice și harta capitolelor",
        theorySections: [
          { heading: "1. Clasificarea generală a calităților motrice", paragraphs: ["Calitățile motrice sunt însușiri ale organismului uman, structurate pe baza interacțiunii dintre factorii genetici (înnăscuți) și cei dobândiți prin exersare sistematică și dirijată.", "În literatura de specialitate din domeniul Educației Fizice și Sportului, calitățile motrice sunt de două feluri: calități motrice de bază (viteza, îndemânarea, rezistența, forța, suplețea) și calități motrice specifice unor ramuri și probe sportive."], bullets: ["Calități motrice de bază: viteza, îndemânarea, rezistența, forța, suplețea — stau la baza oricărei activități corporale.", "Calități motrice specifice: forme particularizate cerute de regulamentul, biomecanica și specificul energetic al fiecărei ramuri/probe."] },
          { heading: "2. Relația cu acțiunile motrice și formele de manifestare", paragraphs: ["Acțiunile motrice se efectuează în principal cu prezența calităților motrice de bază și pe seama formelor lor de manifestare."] }
        ],
        flashcards: [
          { q: "Care sunt cele două categorii de calități motrice?", a: "Calități motrice de bază și calități motrice specifice ramurilor/probelor sportive." },
          { q: "Care sunt cele 5 calități motrice de bază?", a: "Viteza, îndemânarea, rezistența, forța și suplețea." }
        ],
        cloze: { segments: ["Calitățile motrice sunt de două feluri: de ", { answer: "bază", hint: "5 calități" }, " și ", { answer: "specifice", hint: "ramuri/probe" }, "."] },
        quiz: [
          { q: "1. Care sunt cele două categorii generale de calități motrice?", opts: ["De bază și specifice", "Aerobe și anaerobe", "Statice și dinamice", "Interne și externe"], ans: 0 },
          { q: "2. Care dintre următoarele NU este calitate motrică de bază?", opts: ["Viteza", "Forța", "Suplețea", "Strategia de arbitraj"], ans: 3 }
        ],
        cards: [
          { id: "1", title: "Clasificare: de bază vs. specifice", focus: "Fundament teoretic" },
          { id: "2", title: "Viteza & Îndemânarea", focus: "Rapiditate și adaptare" },
          { id: "3", title: "Rezistența & Forța", focus: "Energetică și rezistență" },
          { id: "4", title: "Suplețea", focus: "Amplitudine articulară" },
          { id: "5", title: "Jocuri de mișcare aplicative", focus: "Transfer în lecția de EFS" }
        ],
        errors: [{ err: "Tratarea calităților motrice ca fiind complet independente de formele lor de manifestare", fix: "Leagă fiecare calitate de bază de formele de manifestare și procedeele metodice." }],
        barem: ["Clasificarea calităților motrice", "Enumerarea celor 5 calități de bază", "Relația cu acțiunile motrice"]
      },
      "cm-viteza": {
        slug: "cm-viteza",
        title: "Viteza — Teorie completă",
        sub: "Pilonul 1 • TEFS — Definiții, forme de manifestare, factori de condiționare și procedee metodice",
        theorySections: [
          { heading: "1. Definiții", bullets: ["Gh. Cârstea: capacitatea de a executa acte și acțiuni motrice cu rapiditate maximă.", "V.M. Zațiorski: efectuarea acțiunilor motrice într-un timp minim.", "A. Nicu: efectuarea unei mișcări sau suite de mișcări într-un timp cât mai scurt."] },
          { heading: "2. Forme și procedee", bullets: ["Reacție, execuție, repetiție, deplasare, forme combinate.", "Tempouri: maximale, supramaximale (ușurate), submaximale (îngreunate), alternative."] }
        ],
        flashcards: [{ q: "Care sunt cele 4 tempouri metodice la viteză?", a: "Maximale, supramaximale, submaximale și alternative." }],
        cloze: { segments: ["Tempourile ", { answer: "supramaximale", hint: "ușurate" }, " folosesc condiții ușurate."] },
        quiz: [{ q: "1. Ce este viteza de execuție?", opts: ["Rapiditatea unei acțiuni singulare", "Numărul de repetiții pe minut", "Timpul de reacție", "Rezistența"], ans: 0 }],
        cards: [
          { id: "1", title: "Receptor & apariția excitației", focus: "Reacție" },
          { id: "2", title: "Transmitere aferentă & SNC", focus: "Procesare" },
          { id: "3", title: "Transmitere eferentă & execuție", focus: "Contracție" },
          { id: "4", title: "Repetiție / deplasare cu pauze complete", focus: "Volum controlat" },
          { id: "5", title: "Tempouri alternative & transfer", focus: "Perfecționare" }
        ],
        errors: [{ err: "Repetarea exercițiilor de viteză pe fond de oboseală", fix: "Oprește seria când scade viteza/tehnica." }],
        barem: ["Definiții", "Forme", "Factori", "Procedee metodice"]
      },
      "cm-indemanarea": {
        slug: "cm-indemanarea",
        title: "Îndemânarea — Teorie completă",
        sub: "Pilonul 1 • TEFS — Definiții, forme, factori neuro-cognitivi și procedee metodice",
        theorySections: [{ heading: "Repere", bullets: ["Condiții constante, complexe și variabile.", "Analizatori: kinestezic, vizual, vestibular, auditiv."] }],
        flashcards: [{ q: "Care sunt cele 3 categorii de procedee la îndemânare?", a: "Constante, complexe și variabile." }],
        cloze: { segments: ["Condițiile ", { answer: "variabile", hint: "adversari/spațiu" }, " dezvoltă adaptarea."] },
        quiz: [{ q: "1. Ce analizator este esențial pentru echilibru?", opts: ["Vestibular", "Olfactiv", "Gustativ", "Termic"], ans: 0 }],
        cards: [{ id: "1", title: "Condiții constante", focus: "Inițiere" }, { id: "2", title: "Condiții complexe", focus: "Consolidare" }, { id: "3", title: "Condiții variabile", focus: "Adaptare" }],
        errors: [{ err: "Adversari înainte de baza tehnică", fix: "Consolidează mai întâi structura." }],
        barem: ["Definiții", "Forme", "Procedee"]
      },
      "cm-rezistenta": {
        slug: "cm-rezistenta",
        title: "Rezistența — Teorie completă",
        sub: "Pilonul 1 • TEFS — Generală/specifică, aerobă/anaerobă, procedee",
        theorySections: [{ heading: "Repere", bullets: ["Generală (~70% masă musculară) și specifică.", "Variația volumului, intensității, procedeul cu intervale."] }],
        flashcards: [{ q: "Ce este procedeul cu intervale?", a: "Alternarea repetițiilor cu pauze normate." }],
        cloze: { segments: ["Procedeul cu ", { answer: "intervale", hint: "pauze normate" }, " controlează efortul."] },
        quiz: [{ q: "1. Ce este efortul uniform?", opts: ["Continuu fără variații bruște", "Sprint de 3s", "Static", "Pauze lungi"], ans: 0 }],
        cards: [{ id: "1", title: "Efort uniform", focus: "Bază" }, { id: "2", title: "Intervale", focus: "Control" }],
        errors: [{ err: "Ritmul prea alert la start", fix: "Dozează progresiv." }],
        barem: ["Definiții", "Forme", "Procedee"]
      },
      "cm-forta": {
        slug: "cm-forta",
        title: "Forța — Teorie completă",
        sub: "Pilonul 1 • TEFS — Forme, factori și circuite",
        theorySections: [{ heading: "Circuite", bullets: ["Scurt (4–6), mediu (8–9), lung (10–12)."] }],
        flashcards: [{ q: "Câte stații are un circuit lung?", a: "10–12 exerciții." }],
        cloze: { segments: ["Circuit mediu: ", { answer: "8–9", hint: "stații" }, " exerciții."] },
        quiz: [{ q: "1. Ce este forța statică?", opts: ["Menținere fără deplasare", "Sprint", "Sărituri", "Înot"], ans: 0 }],
        cards: [{ id: "1", title: "Circuit scurt", focus: "4–6" }, { id: "2", title: "Circuit mediu", focus: "8–9" }, { id: "3", title: "Circuit lung", focus: "10–12" }],
        errors: [{ err: "Încărcături mari fără control postural", fix: "Folosește greutatea corporală la elevi." }],
        barem: ["Definiții", "Forme", "Circuite"]
      },
      "cm-supletea": {
        slug: "cm-supletea",
        title: "Suplețea — Teorie completă",
        sub: "Pilonul 1 • TEFS — Amplitudine articulară și forme",
        theorySections: [{ heading: "Forme", bullets: ["Generală/specifică; activă, pasivă, mixtă."] }],
        flashcards: [{ q: "Ce este suplețea pasivă?", a: "Amplitudine obținută cu ajutor extern." }],
        cloze: { segments: ["Suplețea presupune mare ", { answer: "amplitudine", hint: "articulară" }, "."] },
        quiz: [{ q: "1. Când se lucrează mobilitatea?", opts: ["După încălzire", "La rece", "Pe durere acută", "Niciodată"], ans: 0 }],
        cards: [{ id: "1", title: "Încălzire", focus: "Start" }, { id: "2", title: "Mobilitate activă/pasivă", focus: "Execuție" }],
        errors: [{ err: "Forțare la rece", fix: "Încălzește organismul înainte." }],
        barem: ["Definiție", "Forme", "Factori"]
      },
      "cm-jocuri-miscare": {
        slug: "cm-jocuri-miscare",
        title: "Jocuri de mișcare — Teorie completă",
        sub: "Pilonul 1 • TEFS — «Prinde bastonul» și «Comoara ascunsă»",
        theorySections: [{ heading: "Jocuri", bullets: ["«Prinde bastonul» (~1,5 m).", "«Comoara ascunsă» (2–3 reprize, 1 pct/obiect)."] }],
        flashcards: [{ q: "Ce dezvoltă «Prinde bastonul»?", a: "Viteza de reacție și orientarea spațială." }],
        cloze: { segments: ["La «Comoara ascunsă» fiecare obiect valorează ", { answer: "un", hint: "punct" }, " punct."] },
        quiz: [{ q: "1. Ce variantă păstrează densitatea?", opts: ["Punctaj fără eliminare", "Eliminare imediată", "Stat pe bancă", "Fără semnal"], ans: 0 }],
        cards: [{ id: "1", title: "Organizare", focus: "Start" }, { id: "2", title: "Desfășurare", focus: "Joc" }],
        errors: [{ err: "Eliminare timpurie", fix: "Folosește punctaj fără eliminare." }],
        barem: ["Reguli", "Variante", "Securitate"]
      },
      "lectia-efs": {
        slug: "lectia-efs",
        title: "Lecția de educație fizică și sport",
        sub: "Pilonul 2 • Didactica și metodica predării — Modul complet de studiu (30 min)",
        theorySections: [
          {
            heading: "1. Definiție, statut și rol",
            paragraphs: [
              "Lecția de educație fizică și sport este forma principală de organizare a activității didactice în școală (de regulă 2–3 ore/săptămână, conform planului-cadru), prin care se realizează competențele generale și specifice ale programei școlare."
            ]
          },
          {
            heading: "2. Verigile lecției de EFS (permanente și variabile)",
            bullets: [
              "Organizarea colectivului (alegerea formației, verificarea echipamentului, prezenței, stării de sănătate, anunțarea temelor).",
              "Pregătirea organismului pentru efort (variante de mers, alergare, pași adăugați, jocuri de mișcare).",
              "Influențarea selectivă a aparatului locomotor (complexe de exerciții analitice/sintetice pe grupe musculare, cu dozare clară).",
              "Verigi variabile (învățarea, consolidarea, perfecționarea deprinderilor/priceperilor motrice, dezvoltarea calităților motrice, verificarea/evaluarea).",
              "Revenirea organismului după efort / liniștirea (mers lent, exerciții de respirație, relaxare).",
              "Aprecieri, concluzii și recomandări (feedback obiectiv, evidențieri, organizarea ieșirii din sala/terenul de sport)."
            ]
          },
          {
            heading: "3. Densitățile lecției și evaluarea",
            paragraphs: [
              "Calitatea organizatorică și metodică se urmărește prin densitatea motrică (timpul efectiv de acționare motrică), densitatea pedagogică și curba efortului fiziologic. Evaluarea îmbină evaluarea inițială, continuă/formativă și sumativă (inclusiv repere din S.N.Ș.E. și criterii adaptate incluziunii)."
            ]
          }
        ],
        flashcards: [{ q: "Care sunt cele 3 densități?", a: "Motrică, pedagogică și fiziologică." }],
        cloze: { segments: ["Evaluarea folosește probe din ", { answer: "S.N.Ș.E.", hint: "acronim" }, "."] },
        quiz: [{ q: "1. Care este verigă permanentă?", opts: ["Influențarea selectivă", "Joc bilateral", "Arbitraj", "Niciuna"], ans: 0 }],
        cards: [
          { id: "1", title: "Organizarea colectivului", focus: "Permanentă" },
          { id: "2", title: "Pregătirea organismului", focus: "Permanentă" },
          { id: "3", title: "Influențarea selectivă", focus: "Permanentă" },
          { id: "4", title: "Verigi variabile", focus: "Temă" },
          { id: "5", title: "Liniștirea + aprecieri", focus: "Permanentă" }
        ],
        errors: [{ err: "Confundarea verigilor permanente cu cele variabile", fix: "Încălzirea și liniștirea sunt permanente." }],
        barem: ["Definiție", "Verigi", "Dozare", "S.N.Ș.E."]
      },
      "atletism-lungime": {
        slug: "atletism-lungime",
        title: "Săritura în lungime cu elan (1 ½ pași)",
        sub: "Pilonul 3 • Metodica disciplinelor și ramurilor sportive — Atletism",
        theorySections: [
          {
            heading: "1. Fazele săriturii în lungime cu elan",
            bullets: [
              "Elanul (etalonare 20–30 m la nivel școlar): accelerare progresivă, controlată, fără frânare pe ultimii pași.",
              "Bătaia-desprinderea: plasarea activă a piciorului de bătaie pe prag/zonă, pendularea genunchiului liber și a brațelor.",
              "Zborul (procedeul «1 ½ pași» / «în ghemuit»): menținerea echilibrului aerian și pregătirea picioarelor pentru aterizare.",
              "Aterizarea: ducerea picioarelor înainte, flexia genunchilor și proiectarea corpului înainte (evitarea căderii înapoi)."
            ]
          },
          {
            heading: "2. Succesiunea metodică și măsuri de securitate",
            paragraphs: [
              "Se parcurge în ordine inversă sau progresivă dirijată: aterizare și echilibru în groapa cu nisip → bătaie-desprindere după 3–5 pași → zbor după 5–7 pași (cu repere/obstacole joase de 30–40 cm) → elan și etalonare → cuplare integrală. Se verifică permanent afânarea nisipului și degajarea zonei de aterizare."
            ]
          }
        ],
        flashcards: [{ q: "Etalonarea elanului?", a: "20–30 m." }],
        cloze: { segments: ["Etalonarea se face pe ", { answer: "20–30", hint: "metri" }, " m."] },
        quiz: [{ q: "1. Ce greșeală eviți?", opts: ["Căderea înapoi", "Picioarele înainte", "Amortizarea", "Privirea înainte"], ans: 0 }],
        cards: [
          { id: "1", title: "Aterizarea și echilibrul în nisip.", focus: "Etapa 1", warn: "Nu crește viteza elanului dacă elevul cade pe spate." },
          { id: "2", title: "Bătaia-desprinderea după 3–5 pași.", focus: "Etapa 2" },
          { id: "3", title: "Zborul după 5–7 pași (obstacole 30–40 cm).", focus: "Etapa 3" },
          { id: "4", title: "Elanul și etalonarea (20–30 m).", focus: "Etapa 4" },
          { id: "5", title: "Cuplarea integrală.", focus: "Etapa 5" }
        ],
        errors: [{ err: "Frânare înainte de bătaie", fix: "Menține ritmul." }],
        barem: ["Ordine", "Etalonare", "Zbor", "Corecții"]
      },
      "concepte-legaturi": {
        slug: "concepte-legaturi",
        title: "Concepte & legături (start)",
        sub: "Pilonul 1 • TEFS — Punct de plecare",
        theorySections: [{ heading: "Hartă", paragraphs: ["Punct de plecare către calitățile motrice, didactică și ramuri."] }],
        flashcards: [{ q: "Care sunt cei 3 piloni?", a: "TEFS, Didactică & Metodică, Metodica Ramurilor." }],
        cloze: { segments: ["Pilonul 1 este ", { answer: "TEFS", hint: "acronim" }, "."] },
        quiz: [{ q: "1. Punctul de start este:", opts: ["Concepte & legături", "Finalul", "Anexa", "Niciunul"], ans: 0 }],
        cards: [{ id: "1", title: "TEFS", focus: "Pilon 1" }, { id: "2", title: "Didactică", focus: "Pilon 2" }, { id: "3", title: "Ramuri", focus: "Pilon 3" }],
        errors: [],
        barem: ["Structură generală"]
      },
      "variante-rezolvare": {
        slug: "variante-rezolvare",
        title: "Variante de rezolvare (4h)",
        sub: "Simulare cronometrată de 4 ore — modele de redactare și bareme",
        theorySections: [
          { heading: "Structura recomandată a lucrării", paragraphs: ["Împarte cele 4 ore astfel: ~30 min analiză cerințe și schiță, ~2h 45m redactare TEFS + Didactică + Metodica ramurilor, ~45 min verificare și barem."] }
        ],
        flashcards: [{ q: "Cum gestionezi timpul de 4 ore?", a: "Schiță (30m) → Redactare (2h 45m) → Verificare & barem (45m)." }],
        cloze: { segments: ["Timpul de redactare la examen este de ", { answer: "4", hint: "ore" }, " ore."] },
        quiz: [{ q: "1. Care este primul pas înainte de redactare?", opts: ["Analiza cerințelor și schița", "Copierea mecanică", "Sărirea baremului", "Niciunul"], ans: 0 }],
        cards: [{ id: "1", title: "Analiză cerințe", focus: "Pas 1" }, { id: "2", title: "Schiță structură", focus: "Pas 2" }, { id: "3", title: "Redactare completă", focus: "Pas 3" }],
        errors: [{ err: "Lipsa exemplificărilor metodice", fix: "Include dozare, formații și măsuri de securitate." }],
        barem: ["Structură clară", "Terminologie TEFS/Didactică", "Aplicații concrete"]
      },
      "mre": {
        slug: "mre",
        title: "MRE — Capitol final",
        sub: "Sinteză finală, repere de aplicare și verificare",
        theorySections: [
          { heading: "Rolul capitolului MRE", paragraphs: ["Capitolul final de recapitulare și fixare, util pentru verificarea legăturilor dintre teorie, proiectare didactică și metodica ramurilor."] }
        ],
        flashcards: [{ q: "Ce urmărești în capitolul MRE?", a: "Sinteza competențelor, verigile lecției și aplicarea baremelor." }],
        cloze: { segments: ["Capitolul final de recapitulare este ", { answer: "MRE", hint: "acronim" }, "."] },
        quiz: [{ q: "1. Când parcurgi capitolul MRE?", opts: ["La finalul recapitulării", "Înainte de a citi programa", "Doar în pauză", "Niciodată"], ans: 0 }],
        cards: [{ id: "1", title: "Recapitulare TEFS", focus: "Bază" }, { id: "2", title: "Didactică & evaluare", focus: "Aplicare" }, { id: "3", title: "Barem final", focus: "Verificare" }],
        errors: [{ err: "Răspunsuri incomplete la cerințele de sinteză", fix: "Leagă definiția de exemplu și de evaluare." }],
        barem: ["Sinteză corectă", "Corelare cu programa", "Claritate în redactare"]
      }
    };
