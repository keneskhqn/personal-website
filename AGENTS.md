# AGENTS.md

Rules for anyone (human or AI agent) who changes this repository.

## Scope

Static personal website of Alkhaidar Keneskhan in Kazakh (`kk`), Russian (`ru`) and English
(`en`). Plain HTML/CSS/JS, no framework, no build step, no backend. Hosted on InfinityFree
(files uploaded to `htdocs/`), served over HTTPS.

Pages: `index.html` (Home), `about.html`, `studies.html`, `projects.html`, `life.html`,
`contact.html`, `404.html`.

## File structure

```
*.html                     One file per page
.htaccess                  HTTPS redirect, ErrorDocument 404, security headers (CSP), caching
assets/css/style.css       The only stylesheet; design tokens in :root
assets/js/boot.js          <head>: adds .js class, hides page while saved language loads (1 s timeout)
assets/js/i18n.js          setLanguage(), applyTranslations() (incl. templates), t(); exposes window.i18n
assets/js/main.js          toggleMobileMenu(), scrollAnimations(), footer year
assets/js/contact.js       Contact form validation + mailto: (loaded only on contact.html)
assets/lang/{en,kk,ru}.js  window.I18N.<lang> = { "key": "text" }
assets/fonts/              Inter woff2 (latin, cyrillic, cyrillic-ext) + OFL.txt
assets/img/                profile.jpg, favicon.svg
diagrams/                  Mermaid diagrams (components, language switch sequence)
```

## Content rules

- **Never invent content.** Only facts given by the owner may appear:
  - Name: "Alkhaidar Keneskhan" in English, "Кенесхан Алхайдар" in Kazakh and Russian
    (inflected inside sentences as the grammar requires).
  - KBTU, Information Systems, 3rd year (2024 – present); School named after Gani Muratbaev,
    Taraz (2013 – 2024).
  - Links: GitHub <https://github.com/keneskhqn>, email, Telegram.
  - Completed subjects, in three groups on the Studies page:
    Programming (Programming Principles 1 and 2, Object-Oriented Programming, Algorithms and
    Data Structures, Web Development); Mathematics (Calculus 1 and 2, Linear Algebra, Discrete
    Mathematics); Data, AI and Systems (Databases (SQL), Introduction to Machine Learning,
    Computer Networks).
  - Projects (no others; the Telegram bot was removed):
    - "Titanic Survival Prediction System", solo project: Random Forest model (about 81% test
      accuracy), REST API with FastAPI, Docker, MLflow tracking, Streamlit interface, scheduled
      batch prediction pipeline with SQLite. Tags: Python, scikit-learn, Pandas, FastAPI,
      Docker, MLflow, Streamlit, SQLite. Code: <https://github.com/keneskhqn/ml-titanic>.
    - "PawMatch", team project of 3 students: pet adoption platform (shelters and adopters,
      swiping through animal profiles, managing matches). The owner's part: REST API endpoints
      in Django; Angular pages (profile, shelters, admin panel); dark/light theme; English and
      Russian translations. Tags: Django, Django REST Framework, Angular, TypeScript. Code:
      <https://github.com/keneskhqn/Web-Dev-Project>. Never name the teammates.
    - The Skills list on the Projects page is exactly the union of the project tags.
  - Home page, below the hero: a 2–3 sentence bio about the owner that does not repeat the
    hero intro (no "3rd-year student at KBTU"; not about the pages: ML focus, the end-to-end ML system and the team web platform, wrestling) with at most two
    inline links; "Featured project" = Titanic Survival Prediction System (short summary
    naming the stack, no tag row; GitHub link and link to Projects); "Skills" grouped in
    `.skill-groups`, one labelled line per category: ML & Data (Python, scikit-learn, Pandas,
    MLflow), Backend (FastAPI, Django, SQL), Tools (Docker, Git), Frontend (Angular,
    TypeScript).
  - Life page, "Sports and extracurricular activities": wrestling (regularly trains at QTT
    Grappling Academy), boxing (no description given), football (plays with friends on
    weekends). "Achievements": IELTS overall band score 6.5.
  - Future plans (About page, in this order): short term – an internship in ML / Data
    Science; while studying – go deeper into deep learning; long term – work as an AI/ML
    Engineer and build ML systems in production.
  - About intro is one sentence that does not repeat the Home hero.
  - Goal: become an AI/ML Engineer. Contact: email `alkhaydar2017@gmail.com`, Telegram
    `@keneskhqn`.
- Never add a phone number, address, grades or fake achievements. The only project links are
  the two GitHub repositories above.
- Subject descriptions: one short, accurate, general line each (about 10 words at most); no
  invented specific topics.
- Style: restrained and text-first (like karpathy.ai / lexfridman.com). Prefer plain text,
  thin dividers and whitespace over boxes. Cards (`.card`) are used only for the Life sports
  `.tiles` and the IELTS `.stat-card`. Subjects use `.item-list` rows, projects are plain
  `.project` entries, education is a `.timeline`, single paragraphs use `.prose`. Never empty
  cards.

## Language rules

- **All three languages are always updated together.** Every key exists in `en.js`, `kk.js` and
  `ru.js`, with no missing, extra or empty values.
- Every visible text, nav label, button, page `<title>`, meta description, `alt` and
  `aria-label` has a key. Text: `data-i18n="key"`. Attributes: `data-i18n-attr="attr:key"`
  (several separated by `;`).
- The HTML contains the English text as a no-JS fallback. It must equal the value in `en.js`.
- Elements with `data-i18n` contain plain text only (no nested tags), because their
  `textContent` is replaced.
- A sentence with inline links uses `data-i18n-template="key"`: the value contains `{slot}`
  placeholders, and each link inside the element has `data-slot="slot"` plus its own
  `data-i18n` for its text. Each language writes the whole sentence, so word order can differ
  (see `home.bio`).
- Key naming: `<page>.<name>` (e.g. `about.plansTitle`), shared keys under `common.`, `nav.`,
  `lang.`; page title and description under `<page>.meta.title` / `<page>.meta.description`.
- Files are UTF-8. Language codes: `kk`, `ru`, `en`. Default language: English. The choice is
  stored in `localStorage` under `lang` (the only stored data).

## HTML and CSS conventions

- Header, nav, language switcher and footer are **copied into every page** (no build step; the
  menu must work without JavaScript). Any change to them must be made in all 7 HTML files.
- The current page's nav link has `aria-current="page"` written in the HTML.
- `404.html` uses root-relative paths (`/assets/...`, `/index.html`) because it can be served at
  any URL depth. Other pages use relative paths.
- Semantic elements: `header`, `nav`, `main#main`, `section` (with `aria-labelledby`), `footer`.
  One `h1` per page.
- Colours only via the CSS variables in `:root`. One accent colour (`--accent`).
- Elements that should fade in get `class="reveal"`; cards, rows and tiles inside a revealed
  section stagger in automatically. The hero animates on load. All animation is pure CSS
  (transform/opacity only) and lives inside `@media (prefers-reduced-motion: no-preference)`.
- Home hero: square portrait (`profile.jpg`, 400×400, ≤ 60 KB, no metadata) shown as a circle,
  110 px above the name on mobile and 200 px beside it from 760 px; name, intro and the
  GitHub / email / Telegram links must fit on the first mobile screen.
- Home content sits in `.home-column`, so the hero, bio, featured project and skills share
  the same left and right edges. From 1024 px it uses the full container width (aligned with
  the logo and the language buttons) with body text at 1.15rem / line-height 1.7; below
  1024 px it is limited to `--measure` (46rem) and mobile is unchanged.
- About: `.about-columns` holds Education and Future plans, stacked on mobile/tablet
  (Education first) and side by side at full container width from 1024 px. Future steps use
  `.timeline.timeline-future` (outlined dots on a dashed line).
- Icons are Lucide (`lucide-static`, ISC, licence in README), pasted as inline SVG with
  `aria-hidden="true" focusable="false"` and `stroke="currentColor"`. No icon font, no external
  requests. List any newly used icon in the README.
- Features that need JS are hidden or inactive without the `.js` class on `<html>`. `main.js`
  adds `main-ready` when it has run; otherwise `boot.js` removes `.js` after page load, so a
  failed script never leaves sections hidden or the menu collapsed.

## JavaScript conventions

- Plain ES5-compatible JS in IIFEs with `"use strict"`, no libraries, no inline scripts or
  inline styles (the CSP in `.htaccess` blocks them).
- Load order at the end of `<body>`: `lang/en.js`, `lang/kk.js`, `lang/ru.js`, `js/i18n.js`,
  `js/main.js`, then page scripts.
- After a language change `i18n.js` fires `i18n:change` on `document`; scripts with dynamic
  text listen to it.
- No network requests, cookies, analytics, trackers or third-party resources. External links use
  `target="_blank" rel="noopener noreferrer"` and a translated "opens in a new tab" hint (in the
  link text, or in a translated `aria-label` that starts with the visible text).
- No unused code, keys or files.

## Acceptance criteria

1. All 7 pages render from 360 px to 1920 px with no horizontal scroll.
2. On narrow screens the nav collapses into the ☰ button (`aria-expanded` updates, Escape
   closes it). Without JS the nav is shown expanded.
3. Switching ҚАЗ / РУС / ENG updates every text, `<html lang>`, `<title>` and the meta
   description, keeps the visitor on the same page, and is remembered on other pages.
4. Every key exists in all three language files; the HTML English text equals `en.js`.
5. Keyboard: everything reachable with Tab, visible focus outline, skip link works.
6. Text contrast is at least 4.5:1 on its background.
7. Images have translated `alt` text; icon-only buttons have translated `aria-label`.
8. Contact form validates name, email and message with translated errors; a valid submit opens
   a `mailto:` link and sends nothing to a server. The privacy statement is shown in all
   languages.
9. No console errors. No requests to other hosts.
10. Unknown URLs on the live site show `404.html`; `http://` redirects to `https://`.

## Commits

One commit per request with a clear message: all of a request's changes together, not many
small commits. Do not add co-author or tool attribution lines.
