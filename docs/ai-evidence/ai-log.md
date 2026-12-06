# 03_AI_Evidence: AI-use record

Tool: Claude Code (Claude desktop app, Code tab). Model: Claude Opus 5.5 (`claude-opus-5-5`).
Full exact prompts and responses: export of the session transcript (attach as an appendix to `03_AI_Evidence.pdf`).

| ID | Date | Phase | Prompt summary | Output used | Problems found | Changes made | Verification |
|---|---|---|---|---|---|---|---|
| E-01 | 2026-12-06 | Planning + implementation | Gave the assignment PDF (Lesson #14, TSIS #01) and asked the assistant to work through it and stop when a decision of mine is needed | Project structure, `build.js`, content JSON with `TODO` markers, CSS, JS, `.htaccess`, `tests/check.js`, docs | Mobile menu hidden without JS (D-01); assistant could not know personal facts, so it left `TODO`s instead of inventing them | CSS fix for D-01 | `node tests/check.js`: 12/13 pass (AT-02 fails on TODO by design); browser check of kk pages at 375 px and desktop |
| E-02 | TODO | Content | Gave my real facts (education, subjects, hobbies, projects, contacts) | Filled `content/*.json` in three languages | TODO | TODO | AT-02 passes; I reviewed every kk/ru/en string |
| E-03 | TODO | Testing | TODO | | | | |
| E-04 | TODO | Debugging | TODO | | | | |
| E-05 | TODO | Refactoring | TODO | | | | |
| E-06 | TODO | Agentic review | Asked an agent to review the code against requirements, security, accessibility and maintainability | Findings list | | | Each finding checked by me |

## Initial prompt (exact)
> @"Lesson #14 - Software Engineering - TSIS #01.pdf" собщи когда потребуется мое решение

## First usable output
The first build (`node build.js`) produced 20 pages; screenshot of `/kk/education.html` on a 375 px screen and
`/kk/contact.html` on desktop with `TODO` content.

## Context engineering
The assistant was given: the full assignment PDF (requirements), the repository map (`README.md`, `AGENTS.md`),
constraints (InfinityFree, no paid tools, three languages, privacy rules) and the relevant files for each change.

## Agentic code review (T7)
| # | Suggestion | Decision | Reason and evidence |
|---|---|---|---|
| 1 | TODO | Accepted | |
| 2 | TODO | Accepted | |
| 3 | TODO | Accepted | |
| 4 | TODO | Corrected | |
| 5 | TODO | Rejected | |

## My evaluation
TODO (written by the author)
