# Personal website (Software Engineering, TSIS #01)

A static personal website in Kazakh, Russian and English, built through a documented vibe-coding workflow
and hosted on InfinityFree over HTTPS.

## Commands

```
node build.js          # content/*.json -> dist/
node tests/check.js    # 13 automated checks (AT-01 ... AT-13), exit code 1 on failure
python -m http.server 8765 --directory dist   # local preview at http://localhost:8765
```

Node 18+ is needed. There are no npm dependencies.

## Structure

| Path | What it is |
|---|---|
| `content/kk.json`, `ru.json`, `en.json` | All visible text, one file per language, identical structure |
| `build.js` | Generates `dist/<lang>/<page>.html` from the content and HTML templates |
| `src/css/style.css` | All styles, mobile-first, light/dark theme |
| `src/js/main.js` | Mobile menu, scroll animation, contact-form validation (progressive enhancement) |
| `src/.htaccess` | HTTPS redirect, UTF-8, custom 404, security headers (Apache / InfinityFree) |
| `tests/check.js` | Automated checks used in the traceability table |
| `docs/` | Report sources, UML diagrams (Mermaid), AI evidence |

## Deploy

1. `node build.js && node tests/check.js` must pass.
2. Upload the **contents** of `dist/` (including `.htaccess`) into `htdocs/` via the InfinityFree File Manager or FTP.
3. Open the `https://` address and run the deployed-site tests (DT-xx in `docs/report.md`).

## Licence

Code: MIT (see `LICENSE`). Text and photos: © the author, all rights reserved.
