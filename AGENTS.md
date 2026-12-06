# Instructions for AI coding agents

## Scope
A static personal website of one KBTU student, in Kazakh (kk), Russian (ru) and English (en).
Five pages: index, education, activities, projects, contact, plus 404. No backend, no database, no login.

## Commands
- Build: `node build.js`
- Test: `node tests/check.js` (must print `13/13 passed` before any release)

## Conventions
- All visible text lives in `content/<lang>.json`. Never hard-code text in `build.js`, CSS or JS.
- The three JSON files must keep identical keys and array lengths (check AT-01).
- Every new page must be added to `PAGES` in both `build.js` and `tests/check.js`.
- Escape all content through `esc()`; only `http(s)` and `mailto:` URLs may become links (`safeUrl()`).
- No npm dependencies, no CDN, no analytics, no cookies. JavaScript only enhances; the site must work without it.
- Respect `prefers-reduced-motion` for any animation.

## Must never
- Publish phone numbers, home address, IIN, grades, documents or photos of other people without permission.
- Invent achievements, subjects or projects. If information is missing, leave `TODO` and ask the author.
- Commit secrets, passwords or hosting credentials.

## Acceptance criteria
See `docs/report.md`, sections "User stories" (AC-xx) and "Traceability".
