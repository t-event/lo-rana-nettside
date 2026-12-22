# LO i Rana og omegn – nettside

Nettsiden til LO i Rana og omegn, LOs lokalorganisasjon for Rana, Hemnes, Nesna og Lurøy.

🌐 **[lo-rana.no](https://lo-rana.no)**

---

## Innhold på siden

- Om oss med nøkkeltall
- **Trenger du hjelp på jobben?** – veiviser som sender medlemmer til tillitsvalgt og forbund. LO i Rana og omegn behandler ikke enkeltsaker, og denne seksjonen skal derfor ligge høyt og være lett å finne.
- Våre kjernesaker (kort med «Les mer»)
- Siste nytt / sosiale medier (Facebook-innlegg lastes først når besøkende trykker på knappen)
- Nyttige lenker for LO-medlemmer
- Styret – **uten** personlige telefonnumre og e-poster. Henvendelser går til lo-rana@lo-rana.no.
- Kontakt (kartet lastes først når besøkende trykker «Vis kart»)
- Personvernerklæring (`personvern.html`)

## Filer

```
/
├── index.html            # Forsiden – all tekst og alt innhold
├── personvern.html       # Personvernerklæring
├── 404.html              # Vises når en side ikke finnes
├── css/style.css         # Utseende (farger, skrift, oppsett)
├── css/nojs.css          # Meny uten JavaScript
├── js/main.js            # Meny, kort og «klikk for å vise» Facebook/kart
├── assets/
│   ├── styret/           # Portretter av styret, 600×600 px JPEG
│   ├── fonts/            # Open Sans (ligger lokalt av personvernhensyn)
│   ├── hero-800/1400.*   # Forsidebilde i to størrelser (WebP + JPEG)
│   ├── og-bilde.jpg      # Bildet som vises når siden deles (1200×630 px)
│   ├── logo-104.png      # Logo i meny og bunntekst
│   ├── logo-240.png      # Logo på forsiden
│   └── logo_kvadrat_1.png  # Original logofil (brukes ikke direkte på siden)
├── favicon.ico, favicon-32.png, apple-touch-icon.png
├── robots.txt, sitemap.xml
├── CNAME                 # Domenekobling til lo-rana.no
└── README.md
```

## Oppdatere innhold

### Endre tekst eller lenker
Åpne `index.html` i en teksteditor. Seksjonene er merket med kommentarer som `<!-- REDIGER: ... -->`. Utseendet endres i `css/style.css`.

### Bytte eller legge til bilde av et styremedlem

1. Beskjær bildet til et kvadrat og lagre det som **600×600 px JPEG**. Det enkleste er [squoosh.app](https://squoosh.app) (fungerer i nettleseren på både Mac og Windows): velg «Resize» 600×600 og «MozJPEG», kvalitet ca. 80.
2. **Fjern GPS-posisjon og annen metadata.** Squoosh gjør dette automatisk. Bilder rett fra mobilen inneholder ofte posisjonen der bildet ble tatt.
3. Gi filen navnet `fornavn-etternavn.jpg` – små bokstaver, bindestrek, ingen mellomrom og ingen æ/ø/å (ø → o, æ → ae, å → a). Store og små bokstaver må stemme nøyaktig, ellers vises ikke bildet på nettsiden.
4. Legg filen i `assets/styret/`.
5. I `index.html`, finn personens `<li class="styre-card">` og bytt ut `<div class="styre-initialer" ...>XX</div>` med:

```html
<img src="assets/styret/fornavn-etternavn.jpg" alt="" width="600" height="600" loading="lazy" />
```

**Nytt styremedlem:** kopier en hel blokk og endre navn, rolle og bilde:

```html
<li class="styre-card">
  <div class="styre-portrait"><img src="assets/styret/fornavn-etternavn.jpg" alt="" width="600" height="600" loading="lazy" /></div>
  <p class="styre-card-name">Fullt navn</p>
  <p class="styre-card-role">Styremedlem</p>
</li>
```

Uten bilde, bruk initialer i stedet for `<img>`: `<div class="styre-initialer" aria-hidden="true">FE</div>`.

**Husk samtykke:** Få skriftlig samtykke fra hver person før navn og bilde publiseres.

### Publisere endringer
```bash
git add .
git commit -m "Beskrivelse av endringen"
git push
```

Siden oppdateres automatisk på [lo-rana.no](https://lo-rana.no) innen 1–2 minutter.

## Personvern og regelverk

- **Ingen informasjonskapsler eller sporing** før besøkende selv velger det. Facebook-innlegg og Google-kart lastes først ved klikk, og skrifttypen ligger lokalt. Derfor trengs ingen cookie-banner (ekomloven § 3-15).
- Hvis dere legger til nye tjenester (statistikk, skjema, innebygde videoer o.l.), må `personvern.html` oppdateres, og innholdet bør lastes på samme «klikk for å vise»-måte.
- Nettsiden skal oppfylle kravene til universell utforming (lovkravet er WCAG 2.0 AA; WCAG 2.1 AA anbefales). Bruk understreket lenketekst, alt-tekst på bilder og god kontrast når dere endrer noe.

## Sosiale medier

Open Graph-taggene styrer forhåndsvisningen når lenken deles på Facebook, LinkedIn og andre steder. Hvis forhåndsvisningen ser feil ut:

1. Gå til [developers.facebook.com/tools/debug](https://developers.facebook.com/tools/debug)
2. Lim inn `https://lo-rana.no/`
3. Klikk **Scrape Again**

## Teknisk

- Ren HTML/CSS/JavaScript – ingen rammeverk eller byggeprosess
- Hostet på GitHub Pages: [github.com/t-event/lo-rana-nettside](https://github.com/t-event/lo-rana-nettside)
- Domene: `lo-rana.no`
- Skrift: Open Sans (SIL Open Font License, se `assets/fonts/OFL.txt`)

## Kontakt

**LO i Rana og omegn**
Søndre gate 13, 8624 Mo i Rana
lo-rana@lo-rana.no
