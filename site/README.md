# Isocentre: radiation science learning site

An installable, offline-capable learning site for medical physics students.

```
site/
├─ index.html              Entry page: choose Radiotherapy or Radiobiology
├─ radiotherapy/           The full radiotherapy physics course (25 modules, quiz, formulas)
├─ radiobiology/           Placeholder ("in preparation")
├─ assets/theme.css        Shared fonts, colours and the three themes
├─ assets/theme.js         Theme switcher (choice is remembered per device)
├─ assets/icons/           App icons
├─ manifest.webmanifest    App name, icons and shortcuts
└─ sw.js                   Offline support
```

## Look and feel

- **Fonts:** Chakra Petch for headings (an instrument-panel style), IBM Plex Sans for text, and IBM Plex Mono for readouts and numbers.
- **Themes:** students pick one from the top bar (or from the sidebar on phones):
  - **Cherenkov** (default dark): deep navy with the blue glow of a reactor pool
  - **Phantom** (light): water-tank white and film blue
  - **Hazard** (dark): lead grey with trefoil yellow

## Put it online

The site needs a static host with HTTPS. Upload the *contents* of this folder so `index.html` is at the top level.

- **Netlify Drop:** go to https://app.netlify.com/drop, sign in, and drag this `site` folder onto the page.
- **GitHub Pages:** upload the contents to a public repository, then under *Settings → Pages* choose "Deploy from a branch", `main`, `/ (root)`.

Students then open the link and tap **Install** (Chrome, Edge, Android) or **Share → Add to Home Screen** (iPhone, iPad).

## Adding the radiobiology section later

Replace `radiobiology/index.html` with the new course. Keep these lines in its `<head>` so it shares the look:

```html
<link href="https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@500;600;700&family=IBM+Plex+Mono:wght@400;500;600&family=IBM+Plex+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../assets/theme.css">
<script src="../assets/theme.js"></script>
```

Then, on the entry page (`index.html`), remove the "In preparation" badge and the `soon` class from the Radiobiology card. Add the new files to the `LOCAL` list in `sw.js`.

## Updating

After changing any file, change `const VERSION = 'iso-v1'` in `sw.js` to a new value (`'iso-v2'`, and so on). Installed copies update the next time they open online.

## Testing locally

```
python -m http.server 8767 --directory site
```
Then open http://localhost:8767.
