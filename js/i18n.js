/**
 * i18n.js — Rilevamento automatico lingua browser + selettore IT / EN / ES
 */
(function () {
  const LANG_KEY = "ml-portal-lang";
  const SUPPORTED = ["it", "en", "es"];

  const TRANSLATIONS = {
    it: {
      "meta.home.title": "Massimo Liuzzi — Giochi Mobile e Software Indipendente",
      "meta.home.desc": "Massimo Liuzzi — Sviluppatore indipendente di giochi Android e software open source in Italia. Locksmith Heist, Taskly, Privacy Policy, EULA e app-ads.txt.",
      "meta.locksmith.title": "Locksmith Heist — Gioco Mobile Android | Massimo Liuzzi",
      "meta.locksmith.desc": "Locksmith Heist — Gioco mobile puzzle e arcade gratuito per Android di Massimo Liuzzi. Salvataggio locale AES-256, modalità Hardcore, Privacy Policy GDPR ed EULA.",
      "meta.taskly.title": "Taskly — Calendario e Task Open Source | Massimo Liuzzi",
      "meta.taskly.desc": "Taskly — Calendario e gestione attività open source di Massimo Liuzzi. Anteprima interattiva e repository ufficiale su GitHub.",
      "meta.privacy.title": "Privacy Policy — Locksmith Heist | Massimo Liuzzi",
      "meta.privacy.desc": "Informativa sulla Privacy ufficiale di Locksmith Heist — Versione Italiana (GDPR / UE) e English Version (Global / CCPA).",
      "meta.eula.title": "EULA — Locksmith Heist | Massimo Liuzzi",
      "meta.eula.desc": "Contratto di Licenza con l'Utente Finale (EULA v1.0) ufficiale di Locksmith Heist in italiano e inglese.",

      "common.skip": "Vai al contenuto",
      "nav.home": "Home",
      "nav.privacy": "Privacy",
      "nav.privacyFull": "Privacy Policy",
      "nav.eula": "EULA",
      "nav.langLabel": "Seleziona lingua",
      "menu.open": "Apri menu di navigazione",
      "menu.close": "Chiudi menu di navigazione",
      "breadcrumb.projects": "Progetti",
      "modal.close": "Chiudi finestra",

      "footer.projects": "Progetti",
      "footer.contacts": "Contatti",
      "footer.complianceLabel": "Store & Compliance",
      "footer.homeDesc": "Sviluppatore indipendente di applicazioni mobile e software open source, con sede in Italia.",

      // Home
      "home.kicker": "Italia · Sviluppatore indipendente",
      "home.h1": "Giochi mobile e software indipendente",
      "home.lead": "Sono Massimo Liuzzi. Realizzo giochi per Android e strumenti software open source, con documentazione legale e file di verifica store sempre accessibili da questo dominio.",
      "home.ctaContact": "Scrivimi via email",
      "home.secProjectsH2": "Progetti",
      "home.secProjectsP": "Applicazioni e giochi pubblicati o in sviluppo attivo.",
      "home.lhMeta": "Android · Puzzle / Arcade · Gratuito",
      "home.lhDesc": "Gioco mobile di serrature, casseforti e circuiti con salvataggio locale cifrato AES-256, modalità Hardcore e zero acquisti in-app.",
      "home.tkMeta": "Open Source · Calendario e attività",
      "home.tkDesc": "Calendario e gestore di attività quotidiane progettato per organizzare impegni e scadenze, pubblicato su GitHub.",
      "home.openPage": "Apri scheda",
      "home.github": "GitHub",
      "home.secComplianceH2": "Conformità e contatti",
      "home.compPrivacyLabel": "Privacy Policy",
      "home.compPrivacyVal": "Locksmith Heist · GDPR (UE) & CCPA · IT / EN",
      "home.compEulaLabel": "EULA",
      "home.compEulaVal": "Locksmith Heist · Versione 1.0 · IT / EN",
      "home.compAdsLabel": "app-ads.txt",
      "home.compSupportLabel": "Supporto",
      "home.compSupportNote": "Assistenza tecnica e richieste privacy",
      "home.readWeb": "Leggi",
      "home.openRaw": "Apri file",

      // Locksmith Heist
      "lh.kicker": "Android · Puzzle / Arcade · Gratuito",
      "lh.lead": "Videogioco mobile incentrato su meccaniche stilizzate di serrature, casseforti, circuiti e trapani. Funziona interamente in locale sul dispositivo, senza account online e senza acquisti in-app.",
      "lh.storeSoon": "Google Play — In arrivo",
      "lh.legalBtn": "EULA e Privacy",
      "lh.specsTitle": "Scheda tecnica",
      "lh.metaPlatform": "Piattaforma",
      "lh.metaModel": "Modello",
      "lh.metaModelVal": "Gratuito · 0 acquisti in-app",
      "lh.metaSaves": "Salvataggi",
      "lh.metaSavesVal": "Locali · AES-256 + HMAC-SHA256",
      "lh.specDev": "Sviluppatore",
      "lh.specGenre": "Genere",
      "lh.specLang": "Lingue",
      "lh.specLangVal": "Italiano e Inglese",
      "lh.specAds": "Pubblicità e consenso",
      "lh.specDocs": "Documenti",
      "lh.supportBtn": "Richiedi supporto",
      "lh.featuresH2": "Come è costruito",
      "lh.f1Kicker": "01 / Meccaniche",
      "lh.f1H3": "Puzzle e precisione",
      "lh.f1P": "Minigiochi stilizzati su serrature, casseforti, circuiti elettronici e trapani, realizzati a puro scopo ludico.",
      "lh.f1Li1": "Feedback aptico integrato, disattivabile dalle impostazioni",
      "lh.f1Li2": "Tutorial integrati e controlli audio separati",
      "lh.f2Kicker": "02 / Progressione",
      "lh.f2H3": "Modalità Hardcore, zero IAP",
      "lh.f2P": "Tutti i contenuti si sbloccano giocando, senza pagamenti con denaro reale.",
      "lh.f2Li1": "Livelli con stelle, migliori tempi e modalità Hardcore",
      "lh.f2Li2": "Oro, Gemme virtuali, booster, skin cosmetiche e trofei",
      "lh.f3Kicker": "03 / Privacy",
      "lh.f3H3": "Salvataggio 100% locale",
      "lh.f3P": "Nessun server proprietario e nessuna raccolta di email, posizione GPS precisa o contatti.",
      "lh.f3Li1": "Database locale cifrato AES-256 con isolamento profili minori",
      "lh.f3Li2": "Verifica età solo in RAM e consenso Google UMP / TCF v2.2",
      "lh.legalH2": "EULA e Privacy Policy",
      "lh.legalP": "Documenti ufficiali di Locksmith Heist in versione web (Italiano e Inglese) e formato testo originale.",
      "lh.privacyUpdated": "Aggiornata: 28 Dicembre 2026",
      "lh.privacyH3": "Informativa sulla Privacy",
      "lh.privacyP": "Dettagli sui salvataggi locali, Google AdMob, Firebase Analytics & Crashlytics (disattivati di default) e diritti GDPR.",
      "lh.eulaUpdated": "Versione 1.0 · 11 Dicembre 2026",
      "lh.eulaH3": "Contratto di Licenza (EULA)",
      "lh.eulaP": "Condizioni di licenza d'uso, proprietà intellettuale, oggetti virtuali, disclaimer tematico e legge applicabile.",
      "lh.readPrivacy": "Leggi Privacy Policy",
      "lh.readEula": "Leggi EULA",
      "lh.fileTxt": "File .txt",

      // Taskly
      "tk.kicker": "Open Source · Calendario e attività",
      "tk.lead": "Applicazione calendario e gestione delle attività quotidiane pensata per tenere ordinati impegni, categorie e scadenze in un'interfaccia essenziale. Codice sorgente pubblico su GitHub.",
      "tk.openGithub": "Apri su GitHub",
      "tk.feedbackBtn": "Segnala o scrivi",
      "tk.metaCategory": "Categoria",
      "tk.metaCategoryVal": "Calendario e task",
      "tk.metaRepo": "Repository",
      "tk.metaLicense": "Distribuzione",
      "tk.previewH2": "Interfaccia",
      "tk.previewP": "Vista settimanale con barra laterale per programmi, circolari ed email.",
      "tk.frameTitle": "Taskly · Vista calendario",
      "tk.monthYear": "Dicembre 2026",
      "tk.daysActive": "4 giorni attivi",
      "tk.wdMon": "Lun",
      "tk.wdTue": "Mar",
      "tk.wdWed": "Mer",
      "tk.wdThu": "Gio",
      "tk.wdFri": "Ven",
      "tk.wdSat": "Sab",
      "tk.wdSun": "Dom",
      "tk.detailsH2": "Struttura del progetto",
      "tk.d1Kicker": "01 / Calendario",
      "tk.d1H3": "Vista mensile leggibile",
      "tk.d1P": "Indicatori discreti evidenziano a colpo d'occhio i giorni con attività pianificate.",
      "tk.d2Kicker": "02 / Attività",
      "tk.d2H3": "Lista giornaliera mirata",
      "tk.d2P": "Spunta immediata dello stato di completamento e suddivisione chiara per categoria.",
      "tk.d3Kicker": "03 / Codice",
      "tk.d3H3": "Pubblicato su GitHub",
      "tk.d3P": "Codice sorgente ispezionabile e clonabile direttamente dalla repository ufficiale.",
      "tk.goRepo": "Vai alla repository",

      // Legal pages
      "legal.privacyH1": "Informativa sulla Privacy",
      "legal.privacyDate": "Ultimo aggiornamento: 28 Dicembre 2026",
      "legal.eulaH1": "Contratto di Licenza (EULA)",
      "legal.eulaDate": "Versione 1.0 · Ultimo aggiornamento: 11 Dicembre 2026",
      "legal.versionTxt": "Apri file .txt",
      "legal.printPdf": "Stampa / PDF",
      "legal.esNotice": ""
    },

    en: {
      "meta.home.title": "Massimo Liuzzi — Independent Mobile Games & Software",
      "meta.home.desc": "Massimo Liuzzi — Independent Android game and open-source software developer in Italy. Locksmith Heist, Taskly, Privacy Policy, EULA, and app-ads.txt.",
      "meta.locksmith.title": "Locksmith Heist — Android Puzzle & Arcade Game | Massimo Liuzzi",
      "meta.locksmith.desc": "Locksmith Heist — Free Android puzzle & arcade game by Massimo Liuzzi. AES-256 local saves, Hardcore mode, GDPR Privacy Policy, and EULA.",
      "meta.taskly.title": "Taskly — Open Source Calendar & Task Manager | Massimo Liuzzi",
      "meta.taskly.desc": "Taskly — Open-source calendar and daily task manager by Massimo Liuzzi. Interactive preview and GitHub repository.",
      "meta.privacy.title": "Privacy Policy — Locksmith Heist | Massimo Liuzzi",
      "meta.privacy.desc": "Official Privacy Policy for Locksmith Heist — Italian (GDPR / EU) and English (Global / CCPA) versions.",
      "meta.eula.title": "EULA — Locksmith Heist | Massimo Liuzzi",
      "meta.eula.desc": "Official End-User License Agreement (EULA v1.0) for Locksmith Heist in Italian and English.",

      "common.skip": "Skip to content",
      "nav.home": "Home",
      "nav.privacy": "Privacy",
      "nav.privacyFull": "Privacy Policy",
      "nav.eula": "EULA",
      "nav.langLabel": "Select language",
      "menu.open": "Open navigation menu",
      "menu.close": "Close navigation menu",
      "breadcrumb.projects": "Projects",
      "modal.close": "Close dialog",

      "footer.projects": "Projects",
      "footer.contacts": "Contact",
      "footer.complianceLabel": "Store & Compliance",
      "footer.homeDesc": "Independent mobile app and open-source software developer based in Italy.",

      "home.kicker": "Italy · Independent developer",
      "home.h1": "Independent mobile games and software",
      "home.lead": "I am Massimo Liuzzi. I build Android games and open-source tools, with store-required legal documentation and verification files hosted directly on this domain.",
      "home.ctaContact": "Email me",
      "home.secProjectsH2": "Projects",
      "home.secProjectsP": "Released and actively developed games and applications.",
      "home.lhMeta": "Android · Puzzle / Arcade · Free",
      "home.lhDesc": "Mobile lock, safe, and circuit puzzle game with AES-256 encrypted local saves, Hardcore mode, and zero in-app purchases.",
      "home.tkMeta": "Open Source · Calendar & tasks",
      "home.tkDesc": "Calendar and daily task manager built to keep schedules and deadlines organized in a clean interface, hosted on GitHub.",
      "home.openPage": "View project",
      "home.github": "GitHub",
      "home.secComplianceH2": "Compliance & contact",
      "home.compPrivacyLabel": "Privacy Policy",
      "home.compPrivacyVal": "Locksmith Heist · GDPR (EU) & CCPA · IT / EN",
      "home.compEulaLabel": "EULA",
      "home.compEulaVal": "Locksmith Heist · Version 1.0 · IT / EN",
      "home.compAdsLabel": "app-ads.txt",
      "home.compSupportLabel": "Support",
      "home.compSupportNote": "Technical support & privacy inquiries",
      "home.readWeb": "Read",
      "home.openRaw": "Open file",

      "lh.kicker": "Android · Puzzle / Arcade · Free",
      "lh.lead": "Mobile game built around stylized locks, safes, circuits, and drills. Runs completely locally on your device with no online accounts and no in-app purchases.",
      "lh.storeSoon": "Google Play — Coming soon",
      "lh.legalBtn": "EULA & Privacy",
      "lh.specsTitle": "Technical specs",
      "lh.metaPlatform": "Platform",
      "lh.metaModel": "Model",
      "lh.metaModelVal": "Free · 0 in-app purchases",
      "lh.metaSaves": "Saves",
      "lh.metaSavesVal": "Local · AES-256 + HMAC-SHA256",
      "lh.specDev": "Developer",
      "lh.specGenre": "Genre",
      "lh.specLang": "Languages",
      "lh.specLangVal": "Italian & English",
      "lh.specAds": "Ads & consent",
      "lh.specDocs": "Documents",
      "lh.supportBtn": "Request support",
      "lh.featuresH2": "How it works",
      "lh.f1Kicker": "01 / Mechanics",
      "lh.f1H3": "Precision puzzles",
      "lh.f1P": "Stylized minigames focused on locks, safes, electronic circuits, and drills, designed purely for entertainment.",
      "lh.f1Li1": "Built-in haptic feedback, toggleable in Settings",
      "lh.f1Li2": "Interactive tutorials and separate audio volume controls",
      "lh.f2Kicker": "02 / Progression",
      "lh.f2H3": "Hardcore mode, zero IAP",
      "lh.f2P": "All unlockable items are earned through gameplay with no real-money payments.",
      "lh.f2Li1": "Levels with star ratings, best times, and Hardcore mode",
      "lh.f2Li2": "Virtual Gold & Gems, boosters, cosmetic skins, and trophies",
      "lh.f3Kicker": "03 / Privacy",
      "lh.f3H3": "100% local saves",
      "lh.f3P": "No backend servers and no collection of emails, precise GPS location, or contacts.",
      "lh.f3Li1": "AES-256 encrypted local database with child-profile isolation",
      "lh.f3Li2": "RAM-only age check and Google UMP / IAB TCF v2.2 consent",
      "lh.legalH2": "EULA & Privacy Policy",
      "lh.legalP": "Official Locksmith Heist legal documents available as web pages (Italian & English) and plain-text files.",
      "lh.privacyUpdated": "Updated: December 28, 2026",
      "lh.privacyH3": "Privacy Policy",
      "lh.privacyP": "Details on encrypted local saves, Google AdMob, Firebase Analytics & Crashlytics (off by default), and GDPR rights.",
      "lh.eulaUpdated": "Version 1.0 · December 11, 2026",
      "lh.eulaH3": "End-User License Agreement (EULA)",
      "lh.eulaP": "Limited license grant, intellectual property, virtual items, fictional gameplay disclaimer, and governing law.",
      "lh.readPrivacy": "Read Privacy Policy",
      "lh.readEula": "Read EULA",
      "lh.fileTxt": "Raw .txt",

      "tk.kicker": "Open Source · Calendar & tasks",
      "tk.lead": "Calendar and daily task manager designed to keep schedules, categories, and deadlines in one focused view. Source code publicly available on GitHub.",
      "tk.openGithub": "Open on GitHub",
      "tk.feedbackBtn": "Send feedback",
      "tk.metaCategory": "Category",
      "tk.metaCategoryVal": "Calendar & tasks",
      "tk.metaRepo": "Repository",
      "tk.metaLicense": "Distribution",
      "tk.previewH2": "Interface",
      "tk.previewP": "Weekly calendar view with sidebar for schedules, notices, and email.",
      "tk.frameTitle": "Taskly · Calendar view",
      "tk.monthYear": "December 2026",
      "tk.daysActive": "4 active days",
      "tk.wdMon": "Mon",
      "tk.wdTue": "Tue",
      "tk.wdWed": "Wed",
      "tk.wdThu": "Thu",
      "tk.wdFri": "Fri",
      "tk.wdSat": "Sat",
      "tk.wdSun": "Sun",
      "tk.detailsH2": "Project overview",
      "tk.d1Kicker": "01 / Calendar",
      "tk.d1H3": "Scannable monthly view",
      "tk.d1P": "Quiet day markers highlight dates with scheduled tasks at a glance.",
      "tk.d2Kicker": "02 / Tasks",
      "tk.d2H3": "Focused daily checklist",
      "tk.d2P": "Instant completion toggle with clear category tags for each task.",
      "tk.d3Kicker": "03 / Source",
      "tk.d3H3": "Published on GitHub",
      "tk.d3P": "Inspect the source code, clone the repository, or follow updates directly on GitHub.",
      "tk.goRepo": "Visit repository",

      "legal.privacyH1": "Privacy Policy",
      "legal.privacyDate": "Last updated: December 28, 2026",
      "legal.eulaH1": "End-User License Agreement (EULA)",
      "legal.eulaDate": "Version 1.0 · Last updated: December 11, 2026",
      "legal.versionTxt": "Open .txt file",
      "legal.printPdf": "Print / PDF",
      "legal.esNotice": ""
    },

    es: {
      "meta.home.title": "Massimo Liuzzi — Juegos Móviles y Software Independiente",
      "meta.home.desc": "Massimo Liuzzi — Desarrollador independiente de juegos Android y software de código abierto en Italia. Locksmith Heist, Taskly, Privacidad, EULA y app-ads.txt.",
      "meta.locksmith.title": "Locksmith Heist — Juego Móvil Android | Massimo Liuzzi",
      "meta.locksmith.desc": "Locksmith Heist — Juego móvil gratuito de puzles y arcade para Android de Massimo Liuzzi. Guardado local AES-256, modo Hardcore, Política de Privacidad y EULA.",
      "meta.taskly.title": "Taskly — Calendario y Tareas Open Source | Massimo Liuzzi",
      "meta.taskly.desc": "Taskly — Calendario y gestor de tareas de código abierto por Massimo Liuzzi. Vista previa interactiva y repositorio oficial en GitHub.",
      "meta.privacy.title": "Política de Privacidad — Locksmith Heist | Massimo Liuzzi",
      "meta.privacy.desc": "Política de Privacidad oficial de Locksmith Heist — Versiones oficiales en italiano (GDPR / UE) e inglés (Global / CCPA).",
      "meta.eula.title": "EULA — Locksmith Heist | Massimo Liuzzi",
      "meta.eula.desc": "Acuerdo de Licencia de Usuario Final (EULA v1.0) oficial de Locksmith Heist en italiano e inglés.",

      "common.skip": "Ir al contenido",
      "nav.home": "Inicio",
      "nav.privacy": "Privacidad",
      "nav.privacyFull": "Política de Privacidad",
      "nav.eula": "EULA",
      "nav.langLabel": "Seleccionar idioma",
      "menu.open": "Abrir menú de navegación",
      "menu.close": "Cerrar menú de navegación",
      "breadcrumb.projects": "Proyectos",
      "modal.close": "Cerrar ventana",

      "footer.projects": "Proyectos",
      "footer.contacts": "Contacto",
      "footer.complianceLabel": "Store & Compliance",
      "footer.homeDesc": "Desarrollador independiente de aplicaciones móviles y software de código abierto con sede en Italia.",

      "home.kicker": "Italia · Desarrollador independiente",
      "home.h1": "Juegos móviles y software independiente",
      "home.lead": "Soy Massimo Liuzzi. Desarrollo juegos para Android y herramientas de código abierto, con documentación legal y archivos de verificación para tiendas accesibles desde este dominio.",
      "home.ctaContact": "Escribir por correo",
      "home.secProjectsH2": "Proyectos",
      "home.secProjectsP": "Aplicaciones y juegos publicados o en desarrollo activo.",
      "home.lhMeta": "Android · Puzle / Arcade · Gratis",
      "home.lhDesc": "Juego móvil de cerraduras, cajas fuertes y circuitos con guardado local cifrado AES-256, modo Hardcore y cero compras integradas.",
      "home.tkMeta": "Open Source · Calendario y tareas",
      "home.tkDesc": "Calendario y gestor de tareas diarias pensado para organizar compromisos y plazos en una interfaz clara, publicado en GitHub.",
      "home.openPage": "Ver ficha",
      "home.github": "GitHub",
      "home.secComplianceH2": "Cumplimiento y contacto",
      "home.compPrivacyLabel": "Privacidad",
      "home.compPrivacyVal": "Locksmith Heist · GDPR (UE) & CCPA · IT / EN",
      "home.compEulaLabel": "EULA",
      "home.compEulaVal": "Locksmith Heist · Versión 1.0 · IT / EN",
      "home.compAdsLabel": "app-ads.txt",
      "home.compSupportLabel": "Soporte",
      "home.compSupportNote": "Asistencia técnica y consultas de privacidad",
      "home.readWeb": "Leer",
      "home.openRaw": "Abrir archivo",

      "lh.kicker": "Android · Puzle / Arcade · Gratis",
      "lh.lead": "Videojuego móvil centrado en mecánicas estilizadas de cerraduras, cajas fuertes, circuitos y taladros. Funciona completamente en local sin cuentas en línea ni compras integradas.",
      "lh.storeSoon": "Google Play — Próximamente",
      "lh.legalBtn": "EULA y Privacidad",
      "lh.specsTitle": "Ficha técnica",
      "lh.metaPlatform": "Plataforma",
      "lh.metaModel": "Modelo",
      "lh.metaModelVal": "Gratis · 0 compras integradas",
      "lh.metaSaves": "Guardado",
      "lh.metaSavesVal": "Local · AES-256 + HMAC-SHA256",
      "lh.specDev": "Desarrollador",
      "lh.specGenre": "Género",
      "lh.specLang": "Idiomas",
      "lh.specLangVal": "Italiano e Inglés",
      "lh.specAds": "Publicidad y consentimiento",
      "lh.specDocs": "Documentos",
      "lh.supportBtn": "Solicitar soporte",
      "lh.featuresH2": "Cómo funciona",
      "lh.f1Kicker": "01 / Mecánicas",
      "lh.f1H3": "Puzles de precisión",
      "lh.f1P": "Minijuegos estilizados sobre cerraduras, cajas fuertes, circuitos electrónicos y taladros, diseñados solo para entretenimiento.",
      "lh.f1Li1": "Vibración háptica integrada, desactivable en Ajustes",
      "lh.f1Li2": "Tutoriales integrados y controles de volumen separados",
      "lh.f2Kicker": "02 / Progresión",
      "lh.f2H3": "Modo Hardcore, sin IAP",
      "lh.f2P": "Todo el contenido se desbloquea jugando, sin pagos con dinero real.",
      "lh.f2Li1": "Niveles con estrellas, mejores tiempos y modo Hardcore",
      "lh.f2Li2": "Oro, Gemas virtuales, potenciadores, aspectos y trofeos",
      "lh.f3Kicker": "03 / Privacidad",
      "lh.f3H3": "Guardado 100% local",
      "lh.f3P": "Sin servidores propios ni recopilación de correos, GPS preciso o contactos.",
      "lh.f3Li1": "Base local cifrada AES-256 con aislamiento de perfiles menores",
      "lh.f3Li2": "Control de edad solo en RAM y consentimiento Google UMP / TCF v2.2",
      "lh.legalH2": "EULA y Política de Privacidad",
      "lh.legalP": "Documentos legales oficiales de Locksmith Heist en versión web (italiano e inglés) y archivo de texto original.",
      "lh.privacyUpdated": "Actualizada: 28 de diciembre de 2026",
      "lh.privacyH3": "Política de Privacidad",
      "lh.privacyP": "Detalles sobre guardado local cifrado, Google AdMob, Firebase Analytics y Crashlytics (desactivados por defecto) y derechos GDPR.",
      "lh.eulaUpdated": "Versión 1.0 · 11 de diciembre de 2026",
      "lh.eulaH3": "Acuerdo de Licencia (EULA)",
      "lh.eulaP": "Licencia de uso, propiedad intelectual, objetos virtuales, aviso temático y ley aplicable.",
      "lh.readPrivacy": "Leer Privacidad",
      "lh.readEula": "Leer EULA",
      "lh.fileTxt": "Archivo .txt",

      "tk.kicker": "Open Source · Calendario y tareas",
      "tk.lead": "Aplicación de calendario y gestión de tareas diarias pensada para mantener ordenados compromisos, categorías y plazos en una vista clara. Código fuente público en GitHub.",
      "tk.openGithub": "Abrir en GitHub",
      "tk.feedbackBtn": "Enviar comentarios",
      "tk.metaCategory": "Categoría",
      "tk.metaCategoryVal": "Calendario y tareas",
      "tk.metaRepo": "Repositorio",
      "tk.metaLicense": "Distribución",
      "tk.previewH2": "Interfaz",
      "tk.previewP": "Vista semanal del calendario con panel lateral para programas, circulares y correo.",
      "tk.frameTitle": "Taskly · Vista calendario",
      "tk.monthYear": "Diciembre 2026",
      "tk.daysActive": "4 días activos",
      "tk.wdMon": "Lun",
      "tk.wdTue": "Mar",
      "tk.wdWed": "Mié",
      "tk.wdThu": "Jue",
      "tk.wdFri": "Vie",
      "tk.wdSat": "Sáb",
      "tk.wdSun": "Dom",
      "tk.detailsH2": "Estructura del proyecto",
      "tk.d1Kicker": "01 / Calendario",
      "tk.d1H3": "Vista mensual clara",
      "tk.d1P": "Marcadores discretos destacan de un vistazo los días con tareas programadas.",
      "tk.d2Kicker": "02 / Tareas",
      "tk.d2H3": "Lista diaria enfocada",
      "tk.d2P": "Control inmediato de completado y etiquetas claras por categoría.",
      "tk.d3Kicker": "03 / Código",
      "tk.d3H3": "Publicado en GitHub",
      "tk.d3P": "Consulta el código fuente, clona el repositorio o sigue las novedades en GitHub.",
      "tk.goRepo": "Ir al repositorio",

      "legal.privacyH1": "Política de Privacidad",
      "legal.privacyDate": "Última actualización: 28 de diciembre de 2026",
      "legal.eulaH1": "Acuerdo de Licencia (EULA)",
      "legal.eulaDate": "Versión 1.0 · Última actualización: 11 de diciembre de 2026",
      "legal.versionTxt": "Abrir archivo .txt",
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
      // Storage non disponibile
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
        // Storage non disponibile
      }
    }
    applyTranslations(lang);
  }

  function init() {
    document.querySelectorAll("[data-lang-choice]").forEach((btn) => {
      btn.addEventListener("click", () => {
        setLang(btn.getAttribute("data-lang-choice"), true);
      });
    });

    applyTranslations(detectInitialLang());
  }

  window.ML_I18N = {
    getLang: () => currentLang,
    setLang,
    t
  };

  document.addEventListener("DOMContentLoaded", init);
})();
