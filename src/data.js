/* =========================================================
   Sadržaj sajta: prevodi, stack, projekti, iskustvo, put.
   Nov projekat = nov objekat u FEATURED ili PROJECTS.
   ========================================================= */

const GH = 'https://github.com/NikolaDackovic/';
const IMG = './src/assets/projects/';

const I18N = {
    sr: {
        skip: 'Preskoči na sadržaj',
        nav: { about: 'O meni', stack: 'Stack', projects: 'Projekti', experience: 'Iskustvo', journey: 'Put', contact: 'Kontakt', cta: 'Kontaktiraj me' },
        hero: {
            status: 'Otvoren za nove prilike — Beograd / remote',
            title: 'Full-stack developer koji gradi <em>kompletne proizvode.</em>',
            lead: 'Ja sam <strong>Nikola Dacković</strong>. Pravim web i mobilne aplikacije u Reactu, TypeScriptu i Node.js-u, sa posebnim fokusom na AI integracije. Od interfejsa do baze, i do korisnika.',
            ctaWork: 'Pogledaj projekte',
            ctaCv: 'Preuzmi CV',
            now: 'Trenutno radim na'
        },
        stats: {
            years: 'godina u IT-u',
            live: 'proizvoda uživo',
            tests: 'automatskih testova',
            repos: 'javnih repozitorijuma'
        },
        about: {
            title: 'O meni',
            big: 'Volim kad stvari <em>stvarno rade</em>, a ne samo da lepo izgledaju na screenshotu.',
            p1: 'U IT-u sam od 2022. Počeo sam održavajući računare i mreže, zatim sam radio podršku za banke u Asseco SEE, a danas sam L2 support engineer u Octopos Software-u (POS sistemi za ugostiteljstvo). Svaki dan vidim kako se softver ponaša kod pravih korisnika: gde puca, šta ih zbunjuje i šta im zaista treba.',
            p2: 'To iskustvo prenosim u sopstvene proizvode. Napravio sam Metis Chatbots, AI chatbot platformu za firme koja radi na metis.rs, Metis Fit aplikaciju za teretanu, Servio kasu za restorane, alat za titlove koji radi bez interneta i multimediju za svoj auto. Pišem testove i dokumentaciju i razmišljam o tome ko će aplikaciju koristiti. AI alate i asistente za kodiranje koristim svakodnevno, za brže prototipove, testove i istraživanje rešenja, a AI inženjering i LLM-ovi su oblast koja me najviše zanima i u kojoj želim da rastem.',
            p3: 'Završio sam finansijski menadžment, a pre IT-a sam dve godine radio na kruzerima Princess Cruises. Odatle mi je ostao osećaj za korisnika, rad pod pritiskom i timski rad. Sledeći korak mi je developerska pozicija u timu koji pravi ozbiljan proizvod.'
        },
        facts: {
            location: 'Lokacija', locationV: 'Beograd, Srbija',
            now: 'Trenutno', nowV: 'L2 Support Engineer, Octopos',
            role: 'Tražim', roleV: 'Full-stack / AI developer poziciju',
            edu: 'Obrazovanje', eduV: 'Finansijski menadžment, 2025',
            langs: 'Jezici', langsV: 'Srpski (maternji), engleski',
            time: 'Lokalno vreme'
        },
        stack: { title: 'Stack i veštine', sub: 'Alati koje koristim u stvarnim projektima, ne samo na kursevima.' },
        projects: {
            title: 'Izabrani projekti',
            sub: 'Od prvih JavaScript igrica do SaaS platforme, POS sistema i mobilne aplikacije.',
            moreTitle: 'Projekti sa učenja',
            code: 'Kod',
            live: 'Uživo',
            visit: 'Poseti sajt',
            soon: 'U razvoju',
            private: 'Lokalna aplikacija',
            liveBadge: 'Uživo',
            codeRequest: 'Kod na upit'
        },
        filters: { all: 'Svi' },
        modal: {
            title: 'Kod je privatan',
            text: 'Izvorni kod projekta {p} nije javan. Rado ću ga pokazati uživo na razgovoru ili otvoriti pristup za pregled. Pošaljite upit i javiću se.',
            cta: 'Pošalji upit',
            close: 'Zatvori',
            prefill: 'Zdravo Nikola, zanima me uvid u kod projekta {p}.'
        },
        experience: { title: 'Iskustvo', sub: 'Gde sam radio i šta sam tamo naučio.', present: 'danas' },
        journey: { title: 'Put do sada', sub: 'Kako sam od prve HTML stranice stigao do proizvoda koji rade uživo.' },
        edu: {
            school: 'Visoka poslovna škola, Beograd',
            schoolD: 'Finansijski menadžment · 2025',
            course1: 'Frontend razvoj — Udemy',
            course1D: 'HTML, CSS, JavaScript, React · 300+ sati',
            course2: 'ITMentorstvo',
            course2D: 'JavaScript, TypeScript, React, Node.js, API, Git',
            course3: 'SQL osnove — Udemy',
            course3D: 'Upiti, JOIN-ovi, dizajn baze',
            course4: 'AI inženjering',
            course4D: 'LLM-ovi, AI API-ji, prompt engineering · u toku'
        },
        contact: {
            title: 'Hajde da napravimo nešto <em>zajedno.</em>',
            lead: 'Otvoren sam za developersku poziciju, freelance projekte ili saradnju. Najbrže odgovaram na email, obično istog dana.',
            phone: 'Telefon',
            socials: 'Mreže'
        },
        form: {
            name: 'Ime', email: 'Email', message: 'Poruka',
            send: 'Pošalji poruku',
            note: 'Poruka stiže direktno na moj email. Odgovaram obično istog dana.',
            sending: 'Šaljem…',
            fallback: 'Slanje nije uspelo, otvaram email klijent…',
            errName: 'Unesite ime.',
            errEmail: 'Unesite ispravan email.',
            errMessage: 'Poruka je prazna.',
            subject: 'Poruka sa portfolija',
            ok: 'Hvala! Poruka je poslata, javljam se uskoro.',
            copied: 'Email kopiran'
        },
        footer: { rights: 'Sva prava zadržana.', made: 'Dizajnirano i kodirano u Beogradu.' }
    },

    en: {
        skip: 'Skip to content',
        nav: { about: 'About', stack: 'Stack', projects: 'Projects', experience: 'Experience', journey: 'Journey', contact: 'Contact', cta: 'Get in touch' },
        hero: {
            status: 'Open to new opportunities — Belgrade / remote',
            title: 'Full-stack developer building <em>complete products.</em>',
            lead: 'I\'m <strong>Nikola Dacković</strong>. I build web and mobile apps with React, TypeScript and Node.js, with a particular focus on AI integrations. From the interface to the database, and all the way to the user.',
            ctaWork: 'View projects',
            ctaCv: 'Download CV',
            now: 'Currently working on'
        },
        stats: {
            years: 'years in IT',
            live: 'live products',
            tests: 'automated tests',
            repos: 'public repositories'
        },
        about: {
            title: 'About me',
            big: 'I like things that <em>actually work</em>, not just things that look good in a screenshot.',
            p1: 'I\'ve been in IT since 2022. I started by maintaining computers and networks, and after supporting banks at Asseco SEE, I now work as an L2 support engineer at Octopos Software (POS systems for hospitality). Every day I see how software behaves for real users: where it breaks, what confuses them and what they actually need.',
            p2: 'I bring that experience into my own products. I built Metis Chatbots, an AI chatbot platform for businesses running at metis.rs, the Metis Fit gym app, the Servio restaurant POS, a subtitle tool that works offline and an infotainment system for my own car. I write tests and documentation, and I think about who will use the app. I use AI tools and coding assistants every day for faster prototyping, tests and research, and AI engineering with LLMs is the field that interests me most and where I want to grow.',
            p3: 'I have a degree in financial management, and before IT I spent two years working on Princess Cruises ships. That gave me a feel for users, working under pressure and teamwork. My next step is a developer role on a team building a serious product.'
        },
        facts: {
            location: 'Location', locationV: 'Belgrade, Serbia',
            now: 'Currently', nowV: 'L2 Support Engineer, Octopos',
            role: 'Looking for', roleV: 'Full-stack / AI developer role',
            edu: 'Education', eduV: 'Financial Management, 2025',
            langs: 'Languages', langsV: 'Serbian (native), English',
            time: 'Local time'
        },
        stack: { title: 'Stack & skills', sub: 'Tools I use in real projects, not just in courses.' },
        projects: {
            title: 'Selected work',
            sub: 'From my first JavaScript games to a SaaS platform, a POS system and a mobile app.',
            moreTitle: 'Learning projects',
            code: 'Code',
            live: 'Live',
            visit: 'Visit site',
            soon: 'In development',
            private: 'Local app',
            liveBadge: 'Live',
            codeRequest: 'Code on request'
        },
        filters: { all: 'All' },
        modal: {
            title: 'The code is private',
            text: 'The source code for {p} isn\'t public. I\'m happy to walk you through it in an interview or grant read access. Send a request and I\'ll get back to you.',
            cta: 'Send a request',
            close: 'Close',
            prefill: 'Hi Nikola, I\'d like to see the code for {p}.'
        },
        experience: { title: 'Experience', sub: 'Where I\'ve worked and what I learned there.', present: 'present' },
        journey: { title: 'The journey so far', sub: 'How I went from my first HTML page to products running live.' },
        edu: {
            school: 'College of Business Studies, Belgrade',
            schoolD: 'Financial Management · 2025',
            course1: 'Frontend Development — Udemy',
            course1D: 'HTML, CSS, JavaScript, React · 300+ hours',
            course2: 'ITMentorstvo',
            course2D: 'JavaScript, TypeScript, React, Node.js, APIs, Git',
            course3: 'SQL Fundamentals — Udemy',
            course3D: 'Queries, JOINs, database design',
            course4: 'AI Engineering',
            course4D: 'LLMs, AI APIs, prompt engineering · in progress'
        },
        contact: {
            title: 'Let\'s build something <em>together.</em>',
            lead: 'I\'m open to a developer role, freelance projects or collaboration. Email is the fastest way to reach me, I usually reply the same day.',
            phone: 'Phone',
            socials: 'Elsewhere'
        },
        form: {
            name: 'Name', email: 'Email', message: 'Message',
            send: 'Send message',
            note: 'Your message goes straight to my inbox. I usually reply the same day.',
            sending: 'Sending…',
            fallback: 'Sending failed, opening your email client…',
            errName: 'Please enter your name.',
            errEmail: 'Please enter a valid email.',
            errMessage: 'Message is empty.',
            subject: 'Message from portfolio',
            ok: 'Thanks! Your message was sent, I\'ll get back to you soon.',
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
            ['', 'Offline-first'], ['', 'Touch UI'], ['fa-solid fa-language', 'i18n (sr / en / ru)']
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
        title: { sr: 'AI i LLM', en: 'AI & LLMs' },
        items: [
            ['', 'OpenAI'], ['', 'Anthropic Claude'], ['', 'Google Gemini'], ['', 'DeepSeek'],
            ['', 'Prompt engineering'], ['', 'Whisper (lokalno)'], ['', 'Transformers.js']
        ]
    },
    {
        icon: 'fa-solid fa-screwdriver-wrench',
        title: { sr: 'Alati i podrška', en: 'Tooling & support' },
        items: [
            ['fa-brands fa-git-alt', 'Git / GitHub'], ['', 'Vitest'], ['', 'Playwright'], ['', 'pnpm / Turborepo'],
            ['fa-brands fa-docker', 'Docker'], ['fa-brands fa-figma', 'Figma'], ['fa-solid fa-network-wired', 'Mreže i POS oprema'],
            ['fa-solid fa-headset', 'Remote podrška']
        ]
    }
];

/* ---------- Istaknuti projekti ----------
   media.img      glavni snimak u prozoru
   media.extra    manji snimci koji "plutaju" preko glavnog
   media.phones   snimci u okvirima telefona
   media.cover    nacrtana ilustracija ('terminal')
   live           ako postoji, projekat vodi na domen; inače na GitHub */
const FEATURED = [
    {
        id: 'metis-chat',
        private: true,
        color: '#8b5cf6',
        title: 'Metis Chatbots',
        year: '2026',
        type: { sr: 'AI SaaS', en: 'AI SaaS' },
        badge: { sr: 'Uživo', en: 'Live' },
        isLive: true,
        desc: {
            sr: 'AI chatbot platforma za firme u Srbiji. Odgovara na pitanja klijenata, zakazuje termine i radi 24/7 direktno na sajtu. Postavlja se za par minuta, jednom linijom koda.',
            en: 'An AI chatbot platform for businesses in Serbia. It answers customer questions, books appointments and works 24/7 right on their website. Setup takes minutes, with a single line of code.'
        },
        points: {
            sr: ['Widget koji radi na WordPressu, Shopifyju, Wixu, Webflowu i običnom HTML-u', 'Više LLM provajdera: OpenAI, Anthropic Claude, Google Gemini i DeepSeek', 'Panel sa analitikom, bazom znanja, neodgovorenim pitanjima i pretplatama'],
            en: ['A widget that works on WordPress, Shopify, Wix, Webflow and plain HTML', 'Multiple LLM providers: OpenAI, Anthropic Claude, Google Gemini and DeepSeek', 'A dashboard with analytics, knowledge base, unanswered questions and billing']
        },
        stack: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Supabase', 'LLM API'],
        live: 'https://metis.rs/',
        media: { img: IMG + 'metis-chatbot.jpg', label: 'metis.rs' }
    },
    {
        id: 'servio',
        private: true,
        color: '#e3121a',
        title: 'Servio',
        logo: IMG + 'servio-mark.png',
        year: '2026',
        type: { sr: 'POS sistem', en: 'Point of sale' },
        status: 'dev',
        desc: {
            sr: 'Modularna kasa za restorane i hotele: kucanje i naplata, backoffice, ekran za kuhinju (KDS), štampa bonova i lager. Kasa se instalira na Windows i radi i bez interneta.',
            en: 'A modular POS for restaurants and hotels: ordering and payments, back office, kitchen display (KDS), ticket printing and inventory. The till installs on Windows and works offline.'
        },
        points: {
            sr: ['Mapa sale, ture, prebacivanje i storno uz PIN konobara', 'KDS u realnom vremenu preko WebSocketa i Print Bridge za ESC/POS štampače', 'Admin sa lagerom, normativima, maržama i popisom; 190+ testova'],
            en: ['Floor map, split checks, transfers and voids with waiter PIN', 'Real-time KDS over WebSocket and a Print Bridge for ESC/POS printers', 'Admin with inventory, recipes, margins and stock counts; 190+ tests']
        },
        stack: ['TypeScript', 'React', 'NestJS', 'PostgreSQL', 'Drizzle', 'WebSocket'],
        media: {
            img: IMG + 'servio-floor.jpg', label: 'servio · sala',
            extra: [IMG + 'servio-pos.jpg', IMG + 'servio-admin.jpg']
        }
    },
    {
        id: 'metis-fit',
        private: true,
        color: '#ff5a1f',
        title: 'Metis Fit',
        logo: IMG + 'metis-fit-logo.png',
        logoWide: true,
        year: '2026',
        type: { sr: 'Platforma za teretanu', en: 'Gym platform' },
        badge: { sr: 'Uživo', en: 'Live' },
        isLive: true,
        desc: {
            sr: 'Digitalni klub za teretanu: mobilna aplikacija za članove (iOS/Android), admin panel za osoblje, javni sajt i zajednički backend u jednom monorepou.',
            en: 'A digital club for a gym: a member mobile app (iOS/Android), a staff admin panel, a public website and a shared backend in one monorepo.'
        },
        points: {
            sr: ['Članarine, ulaz preko QR koda, ormarići, grupni treninzi i treneri', 'Plan treninga po mišićnim grupama, kalorije, izazovi i rang lista', 'Bezbednost na nivou baze (RLS), deljene zod šeme, prevodi sr / en / ru'],
            en: ['Memberships, QR check-in, lockers, group classes and trainers', 'Workout plans by muscle group, calorie tracking, challenges and a leaderboard', 'Row-level security, shared zod schemas, sr / en / ru translations']
        },
        stack: ['React Native', 'Expo', 'React', 'Express', 'PostgreSQL', 'Supabase', 'Turborepo'],
        live: 'https://fit.metis.rs/',
        media: { phones: [IMG + 'metis-fit-home.jpg', IMG + 'metis-fit-workout.jpg'], label: 'fit.metis.rs' }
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
        media: { img: IMG + 'titlo.jpg', label: 'titlo · studio' }
    },
    {
        id: 'caros',
        openCode: true,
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
        media: { img: IMG + 'car-os.jpg', label: 'car os · 1280×720' }
    },
    {
        id: 'octopos',
        color: '#ff3b3b',
        title: 'Octopos',
        year: '2026',
        type: { sr: 'Promo sajt', en: 'Marketing site' },
        badge: { sr: 'Uživo', en: 'Live' },
        isLive: true,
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
        live: 'https://promo.octopos.rs/',
        media: { img: IMG + 'octopos.jpg', label: 'promo.octopos.rs' }
    },
    {
        id: 'paris',
        color: '#3f6fa8',
        title: 'Pariz Offline',
        logo: IMG + 'paris-icon.png',
        year: '2026',
        type: { sr: 'Putni vodič (PWA)', en: 'Travel guide (PWA)' },
        badge: { sr: 'Uživo', en: 'Live' },
        isLive: true,
        desc: {
            sr: 'Lični vodič za put u Pariz koji se instalira na iPhone preko Safarija i radi potpuno bez interneta.',
            en: 'A personal Paris travel guide that installs on iPhone via Safari and works completely offline.'
        },
        points: {
            sr: ['Plan po danima sa Plan B opcijama i offline mapom sa pinovima', '100+ francuskih izraza sa izgovorom, pretragom i kopiranjem', 'Metro, aerodrom asistent, SOS ekran, troškovi i rezervna kopija u JSON'],
            en: ['Day-by-day plan with Plan B options and an offline pin map', '100+ French phrases with pronunciation, search and copy', 'Metro, airport assistant, SOS screen, expenses and JSON backup']
        },
        stack: ['TypeScript', 'React', 'Vite PWA', 'Workbox'],
        repo: GH + 'Paris-offline',
        live: 'https://quiet-fire-3581.dackovicnikola1.workers.dev/',
        media: { phones: [IMG + 'paris-home.jpg', IMG + 'paris-fr.jpg'], label: 'pariz offline' }
    },
    {
        id: 'aifinder',
        openCode: true,
        color: '#3ecf6e',
        title: 'AI Prospect Finder',
        year: '2026',
        type: { sr: 'Alat za prodaju', en: 'Sales tool' },
        badge: { sr: 'Prototip', en: 'Prototype' },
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
    }
];

/* ---------- Ostali projekti ---------- */
const PROJECTS = [
    {
        cat: 'react', year: '2026', title: { sr: 'Prodavnica igračaka', en: 'Toy Store' },
        desc: { sr: 'E-commerce aplikacija sa korpom, filtrima i stanjem koje se deli kroz celu aplikaciju.', en: 'An e-commerce app with a cart, filters and shared app-wide state.' },
        tech: 'React · JavaScript · CSS', img: IMG + 'toy-store.jpg', repo: GH + 'Shop'
    },
    {
        cat: 'react', year: '2026', title: { sr: 'Eat-N-Split', en: 'Eat-N-Split' },
        desc: { sr: 'Deljenje računa sa prijateljima: ko je kome koliko dužan. Vežba podizanja stanja i komunikacije komponenti.', en: 'Split bills with friends and track who owes whom. Practice in lifting state and component communication.' },
        tech: 'React · useState', img: IMG + 'split-bill.jpg', repo: GH + 'Split-bill', live: 'https://friendly-longma-758736.netlify.app/'
    },
    {
        cat: 'react', year: '2026', title: { sr: 'Far Away — lista za put', en: 'Far Away — packing list' },
        desc: { sr: 'Lista za pakovanje sa sortiranjem, statistikom i kontrolisanim formama.', en: 'A packing list with sorting, live stats and controlled forms.' },
        tech: 'React · CSS Grid', img: IMG + 'travel-list.jpg', repo: GH + 'Travel-list', live: 'https://thunderous-gelato-441704.netlify.app/'
    },
    {
        cat: 'react', year: '2025', title: { sr: 'Fast React Pizza', en: 'Fast React Pizza' },
        desc: { sr: 'Moj prvi React projekat: meni sa komponentama, propsima i uslovnim prikazom.', en: 'My first React project: a menu built with components, props and conditional rendering.' },
        tech: 'React · JSX', img: IMG + 'react-pizza.jpg', repo: GH + 'React-Pizza', live: 'https://sparkly-piroshki-f5e880.netlify.app/'
    },
    {
        cat: 'js', year: '2025', title: { sr: 'Forkify — recepti', en: 'Forkify — recipes' },
        desc: { sr: 'Pretraga recepata preko API-ja, MVC arhitektura, ES moduli i Parcel bundler.', en: 'Recipe search over an API, MVC architecture, ES modules and Parcel.' },
        tech: 'JavaScript · API · Parcel', img: IMG + 'forkify.jpg', repo: GH + 'forkify', live: 'https://forkify-dackovic.netlify.app/'
    },
    {
        cat: 'js', year: '2025', title: { sr: 'Mapty — treninzi na mapi', en: 'Mapty — workouts on a map' },
        desc: { sr: 'Beleženje trčanja i vožnje na mapi uz geolokaciju, OOP klase i localStorage.', en: 'Log runs and rides on a map with geolocation, OOP classes and localStorage.' },
        tech: 'JavaScript · Leaflet · OOP', img: IMG + 'fitmap.jpg', repo: GH + 'FitMap', live: 'https://nikoladackovic.github.io/FitMap/'
    },
    {
        cat: 'js', year: '2025', title: { sr: 'Bankist aplikacija', en: 'Bankist App' },
        desc: { sr: 'Simulacija bankovnog naloga: prijava, transferi, krediti, sortiranje. Test nalog: nd / 1111.', en: 'A bank account simulation: login, transfers, loans, sorting. Test account: nd / 1111.' },
        tech: 'JavaScript · Array metode', img: IMG + 'bankist.jpg', repo: GH + 'Bankist-App-', live: 'https://nikoladackovic.github.io/Bankist-App-/'
    },
    {
        cat: 'js', year: '2025', title: { sr: 'ZenBank landing', en: 'ZenBank landing' },
        desc: { sr: 'Landing stranica banke sa tabovima, sliderom, lazy loading slikama i lepljivom navigacijom.', en: 'A bank landing page with tabs, a slider, lazy-loaded images and sticky navigation.' },
        tech: 'JavaScript · Intersection Observer', img: IMG + 'zenbank.jpg', repo: GH + 'ZenBank', live: 'https://nikoladackovic.github.io/ZenBank/'
    },
    {
        cat: 'js', year: '2025', title: { sr: 'Igra kockica', en: 'Dice Game' },
        desc: { sr: 'Igra za dva igrača: bacaj kockicu, čuvaj poene i stigni prvi do 100.', en: 'A two-player game: roll, hold your score and race to 100.' },
        tech: 'JavaScript · DOM', img: IMG + 'dice-game.jpg', repo: GH + 'JS-mini-game', live: 'https://nikoladackovic.github.io/JS-mini-game/'
    },
    {
        cat: 'js', year: '2025', title: { sr: 'Pogodi moj broj', en: 'Guess My Number' },
        desc: { sr: 'Pogađanje nasumičnog broja sa povratnom informacijom i rekordom.', en: 'Guess a random number with live feedback and a high score.' },
        tech: 'JavaScript · DOM', img: IMG + 'guess-number.jpg', repo: GH + 'Guess-my-number-', live: 'https://nikoladackovic.github.io/Guess-my-number-/'
    },
    {
        cat: 'html', year: '2025', title: { sr: 'Omnifood', en: 'Omnifood' },
        desc: { sr: 'Responzivna landing stranica za servis dostave hrane, prilagođena svim ekranima.', en: 'A responsive landing page for a food delivery service, built for every screen size.' },
        tech: 'HTML · CSS · Flexbox / Grid', img: IMG + 'omnifood.jpg', repo: GH + 'Omnifood.web', live: 'https://nikoladackovic.github.io/Omnifood.web/'
    }
];

/* ---------- Radno iskustvo ---------- */
const EXPERIENCE = [
    {
        role: { sr: 'Osnivač i developer', en: 'Founder & Developer' },
        company: 'Metis Chatbots',
        link: 'https://metis.rs/',
        from: '2026', to: null,
        place: { sr: 'Beograd', en: 'Belgrade' },
        points: {
            sr: ['Full-stack AI chatbot platforma: React, Node.js, Express, PostgreSQL (Supabase), REST API', 'Integracija više LLM provajdera: OpenAI, Anthropic Claude, Google Gemini, DeepSeek', 'Autentikacija, analitika, prilagodljivi widgeti i upravljanje razgovorima'],
            en: ['Full-stack AI chatbot platform: React, Node.js, Express, PostgreSQL (Supabase), REST APIs', 'Integrated multiple LLM providers: OpenAI, Anthropic Claude, Google Gemini, DeepSeek', 'Authentication, analytics dashboard, customizable widgets and conversation management']
        }
    },
    {
        role: { sr: 'L2 Support Engineer', en: 'L2 Support Engineer' },
        company: 'Octopos Software d.o.o.',
        from: { sr: 'Feb 2026', en: 'Feb 2026' }, to: null,
        place: { sr: 'Beograd', en: 'Belgrade' },
        points: {
            sr: ['Tehnička podrška za POS i ugostiteljski softver u restoranima, kafićima i maloprodaji', 'Instalacija i održavanje kasa, štampača, skenera i mrežne opreme', 'SQL upiti za istraživanje problema i proveru podataka; dijagnostika softvera, hardvera i mreže'],
            en: ['Technical support for hospitality and POS software in restaurants, cafés and retail', 'Installing and maintaining POS terminals, printers, scanners and network devices', 'SQL queries to investigate issues and validate data; diagnosing software, hardware and network problems']
        }
    },
    {
        role: { sr: 'Support Engineer', en: 'Support Engineer' },
        company: 'Asseco SEE',
        from: { sr: 'Maj 2025', en: 'May 2025' }, to: { sr: 'Dec 2025', en: 'Dec 2025' },
        place: { sr: 'Beograd', en: 'Belgrade' },
        points: {
            sr: ['Rešavanje tehničkih problema u realnom vremenu za banke i korporativne klijente', 'Tiketi, dokumentacija i koordinacija sa timovima za brzo rešavanje', 'Instalacije, podrška sistemima i SQL analiza podataka za dijagnostiku'],
            en: ['Resolving technical issues in real time for banking and corporate clients', 'Ticketing, documentation and coordinating with teams for fast resolution', 'Installations, system support and SQL data analysis for diagnostics']
        }
    },
    {
        role: { sr: 'IT asistent', en: 'IT Assistant' },
        company: 'Popaye Gaming Room',
        from: '2022', to: '2025',
        place: { sr: 'Beograd', en: 'Belgrade' },
        points: {
            sr: ['Održavanje hardvera i softvera, instalacija gaming setupa i ažuriranja sistema', 'Praćenje performansi računara i optimizacija konfiguracija za stabilnost i brzinu'],
            en: ['Hardware and software maintenance, gaming setup installs and system updates', 'Monitoring PC performance and tuning configurations for stability and speed']
        }
    },
    {
        role: { sr: 'Konobar', en: 'Waiter' },
        company: 'Princess Cruises',
        from: '2019', to: '2021',
        place: { sr: 'Međunarodne vode', en: 'International waters' },
        points: {
            sr: ['Rad sa gostima u brzom, multikulturalnom okruženju po međunarodnim standardima', 'Timski rad, komunikacija i organizacija vremena, veštine koje danas koristim u IT-u'],
            en: ['Guest service in a fast-paced, multicultural environment to international standards', 'Teamwork, communication and time management, skills I now use in IT']
        }
    }
];

/* ---------- Put ---------- */
const JOURNEY = [
    {
        date: { sr: '2022', en: '2022' },
        title: { sr: 'Prvi koraci u IT-u', en: 'First steps in IT' },
        desc: {
            sr: 'Posle kruzera počinjem da radim kao IT asistent: hardver, mreže, instalacije i dosta rešavanja problema.',
            en: 'After the cruise ships I start as an IT assistant: hardware, networks, installs and a lot of troubleshooting.'
        },
        tags: ['Hardver', 'Mreže', 'Windows']
    },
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
        date: { sr: '2025', en: '2025' },
        title: { sr: 'JavaScript i prvi posao u podršci', en: 'JavaScript and my first support job' },
        desc: {
            sr: 'Bankist, Mapty, Forkify i igrice: OOP, asinhroni kod, API pozivi, moduli. Počinjem u Asseco SEE i diplomiram finansijski menadžment.',
            en: 'Bankist, Mapty, Forkify and small games: OOP, async code, APIs, modules. I start at Asseco SEE and graduate in financial management.'
        },
        tags: ['ES6+', 'OOP', 'Async', 'SQL']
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
        title: { sr: 'Pravi proizvodi, uživo', en: 'Real products, live' },
        desc: {
            sr: 'Metis Chatbots na metis.rs, Metis Fit na fit.metis.rs, Servio, Titlo, Car OS i Octopos sajt. Backend, baze, mobilna aplikacija, AI, testovi i dokumentacija.',
            en: 'Metis Chatbots at metis.rs, Metis Fit at fit.metis.rs, Servio, Titlo, Car OS and the Octopos site. Backend, databases, a mobile app, AI, tests and docs.'
        },
        tags: ['TypeScript', 'Node.js', 'PostgreSQL', 'React Native', 'LLM']
    },
    {
        date: { sr: 'Sledeće', en: 'Next' },
        title: { sr: 'Iz podrške u razvoj', en: 'From support to development' },
        desc: {
            sr: 'Želim da iskustvo iz podrške i sopstvenih proizvoda prenesem u developerski tim. Možda baš u vaš?',
            en: 'I want to bring my support experience and my own products into a development team. Maybe yours?'
        },
        tags: []
    }
];
