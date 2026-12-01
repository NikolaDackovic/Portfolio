/* =========================================================
   Sadržaj sajta: prevodi, stack, projekti, put.
   Nov projekat = nov objekat u FEATURED ili PROJECTS.
   ========================================================= */

const GH = 'https://github.com/NikolaDackovic/';

const I18N = {
    sr: {
        skip: 'Preskoči na sadržaj',
        nav: { about: 'O meni', stack: 'Stack', projects: 'Projekti', journey: 'Put', contact: 'Kontakt', cta: 'Zaposli me' },
        hero: {
            status: 'Dostupan za posao — Beograd / remote',
            title: 'Frontend developer koji gradi <em>kompletne proizvode.</em>',
            lead: 'Ja sam <strong>Nikola Dacković</strong>. Pravim brze i pregledne interfejse u Reactu i TypeScriptu, a kada projekat traži, i API, bazu i sve između.',
            ctaWork: 'Pogledaj projekte',
            ctaCv: 'Preuzmi CV',
            now: 'Trenutno radim na'
        },
        stats: {
            repos: 'javnih repozitorijuma',
            products: 'proizvoda u TypeScriptu',
            tests: 'automatskih testova',
            hours: 'sati kurseva'
        },
        about: {
            title: 'O meni',
            big: 'Volim kad stvari <em>stvarno rade</em>, a ne samo da lepo izgledaju na screenshotu.',
            p1: 'Frontend sam počeo da učim početkom 2025. godine, paralelno sa završetkom studija finansijskog menadžmenta. Prvo HTML i CSS, onda mnogo JavaScripta, pa React. Svaku novu stvar sam odmah pretvarao u mali projekat, jer tako najbolje učim.',
            p2: 'Danas pravim veće stvari: kasu za restorane sa ekranom za kuhinju i štampom bonova, platformu za teretanu sa mobilnom aplikacijom, alat za titlove koji radi bez interneta i multimediju za sopstveni auto. Pišem testove, dokumentaciju i razmišljam o tome ko će aplikaciju zaista koristiti.',
            p3: 'Tražim tim u kome mogu da doprinesem od prvog dana i da učim od ljudi iskusnijih od sebe. Pozadina u finansijama mi pomaže da razumem poslovnu stranu proizvoda, ne samo kod.'
        },
        facts: {
            location: 'Lokacija', locationV: 'Beograd, Srbija',
            role: 'Tražim', roleV: 'Frontend / Full-stack poziciju',
            edu: 'Obrazovanje', eduV: 'Finansijski menadžment, 2025',
            langs: 'Jezici', langsV: 'Srpski (maternji), engleski',
            time: 'Lokalno vreme'
        },
        values: {
            v1t: 'Proizvod, ne demo',
            v1d: 'Pravim aplikacije koje rešavaju konkretan problem: smene konobara, ulaz u teretanu preko QR koda, titlove za seriju. Demo podaci nisu cilj, cilj je da radi u stvarnom svetu.',
            v2t: 'Detalji u interfejsu',
            v2d: 'Stanja učitavanja, prazni ekrani, greške, tastatura, mobilni prikaz. Upravo ti sitni detalji odvajaju aplikaciju koju ljudi trpe od one koju rado koriste.',
            v3t: 'Testovi i dokumentacija',
            v3d: 'Servio ima 190+ testova, Titlo 250+. README, odluke i plan razvoja pišem paralelno sa kodom, da bi i neko drugi mogao da nastavi tamo gde sam stao.'
        },
        stack: { title: 'Stack i veštine', sub: 'Alati koje koristim u stvarnim projektima, ne samo na kursevima.' },
        projects: {
            title: 'Izabrani projekti',
            sub: 'Od prvih JavaScript igrica do POS sistema i mobilne aplikacije.',
            moreTitle: 'Projekti sa učenja',
            code: 'Kod',
            live: 'Uživo',
            soon: 'U razvoju',
            private: 'Lokalna aplikacija',
            liveBadge: 'Live demo'
        },
        filters: { all: 'Svi' },
        journey: { title: 'Put do sada', sub: 'Kako sam od prve HTML stranice stigao do proizvoda sa stotinama testova.' },
        edu: {
            school: 'Visoka poslovna škola, Beograd',
            schoolD: 'Finansijski menadžment · 2025',
            course1: 'Frontend razvoj — Udemy',
            course1D: 'HTML, CSS, JavaScript, React · 300+ sati',
            course2: 'SQL osnove — Udemy',
            course2D: 'Upiti, JOIN-ovi, dizajn baze'
        },
        contact: {
            title: 'Hajde da napravimo nešto <em>zajedno.</em>',
            lead: 'Otvoren sam za stalni posao, praksu ili saradnju na projektu. Najbrže odgovaram na email, obično istog dana.',
            phone: 'Telefon',
            socials: 'Mreže'
        },
        form: {
            name: 'Ime', email: 'Email', message: 'Poruka',
            send: 'Pošalji poruku',
            note: 'Poruka se otvara u vašem email klijentu, spremna za slanje.',
            errName: 'Unesite ime.',
            errEmail: 'Unesite ispravan email.',
            errMessage: 'Poruka je prazna.',
            subject: 'Poruka sa portfolija',
            ok: 'Otvaram email klijent…',
            copied: 'Email kopiran'
        },
        footer: { rights: 'Sva prava zadržana.', made: 'Dizajnirano i kodirano u Beogradu.' }
    },

    en: {
        skip: 'Skip to content',
        nav: { about: 'About', stack: 'Stack', projects: 'Projects', journey: 'Journey', contact: 'Contact', cta: 'Hire me' },
        hero: {
            status: 'Available for work — Belgrade / remote',
            title: 'Frontend developer building <em>complete products.</em>',
            lead: 'I\'m <strong>Nikola Dacković</strong>. I build fast, clear interfaces with React and TypeScript, and when a project needs it, the API, the database and everything in between.',
            ctaWork: 'View projects',
            ctaCv: 'Download CV',
            now: 'Currently working on'
        },
        stats: {
            repos: 'public repositories',
            products: 'TypeScript products',
            tests: 'automated tests',
            hours: 'hours of courses'
        },
        about: {
            title: 'About me',
            big: 'I like things that <em>actually work</em>, not just things that look good in a screenshot.',
            p1: 'I started learning frontend in early 2025, while finishing my degree in financial management. HTML and CSS first, then a lot of JavaScript, then React. I turned every new concept into a small project right away, because that\'s how I learn best.',
            p2: 'Today I build bigger things: a point-of-sale system for restaurants with a kitchen display and ticket printing, a gym platform with a mobile app, a subtitle tool that runs fully offline, and an infotainment system for my own car. I write tests and documentation, and I think about who will actually use the app.',
            p3: 'I\'m looking for a team where I can contribute from day one and learn from people more experienced than me. My finance background helps me understand the business side of a product, not just the code.'
        },
        facts: {
            location: 'Location', locationV: 'Belgrade, Serbia',
            role: 'Looking for', roleV: 'Frontend / Full-stack role',
            edu: 'Education', eduV: 'Financial Management, 2025',
            langs: 'Languages', langsV: 'Serbian (native), English',
            time: 'Local time'
        },
        values: {
            v1t: 'Products, not demos',
            v1d: 'I build apps that solve a specific problem: waiter shifts, QR gym check-in, subtitles for a TV show. Demo data isn\'t the goal; working in the real world is.',
            v2t: 'Interface details',
            v2d: 'Loading states, empty screens, errors, keyboard, mobile. Those small details are what separate an app people tolerate from one they enjoy.',
            v3t: 'Tests and documentation',
            v3d: 'Servio has 190+ tests, Titlo 250+. I write READMEs, decisions and roadmaps alongside the code, so someone else can pick up where I left off.'
        },
        stack: { title: 'Stack & skills', sub: 'Tools I use in real projects, not just in courses.' },
        projects: {
            title: 'Selected work',
            sub: 'From my first JavaScript games to a POS system and a mobile app.',
            moreTitle: 'Learning projects',
            code: 'Code',
            live: 'Live',
            soon: 'In development',
            private: 'Local app',
            liveBadge: 'Live demo'
        },
        filters: { all: 'All' },
        journey: { title: 'The journey so far', sub: 'How I went from my first HTML page to products with hundreds of tests.' },
        edu: {
            school: 'College of Business Studies, Belgrade',
            schoolD: 'Financial Management · 2025',
            course1: 'Frontend Development — Udemy',
            course1D: 'HTML, CSS, JavaScript, React · 300+ hours',
            course2: 'SQL Fundamentals — Udemy',
            course2D: 'Queries, JOINs, database design'
        },
        contact: {
            title: 'Let\'s build something <em>together.</em>',
            lead: 'I\'m open to full-time roles, internships or project work. Email is the fastest way to reach me, I usually reply the same day.',
            phone: 'Phone',
            socials: 'Elsewhere'
        },
        form: {
            name: 'Name', email: 'Email', message: 'Message',
            send: 'Send message',
            note: 'Your message opens in your email client, ready to send.',
            errName: 'Please enter your name.',
            errEmail: 'Please enter a valid email.',
            errMessage: 'Message is empty.',
            subject: 'Message from portfolio',
            ok: 'Opening your email client…',
            copied: 'Email copied'
        },
        footer: { rights: 'All rights reserved.', made: 'Designed and coded in Belgrade.' }
    }
};

/* ---------- Stack ---------- */
const STACK = [
    {
        icon: 'fa-solid fa-layer-group',
        title: { sr: 'Frontend', en: 'Frontend' },
        items: [
            ['fa-brands fa-react', 'React'], ['', 'TypeScript'], ['fa-brands fa-js', 'JavaScript ES6+'],
            ['fa-brands fa-html5', 'HTML5'], ['fa-brands fa-css3-alt', 'CSS3 / Sass'], ['', 'Tailwind CSS'],
            ['', 'Vite'], ['', 'Framer Motion'], ['', 'Three.js / R3F'], ['', 'PWA']
        ]
    },
    {
        icon: 'fa-solid fa-mobile-screen',
        title: { sr: 'Mobilno i desktop', en: 'Mobile & desktop' },
        items: [
            ['fa-brands fa-react', 'React Native'], ['', 'Expo'], ['fa-brands fa-windows', 'Windows installer'],
            ['', 'Offline-first'], ['', 'Touch UI (1280×720)'], ['fa-solid fa-language', 'i18n (sr / en / ru)']
        ]
    },
    {
        icon: 'fa-solid fa-server',
        title: { sr: 'Backend', en: 'Backend' },
        items: [
            ['fa-brands fa-node-js', 'Node.js'], ['', 'Express'], ['', 'NestJS'], ['', 'REST / OpenAPI'],
            ['', 'WebSocket'], ['', 'zod'], ['fa-solid fa-print', 'ESC/POS']
        ]
    },
    {
        icon: 'fa-solid fa-database',
        title: { sr: 'Baze podataka', en: 'Databases' },
        items: [
            ['', 'PostgreSQL'], ['', 'SQL'], ['', 'Supabase + RLS'], ['', 'Drizzle ORM'], ['', 'Kysely'], ['', 'SQLite']
        ]
    },
    {
        icon: 'fa-solid fa-wand-magic-sparkles',
        title: { sr: 'AI integracije', en: 'AI integrations' },
        items: [
            ['', 'OpenAI API'], ['', 'Gemini API'], ['', 'Whisper (lokalno)'], ['', 'Transformers.js'], ['', 'Web scraping']
        ]
    },
    {
        icon: 'fa-solid fa-screwdriver-wrench',
        title: { sr: 'Alati i proces', en: 'Tooling & process' },
        items: [
            ['fa-brands fa-git-alt', 'Git'], ['fa-brands fa-github', 'GitHub'], ['', 'Vitest'], ['', 'Playwright'],
            ['', 'pnpm / Turborepo'], ['fa-brands fa-docker', 'Docker'], ['', 'ESLint / oxlint'], ['fa-brands fa-figma', 'Figma']
        ]
    }
];

/* ---------- Istaknuti projekti ----------
   media: { img: 'putanja' } ili { cover: 'pos' | 'phone' | 'terminal' | 'travel' } */
const FEATURED = [
    {
        id: 'servio',
        color: '#ff5f2e',
        title: 'Servio',
        year: '2026',
        type: { sr: 'POS sistem', en: 'Point of sale' },
        status: 'dev',
        desc: {
            sr: 'Modularna kasa za restorane i hotele: kucanje i naplata, backoffice, ekran za kuhinju (KDS), štampa bonova i lager. Kasa se instalira na Windows i radi i bez interneta.',
            en: 'A modular POS for restaurants and hotels: ordering and payments, back office, kitchen display (KDS), ticket printing and inventory. The till installs on Windows and works offline.'
        },
        points: {
            sr: ['Mapa stolova, ture, prebacivanje i storno uz PIN konobara', 'KDS u realnom vremenu preko WebSocketa i Print Bridge za ESC/POS štampače', 'Lager sa normativima, popisom i automatskim utroškom; 190+ testova'],
            en: ['Table map, split checks, transfers and voids with waiter PIN', 'Real-time KDS over WebSocket and a Print Bridge for ESC/POS printers', 'Inventory with recipes, stock counts and auto consumption; 190+ tests']
        },
        stack: ['TypeScript', 'React', 'NestJS', 'PostgreSQL', 'Drizzle', 'WebSocket'],
        repo: GH + 'Servio-app',
        media: { cover: 'pos', label: 'servio · kasa' }
    },
    {
        id: 'metis',
        color: '#c6f24e',
        title: 'Metis Fit',
        year: '2026',
        type: { sr: 'Platforma za teretanu', en: 'Gym platform' },
        status: 'dev',
        desc: {
            sr: 'Digitalni klub za teretanu: mobilna aplikacija za članove (iOS/Android), admin panel za osoblje, javni sajt i zajednički backend u jednom monorepou.',
            en: 'A digital club for a gym: a member mobile app (iOS/Android), a staff admin panel, a public website and a shared backend in one monorepo.'
        },
        points: {
            sr: ['Ulaz preko QR koda, ormarići, grupni treninzi i treneri', 'Dnevnik treninga, napredak, InBody i plan ishrane uz AI', 'Bezbednost na nivou baze (RLS), deljene zod šeme, prevodi sr / en / ru'],
            en: ['QR check-in, lockers, group classes and trainers', 'Workout log, progress tracking, InBody and an AI meal plan', 'Row-level security, shared zod schemas, sr / en / ru translations']
        },
        stack: ['React Native', 'Expo', 'React', 'Express', 'PostgreSQL', 'Supabase', 'Turborepo'],
        repo: GH + 'Metis-Fit',
        media: { cover: 'phone', label: 'metis fit · app' }
    },
    {
        id: 'titlo',
        color: '#7c83ff',
        title: 'Titlo',
        year: '2026',
        type: { sr: 'Studio za titlove', en: 'Subtitle studio' },
        status: 'local',
        desc: {
            sr: 'Alat za titlove filmova, serija i podkasta: govor u tekst, prevod sa engleskog i lokalizacija za srpski (latinica i ćirilica), hrvatski i bosanski. Sve radi na računaru, bez clouda.',
            en: 'A subtitle tool for films, shows and podcasts: speech to text, translation from English and localization for Serbian (Latin and Cyrillic), Croatian and Bosnian. Everything runs locally, no cloud.'
        },
        points: {
            sr: ['Whisper transkripcija i mašinski prevod direktno u pregledaču', 'Kontrola kvaliteta koja objašnjava upozorenja umesto da briše tekst', '256 testova, uključujući performanse sa 2.000 titlova'],
            en: ['Whisper transcription and machine translation right in the browser', 'Quality checks that explain warnings instead of deleting text', '256 tests, including performance with 2,000 subtitles']
        },
        stack: ['TypeScript', 'React', 'Transformers.js', 'SQLite', 'Vitest'],
        repo: GH + 'Titlo',
        media: { img: './src/assets/projects/titlo.jpg', label: 'titlo · studio' }
    },
    {
        id: 'caros',
        color: '#2aa7ff',
        title: 'Car OS',
        year: '2026',
        type: { sr: 'Infotainment', en: 'Infotainment' },
        status: 'local',
        desc: {
            sr: 'Multimedija za moj Golf VII, po uzoru na fabrički VW sistem. Interfejs za ekran osetljiv na dodir 1280×720 koji će raditi na Linux mini računaru u autu.',
            en: 'An infotainment system for my Golf VII, modeled on the factory VW unit. A 1280×720 touchscreen interface that will run on a Linux mini PC in the car.'
        },
        points: {
            sr: ['Navigacija, FM/DAB radio, medija, telefon i instrumenti', 'Fizički tasteri mapirani preko HID događaja, režimi Dan / Noć', '3D prikaz vozila u Three.js i animacije u Framer Motionu'],
            en: ['Navigation, FM/DAB radio, media, phone and gauges', 'Physical buttons mapped via HID events, Day / Night modes', '3D car view in Three.js and Framer Motion animations']
        },
        stack: ['TypeScript', 'React', 'Three.js', 'Framer Motion', 'Tailwind'],
        repo: GH + 'Car-multimedia-VW-Golf-VII',
        media: { img: './src/assets/projects/car-os.jpg', label: 'car os · 1280×720' }
    },
    {
        id: 'aifinder',
        color: '#3ecf6e',
        title: 'AI Prospect Finder',
        year: '2026',
        type: { sr: 'Alat za prodaju', en: 'Sales tool' },
        status: 'local',
        desc: {
            sr: 'Lokalna web aplikacija za pronalaženje poslovnih kontakata: traži firme po delatnosti i lokaciji, pregleda njihove sajtove, ocenjuje ih uz AI i priprema personalizovanu ponudu.',
            en: 'A local web app for finding business leads: it searches companies by category and location, crawls their websites, scores them with AI and drafts a personalized offer.'
        },
        points: {
            sr: ['Crawler koji poštuje robots.txt i čuva izvor svakog podatka', 'Analiza i bodovanje preko OpenAI ili Gemini API-ja', 'Generisanje PDF ponude i slanje preko SMTP-a, uz test režim'],
            en: ['A crawler that respects robots.txt and keeps the source of every data point', 'Analysis and scoring via OpenAI or Gemini', 'PDF offer generation and SMTP sending, with a safe test mode']
        },
        stack: ['Node.js', 'Express', 'OpenAI', 'Cheerio', 'pdf-lib'],
        repo: GH + 'Ai-finder',
        media: { cover: 'terminal', label: 'ai-finder · campaign' }
    },
    {
        id: 'octopos',
        color: '#ff3b3b',
        title: 'Octopos',
        year: '2026',
        type: { sr: 'Promo sajt', en: 'Marketing site' },
        status: 'local',
        badge: { sr: 'Web sajt', en: 'Website' },
        desc: {
            sr: 'Promotivni sajt za dodatne module Octopos POS sistema: order display, kiosk, QR poručivanje, Android naplata i hotelske integracije.',
            en: 'A marketing site for Octopos POS add-on modules: order display, self-service kiosk, QR ordering, Android payments and hotel integrations.'
        },
        points: {
            sr: ['Ručno napisan HTML, CSS i JavaScript, bez frameworka', 'Dvojezičan sajt, SEO (sitemap, Open Graph) i API stranica', 'Katalog modula koji se puni iz JSON-a'],
            en: ['Hand-written HTML, CSS and JavaScript, no framework', 'Bilingual, SEO-ready (sitemap, Open Graph) with an API page', 'Module catalog rendered from JSON']
        },
        stack: ['HTML', 'CSS', 'JavaScript', 'i18n', 'SEO'],
        repo: GH + 'Octopos-promo-site',
        media: { img: './src/assets/projects/octopos.jpg', label: 'octopos · moduli' }
    },
    {
        id: 'paris',
        color: '#f2c14e',
        title: 'Pariz Offline',
        year: '2026',
        type: { sr: 'Putni vodič (PWA)', en: 'Travel guide (PWA)' },
        status: 'local',
        desc: {
            sr: 'Lični vodič za put u Pariz koji se instalira na iPhone preko Safarija i radi potpuno bez interneta.',
            en: 'A personal Paris travel guide that installs on iPhone via Safari and works completely offline.'
        },
        points: {
            sr: ['Plan po danima sa Plan B opcijama i offline mapom sa pinovima', '100+ francuskih izraza sa izgovorom, pretragom i kopiranjem', 'Praćenje troškova, liste za pakovanje i rezervna kopija u JSON'],
            en: ['Day-by-day plan with Plan B options and an offline pin map', '100+ French phrases with pronunciation, search and copy', 'Expense tracking, packing lists and JSON backup']
        },
        stack: ['TypeScript', 'React', 'Vite PWA', 'Workbox'],
        repo: GH + 'Paris-offline',
        media: { cover: 'travel', label: 'pariz · offline' }
    }
];

/* ---------- Ostali projekti ---------- */
const PROJECTS = [
    {
        cat: 'react', year: '2026', title: { sr: 'Prodavnica igračaka', en: 'Toy Store' },
        desc: { sr: 'E-commerce aplikacija sa korpom, filtrima i stanjem koje se deli kroz celu aplikaciju.', en: 'An e-commerce app with a cart, filters and shared app-wide state.' },
        tech: 'React · JavaScript · CSS', img: './src/assets/projects/toy-store.jpg', repo: GH + 'Shop'
    },
    {
        cat: 'react', year: '2026', title: { sr: 'Eat-N-Split', en: 'Eat-N-Split' },
        desc: { sr: 'Deljenje računa sa prijateljima: ko je kome koliko dužan. Vežba podizanja stanja i komunikacije komponenti.', en: 'Split bills with friends and track who owes whom. Practice in lifting state and component communication.' },
        tech: 'React · useState', img: './src/assets/projects/split-bill.jpg', repo: GH + 'Split-bill', live: 'https://friendly-longma-758736.netlify.app/'
    },
    {
        cat: 'react', year: '2026', title: { sr: 'Far Away — lista za put', en: 'Far Away — packing list' },
        desc: { sr: 'Lista za pakovanje sa sortiranjem, statistikom i kontrolisanim formama.', en: 'A packing list with sorting, live stats and controlled forms.' },
        tech: 'React · CSS Grid', img: './src/assets/projects/travel-list.jpg', repo: GH + 'Travel-list', live: 'https://thunderous-gelato-441704.netlify.app/'
    },
    {
        cat: 'react', year: '2025', title: { sr: 'Fast React Pizza', en: 'Fast React Pizza' },
        desc: { sr: 'Moj prvi React projekat: meni sa komponentama, propsima i uslovnim prikazom.', en: 'My first React project: a menu built with components, props and conditional rendering.' },
        tech: 'React · JSX', img: './src/assets/projects/react-pizza.jpg', repo: GH + 'React-Pizza', live: 'https://sparkly-piroshki-f5e880.netlify.app/'
    },
    {
        cat: 'js', year: '2025', title: { sr: 'Forkify — recepti', en: 'Forkify — recipes' },
        desc: { sr: 'Pretraga recepata preko API-ja, MVC arhitektura, ES moduli i Parcel bundler.', en: 'Recipe search over an API, MVC architecture, ES modules and Parcel.' },
        tech: 'JavaScript · API · Parcel', img: './src/assets/projects/forkify.jpg', repo: GH + 'forkify', live: 'https://forkify-dackovic.netlify.app/'
    },
    {
        cat: 'js', year: '2025', title: { sr: 'Mapty — treninzi na mapi', en: 'Mapty — workouts on a map' },
        desc: { sr: 'Beleženje trčanja i vožnje na mapi uz geolokaciju, OOP klase i localStorage.', en: 'Log runs and rides on a map with geolocation, OOP classes and localStorage.' },
        tech: 'JavaScript · Leaflet · OOP', img: './src/assets/projects/fitmap.jpg', repo: GH + 'FitMap', live: 'https://nikoladackovic.github.io/FitMap/'
    },
    {
        cat: 'js', year: '2025', title: { sr: 'Bankist aplikacija', en: 'Bankist App' },
        desc: { sr: 'Simulacija bankovnog naloga: prijava, transferi, krediti, sortiranje. Test nalog: nd / 1111.', en: 'A bank account simulation: login, transfers, loans, sorting. Test account: nd / 1111.' },
        tech: 'JavaScript · Array metode', img: './src/assets/projects/bankist.jpg', repo: GH + 'Bankist-App-', live: 'https://nikoladackovic.github.io/Bankist-App-/'
    },
    {
        cat: 'js', year: '2025', title: { sr: 'ZenBank landing', en: 'ZenBank landing' },
        desc: { sr: 'Landing stranica banke sa tabovima, sliderom, lazy loading slikama i lepljivom navigacijom.', en: 'A bank landing page with tabs, a slider, lazy-loaded images and sticky navigation.' },
        tech: 'JavaScript · Intersection Observer', img: './src/assets/projects/zenbank.jpg', repo: GH + 'ZenBank', live: 'https://nikoladackovic.github.io/ZenBank/'
    },
    {
        cat: 'js', year: '2025', title: { sr: 'Igra kockica', en: 'Dice Game' },
        desc: { sr: 'Igra za dva igrača: bacaj kockicu, čuvaj poene i stigni prvi do 100.', en: 'A two-player game: roll, hold your score and race to 100.' },
        tech: 'JavaScript · DOM', img: './src/assets/projects/dice-game.jpg', repo: GH + 'JS-mini-game', live: 'https://nikoladackovic.github.io/JS-mini-game/'
    },
    {
        cat: 'js', year: '2025', title: { sr: 'Pogodi moj broj', en: 'Guess My Number' },
        desc: { sr: 'Pogađanje nasumičnog broja sa povratnom informacijom i rekordom.', en: 'Guess a random number with live feedback and a high score.' },
        tech: 'JavaScript · DOM', img: './src/assets/projects/guess-number.jpg', repo: GH + 'Guess-my-number-', live: 'https://nikoladackovic.github.io/Guess-my-number-/'
    },
    {
        cat: 'html', year: '2025', title: { sr: 'Omnifood', en: 'Omnifood' },
        desc: { sr: 'Responzivna landing stranica za servis dostave hrane, prilagođena svim ekranima.', en: 'A responsive landing page for a food delivery service, built for every screen size.' },
        tech: 'HTML · CSS · Flexbox / Grid', img: './src/assets/projects/omnifood.jpg', repo: GH + 'Omnifood.web', live: 'https://nikoladackovic.github.io/Omnifood.web/'
    }
];

/* ---------- Put ---------- */
const JOURNEY = [
    {
        date: { sr: 'Feb 2025', en: 'Feb 2025' },
        title: { sr: 'Prva stranica i prva baza', en: 'First page, first database' },
        desc: {
            sr: 'Prvi sajt u HTML-u i CSS-u, SQL baze za online prodavnicu i filmove, prvi QA izveštaji o bagovima.',
            en: 'My first HTML/CSS website, SQL databases for an online store and a movie catalog, and my first QA bug reports.'
        },
        tags: ['HTML', 'CSS', 'SQL', 'QA']
    },
    {
        date: { sr: 'Leto 2025', en: 'Summer 2025' },
        title: { sr: 'JavaScript, ozbiljno', en: 'JavaScript, seriously' },
        desc: {
            sr: 'Igrice, Omnifood, a zatim Bankist, Mapty i Forkify: OOP, asinhroni kod, API pozivi, moduli i bundleri. Diploma iz finansijskog menadžmenta.',
            en: 'Small games, Omnifood, then Bankist, Mapty and Forkify: OOP, async code, APIs, modules and bundlers. Graduated in financial management.'
        },
        tags: ['ES6+', 'OOP', 'Async', 'Parcel']
    },
    {
        date: { sr: 'Kraj 2025', en: 'Late 2025' },
        title: { sr: 'Prelazak na React', en: 'Moving to React' },
        desc: {
            sr: 'Komponente, stanje, propsi i razmišljanje u komponentama kroz Pizza meni, listu za put, deljenje računa i prodavnicu.',
            en: 'Components, state, props and thinking in components through a pizza menu, a packing list, a bill splitter and a shop.'
        },
        tags: ['React', 'Hooks', 'State']
    },
    {
        date: { sr: '2026', en: '2026' },
        title: { sr: 'Pravi proizvodi u TypeScriptu', en: 'Real products in TypeScript' },
        desc: {
            sr: 'Titlo, Car OS, Octopos sajt, AI Prospect Finder, Servio i Metis Fit. Monorepo, backend, baze, mobilna aplikacija, testovi i dokumentacija.',
            en: 'Titlo, Car OS, the Octopos site, AI Prospect Finder, Servio and Metis Fit. Monorepos, backend, databases, a mobile app, tests and docs.'
        },
        tags: ['TypeScript', 'Node.js', 'PostgreSQL', 'React Native']
    },
    {
        date: { sr: 'Sledeće', en: 'Next' },
        title: { sr: 'Prvi tim', en: 'My first team' },
        desc: {
            sr: 'Tražim poziciju gde mogu da radim na proizvodu sa ljudima od kojih mogu mnogo da naučim. Možda baš u vašem timu?',
            en: 'Looking for a role where I can work on a product with people I can learn a lot from. Maybe on your team?'
        },
        tags: []
    }
];
