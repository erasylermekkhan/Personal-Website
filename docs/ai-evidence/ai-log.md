# 03_AI_Evidence: AI-use record

Tool: Claude Code (Claude desktop app, Code tab). Model: Claude Opus 5.5 (`claude-opus-5-5`).
Full exact prompts and responses: see the appendix at the end of this document (exported session transcript).

| ID | Date | Phase | Prompt summary | Output used | Problems found | Changes made | Verification |
|---|---|---|---|---|---|---|---|
| E-01 | 2026-12-06 | Planning + implementation | Gave the assignment PDF (Lesson #14, TSIS #01) and asked the assistant to work through it and stop when a decision of mine is needed | Project structure, `build.js`, content JSON with `TODO` markers, CSS, JS, `.htaccess`, `tests/check.js`, docs | Mobile menu hidden without JS (D-01); assistant could not know personal facts, so it left `TODO`s instead of inventing them | CSS fix for D-01 | `node tests/check.js`: 12/13 pass (AT-02 fails on TODO by design); browser check of kk pages at 375 px and desktop |
| E-02 | 2026-12-06 | Content (prompts 3–4) | Gave my real facts in Russian: major, subjects, hobbies, skills, plans; then school (KTL, Taraz), years, two more subjects, KBTU e-mail, GitHub, GolangSIS, BeeOne hackathon | `content/*.json` filled in kk/ru/en; GolangSIS description written from its README | My answer about the "school" was the KBTU faculty, not the high school; the assistant noticed and asked again. Empty achievements section | Asked follow-up questions instead of guessing; empty sections are hidden (D-03) | AT-02 passes (no TODO); GitHub links checked (HTTP 200); I read the texts |
| E-03 | 2026-12-06 | Testing (prompts 9, 11) | "Готово, проверь": check the deployed site | DT-01…DT-04 run in the browser on the live HTTPS URL: all 18 pages, assets, 404, HTTP→HTTPS, Kazakh letters, headers, 375 px layout | None on first deploy; after the v1.1 upload the browser first showed cached old files | Re-checked with cache bypassed; cache note added to limitations | Results recorded in T6 with evidence |
| E-04 | 2026-12-06 | Debugging | Russian menu wrapped badly; new test AT-14 failed on every page; headless phone screenshots cut off | Fixes in `style.css`; regex fixed in `tests/check.js`; screenshots taken through Chrome DevTools device emulation | AT-14 failure was caused by a broken regex (a `` turned into a control character by a script), not by the pages | D-02 fixed; regex rewritten as `\ssrc=`; mobile screenshots retaken at true 375 px | 14/14 checks; screenshots in `docs/screenshots/` |
| E-05 | 2026-12-06 | Refactoring (prompt 10) | Apply the accepted review findings | Inline root script moved to `assets/root.js`; language list moved out of `<nav>`; new `--control` colour; language saved only on click; tests AT-09/11/12 strengthened, AT-14 added | Suggested inline `<head>` script for R-7 would break the new CSP | Used a CSP-compatible alternative (R-7 corrected) | Built, 14/14 checks, re-checked locally and on the live site after upload |
| E-06 | 2026-12-06 | Agentic review | Asked a separate agent to review the code against requirements, security, accessibility and maintainability | 12 findings | One finding (R-3) partly wrong for this host | 6 accepted, 3 corrected, 3 rejected (see table below) | Each finding checked against code, the live site and computed contrast |

## Initial prompt (exact)
> @"Lesson #14 - Software Engineering - TSIS #01.pdf" собщи когда потребуется мое решение

## First usable output
The first build (`node build.js`) produced 20 pages; screenshot of `/kk/education.html` on a 375 px screen and
`/kk/contact.html` on desktop with `TODO` content.

## Context engineering
The assistant was given: the full assignment PDF (requirements), the repository map (`README.md`, `AGENTS.md`),
constraints (InfinityFree, no paid tools, three languages, privacy rules) and the relevant files for each change.

## Agentic code review (T7)
Date: 2026-12-06. Reviewer: a separate Claude Code sub-agent (general-purpose, Claude Opus 5.5), read-only, given the
repository map, `docs/report.md` (requirements and acceptance criteria) and four review criteria: requirements,
security, accessibility, maintainability. It returned 12 findings; each was checked before a decision.

| # | Finding (short) | Decision | Reason and evidence |
|---|---|---|---|
| R-1 | 404 page (always English) overwrites the saved language, breaking AC-04 | **Accepted** | Confirmed: `dist/404.html` has `lang="en"` and `main.js` saved `root.lang` on every load. Fix: language is saved only when a switcher link is clicked (`main.js`). |
| R-2 | CSP allows `'unsafe-inline'` scripts everywhere, only the root page needs inline JS | **Accepted** | Confirmed in `.htaccess`. Root redirect moved to `assets/root.js`; CSP now `script-src 'self'`, unused `data:`/`mailto:` removed. New test AT-14 fails if any inline script/style appears. |
| R-3 | Security headers missing on 404 responses (`Header set` vs `always`), no HSTS | **Corrected** | The 404 part was wrong for this host: a fetch of `/no-such-page` on the live site returned status 404 **with** CSP and X-Frame-Options. HSTS was indeed absent. Kept `Header always set` (harmless, more robust) and added `Strict-Transport-Security`. |
| R-4 | Form-control borders 1.31:1 (light) / 1.26:1 (dark), below WCAG 1.4.11 3:1 | **Accepted** | Re-computed the ratios myself (same numbers). New `--control` colour: 3.59:1 / 3.14:1 on cards, 3.44:1 / 3.40:1 on page background. |
| R-5 | On mobile the language selector is hidden inside the collapsed menu, contradicting FR-01 "visible" | **Accepted** | Confirmed in the 375 px screenshot. Language list moved out of `<nav>`, always visible next to the Menu button. |
| R-6 | Mobile menu: no Escape, no focus return; button and nav share the label "Menu" | **Corrected** | Added Escape-to-close with focus back to the button (verified in browser: `aria-expanded` false, focus on button). Instead of the suggested focus trap, kept it simple; nav got its own translated label ("Main navigation" / "Основная навигация" / "Негізгі навигация"). |
| R-7 | Reveal animation hides content until JS runs; form/privacy invisible but focusable | **Corrected** | Accepted the problem, but not the suggested inline `<head>` script (would break the new CSP). Removed the animation from the form and privacy section, and forced everything visible in print. |
| R-8 | No automated test for form validation and root redirect | **Rejected** | A fake DOM test runner would add a lot of code to a 13-check script for two small functions. These are covered by documented manual tests MT-03, MT-05, MT-06 with evidence. AT-11 was extended to check `errMessage` too. |
| R-9 | Weak tests: AT-09 matched page buttons, AT-12 did not scan built pages | **Accepted** | AT-09 now looks only inside `<nav>`; AT-12 also scans `root.js`, `.htaccess` and all built pages. |
| R-10 | 404 page built with a fragile regex; localised 404 pages never served | **Rejected (backlog)** | Works and is covered by AT-07 (all links resolve) and DT-03. The localised 404 pages are reachable and tested; a refactor right before the deadline is a bigger risk than the benefit. |
| R-11 | `LANGS`/`PAGES` duplicated in `build.js` and `tests/check.js` | **Rejected** | Two lists of 3 and 5 items. If they ever differ, AT-03 fails at once, so the duplication cannot go unnoticed; a shared config file adds indirection for no real gain. AGENTS.md already documents it. |
| R-12 | FR-04 only partly met: no achievements listed | **Accepted (documentation)** | True. Nothing will be invented; traceability now marks FR-04 as partially met (hobbies and hackathon participation, no achievements yet). |

Summary: 6 accepted, 3 corrected, 3 rejected. After the fixes: `node tests/check.js` → 14/14 passed; desktop and 375 px views re-checked in the browser.

## My evaluation
*Drafted with the AI assistant from this session's record and approved by the author.*

The AI assistant was most useful for structure and speed: in one evening it produced a working generator, 14 automated
checks, the report skeleton, diagrams and a deployment package. It was least able to help with facts about me, and it handled
that correctly by leaving `TODO` markers and asking follow-up questions instead of inventing content. Its mistakes were real
but checkable: one review finding (R-3) was wrong for my host, a script it wrote broke a test regex, and its first headless
screenshots of the mobile layout were cut off. In each case the evidence (live headers, a failing test, a screenshot)
showed the problem, so I learned not to trust any AI output that I have not verified on the real system.
