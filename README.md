# Alkhaidar Keneskhan — personal website

A static personal website in three languages (Kazakh, Russian, English).
Plain HTML, CSS and JavaScript: no framework, no build step, no backend, no trackers.
Hosted on InfinityFree.

Pages: Home, About, Studies, Projects, Life, Contact and a custom 404 page.

## Structure

```
index.html  about.html  studies.html  projects.html  life.html  contact.html  404.html
.htaccess                  Apache settings: HTTPS redirect, 404 page, security headers, caching
assets/
  css/style.css            All styles (dark theme, layout, responsive rules)
  js/boot.js               Runs in <head>: enables JS-only UI, avoids a flash of English
  js/i18n.js               Applies translations, language switcher, saves the choice
  js/main.js               Mobile ☰ menu, scroll fade-in, footer year
  js/contact.js            Contact form validation and mailto: (contact page only)
  lang/en.js kk.js ru.js   All texts, one file per language
  fonts/                   Inter (self-hosted) + OFL.txt licence
  img/profile.jpg          Profile photo (square 400×400, compressed)
  img/favicon.svg          Favicon with the initials "AK"
diagrams/                  Mermaid diagrams of the components and the language switch
AGENTS.md                  Rules for anyone (human or AI) editing the project
CLAUDE.md                  Points to AGENTS.md
```

## Run locally

Any static file server works. With Python installed, from the project folder:

```
python -m http.server 8080
```

Then open <http://localhost:8080>. Opening the HTML files directly (`file://`) also works
for most pages, but the 404 page uses root-relative paths and needs a server.

## Edit content

All visible text lives in `assets/lang/en.js`, `kk.js` and `ru.js`. Each text element in the
HTML has a `data-i18n="key"` attribute; attributes such as `alt`, `aria-label` and the meta
description use `data-i18n-attr="attribute:key"`.

To change a text:

1. Change the value for the key in **all three** language files.
2. If you changed `en.js`, update the same English text in the HTML too. The HTML keeps the
   English text as a fallback for visitors without JavaScript and for search engines.

To add a text: add a new key to all three files, then add the element with `data-i18n` in the
HTML. Keys must be identical in the three files.

The header, navigation and footer are copied into every page (there is no build step, and the
menu must work without JavaScript). A change to them must be made in all 7 HTML files. In
`404.html` all links and asset paths start with `/`.

To change the photo, replace `assets/img/profile.jpg` with a square JPEG (400×400 pixels,
face centred, under 60 KB). It is shown as a circle.

## Deploy to InfinityFree

1. Create a free hosting account at InfinityFree and add a domain or free subdomain.
2. In the control panel open **SSL Certificates**, request the free certificate for the domain
   and wait until it is active. Do this before uploading `.htaccess`, because it redirects all
   traffic to HTTPS.
3. Open the **File Manager** (or connect with an FTP client such as FileZilla using the FTP
   details from the control panel) and go to `htdocs/`.
4. Delete the default files InfinityFree put in `htdocs/` (for example `index2.html`).
5. Upload `index.html`, `about.html`, `studies.html`, `projects.html`, `life.html`,
   `contact.html`, `404.html`, `.htaccess` and the whole `assets/` folder. `README.md`,
   `AGENTS.md`, `CLAUDE.md` and `diagrams/` are not needed on the server.
6. Check the live site:
   - `http://` addresses redirect to `https://`
   - a made-up address such as `/does-not-exist` shows the custom 404 page
   - the language switcher works and the choice is remembered between pages
   - the contact form opens an email app

If the site shows a "500 Internal Server Error" after uploading `.htaccess`, remove the
`Options -Indexes` line and try again; if the error stays, also remove the
`<IfModule mod_headers.c>` block.

CSS and JavaScript files are sent with `Cache-Control: no-cache`: browsers keep them but check
for a newer version on every visit, so an upload is visible at once. Fonts and images are cached
for a long time; give a changed image a new file name.

## Privacy

The site sets no cookies and loads nothing from other servers (the font is self-hosted). The
only thing it stores is the selected language in the browser's `localStorage`. The contact form
does not send data anywhere: it opens the visitor's own email app.

## Licences

- **Inter** font by The Inter Project Authors (<https://github.com/rsms/inter>), licensed under
  the SIL Open Font License 1.1. The licence text is in `assets/fonts/OFL.txt`. The font files
  come from the `@fontsource-variable/inter` package (version 5.3.0).
- **Icons:** the sports icons on the Life page (`dumbbell`, `hand-fist`, `football`) and the
  link icons on the Home page (`git-branch`, `mail`, `send`) are from
  [Lucide](https://lucide.dev) (`lucide-static` 1.88.0), copied into the pages as inline SVG,
  so nothing is loaded from outside. Lucide has no brand logos, so GitHub uses `git-branch`. The menu button is the Unicode character ☰ and the favicon
  was made for this site. Lucide licence:

  ```
  ISC License

  Copyright (c) 2026 Lucide Icons and Contributors

  Permission to use, copy, modify, and/or distribute this software for any
  purpose with or without fee is hereby granted, provided that the above
  copyright notice and this permission notice appear in all copies.

  THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
  WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
  MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
  ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
  WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
  ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
  OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.
  ```
- **Content and photo:** © Alkhaidar Keneskhan. All rights reserved.
