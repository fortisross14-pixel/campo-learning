# Campo: learn to read a battle

Military history you can play, from Marathon to the Gulf War. Eleven ages, each with its wars (map before and after), battles in 3D, commanders, units, a workshop and a test.

It is a plain static site. There is no build step, no server and no account.

## Put it on the web

**GitHub Pages:** open *Settings → Pages* and choose *GitHub Actions* as the source. Every push to `main` then puts the site online by itself (see `.github/workflows/pages.yml`), at `https://fortisross14-pixel.github.io/campo-learning/`.

**Vercel, Netlify or Cloudflare Pages:** import the repository, choose no framework, leave the build command empty, and use the root folder as the output.

**On your own computer:** run `python3 -m http.server 8000` in this folder, then open `http://localhost:8000`. Opening `index.html` with a double click does not work, because browsers do not let such a page load its maps.

## Install it

Open the web address first. It has to be `https`.

- **iPhone or iPad:** in Safari, tap Share, then *Add to Home Screen*.
- **Android:** in Chrome, open the menu, then *Install app* or *Add to Home screen*.
- **Computer:** in Chrome or Edge, click the install icon in the address bar.

The program itself is stored on the first visit. Each age, map and battle is stored when you first open it, and works without a connection after that. To store everything at once, scroll down on the first page and tap *Keep everything offline* (about 170 MB).

## Your progress

Progress is stored in the browser on each device. It does not move between devices, and it does not come over from the version inside Claude.

## What is where

| Files | What they hold |
| --- | --- |
| `index.html`, `app.js` | the page, navigation and chapters |
| `stage.js`, `three.min.js` | the 3D battlefields and war maps |
| `b_*.js` | battles: terrain, units and phases |
| `w_*.js` | wars, and the text of each battle |
| `t_*.js` | chapters, soldiers, commanders, questions and the workshop |
| `pk/`, `pk.js` | painted terrain, maps and pictures, packed as JSON |
| `sw.js`, `offline.js`, `manifest.webmanifest`, `icons/` | installing and offline use |

After changing a file, also change `VERSION` in `sw.js`. Otherwise installed copies keep the old one. For a changed file in `pk/` or `pics/`, change its code in the `MEDIA` list too.

Picture credits are in [CREDITS.md](CREDITS.md).
