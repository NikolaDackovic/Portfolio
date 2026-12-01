# Nikola Dacković — Portfolio

Lični portfolio sajt: ko sam, šta znam i na čemu radim.

🔗 **Live:** https://nikoladackovic.github.io/Portfolio/

## Šta je unutra

- **Hero** sa kratkim predstavljanjem, statistikom i preuzimanjem CV-a (prati jezik sajta)
- **O meni**: pozadina, način rada i osnovne informacije
- **Stack**: tehnologije grupisane po oblastima (frontend, mobilno, backend, baze, AI, alati)
- **Projekti**: istaknuti proizvodi (Metis Chatbots, Servio, Metis Fit, Titlo, Car OS, Octopos, Pariz Offline, AI Prospect Finder) koji vode direktno na domen kada su uživo, i projekti sa učenja sa filterom
- **Iskustvo**: radno iskustvo (Metis Chatbots, Octopos, Asseco SEE, Popaye, Princess Cruises)
- **Put**: timeline od prve HTML stranice do TypeScript proizvoda, plus obrazovanje
- **Kontakt**: forma koja šalje poruku direktno na email (Web3Forms), kopiranje email adrese, CV na srpskom i engleskom

## Tehnički

Čist HTML, CSS i JavaScript, bez frameworka i bez build koraka.

- Tamna i svetla tema sa kružnom tranzicijom (View Transitions API), pamti se izbor
- Srpski / engleski; svi tekstovi su u `src/data.js`, pamti se izbor
- Scroll reveal i brojači preko `IntersectionObserver`-a
- Spotlight efekat na karticama, magnetna dugmad, custom kursor (samo miš)
- Indikator aktivne sekcije, traka napretka i dugme „na vrh” sa prstenom
- Poštuje `prefers-reduced-motion`; responzivno od 320px naviše

## Struktura

```
index.html
src/
  style.css      stilovi i teme (CSS varijable)
  data.js        prevodi, stack, projekti, iskustvo, timeline
  script.js      renderovanje i interakcije
  assets/
    pictures/    fotografija, logo, CV (cv-sr.pdf, cv-en.pdf)
    projects/    snimci ekrana projekata
```

Nov projekat se dodaje kao objekat u `FEATURED` ili `PROJECTS` u `src/data.js`.

## Lokalno pokretanje

Bilo koji statički server, na primer:

```bash
npx http-server .
```

## Kontakt

📩 dackovicnikola1@gmail.com · [LinkedIn](https://www.linkedin.com/in/nikola-dackovic/) · [GitHub](https://github.com/NikolaDackovic)
