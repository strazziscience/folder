# Steph’s portfolio site

Static personal site for GitHub Pages. No build step — edit HTML/CSS and push.

Patterns follow the [Portfolio Training](https://loganmjones.github.io/PortfolioTraining/) workshop (skip link, semantic nav, relative paths, mobile menu), built as a fresh layout.

## Local preview

Open `index.html` in a browser, or from this folder:

```bash
python3 -m http.server 8080
```

Then visit http://localhost:8080

## Publish on GitHub Pages

1. Create a new GitHub repo and push this folder to `main`.
2. **Settings → Pages →** Source: **Deploy from a branch** → Branch: **main** → Folder: **/ (root)** → Save.
3. Site URL will be `https://USERNAME.github.io/REPO/` (or a custom domain if you add one).
4. If the site is served under a subpath and links break, keep using relative paths like `./css/styles.css` (already set).

`.nojekyll` is included so GitHub does not run Jekyll on the files.

## Edit content

| File | Purpose |
|------|---------|
| `index.html` | Home: title + about (search `EDIT HERE`) |
| `work.html` / `writing.html` / `contact.html` | Filler nav pages |
| `css/styles.css` | Colors, type, layout |
| `js/main.js` | Mobile menu + year |
| `assets/` | Photos / PDFs later |

Menu labels live in each page’s `<nav>`. Rename or replace the four links when real sections are ready.

## Accessibility & performance

- Skip link, landmarks, `aria-current`, focus styles, Escape-to-close menu
- `prefers-reduced-motion` respected
- Fonts load with `preconnect`; script uses `defer`
- No framework or bundler — small, cache-friendly static files
