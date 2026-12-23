# AGENTS.md – lo-rana.no

Static website for LO i Rana og omegn (LO's local organisation for Rana, Hemnes, Nesna, Lurøy).
Plain HTML/CSS/JS, no build step, no package manager, no tests. Hosted on GitHub Pages
from `main` (public repo, custom domain via `CNAME`). Pushing to `main` publishes within ~1–2 min.
Site language is Norwegian bokmål; write all visible text, commit messages and README in bokmål.

## Map
- `index.html` – all front-page content. Sections marked `<!-- REDIGER: ... -->`.
- `personvern.html` – privacy policy. `404.html` – not-found page (uses absolute `/` paths).
- `css/style.css` – all styling. `css/nojs.css` – menu fallback when JS is off.
- `js/main.js` – menu, card heights, click-to-load embeds, print. No dependencies.
- `assets/styret/` – board portraits, 600×600 JPEG, `fornavn-etternavn.jpg` (lowercase ASCII).
- `assets/fonts/` – self-hosted Open Sans (OFL). `assets/hero-*`, `og-bilde.jpg`, `logo-*.png`.
- `robots.txt`, `sitemap.xml`, favicons in root.

## Never edit without explicit request
- `CNAME` (breaks the domain). `assets/fonts/*` (licensed files). `assets/logo_kvadrat_1.png` (master logo).
- Git history: no force-push, no rebase of `main`, no branch deletion.

## Hard rules (why: these were real problems on this site)
1. **No individual-case contact.** The chair was flooded with calls from members who must
   contact their own tillitsvalgt/forbund. Never add personal phone numbers or personal
   e-mails of board members. Only `lo-rana@lo-rana.no` and LOfavør's `416 06 600` may appear.
   Keep `#hjelp` ("Trenger du hjelp på jobben?") high on the page and linked from hero/nav.
   No text may invite people to contact the board about their own workplace.
2. **No third-party loading before consent** (ekomloven § 3-15, GDPR). No Facebook SDK, Google
   Fonts, analytics, or `<iframe>` in HTML. Embeds use the `[data-embed]` click-to-load pattern in
   `js/main.js`. Adding any external service requires updating `personvern.html` first.
3. **CSP is strict** (`<meta http-equiv="Content-Security-Policy">` in each page): no inline
   `<script>` code, no `style="..."` attributes, no `onclick=`. Put CSS in `style.css`, JS in `main.js`.
   New iframe hosts must be added to `frame-src`.
4. **Images must have no metadata** (portraits once leaked GPS positions). Strip EXIF/XMP before
   committing. Portraits: 600×600, `alt=""` (name is shown below), `width`/`height` set, `loading="lazy"`.
5. **Accessibility (WCAG 2.0 AA is the legal minimum, aim for 2.1 AA):** underlined links in body
   text (`.prose a`), contrast ≥ 4.5:1, keyboard operable (use `<details>`/`<button>`, never
   clickable `<div>`/`<article>`), visible focus, one `<h1>`, no skipped heading levels, no
   horizontal scroll at 320 px.
6. **Official name is "LO i Rana og omegn"** (logo, Brønnøysund). Spell "LOfavør", "LO-forbundene".
   Facts must be sourced (lo.no, lofavor.no); never invent numbers, links or opening hours.

## Workflow
- Inspect the relevant files first. For any non-trivial change, state a 3–5 line plan
  (files to edit + checks to run), then execute.
- One scoped task per branch/PR. Minimal diffs, match existing patterns and comment style.
  No drive-by refactors, no new dependencies or build tools.
- Do not merge to `main` without the owner's explicit approval; open a PR and wait.
- If the same check fails twice: stop editing, capture the exact command + output and two
  hypotheses, and ask before attempt 3.

## Verify (all must pass before saying "done"; paste the output in the report)
Run from repo root. Expected result in brackets.

```bash
node --check js/main.js                                                    # [exit 0]
grep -nE 'connect\.facebook\.net|fonts\.(googleapis|gstatic)\.com|<iframe' index.html personvern.html 404.html   # [no output, exit 1]
grep -n ' style="' index.html personvern.html 404.html                    # [no output, exit 1]
grep -n 'href="tel:' index.html personvern.html 404.html | grep -v 'tel:+4741606600'   # [no output, exit 1]
python3 -c "from PIL import Image;import glob,sys;b=[f for f in glob.glob('assets/**/*.jpg',recursive=True) if Image.open(f).getexif()];print(b or 'ok');sys.exit(bool(b))"   # [ok, exit 0]
```

Visual check: `python3 -m http.server 8000` from repo root, open http://localhost:8000/ and test
at 1440 px and 390 px width (menu, «Les mer», «Vis kart», hjelp-section). Check the browser
console for CSP errors. Playwright + Chromium may be available for screenshots.

## Content edits (most common tasks)
- **New board photo:** crop 600×600 JPEG, strip metadata, save as `assets/styret/fornavn-etternavn.jpg`,
  replace the `<div class="styre-initialer">` in that person's `<li class="styre-card">` with
  `<img src="assets/styret/…" alt="" width="600" height="600" loading="lazy" />`.
- **Board member without photo:** `<div class="styre-initialer" aria-hidden="true">FE</div>`.
- **Changed page content:** update `lastmod` in `sitemap.xml`; update "Sist oppdatert" in
  `personvern.html` if that page changed.
- Keep `README.md` (human guide, bokmål) in sync when structure or procedures change.
