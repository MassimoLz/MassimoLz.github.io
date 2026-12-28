/**
 * i18n.js — Rilevamento automatico lingua browser + selettore IT / EN / ES
 */
(function () {
  const LANG_KEY = "ml-portal-lang";
  const SUPPORTED = ["it", "en", "es"];

  const TRANSLATIONS = {
    it: {
      // Meta titoli & descrizioni
      "meta.home.title": "Massimo Liuzzi — Giochi Mobile e Software Indipendente",
      "meta.home.desc": "Massimo Liuzzi — Sviluppatore indipendente di giochi mobile Android e software open source in Italia. Scopri Locksmith Heist, Taskly, Privacy Policy, EULA e app-ads.txt.",
      "meta.locksmith.title": "Locksmith Heist — Gioco Mobile Android | Massimo Liuzzi",
      "meta.locksmith.desc": "Locksmith Heist — Gioco mobile puzzle e arcade gratuito per Android di Massimo Liuzzi. Caratteristiche, permessi, Privacy Policy GDPR e Contratto di Licenza (EULA).",
      "meta.taskly.title": "Taskly — Calendario e Task Open Source | Massimo Liuzzi",
      "meta.taskly.desc": "Taskly — Applicazione open source di calendario e gestione attività di Massimo Liuzzi. Esplora l'anteprima interattiva e accedi alla repository GitHub.",
      "meta.privacy.title": "Privacy Policy — Locksmith Heist | Massimo Liuzzi",
      "meta.privacy.desc": "Informativa sulla Privacy (Privacy Policy) ufficiale di Locksmith Heist — Versione Italiana (GDPR / UE) e English Version (Global / CCPA).",
      "meta.eula.title": "EULA & Termini di Servizio — Locksmith Heist | Massimo Liuzzi",
      "meta.eula.desc": "Contratto di Licenza con l'Utente Finale (EULA / Termini di Servizio) ufficiale di Locksmith Heist — Versione 1.0 in Italiano e Inglese.",

      // Comune: Navigazione, Footer, Azioni
      "common.skip": "Vai al contenuto",
      "nav.home": "Home",
      "nav.privacy": "Privacy",
      "nav.privacyFull": "Privacy Policy",
      "nav.eula": "EULA",
      "nav.contact": "Contattami",
      "nav.contactDev": "Contatta lo sviluppatore",
      "nav.privacyEula": "EULA e Privacy",
      "nav.openGithub": "Apri su GitHub",
      "nav.gamePage": "Scheda gioco",
      "nav.openPrivacyTxt": "Apri privacy-policy.txt",
      "nav.openEulaTxt": "Apri EULA.txt",
      "nav.langLabel": "Seleziona lingua",
      "theme.toLight": "Attiva tema chiaro",
      "theme.toDark": "Attiva tema scuro",
      "menu.open": "Apri menu di navigazione",
      "menu.close": "Chiudi menu di navigazione",
      "copy.default": "Copia",
      "copy.done": "Copiato",
      "breadcrumb.projects": "Progetti",
      "footer.projects": "Progetti",
      "footer.legalDocs": "Documenti legali",
      "footer.locksmithDocs": "Documenti Locksmith Heist",
      "footer.docs": "Documenti",
      "footer.contacts": "Contatti",
      "footer.homeDesc": "Sviluppatore indipendente di applicazioni mobile e progetti software con sede in Italia.",
      "footer.locksmithDesc": "Pagina ufficiale di Locksmith Heist con accesso diretto alla documentazione legale e al supporto tecnico.",
      "footer.tasklyDesc": "Pagina dedicata a Taskly, calendario e gestione attività open source su GitHub.",
      "footer.privacyDesc": "Informativa sulla Privacy ufficiale dell'applicazione mobile Locksmith Heist.",
      "footer.eulaDesc": "Contratto di Licenza con l'Utente Finale (EULA) ufficiale dell'applicazione mobile Locksmith Heist.",
      "footer.privacyWeb": "Privacy Policy (Web)",
      "footer.eulaWeb": "EULA (Web)",

      // Home
      "home.badge": "Verified Mobile Publisher · Italia",
      "home.h1": "Giochi mobile e software indipendente da Massimo Liuzzi",
      "home.lead": "Portale ufficiale per accedere ai miei progetti Android e open source, consultare la documentazione legale richiesta dagli store e richiedere assistenza tecnica.",
      "home.ctaProjects": "Vedi i progetti",
      "home.ctaCompliance": "Documenti e conformità",
      "home.factProjects": "Progetti in catalogo",
      "home.factPrivacy": "Privacy IT / EN",
      "home.factAdmob": "app-ads.txt attivo",
      "home.catalogTitle": "CATALOGO ATTIVO",
      "home.catalogCount": "2 PROGETTI",
      "home.miniLocksmith": "Gioco puzzle / arcade · Android · Privacy & EULA",
      "home.miniTaskly": "Calendario e attività · Open Source su GitHub",
      "home.secProjectsH2": "Progetti e giochi",
      "home.secProjectsP": "Ogni progetto ha una pagina dedicata con dettagli, collegamenti ufficiali e documentazione associata.",
      "home.filterAll": "Tutti (2)",
      "home.filterGames": "Giochi (1)",
      "home.filterApps": "App (1)",
      "home.locksmithBadge": "Gioco Mobile · Android",
      "home.locksmithDesc": "Gioco puzzle e arcade su serrature, casseforti e circuiti con salvataggio 100% locale sul dispositivo, modalità Hardcore e nessun acquisto in-app.",
      "home.tagFree": "Gratuito",
      "home.tagCalendar": "Calendario",
      "home.tagTasks": "Gestione task",
      "home.tasklyBadge": "App · Open Source",
      "home.tasklyDesc": "Applicazione calendario e gestione delle attività quotidiane pensata per organizzare impegni e scadenze in un'interfaccia pulita, pubblicata su GitHub.",
      "home.openProject": "Apri scheda progetto",
      "home.githubRepo": "Repository GitHub",
      "home.secComplianceH2": "Documentazione legale e verifica store",
      "home.secComplianceP": "Accesso diretto ai documenti normativi per utenti, revisori Google Play e reti pubblicitarie.",
      "home.legalCardH3": "Documenti legali di Locksmith Heist",
      "home.legalCardP": "Consulta la Privacy Policy (conforme a GDPR e CCPA) e l'EULA in versione web leggibile in italiano e inglese, oppure apri i file di testo originali.",
      "home.readPrivacy": "Leggi Privacy Policy",
      "home.readEula": "Leggi EULA",
      "home.adsCardP": "File ufficiale utilizzato da Google AdMob per verificare l'autorizzazione alla vendita degli spazi pubblicitari sulle mie applicazioni.",
      "home.openAds": "Apri app-ads.txt",

      // Locksmith Heist
      "lh.badge": "Puzzle / Arcade · Android",
      "lh.lead": "Videogioco mobile puzzle e arcade incentrato su meccaniche stilizzate di serrature, casseforti, circuiti e trapani, progettato per funzionare completamente in locale senza account online né acquisti in-app.",
      "lh.storeSoon": "Google Play — Link in arrivo",
      "modal.close": "Chiudi finestra",
      "lh.legalBtn": "EULA e Privacy",
      "lh.metaPlatform": "Piattaforma",
      "lh.metaModel": "Modello",
      "lh.metaModelVal": "Gratuito · 0 acquisti in-app",
      "lh.metaSaves": "Salvataggi",
      "lh.metaSavesVal": "100% locali sul dispositivo",
      "lh.specsTitle": "Scheda tecnica",
      "lh.specDev": "Sviluppatore",
      "lh.specGenre": "Genere",
      "lh.specLang": "Lingue supportate",
      "lh.specLangVal": "Italiano & Inglese",
      "lh.specAds": "Pubblicità e consenso",
      "lh.specDocs": "Documenti allegati",
      "lh.supportBtn": "Richiedi supporto",
      "lh.featuresH2": "Caratteristiche del gioco",
      "lh.featuresP": "Seleziona una categoria per esplorare meccaniche, progressione e approccio alla privacy di Locksmith Heist.",
      "lh.tab1Title": "Meccaniche puzzle e arcade",
      "lh.tab1Sub": "Serrature, casseforti, circuiti e feedback aptico",
      "lh.tab2Title": "Progressione e modalità Hardcore",
      "lh.tab2Sub": "Livelli, stelle, tempi migliori e personalizzazione",
      "lh.tab3Title": "Privacy-first e zero server esterni",
      "lh.tab3Sub": "Salvataggi locali e controllo del consenso GDPR",
      "lh.panel1H3": "Sfide rapide di precisione",
      "lh.panel1P": "Ogni livello propone minigiochi stilizzati dedicati all'apertura di serrature, casseforti, circuiti elettronici e trapani, realizzati a puro scopo ludico e di intrattenimento.",
      "lh.panel1Li1": "Feedback aptico integrato durante i minigiochi, disattivabile dalle impostazioni.",
      "lh.panel1Li2": "Tutorial integrati e controlli audio separati per musica ed effetti.",
      "lh.panel1Li3": "Esperienza giocabile senza creazione di account o registrazione online.",
      "lh.panel2H3": "Rigiochabilità senza pagamenti reali",
      "lh.panel2P": "Tutti i contenuti sbloccabili si ottengono giocando: Locksmith Heist è gratuito e non include acquisti in-app con denaro reale.",
      "lh.panel2Li1": "Livelli sbloccabili con valutazione a stelle, migliori tempi e modalità Hardcore.",
      "lh.panel2Li2": "Valute virtuali interne (Oro e Gemme), booster, skin cosmetiche, casse premio e trofei.",
      "lh.panel2Li3": "Video con premio facoltativi e annunci interstiziali gestiti tramite Google AdMob.",
      "lh.panel3H3": "I tuoi progressi restano sul tuo dispositivo",
      "lh.panel3P": "L'app non dispone di server propri e non raccoglie email, numeri di telefono, posizione GPS precisa, foto, contatti o microfono.",
      "lh.panel3Li1": "Nickname di fantasia, progressi e preferenze salvati solo nella memoria privata Android.",
      "lh.panel3Li2": "Banner certificato Google UMP per gestire o revocare il consenso agli annunci in SEE, UK e Svizzera.",
      "lh.panel3Li3": "Verifica dell'età eseguita esclusivamente in RAM per adeguare gli annunci al GDPR (Art. 8).",
      "lh.legalH2": "Privacy Policy ed EULA di Locksmith Heist",
      "lh.legalP": "Documenti ufficiali allegati all'applicazione, consultabili in versione web (Italiano e Inglese) o come file di testo grezzo.",
      "lh.privacyUpdated": "Aggiornata: 28 Dicembre 2026",
      "lh.privacyH3": "Informativa sulla Privacy (Privacy Policy)",
      "lh.privacyP": "Spiega nel dettaglio quali dati restano in locale sul dispositivo, come operano Google AdMob e Google UMP, quali permessi usa l'app e come esercitare i diritti GDPR.",
      "lh.eulaVersion": "Versione 1.0",
      "lh.eulaUpdated": "Aggiornata: 11 Dicembre 2026",
      "lh.eulaH3": "Contratto di Licenza (EULA / Termini di Servizio)",
      "lh.eulaP": "Disciplina la concessione di licenza d'uso, la proprietà intellettuale, le valute virtuali, il disclaimer ludico, gli annunci di terze parti e la legge applicabile.",
      "lh.fileTxt": "File .txt",
      "lh.permsH2": "Permessi Android utilizzati",
      "lh.permsP": "Locksmith Heist richiede esclusivamente i permessi minimi necessari al funzionamento del gioco e degli annunci.",
      "lh.perm1H3": "Rete per annunci e consenso",
      "lh.perm1P": "Usati unicamente per caricare gli annunci Google AdMob e il modulo di consenso GDPR/UMP.",
      "lh.perm2H3": "Feedback aptico",
      "lh.perm2P": "Utilizzato per la vibrazione durante i minigiochi, disattivabile in qualsiasi momento dalle impostazioni.",
      "lh.perm3H3": "Identificatore pubblicitario",
      "lh.perm3P": "Gestito dall'SDK di Google AdMob nel rispetto delle scelte di consenso espresse dall'utente.",

      // Taskly
      "tk.badge": "Produttività · Open Source",
      "tk.lead": "Calendario e gestore di attività pensato per tenere sott'occhio impegni giornalieri, categorie e scadenze in una vista chiara e immediata. Codice sorgente disponibile pubblicamente su GitHub.",
      "tk.tryPreview": "Prova l'anteprima UI",
      "tk.metaCategory": "Categoria",
      "tk.metaCategoryVal": "Calendario & Task",
      "tk.metaSource": "Codice sorgente",
      "tk.metaSourceVal": "GitHub pubblico",
      "tk.metaAuthor": "Autore",
      "tk.repoTitle": "Informazioni repository",
      "tk.repoName": "Nome progetto",
      "tk.repoOrg": "Organizzazione",
      "tk.repoDist": "Distribuzione",
      "tk.repoIssues": "Segnalazioni",
      "tk.feedbackBtn": "Invia feedback",
      "tk.previewH2": "Anteprima interattiva del flusso calendario",
      "tk.previewP": "Seleziona uno dei giorni evidenziati per consultare gli impegni e spunta le attività completate direttamente nell'interfaccia dimostrativa.",
      "tk.frameTitle": "Taskly · Vista Calendario",
      "tk.monthYear": "Dicembre 2026",
      "tk.daysActive": "4 giorni con attività",
      "tk.wdMon": "Lun",
      "tk.wdTue": "Mar",
      "tk.wdWed": "Mer",
      "tk.wdThu": "Gio",
      "tk.wdFri": "Ven",
      "tk.wdSat": "Sab",
      "tk.wdSun": "Dom",
      "tk.principlesH2": "Principi di progetto",
      "tk.principlesP": "Un flusso diretto per pianificare il lavoro quotidiano senza sovraccaricare lo schermo.",
      "tk.card1H3": "Calendario leggibile",
      "tk.card1P": "Indicatori cromatici distinti permettono di individuare a colpo d'occhio i giorni con attività pianificate.",
      "tk.card2H3": "Gestione rapida dei task",
      "tk.card2P": "Lista giornaliera focalizzata con stato di completamento immediato e suddivisione chiara per categoria.",
      "tk.card3H3": "Sviluppo aperto su GitHub",
      "tk.card3P": "Puoi esaminare il codice sorgente, clonare il progetto o seguire gli aggiornamenti direttamente nella repository.",
      "tk.goRepo": "Vai alla repository",

      // Legal pages (Privacy & EULA)
      "legal.privacyH1": "Informativa sulla Privacy",
      "legal.privacyDate": "Ultimo aggiornamento: 28 Dicembre 2026",
      "legal.eulaH1": "Contratto di Licenza (EULA)",
      "legal.eulaDate": "Ultimo aggiornamento: 11 Dicembre 2026",
      "legal.versionTxt": "Versione .txt",
      "legal.printPdf": "Stampa / PDF",
      "legal.esNotice": ""
    },

    en: {
      "meta.home.title": "Massimo Liuzzi — Independent Mobile Games & Software",
      "meta.home.desc": "Massimo Liuzzi — Independent Android game and open-source software developer in Italy. Explore Locksmith Heist, Taskly, Privacy Policy, EULA, and app-ads.txt.",
      "meta.locksmith.title": "Locksmith Heist — Android Puzzle & Arcade Game | Massimo Liuzzi",
      "meta.locksmith.desc": "Locksmith Heist — Free Android puzzle & arcade game by Massimo Liuzzi. Features, Android permissions, GDPR Privacy Policy, and End-User License Agreement (EULA).",
      "meta.taskly.title": "Taskly — Open Source Calendar & Task Manager | Massimo Liuzzi",
      "meta.taskly.desc": "Taskly — Open-source calendar and daily task manager by Massimo Liuzzi. Try the interactive UI preview and browse the GitHub repository.",
      "meta.privacy.title": "Privacy Policy — Locksmith Heist | Massimo Liuzzi",
      "meta.privacy.desc": "Official Privacy Policy for Locksmith Heist — Italian (GDPR / EU) and English (Global / CCPA) versions.",
      "meta.eula.title": "EULA & Terms of Service — Locksmith Heist | Massimo Liuzzi",
      "meta.eula.desc": "Official End-User License Agreement (EULA v1.0) for Locksmith Heist in Italian and English.",

      "common.skip": "Skip to content",
      "nav.home": "Home",
      "nav.privacy": "Privacy",
      "nav.privacyFull": "Privacy Policy",
      "nav.eula": "EULA",
      "nav.contact": "Contact me",
      "nav.contactDev": "Contact developer",
      "nav.privacyEula": "EULA & Privacy",
      "nav.openGithub": "Open on GitHub",
      "nav.gamePage": "Game page",
      "nav.openPrivacyTxt": "Open privacy-policy.txt",
      "nav.openEulaTxt": "Open EULA.txt",
      "nav.langLabel": "Select language",
      "theme.toLight": "Switch to light theme",
      "theme.toDark": "Switch to dark theme",
      "menu.open": "Open navigation menu",
      "menu.close": "Close navigation menu",
      "copy.default": "Copy",
      "copy.done": "Copied",
      "breadcrumb.projects": "Projects",
      "footer.projects": "Projects",
      "footer.legalDocs": "Legal documents",
      "footer.locksmithDocs": "Locksmith Heist documents",
      "footer.docs": "Documents",
      "footer.contacts": "Contact",
      "footer.homeDesc": "Independent mobile app and software developer based in Italy.",
      "footer.locksmithDesc": "Official Locksmith Heist page with direct access to legal documentation and technical support.",
      "footer.tasklyDesc": "Dedicated page for Taskly, open-source calendar and task manager on GitHub.",
      "footer.privacyDesc": "Official Privacy Policy for the Locksmith Heist mobile application.",
      "footer.eulaDesc": "Official End-User License Agreement (EULA) for the Locksmith Heist mobile application.",
      "footer.privacyWeb": "Privacy Policy (Web)",
      "footer.eulaWeb": "EULA (Web)",

      "home.badge": "Verified Mobile Publisher · Italy",
      "home.h1": "Independent mobile games and software by Massimo Liuzzi",
      "home.lead": "Official developer portal to browse my Android and open-source projects, read store-required legal documentation, and get technical support.",
      "home.ctaProjects": "View projects",
      "home.ctaCompliance": "Documents & compliance",
      "home.factProjects": "Projects in catalog",
      "home.factPrivacy": "IT / EN Privacy",
      "home.factAdmob": "app-ads.txt active",
      "home.catalogTitle": "ACTIVE CATALOG",
      "home.catalogCount": "2 PROJECTS",
      "home.miniLocksmith": "Puzzle / arcade game · Android · Privacy & EULA",
      "home.miniTaskly": "Calendar & tasks · Open Source on GitHub",
      "home.secProjectsH2": "Projects and games",
      "home.secProjectsP": "Each project has its own dedicated page with full details, official links, and related documentation.",
      "home.filterAll": "All (2)",
      "home.filterGames": "Games (1)",
      "home.filterApps": "Apps (1)",
      "home.locksmithBadge": "Mobile Game · Android",
      "home.locksmithDesc": "Puzzle and arcade game featuring stylized locks, safes, and circuits with 100% local on-device saves, Hardcore mode, and zero in-app purchases.",
      "home.tagFree": "Free",
      "home.tagCalendar": "Calendar",
      "home.tagTasks": "Task manager",
      "home.tasklyBadge": "App · Open Source",
      "home.tasklyDesc": "Calendar and daily task manager designed to organize schedules and deadlines in a clean interface, published open source on GitHub.",
      "home.openProject": "Open project page",
      "home.githubRepo": "GitHub Repository",
      "home.secComplianceH2": "Legal documentation & store compliance",
      "home.secComplianceP": "Direct access to compliance documents for users, Google Play reviewers, and advertising networks.",
      "home.legalCardH3": "Locksmith Heist legal documents",
      "home.legalCardP": "Read the Privacy Policy (GDPR & CCPA compliant) and the EULA in a clean web view in Italian and English, or open the original plain-text files.",
      "home.readPrivacy": "Read Privacy Policy",
      "home.readEula": "Read EULA",
      "home.adsCardP": "Official file used by Google AdMob to verify authorized sellers of advertising inventory across my mobile apps.",
      "home.openAds": "Open app-ads.txt",

      "lh.badge": "Puzzle / Arcade · Android",
      "lh.lead": "Mobile puzzle and arcade game built around stylized locks, safes, circuits, and drills — designed to run 100% locally with no online accounts and no in-app purchases.",
      "lh.storeSoon": "Google Play — Coming soon",
      "modal.close": "Close dialog",
      "lh.legalBtn": "EULA & Privacy",
      "lh.metaPlatform": "Platform",
      "lh.metaModel": "Business model",
      "lh.metaModelVal": "Free · 0 in-app purchases",
      "lh.metaSaves": "Save data",
      "lh.metaSavesVal": "100% local on device",
      "lh.specsTitle": "Technical overview",
      "lh.specDev": "Developer",
      "lh.specGenre": "Genre",
      "lh.specLang": "Supported languages",
      "lh.specLangVal": "Italian & English",
      "lh.specAds": "Ads & consent",
      "lh.specDocs": "Attached documents",
      "lh.supportBtn": "Request support",
      "lh.featuresH2": "Game features",
      "lh.featuresP": "Choose a category to explore Locksmith Heist's gameplay mechanics, progression, and privacy-first design.",
      "lh.tab1Title": "Puzzle & arcade mechanics",
      "lh.tab1Sub": "Locks, safes, circuits, and haptic feedback",
      "lh.tab2Title": "Progression & Hardcore mode",
      "lh.tab2Sub": "Levels, stars, best times, and cosmetics",
      "lh.tab3Title": "Privacy-first & zero backend servers",
      "lh.tab3Sub": "Local saves and GDPR consent control",
      "lh.panel1H3": "Fast precision challenges",
      "lh.panel1P": "Every level features stylized minigames centered on locks, safes, electronic circuits, and drills, built purely for arcade entertainment.",
      "lh.panel1Li1": "Built-in haptic feedback during minigames, toggleable anytime in Settings.",
      "lh.panel1Li2": "Interactive tutorials and separate volume controls for music and sound effects.",
      "lh.panel1Li3": "Play right away without online registration or user accounts.",
      "lh.panel2H3": "Replayability with no real-money payments",
      "lh.panel2P": "All unlockable content is earned through gameplay: Locksmith Heist is free to play and has no real-money in-app purchases.",
      "lh.panel2Li1": "Unlockable levels with star ratings, best completion times, and Hardcore mode.",
      "lh.panel2Li2": "In-game virtual Gold & Gems, boosters, cosmetic skins, loot crates, and trophies.",
      "lh.panel2Li3": "Optional rewarded videos and interstitial ads powered by Google AdMob.",
      "lh.panel3H3": "Your progress stays on your device",
      "lh.panel3P": "The app has no backend servers and never collects emails, phone numbers, precise GPS location, photos, contacts, or microphone input.",
      "lh.panel3Li1": "Display nickname, game progress, and preferences are stored only in private Android local storage.",
      "lh.panel3Li2": "Certified Google UMP dialog to manage or withdraw ad consent in the EEA, UK, and Switzerland.",
      "lh.panel3Li3": "In-RAM age verification to configure ads in compliance with EU GDPR (Article 8).",
      "lh.legalH2": "Locksmith Heist Privacy Policy & EULA",
      "lh.legalP": "Official legal documents attached to the app, readable as web pages (Italian & English) or as raw text files.",
      "lh.privacyUpdated": "Updated: December 28, 2026",
      "lh.privacyH3": "Privacy Policy",
      "lh.privacyP": "Explains which data stays locally on your device, how Google AdMob and Google UMP work, device permissions, and your GDPR / CCPA rights.",
      "lh.eulaVersion": "Version 1.0",
      "lh.eulaUpdated": "Updated: December 11, 2026",
      "lh.eulaH3": "End-User License Agreement (EULA)",
      "lh.eulaP": "Governs the limited license grant, intellectual property, virtual currencies, fictional gameplay disclaimer, third-party ads, and governing law.",
      "lh.fileTxt": "Raw .txt",
      "lh.permsH2": "Android permissions used",
      "lh.permsP": "Locksmith Heist requests only the minimal permissions needed for gameplay and ads.",
      "lh.perm1H3": "Network for ads & consent",
      "lh.perm1P": "Used solely to load Google AdMob ads and the GDPR/UMP consent form.",
      "lh.perm2H3": "Haptic feedback",
      "lh.perm2P": "Used for tactile vibration during minigames and can be disabled anytime in Settings.",
      "lh.perm3H3": "Advertising identifier",
      "lh.perm3P": "Handled by the Google Mobile Ads SDK according to your consent preferences.",

      "tk.badge": "Productivity · Open Source",
      "tk.lead": "Calendar and task manager built to keep daily plans, categories, and deadlines in a clear, focused view. Source code publicly available on GitHub.",
      "tk.tryPreview": "Try UI preview",
      "tk.metaCategory": "Category",
      "tk.metaCategoryVal": "Calendar & Tasks",
      "tk.metaSource": "Source code",
      "tk.metaSourceVal": "Public GitHub",
      "tk.metaAuthor": "Author",
      "tk.repoTitle": "Repository details",
      "tk.repoName": "Project name",
      "tk.repoOrg": "Organization",
      "tk.repoDist": "Distribution",
      "tk.repoIssues": "Issues & support",
      "tk.feedbackBtn": "Send feedback",
      "tk.previewH2": "Interactive calendar workflow preview",
      "tk.previewP": "Select any highlighted day to inspect scheduled tasks and check off completed items directly inside the preview.",
      "tk.frameTitle": "Taskly · Calendar View",
      "tk.monthYear": "December 2026",
      "tk.daysActive": "4 active days",
      "tk.wdMon": "Mon",
      "tk.wdTue": "Tue",
      "tk.wdWed": "Wed",
      "tk.wdThu": "Thu",
      "tk.wdFri": "Fri",
      "tk.wdSat": "Sat",
      "tk.wdSun": "Sun",
      "tk.principlesH2": "Design principles",
      "tk.principlesP": "A straightforward workflow for planning daily work without visual clutter.",
      "tk.card1H3": "Scannable calendar",
      "tk.card1P": "Distinct color indicators let you spot days with scheduled tasks at a glance.",
      "tk.card2H3": "Fast task management",
      "tk.card2P": "Focused daily checklist with instant completion tracking and clear category labels.",
      "tk.card3H3": "Open development on GitHub",
      "tk.card3P": "Inspect the source code, clone the project, or follow updates directly in the repository.",
      "tk.goRepo": "Visit repository",

      "legal.privacyH1": "Privacy Policy",
      "legal.privacyDate": "Last updated: December 28, 2026",
      "legal.eulaH1": "End-User License Agreement (EULA)",
      "legal.eulaDate": "Last updated: December 11, 2026",
      "legal.versionTxt": "Raw .txt",
      "legal.printPdf": "Print / PDF",
      "legal.esNotice": ""
    },

    es: {
      "meta.home.title": "Massimo Liuzzi — Juegos Móviles y Software Independiente",
      "meta.home.desc": "Massimo Liuzzi — Desarrollador independiente de juegos Android y software de código abierto en Italia. Descubre Locksmith Heist, Taskly, Política de Privacidad, EULA y app-ads.txt.",
      "meta.locksmith.title": "Locksmith Heist — Juego Móvil Android | Massimo Liuzzi",
      "meta.locksmith.desc": "Locksmith Heist — Juego móvil gratuito de puzles y arcade para Android de Massimo Liuzzi. Características, permisos, Política de Privacidad y EULA.",
      "meta.taskly.title": "Taskly — Calendario y Tareas Open Source | Massimo Liuzzi",
      "meta.taskly.desc": "Taskly — Aplicación de calendario y gestión de tareas de código abierto por Massimo Liuzzi. Prueba la vista previa interactiva y accede al repositorio de GitHub.",
      "meta.privacy.title": "Política de Privacidad — Locksmith Heist | Massimo Liuzzi",
      "meta.privacy.desc": "Política de Privacidad oficial de Locksmith Heist — Versiones oficiales en italiano (GDPR / UE) e inglés (Global / CCPA).",
      "meta.eula.title": "EULA y Términos de Servicio — Locksmith Heist | Massimo Liuzzi",
      "meta.eula.desc": "Acuerdo de Licencia de Usuario Final (EULA v1.0) oficial de Locksmith Heist en italiano e inglés.",

      "common.skip": "Ir al contenido",
      "nav.home": "Inicio",
      "nav.privacy": "Privacidad",
      "nav.privacyFull": "Política de Privacidad",
      "nav.eula": "EULA",
      "nav.contact": "Contáctame",
      "nav.contactDev": "Contactar al desarrollador",
      "nav.privacyEula": "EULA y Privacidad",
      "nav.openGithub": "Abrir en GitHub",
      "nav.gamePage": "Ficha del juego",
      "nav.openPrivacyTxt": "Abrir privacy-policy.txt",
      "nav.openEulaTxt": "Abrir EULA.txt",
      "nav.langLabel": "Seleccionar idioma",
      "theme.toLight": "Activar tema claro",
      "theme.toDark": "Activar tema oscuro",
      "menu.open": "Abrir menú de navegación",
      "menu.close": "Cerrar menú de navegación",
      "copy.default": "Copiar",
      "copy.done": "Copiado",
      "breadcrumb.projects": "Proyectos",
      "footer.projects": "Proyectos",
      "footer.legalDocs": "Documentos legales",
      "footer.locksmithDocs": "Documentos de Locksmith Heist",
      "footer.docs": "Documentos",
      "footer.contacts": "Contacto",
      "footer.homeDesc": "Desarrollador independiente de aplicaciones móviles y software con sede en Italia.",
      "footer.locksmithDesc": "Página oficial de Locksmith Heist con acceso directo a la documentación legal y soporte técnico.",
      "footer.tasklyDesc": "Página dedicada a Taskly, calendario y gestor de tareas de código abierto en GitHub.",
      "footer.privacyDesc": "Política de Privacidad oficial de la aplicación móvil Locksmith Heist.",
      "footer.eulaDesc": "Acuerdo de Licencia de Usuario Final (EULA) oficial de la aplicación móvil Locksmith Heist.",
      "footer.privacyWeb": "Política de Privacidad (Web)",
      "footer.eulaWeb": "EULA (Web)",

      "home.badge": "Verified Mobile Publisher · Italia",
      "home.h1": "Juegos móviles y software independiente de Massimo Liuzzi",
      "home.lead": "Portal oficial para explorar mis proyectos Android y de código abierto, consultar la documentación legal exigida por las tiendas y solicitar soporte técnico.",
      "home.ctaProjects": "Ver proyectos",
      "home.ctaCompliance": "Documentos y cumplimiento",
      "home.factProjects": "Proyectos en catálogo",
      "home.factPrivacy": "Privacidad IT / EN",
      "home.factAdmob": "app-ads.txt activo",
      "home.catalogTitle": "CATÁLOGO ACTIVO",
      "home.catalogCount": "2 PROYECTOS",
      "home.miniLocksmith": "Juego puzle / arcade · Android · Privacidad y EULA",
      "home.miniTaskly": "Calendario y tareas · Open Source en GitHub",
      "home.secProjectsH2": "Proyectos y juegos",
      "home.secProjectsP": "Cada proyecto cuenta con su propia página con detalles completos, enlaces oficiales y documentación asociada.",
      "home.filterAll": "Todos (2)",
      "home.filterGames": "Juegos (1)",
      "home.filterApps": "Apps (1)",
      "home.locksmithBadge": "Juego Móvil · Android",
      "home.locksmithDesc": "Juego de puzles y arcade de cerraduras, cajas fuertes y circuitos con guardado 100% local en el dispositivo, modo Hardcore y sin compras integradas.",
      "home.tagFree": "Gratis",
      "home.tagCalendar": "Calendario",
      "home.tagTasks": "Gestión de tareas",
      "home.tasklyBadge": "App · Open Source",
      "home.tasklyDesc": "Aplicación de calendario y gestión de tareas diarias pensada para organizar compromisos y plazos en una interfaz limpia, publicada en GitHub.",
      "home.openProject": "Abrir ficha del proyecto",
      "home.githubRepo": "Repositorio GitHub",
      "home.secComplianceH2": "Documentación legal y verificación de tiendas",
      "home.secComplianceP": "Acceso directo a los documentos normativos para usuarios, revisores de Google Play y redes publicitarias.",
      "home.legalCardH3": "Documentos legales de Locksmith Heist",
      "home.legalCardP": "Consulta la Política de Privacidad (conforme a GDPR y CCPA) y el EULA en versión web legible, o abre los archivos de texto originales.",
      "home.readPrivacy": "Leer Política de Privacidad",
      "home.readEula": "Leer EULA",
      "home.adsCardP": "Archivo oficial utilizado por Google AdMob para verificar la autorización de venta de espacios publicitarios en mis aplicaciones.",
      "home.openAds": "Abrir app-ads.txt",

      "lh.badge": "Puzle / Arcade · Android",
      "lh.lead": "Videojuego móvil de puzles y arcade centrado en mecánicas estilizadas de cerraduras, cajas fuertes, circuitos y taladros, diseñado para funcionar 100% en local sin cuentas ni compras integradas.",
      "lh.storeSoon": "Google Play — Próximamente",
      "modal.close": "Cerrar ventana",
      "lh.legalBtn": "EULA y Privacidad",
      "lh.metaPlatform": "Plataforma",
      "lh.metaModel": "Modelo",
      "lh.metaModelVal": "Gratis · 0 compras integradas",
      "lh.metaSaves": "Guardado",
      "lh.metaSavesVal": "100% local en el dispositivo",
      "lh.specsTitle": "Ficha técnica",
      "lh.specDev": "Desarrollador",
      "lh.specGenre": "Género",
      "lh.specLang": "Idiomas compatibles",
      "lh.specLangVal": "Italiano e Inglés",
      "lh.specAds": "Publicidad y consentimiento",
      "lh.specDocs": "Documentos adjuntos",
      "lh.supportBtn": "Solicitar soporte",
      "lh.featuresH2": "Características del juego",
      "lh.featuresP": "Selecciona una categoría para explorar las mecánicas, la progresión y el enfoque de privacidad de Locksmith Heist.",
      "lh.tab1Title": "Mecánicas de puzle y arcade",
      "lh.tab1Sub": "Cerraduras, cajas fuertes, circuitos y vibración háptica",
      "lh.tab2Title": "Progresión y modo Hardcore",
      "lh.tab2Sub": "Niveles, estrellas, mejores tiempos y cosméticos",
      "lh.tab3Title": "Privacidad primero y cero servidores",
      "lh.tab3Sub": "Guardado local y control de consentimiento GDPR",
      "lh.panel1H3": "Desafíos rápidos de precisión",
      "lh.panel1P": "Cada nivel propone minijuegos estilizados centrados en cerraduras, cajas fuertes, circuitos electrónicos y taladros, creados únicamente con fines de entretenimiento.",
      "lh.panel1Li1": "Respuesta háptica integrada durante los minijuegos, desactivable en Ajustes.",
      "lh.panel1Li2": "Tutoriales integrados y controles de volumen separados para música y efectos.",
      "lh.panel1Li3": "Juega al instante sin crear cuentas ni registros en línea.",
      "lh.panel2H3": "Rejugabilidad sin pagos reales",
      "lh.panel2P": "Todo el contenido desbloqueable se consigue jugando: Locksmith Heist es gratuito y no incluye compras integradas con dinero real.",
      "lh.panel2Li1": "Niveles desbloqueables con puntuación de estrellas, mejores tiempos y modo Hardcore.",
      "lh.panel2Li2": "Monedas virtuales internas (Oro y Gemas), potenciadores, aspectos cosméticos, cofres y trofeos.",
      "lh.panel2Li3": "Vídeos con recompensa opcionales y anuncios intersticiales gestionados con Google AdMob.",
      "lh.panel3H3": "Tu progreso permanece en tu dispositivo",
      "lh.panel3P": "La app no tiene servidores propios y no recopila correos electrónicos, teléfonos, GPS preciso, fotos, contactos ni micrófono.",
      "lh.panel3Li1": "Apodo, progreso y preferencias guardados solo en la memoria privada local de Android.",
      "lh.panel3Li2": "Diálogo certificado de Google UMP para gestionar o revocar el consentimiento en EEE, Reino Unido y Suiza.",
      "lh.panel3Li3": "Verificación de edad exclusivamente en RAM para adaptar los anuncios al GDPR (Art. 8).",
      "lh.legalH2": "Política de Privacidad y EULA de Locksmith Heist",
      "lh.legalP": "Documentos legales oficiales adjuntos a la aplicación, disponibles en formato web (italiano e inglés) o como archivo de texto plano.",
      "lh.privacyUpdated": "Actualizada: 28 de diciembre de 2026",
      "lh.privacyH3": "Política de Privacidad (Privacy Policy)",
      "lh.privacyP": "Detalla qué datos permanecen en local, cómo funcionan Google AdMob y Google UMP, los permisos usados y tus derechos bajo GDPR / CCPA.",
      "lh.eulaVersion": "Versión 1.0",
      "lh.eulaUpdated": "Actualizada: 11 de diciembre de 2026",
      "lh.eulaH3": "Acuerdo de Licencia (EULA / Términos de Servicio)",
      "lh.eulaP": "Regula la licencia de uso, la propiedad intelectual, las monedas virtuales, el aviso lúdico, los anuncios de terceros y la ley aplicable.",
      "lh.fileTxt": "Archivo .txt",
      "lh.permsH2": "Permisos de Android utilizados",
      "lh.permsP": "Locksmith Heist solicita únicamente los permisos mínimos necesarios para el juego y la publicidad.",
      "lh.perm1H3": "Red para anuncios y consentimiento",
      "lh.perm1P": "Usados únicamente para cargar anuncios de Google AdMob y el formulario de consentimiento GDPR/UMP.",
      "lh.perm2H3": "Respuesta háptica",
      "lh.perm2P": "Utilizado para la vibración táctil en los minijuegos, desactivable en cualquier momento en Ajustes.",
      "lh.perm3H3": "Identificador publicitario",
      "lh.perm3P": "Gestionado por el SDK de Google AdMob respetando tus preferencias de consentimiento.",

      "tk.badge": "Productividad · Open Source",
      "tk.lead": "Calendario y gestor de tareas diseñado para mantener compromisos diarios, categorías y plazos en una vista clara e inmediata. Código fuente público en GitHub.",
      "tk.tryPreview": "Probar vista previa UI",
      "tk.metaCategory": "Categoría",
      "tk.metaCategoryVal": "Calendario y Tareas",
      "tk.metaSource": "Código fuente",
      "tk.metaSourceVal": "GitHub público",
      "tk.metaAuthor": "Autor",
      "tk.repoTitle": "Información del repositorio",
      "tk.repoName": "Nombre del proyecto",
      "tk.repoOrg": "Organización",
      "tk.repoDist": "Distribución",
      "tk.repoIssues": "Incidencias y soporte",
      "tk.feedbackBtn": "Enviar comentarios",
      "tk.previewH2": "Vista previa interactiva del calendario",
      "tk.previewP": "Selecciona cualquier día destacado para consultar las tareas programadas y marcar las completadas directamente en la interfaz.",
      "tk.frameTitle": "Taskly · Vista Calendario",
      "tk.monthYear": "Diciembre 2026",
      "tk.daysActive": "4 días con tareas",
      "tk.wdMon": "Lun",
      "tk.wdTue": "Mar",
      "tk.wdWed": "Mié",
      "tk.wdThu": "Jue",
      "tk.wdFri": "Vie",
      "tk.wdSat": "Sáb",
      "tk.wdSun": "Dom",
      "tk.principlesH2": "Principios de diseño",
      "tk.principlesP": "Un flujo directo para planificar el trabajo diario sin saturar la pantalla.",
      "tk.card1H3": "Calendario legible",
      "tk.card1P": "Indicadores de color claros permiten identificar de un vistazo los días con tareas programadas.",
      "tk.card2H3": "Gestión rápida de tareas",
      "tk.card2P": "Lista diaria enfocada con estado de completado inmediato y etiquetas claras por categoría.",
      "tk.card3H3": "Desarrollo abierto en GitHub",
      "tk.card3P": "Puedes revisar el código fuente, clonar el proyecto o seguir las novedades directamente en el repositorio.",
      "tk.goRepo": "Ir al repositorio",

      "legal.privacyH1": "Política de Privacidad",
      "legal.privacyDate": "Última actualización: 28 de diciembre de 2026",
      "legal.eulaH1": "Acuerdo de Licencia (EULA)",
      "legal.eulaDate": "Última actualización: 11 de diciembre de 2026",
      "legal.versionTxt": "Archivo .txt",
      "legal.printPdf": "Imprimir / PDF",
      "legal.esNotice": "La versión oficial global de este documento legal se muestra en inglés (también disponible en italiano)."
    }
  };

  let currentLang = "it";

  function detectInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const paramLang = (params.get("lang") || "").toLowerCase();
    if (SUPPORTED.includes(paramLang)) {
      return paramLang;
    }

    try {
      const saved = localStorage.getItem(LANG_KEY);
      if (saved && SUPPORTED.includes(saved)) {
        return saved;
      }
    } catch {
      // Ignora errori storage
    }

    const browserLangs = navigator.languages && navigator.languages.length
      ? navigator.languages
      : [navigator.language || "it"];

    for (const raw of browserLangs) {
      const code = String(raw).toLowerCase().slice(0, 2);
      if (code === "it") return "it";
      if (code === "es") return "es";
      if (code === "en") return "en";
    }

    return "en";
  }

  function t(key, langOverride) {
    const lang = langOverride || currentLang;
    const dict = TRANSLATIONS[lang] || TRANSLATIONS.it;
    if (Object.prototype.hasOwnProperty.call(dict, key)) {
      return dict[key];
    }
    return TRANSLATIONS.it[key] || key;
  }

  function applyTranslations(lang) {
    currentLang = SUPPORTED.includes(lang) ? lang : "it";
    document.documentElement.lang = currentLang;

    const pageId = document.body.getAttribute("data-page");
    if (pageId) {
      const titleKey = `meta.${pageId}.title`;
      const descKey = `meta.${pageId}.desc`;
      const translatedTitle = t(titleKey);
      if (translatedTitle !== titleKey) {
        document.title = translatedTitle;
      }
      const descMeta = document.querySelector('meta[name="description"]');
      const translatedDesc = t(descKey);
      if (descMeta && translatedDesc !== descKey) {
        descMeta.setAttribute("content", translatedDesc);
      }
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const val = t(key);
      if (val !== key) {
        el.textContent = val;
      }
    });

    document.querySelectorAll("[data-i18n-attr]").forEach((el) => {
      const pairs = el.getAttribute("data-i18n-attr").split(";");
      pairs.forEach((pair) => {
        const [attr, key] = pair.split(":").map((s) => s.trim());
        if (!attr || !key) return;
        const val = t(key);
        if (val !== key) {
          el.setAttribute(attr, val);
        }
      });
    });

    document.querySelectorAll("[data-lang-select]").forEach((select) => {
      select.value = currentLang;
    });

    document.querySelectorAll("[data-lang-choice]").forEach((btn) => {
      btn.setAttribute(
        "aria-pressed",
        String(btn.getAttribute("data-lang-choice") === currentLang)
      );
    });

    window.dispatchEvent(
      new CustomEvent("ml:langchange", { detail: { lang: currentLang } })
    );
  }

  function setLang(lang, persist = true) {
    if (!SUPPORTED.includes(lang)) return;
    if (persist) {
      try {
        localStorage.setItem(LANG_KEY, lang);
      } catch {
        // Ignora errori storage
      }
    }
    applyTranslations(lang);
  }

  function init() {
    document.querySelectorAll("[data-lang-select]").forEach((select) => {
      select.addEventListener("change", () => {
        setLang(select.value, true);
      });
    });

    document.querySelectorAll("[data-lang-choice]").forEach((btn) => {
      btn.addEventListener("click", () => {
        setLang(btn.getAttribute("data-lang-choice"), true);
      });
    });

    const initial = detectInitialLang();
    applyTranslations(initial);
  }

  window.ML_I18N = {
    getLang: () => currentLang,
    setLang,
    t
  };

  document.addEventListener("DOMContentLoaded", init);
})();
