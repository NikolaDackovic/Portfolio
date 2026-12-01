/* =========================================================
   Nikola Dacković — Portfolio
   ========================================================= */

const root = document.documentElement;
const body = document.body;
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

let lang = root.getAttribute('lang') === 'en' ? 'en' : 'sr';
const t = (path) => path.split('.').reduce((o, k) => (o ? o[k] : undefined), I18N[lang]);
const pick = (obj) => (obj && typeof obj === 'object' ? obj[lang] : obj);

/* ---------- Render ---------- */

function renderStack() {
    $('#stack-grid').innerHTML = STACK.map((group, i) => `
        <article class="stack-card spotlight reveal" data-delay="${i % 3}">
            <div class="stack-card__head">
                <h3 class="stack-card__title">${pick(group.title)}</h3>
                <span class="stack-card__icon"><i class="${group.icon}" aria-hidden="true"></i></span>
            </div>
            <ul class="chips">
                ${group.items.map(([icon, name]) => `<li class="chip">${icon ? `<i class="${icon}" aria-hidden="true"></i>` : ''}${name}</li>`).join('')}
            </ul>
        </article>`).join('');
}

function terminalCover() {
    return `
    <div class="cover"><div class="cover__grid"></div>
        <div class="cover__terminal">
            <div><span class="c">$</span> <span class="w">npm run dev</span></div>
            <div>› campaign <span class="w">"restorani"</span> · Beograd · max 25</div>
            <div>› serper: <span class="w">25</span> rezultata</div>
            <div>› crawl <span class="w">bistro-example.rs</span> … robots.txt <span class="g">ok</span></div>
            <div>› kontakti: <span class="w">2</span> · izvor sačuvan</div>
            <div>› ai score: <span class="c">82/100</span> · <span class="g">kvalifikovan</span></div>
            <div>› draft ponude spreman · pdf <span class="g">✓</span></div>
            <div>› smtp: <span class="w">TEST MODE</span></div>
            <div>&nbsp;</div>
            <div><span class="c">✓</span> kampanja završena · <span class="w">11</span> kvalifikovanih leadova</div>
            <div>› dashboard: <span class="w">http://localhost:3030</span></div>
            <div><span class="c">$</span> <span class="w">_</span></div>
        </div>
    </div>`;
}

function windowFrame(label, inner, extraClass = '') {
    return `<div class="window ${extraClass}"><div class="window__bar"><i></i><i></i><i></i><span>${label}</span></div>${inner}</div>`;
}

function mediaMarkup(p) {
    const m = p.media;
    const alt = `${p.title} — ${pick(p.type)}`;

    if (m.phones) {
        return `
        <div class="phones-stage">
            ${m.phones.map((src, i) => `
                <div class="device device--${i + 1}">
                    <div class="device__screen"><img src="${src}" alt="${alt}" loading="lazy" width="390" height="844"></div>
                </div>`).join('')}
        </div>`;
    }

    if (m.cover === 'terminal') return windowFrame(m.label, terminalCover());

    const main = windowFrame(m.label, `<img src="${m.img}" alt="${alt}" loading="lazy" width="1200" height="750">`);
    if (!m.extra) return main;

    return `
    <div class="stack-stage">
        ${main}
        ${m.extra.map((src, i) => windowFrame('', `<img src="${src}" alt="${alt}" loading="lazy" width="1000" height="560">`, `window--float window--float-${i + 1}`)).join('')}
    </div>`;
}

// Kod se nikad ne otvara direktno: dugme otvara popup sa zahtevom za pristup
const codeButton = (title) =>
    `<button type="button" class="link-arrow" data-code-request="${title}"><i class="fa-solid fa-lock"></i> ${t('projects.codeRequest')}</button>`;

const codeLinkFor = (title, repoUrl) => repoUrl
    ? `<a href="${repoUrl}" target="_blank" rel="noopener" class="link-arrow"><i class="fa-brands fa-github"></i> ${t('projects.code')} <i class="fa-solid fa-arrow-up-right"></i></a>`
    : codeButton(title);

function renderFeatured() {
    $('#featured').innerHTML = FEATURED.map((p, i) => {
        const num = String(i + 1).padStart(2, '0');
        const badge = p.badge ? pick(p.badge) : p.status === 'dev' ? t('projects.soon') : t('projects.private');
        const logo = p.logo
            ? `<img class="feature__logo ${p.logoWide ? 'feature__logo--wide' : ''}" src="${p.logo}" alt="" loading="lazy">`
            : '';
        const host = p.live ? p.live.replace(/^https?:\/\//, '').replace(/\/$/, '') : '';

        // Slika vodi na domen; bez domena na GitHub; privatan kod bez domena otvara popup
        const mediaHref = p.live || (p.openCode && p.repo);
        const media = mediaHref
            ? `<a href="${mediaHref}" target="_blank" rel="noopener" class="feature__media" aria-label="${p.title} — ${host || 'GitHub'}">${mediaMarkup(p)}</a>`
            : `<button type="button" class="feature__media" data-code-request="${p.title}" aria-label="${p.title} — ${t('projects.codeRequest')}">${mediaMarkup(p)}</button>`;

        const openRepo = p.openCode ? p.repo : null;
        const codeLink = codeLinkFor(p.title, openRepo);

        return `
        <article class="feature" style="--c:${p.color}">
            <div class="feature__mediawrap reveal">
                ${media}
            </div>
            <div class="feature__body">
                <div class="feature__meta reveal">
                    <span class="feature__num">${num}</span>
                    <span>${p.year}</span>
                    <span class="feature__type">${pick(p.type)}</span>
                    <span class="feature__badge ${p.isLive ? 'is-live' : ''}">${p.isLive ? '<span class="live-dot"></span>' : ''}${badge}</span>
                </div>
                <div class="feature__heading reveal" data-delay="1">
                    ${logo}
                    <h3 class="feature__title">${p.title}</h3>
                </div>
                <p class="feature__desc reveal" data-delay="1">${pick(p.desc)}</p>
                <ul class="feature__list reveal" data-delay="2">${pick(p.points).map((x) => `<li>${x}</li>`).join('')}</ul>
                <ul class="chips reveal" data-delay="2">${p.stack.map((s) => `<li class="chip">${s}</li>`).join('')}</ul>
                <div class="feature__links reveal" data-delay="3">
                    ${p.live ? `<a href="${p.live}" target="_blank" rel="noopener" class="btn btn--small btn--accent">${t('projects.visit')}${host.length <= 22 ? ' · ' + host : ''} <i class="fa-solid fa-arrow-up-right"></i></a>` : ''}
                    ${codeLink}
                </div>
            </div>
        </article>`;
    }).join('');
}

function renderExperience() {
    const present = t('experience.present');
    $('#jobs').innerHTML = EXPERIENCE.map((job, i) => {
        const from = pick(job.from);
        const to = job.to ? pick(job.to) : present;
        const company = job.link
            ? `<a href="${job.link}" target="_blank" rel="noopener" class="link-underline">${job.company} ↗</a>`
            : job.company;
        return `
        <li class="job spotlight reveal" data-delay="${Math.min(i, 3)}">
            <div class="job__when">
                <span class="job__dates">${job.to ? "" : '<span class="live-dot"></span>'}${from} — ${to}</span>
                <span class="job__place">${pick(job.place)}</span>
            </div>
            <div class="job__body">
                <h3 class="job__role">${pick(job.role)}</h3>
                <p class="job__company">${company}</p>
                <ul class="job__points">${pick(job.points).map((x) => `<li>${x}</li>`).join('')}</ul>
            </div>
        </li>`;
    }).join('');
}

let currentFilter = 'all';

function renderProjects() {
    $('#project-grid').innerHTML = PROJECTS.map((p, i) => `
        <article class="card reveal ${currentFilter !== 'all' && p.cat !== currentFilter ? 'is-hidden' : ''}" data-cat="${p.cat}" data-delay="${i % 3}">
            ${p.live || p.repo
                ? `<a class="card__media" href="${p.live || p.repo}" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true"><img src="${p.img}" alt="" loading="lazy" width="1440" height="900"></a>`
                : `<button type="button" class="card__media" data-code-request="${pick(p.title)}" tabindex="-1" aria-hidden="true"><img src="${p.img}" alt="" loading="lazy" width="1440" height="900"></button>`}
            <div class="card__body">
                <div class="card__top"><span>${p.cat === 'html' ? 'HTML & CSS' : p.cat === 'js' ? 'JavaScript' : 'React'}</span><span>${p.year}</span></div>
                <h4 class="card__title">${pick(p.title)}</h4>
                <p class="card__desc">${pick(p.desc)}</p>
                <p class="card__tech">// ${p.tech}</p>
                <div class="card__links">
                    ${p.live ? `<a href="${p.live}" target="_blank" rel="noopener" class="link-arrow">${t('projects.live')} <i class="fa-solid fa-arrow-up-right"></i></a>` : ''}
                    ${codeLinkFor(pick(p.title), p.repo)}
                </div>
            </div>
        </article>`).join('');
}

function renderJourney() {
    const line = '<li class="timeline__line" aria-hidden="true"><span></span></li>';
    $('#timeline').innerHTML = line + JOURNEY.map((s) => `
        <li class="tl reveal">
            <span class="tl__date">${pick(s.date)}</span>
            <div>
                <h3 class="tl__title">${pick(s.title)}</h3>
                <p class="tl__desc">${pick(s.desc)}</p>
                ${s.tags.length ? `<ul class="chips">${s.tags.map((x) => `<li class="chip">${x}</li>`).join('')}</ul>` : ''}
            </div>
        </li>`).join('');
}

/* ---------- i18n ---------- */

function applyTranslations() {
    $$('[data-i18n]').forEach((el) => {
        const v = t(el.dataset.i18n);
        if (typeof v === 'string') el.textContent = v;
    });
    $$('[data-i18n-html]').forEach((el) => {
        const v = t(el.dataset.i18nHtml);
        if (typeof v === 'string') el.innerHTML = v;
    });
    splitHeroTitle();

    // CV na jeziku sajta
    const cvBtn = $('#cv-btn');
    cvBtn.href = `./src/assets/pictures/cv-${lang}.pdf`;
    cvBtn.setAttribute('download', `Nikola-Dackovic-CV-${lang.toUpperCase()}.pdf`);
}

function renderAll() {
    renderStack();
    renderFeatured();
    renderProjects();
    renderExperience();
    renderJourney();
    applyTranslations();
    bindDynamic();
}

function setLang(next) {
    lang = next;
    root.setAttribute('lang', lang);
    try { localStorage.setItem('nd-lang', lang); } catch (e) {}
    const main = $('#main');
    main.style.transition = 'opacity .25s';
    main.style.opacity = '0';
    setTimeout(() => {
        renderAll();
        $$('.reveal').forEach((el) => el.classList.add('is-visible'));
        main.style.opacity = '1';
        syncNavIndicator();
    }, reduceMotion ? 0 : 250);
}

$('#lang-toggle').addEventListener('click', () => setLang(lang === 'sr' ? 'en' : 'sr'));

/* ---------- Hero title split ---------- */

function splitHeroTitle() {
    const title = $('#hero-title');
    const walk = (node, counter) => {
        [...node.childNodes].forEach((child) => {
            if (child.nodeType === 3) {
                const frag = document.createDocumentFragment();
                child.textContent.split(/(\s+)/).forEach((part) => {
                    if (!part) return;
                    if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
                    const w = document.createElement('span');
                    w.className = 'word';
                    w.innerHTML = `<span style="--i:${counter.i++}">${part}</span>`;
                    frag.appendChild(w);
                });
                child.replaceWith(frag);
            } else if (child.nodeType === 1) {
                walk(child, counter);
            }
        });
    };
    walk(title, { i: 0 });
}

/* ---------- Theme ---------- */

const themeBtn = $('#theme-toggle');

function setTheme(theme) {
    root.setAttribute('data-theme', theme);
    $('meta[name="theme-color"]').setAttribute('content', theme === 'dark' ? '#0d0d0c' : '#f3f0e8');
    try { localStorage.setItem('nd-theme', theme); } catch (e) {}
}

themeBtn.addEventListener('click', (e) => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    if (!document.startViewTransition || reduceMotion) { setTheme(next); return; }

    const r = themeBtn.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    const end = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

    document.startViewTransition(() => setTheme(next)).ready.then(() => {
        root.animate(
            { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${end}px at ${x}px ${y}px)`] },
            { duration: 700, easing: 'cubic-bezier(.77,0,.175,1)', pseudoElement: '::view-transition-new(root)' }
        );
    });
});

/* ---------- Header, nav, mobile menu ---------- */

const header = $('#header');
const navLinks = $$('.nav__link');
const indicator = $('.nav__indicator');
const hamburger = $('#hamburger-toggle');
const mobileMenu = $('#mobile-menu');

function syncNavIndicator() {
    const active = $('.nav__link.is-active');
    if (!active) { indicator.style.opacity = '0'; return; }
    indicator.style.opacity = '1';
    indicator.style.width = `${active.offsetWidth}px`;
    indicator.style.transform = `translateX(${active.offsetLeft}px)`;
}

function toggleMenu(open) {
    const isOpen = open ?? !mobileMenu.classList.contains('is-open');
    mobileMenu.classList.toggle('is-open', isOpen);
    hamburger.classList.toggle('is-active', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
    mobileMenu.setAttribute('aria-hidden', String(!isOpen));
    body.classList.toggle('menu-open', isOpen);
}

hamburger.addEventListener('click', () => toggleMenu());
$$('.mobile-menu__link').forEach((a) => a.addEventListener('click', () => toggleMenu(false)));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') toggleMenu(false); });
window.addEventListener('resize', () => { if (innerWidth > 1080) toggleMenu(false); syncNavIndicator(); });

const sections = $$('main section[id]');
let activeId = null;

function updateActiveSection() {
    const line = innerHeight * .4;
    let id = sections[0].id;
    sections.forEach((s) => { if (s.getBoundingClientRect().top <= line) id = s.id; });
    // na dnu stranice uvek je poslednja sekcija aktivna
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) id = sections[sections.length - 1].id;
    if (id === activeId) return;
    activeId = id;
    navLinks.forEach((l) => {
        const on = l.getAttribute('href') === `#${id}`;
        l.classList.toggle('is-active', on);
        if (on) l.setAttribute('aria-current', 'true'); else l.removeAttribute('aria-current');
    });
    syncNavIndicator();
}

/* ---------- Scroll: progress, header, to-top, timeline ---------- */

const progressBar = $('.scroll-progress span');
const toTop = $('#scroll-top-btn');
const ring = $('.progress-ring__progress');
const circumference = 2 * Math.PI * ring.r.baseVal.value;
ring.style.strokeDasharray = `${circumference} ${circumference}`;
ring.style.strokeDashoffset = circumference;

let lastY = 0;
let ticking = false;

function onScroll() {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - innerHeight;
    const pct = max > 0 ? y / max : 0;

    progressBar.style.transform = `scaleX(${pct})`;
    ring.style.strokeDashoffset = circumference - pct * circumference;
    toTop.classList.toggle('is-visible', y > 400);

    header.classList.toggle('is-scrolled', y > 20);
    const hide = y > lastY && y > 400 && !mobileMenu.classList.contains('is-open');
    header.classList.toggle('is-hidden', hide);
    lastY = y;
    updateActiveSection();

    const tl = $('#timeline');
    if (tl) {
        const r = tl.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (innerHeight * .6 - r.top) / r.height));
        tl.style.setProperty('--progress', p);
        $('.timeline__line span', tl).style.setProperty('--progress', p);
        $$('.tl', tl).forEach((item) => {
            item.classList.toggle('is-active', item.getBoundingClientRect().top < innerHeight * .6);
        });
    }
    ticking = false;
}

window.addEventListener('scroll', () => {
    if (!ticking) { requestAnimationFrame(onScroll); ticking = true; }
}, { passive: true });

toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }));

/* ---------- Reveal & counters ---------- */

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
    });
}, { threshold: .12, rootMargin: '0px 0px -40px 0px' });

function observeReveals() {
    $$('.reveal:not(.is-visible)').forEach((el) => revealObserver.observe(el));
}

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = +el.dataset.target;
        const dur = reduceMotion ? 0 : 1600;
        const start = performance.now();
        const step = (now) => {
            const p = dur ? Math.min(1, (now - start) / dur) : 1;
            el.textContent = Math.round(target * (1 - Math.pow(1 - p, 4)));
            if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
        counterObserver.unobserve(el);
    });
}, { threshold: .6 });
$$('.counter').forEach((c) => counterObserver.observe(c));

/* ---------- Pointer effects ---------- */

function bindSpotlight(el) {
    if (!finePointer || el.dataset.spot) return;
    el.dataset.spot = '1';
    el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--mx', `${e.clientX - r.left}px`);
        el.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
}

// Custom cursor
const cursor = $('.cursor');
if (finePointer && !reduceMotion) {
    const dot = $('.cursor__dot');
    const ringEl = $('.cursor__ring');
    let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my;

    window.addEventListener('pointermove', (e) => {
        mx = e.clientX; my = e.clientY;
        dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%, -50%)`;
        cursor.classList.remove('is-hidden');
    });
    document.addEventListener('pointerleave', () => cursor.classList.add('is-hidden'));

    (function loop() {
        rx += (mx - rx) * .16;
        ry += (my - ry) * .16;
        ringEl.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
        requestAnimationFrame(loop);
    })();

    document.addEventListener('pointerover', (e) => {
        cursor.classList.toggle('is-hover', !!e.target.closest('a, button, .chip, input, textarea'));
    });
} else {
    cursor.remove();
}

// Hero glow follows the pointer a little
if (finePointer && !reduceMotion) {
    const glow = $('.hero__glow');
    $('.hero').addEventListener('pointermove', (e) => {
        glow.style.setProperty('--gx', `${(e.clientX / innerWidth - .5) * -80}px`);
        glow.style.setProperty('--gy', `${(e.clientY / innerHeight - .5) * -80}px`);
    });
}

/* ---------- Filters ---------- */

$$('.filter').forEach((btn) => {
    btn.addEventListener('click', () => {
        currentFilter = btn.dataset.filter;
        $$('.filter').forEach((b) => {
            const on = b === btn;
            b.classList.toggle('is-active', on);
            b.setAttribute('aria-selected', String(on));
        });
        let n = 0;
        $$('#project-grid .card').forEach((card) => {
            const show = currentFilter === 'all' || card.dataset.cat === currentFilter;
            card.classList.remove('is-entering');
            card.classList.toggle('is-hidden', !show);
            if (show) {
                card.classList.add('is-visible');
                card.style.setProperty('--n', n++);
                void card.offsetWidth;
                card.classList.add('is-entering');
            }
        });
    });
});

/* ---------- Contact ---------- */

const toastEl = $('.toast');
let toastTimer;
function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 2600);
}

$('#copy-email').addEventListener('click', async (e) => {
    const value = e.currentTarget.dataset.copy;
    try { await navigator.clipboard.writeText(value); toast(t('form.copied')); }
    catch (err) { window.location.href = `mailto:${value}`; }
});

const form = $('.contact-form');
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const CONTACT_EMAIL = 'dackovicnikola1@gmail.com';

/* Slanje forme bez sopstvenog servera.
   - Ako je upisan WEB3FORMS_KEY (besplatan ključ sa web3forms.com), koristi se Web3Forms.
   - Inače FormSubmit (bez naloga; prvu poruku treba potvrditi linkom iz mejla).
   - Ako servis ne odgovori za 12 s, poruka se otvara u email klijentu posetioca. */
const WEB3FORMS_KEY = '8d11439d-91a9-48d3-901c-26cf28c19f31';

function buildRequest({ name, email, message }) {
    const subject = `${t('form.subject')} — ${name}`;
    if (WEB3FORMS_KEY) {
        return {
            url: 'https://api.web3forms.com/submit',
            body: { access_key: WEB3FORMS_KEY, name, email, message, subject, from_name: 'Portfolio', replyto: email }
        };
    }
    return {
        url: `https://formsubmit.co/ajax/${CONTACT_EMAIL}`,
        body: { name, email, message, _subject: subject, _replyto: email, _template: 'table', _captcha: 'false' }
    };
}

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fields = {
        name: $('#name'),
        email: $('#email'),
        message: $('#message')
    };
    const valid = {
        name: fields.name.value.trim().length > 1,
        email: emailRe.test(fields.email.value.trim()),
        message: fields.message.value.trim().length > 0
    };
    let ok = true;
    Object.entries(fields).forEach(([key, input]) => {
        const wrap = input.closest('.field');
        wrap.classList.remove('is-invalid');
        if (!valid[key]) { void wrap.offsetWidth; wrap.classList.add('is-invalid'); ok = false; }
    });
    if (!ok) return;

    const name = fields.name.value.trim();
    const email = fields.email.value.trim();
    const message = fields.message.value.trim();
    const btn = $('#send-btn');
    const label = $('span', btn);

    // Zamka za botove: ljudi ne vide ovo polje, botovi ga popune
    if (form.querySelector('[name="_honey"]').value) return;

    btn.disabled = true;
    btn.classList.add('is-sending');
    label.textContent = t('form.sending');

    try {
        const { url, body } = buildRequest({ name, email, message });
        const res = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify(body),
            signal: AbortSignal.timeout ? AbortSignal.timeout(12000) : undefined
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || String(data.success) === 'false') throw new Error(data.message || res.status);

        form.reset();
        toast(t('form.ok'));
    } catch (err) {
        // Ako servis ne radi, poruka se otvara u email klijentu
        toast(t('form.fallback'));
        const body = `${message}\n\n— ${name} (${email})`;
        window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(t('form.subject') + ' — ' + name)}&body=${encodeURIComponent(body)}`;
    } finally {
        btn.disabled = false;
        btn.classList.remove('is-sending');
        label.textContent = t('form.send');
    }
});

$$('.field input, .field textarea').forEach((input) => {
    input.addEventListener('input', () => input.closest('.field').classList.remove('is-invalid'));
});

/* ---------- Kod na upit (popup) ---------- */

const codeModal = $('#code-modal');
let requestedProject = '';

document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-code-request]');
    if (!trigger) return;
    e.preventDefault();
    requestedProject = trigger.dataset.codeRequest;
    $('#modal-text').innerHTML = t('modal.text').replace('{p}', `<b>${requestedProject}</b>`);
    codeModal.showModal();
});

$('#modal-close').addEventListener('click', () => codeModal.close());

// Klik van prozora zatvara popup
codeModal.addEventListener('click', (e) => { if (e.target === codeModal) codeModal.close(); });

$('#modal-cta').addEventListener('click', () => {
    codeModal.close();
    $('#message').value = t('modal.prefill').replace('{p}', requestedProject);
    $('#contact').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
    setTimeout(() => $('#name').focus({ preventScroll: true }), reduceMotion ? 0 : 700);
});

/* ---------- Misc ---------- */

$('#year').textContent = new Date().getFullYear();

function updateTime() {
    const el = $('#local-time');
    if (!el) return;
    el.textContent = new Intl.DateTimeFormat('sr-RS', {
        hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Europe/Belgrade'
    }).format(new Date());
}
updateTime();
setInterval(updateTime, 30000);

function bindDynamic() {
    $$('.spotlight').forEach(bindSpotlight);
    observeReveals();
}

/* ---------- Loader & init ---------- */

renderAll();
onScroll();

(function runLoader() {
    const loader = $('.loader');
    const num = $('#loader-num');
    const bar = $('.loader__bar');
    body.classList.add('is-loading');

    const finish = () => {
        loader.classList.add('is-done');
        body.classList.remove('is-loading');
        setTimeout(() => root.classList.add('is-ready'), reduceMotion ? 0 : 350);
    };

    if (reduceMotion || sessionStorage.getItem('nd-loaded')) {
        num.textContent = '100';
        finish();
        return;
    }

    const dur = 1300;
    const start = performance.now();
    let loaded = document.readyState === 'complete';
    window.addEventListener('load', () => { loaded = true; });

    const tick = (now) => {
        let p = Math.min(1, (now - start) / dur);
        if (!loaded) p = Math.min(p, .9);
        const eased = 1 - Math.pow(1 - p, 3);
        num.textContent = Math.round(eased * 100);
        bar.style.setProperty('--p', eased);
        if (p < 1) requestAnimationFrame(tick);
        else {
            try { sessionStorage.setItem('nd-loaded', '1'); } catch (e) {}
            setTimeout(finish, 150);
        }
    };
    requestAnimationFrame(tick);
})();
