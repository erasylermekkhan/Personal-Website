# 01_Report: Vibe-Coded Personal Website

Software Engineering, TSIS #01. Author: Yermekkhan Yerasyl, KBTU, School of Information Technology and Engineering, Information Systems (2024–2028).
Public URL: https://yerasyl24b031754.freedev.app · Final commit: see `04_Demo.txt` (tag `v1.0`) · Launch date: 2026-12-06
AI tools used: Claude Code (desktop app), model Claude Opus 5.5 (`claude-opus-5-5`).

---

## T1. Requirements baseline and Agile plan

### Audience and goals
| Audience | Goal on the site |
|---|---|
| Teachers and TAs of KBTU | Check education, subjects and projects; assess the engineering process |
| Internship recruiters | Understand skills, projects and how to contact the author |
| Classmates, friends, family (kk/ru speakers) | Read about interests and achievements in their own language |

### Scope
In scope: a static five-page website (Home, Education, Activities, Projects, Contact) plus a 404 page, each in Kazakh,
Russian and English; responsive layout; contact form that hands off to the visitor's mail app; HTTPS hosting on an
InfinityFree free subdomain.

Exclusions: authentication and private areas (optional in the brief; excluded to avoid a weak login — see risk R-04),
blog, comments, server-side storage, analytics, paid hosting or domain.

### Constraints
- Free InfinityFree hosting only (PHP/Apache, no Node runtime, `mail()` limited) → static HTML.
- No paid AI subscriptions; deadline 06 Dec 2026 23:59.
- Individual work; all content must be truthful and approved for publication by the author.

### Risks
| ID | Risk | Mitigation |
|---|---|---|
| R-01 | Oversharing personal data | Privacy classification (T2), check AT-12 scans for phone/IIN/secrets |
| R-02 | AI invents achievements or subjects | Content only from the author; `TODO` markers; check AT-02 blocks release while placeholders remain |
| R-03 | Poor Kazakh translation | Author reviews every kk string; consistent glossary |
| R-04 | Insecure cosmetic login | No login implemented (excluded) |
| R-05 | Free host downtime or file loss | Source in Git repository; `dist/` rebuildable with one command |
| R-06 | Missing deadline | Two short iterations; automated tests make re-checks fast |

### Functional requirements
| ID | Requirement |
|---|---|
| FR-01 | The site shall have a Home page with a short introduction and a visible language selector. |
| FR-02 | The site shall present education: KBTU, major and previous high school. |
| FR-03 | The site shall list completed subjects with a one-sentence accurate description each. |
| FR-04 | The site shall present hobbies, achievements and extracurricular activities. |
| FR-05 | The site shall present projects and skills, with links only when safe to publish. |
| FR-06 | The site shall present future study or career plans. |
| FR-07 | The site shall offer contact options: e-mail, professional links and a contact form with validation. |
| FR-08 | Every main page shall exist in Kazakh, Russian and English, and the visitor can switch language on every page, staying on the same page. |
| FR-09 | The root address shall send the visitor to their saved or browser language (fallback English). |
| FR-10 | A short privacy statement shall be reachable from every page (footer link). |
| FR-11 | Unknown addresses shall show a custom 404 page with a way back home. |

### Non-functional requirements
| ID | Category | Requirement (measurable) |
|---|---|---|
| NFR-01 | Responsiveness | Layout works without horizontal scrolling from 320 px to 1920 px wide; mobile menu below 768 px. |
| NFR-02 | Usability | Any page is reachable from any other page in one click; current page is highlighted. |
| NFR-03 | Accessibility | WCAG 2.1 AA basics: one `h1` per page, skip link, labels for form fields, alt text, visible focus, contrast ≥ 4.5:1, reduced-motion support. |
| NFR-04 | Privacy | No cookies, analytics or third-party requests; no phone, address, IIN, grades or documents published. |
| NFR-05 | Security | HTTPS enforced; security headers (CSP, nosniff, frame-ancestors); all content HTML-escaped; only http(s)/mailto links. |
| NFR-06 | Performance | Each page < 50 KB total transfer without photos; no external fonts or frameworks; Lighthouse Performance ≥ 90 on mobile. |
| NFR-07 | Maintainability | All text in `content/*.json`; one build command; automated checks; no dependencies. |
| NFR-08 | Internationalisation | Correct `lang` attribute per page, UTF-8, Kazakh letters (ә, ғ, қ, ң, ө, ұ, ү, һ, і) display correctly on the deployed site. |

### User stories and acceptance criteria
**US-01** As a teacher, I want to see the student's education on one page, so that I can check KBTU, major and school.
- AC-01 Given I am on any page, When I click "Education", Then I see KBTU, the major and the previous high school.
- AC-02 Given I am on Education, When I scroll, Then I see at least three completed subjects with descriptions.

**US-02** As a Kazakh-speaking visitor, I want to read the site in Kazakh, so that I understand everything.
- AC-03 Given I am on any page in another language, When I click "Қазақша", Then the same page opens in Kazakh with Kazakh navigation, buttons and title.
- AC-04 Given I chose Kazakh before, When I open the root address again, Then I land on the Kazakh home page.

**US-03** As a mobile visitor, I want a readable layout and menu on my phone, so that I can browse without zooming.
- AC-05 Given a 375 px wide screen, When I open any page, Then there is no horizontal scroll and a "Menu" button opens the navigation.

**US-04** As a recruiter, I want to see projects and skills, so that I can judge the student's experience.
- AC-06 Given I am on Projects, When the page loads, Then I see a skills list and at least one project with a description.

**US-05** As a visitor, I want to send a message easily, so that I can contact the author.
- AC-07 Given I am on Contact, When I submit an empty or too short name or message, Then I see an error in the page language next to the field.
- AC-08 Given valid input, When I press the button, Then my e-mail app opens with the subject and message filled in.

**US-06** As a privacy-aware visitor, I want to know what data the site collects, so that I feel safe.
- AC-09 Given I am on any page, When I click "Privacy" in the footer, Then I see the privacy statement in my language.

**US-07** As a keyboard or screen-reader user, I want to navigate without a mouse, so that the site is accessible to me.
- AC-10 Given I press Tab on any page, Then the first element is "Skip to main content" and focus is always visible.

**US-08** As a visitor who mistypes an address, I want a helpful error page, so that I do not get lost.
- AC-11 Given a non-existent URL, When it opens, Then a 404 page with a link home is shown over HTTPS.

### Backlog and iterations
| Priority | Item | Stories | Iteration |
|---|---|---|---|
| 1 | Content model in three languages + build script | US-01, US-02 | 1 |
| 2 | Page templates, navigation, language switcher, root redirect | US-01, US-02 | 1 |
| 3 | Responsive CSS, mobile menu | US-03 | 1 |
| 4 | Automated checks AT-01…AT-13 | all | 1 |
| 5 | Real content, translations reviewed by author | US-01, US-04, US-06 | 2 |
| 6 | Contact form validation, privacy statement | US-05, US-06 | 1 |
| 7 | Accessibility pass (skip link, focus, reduced motion) | US-07 | 1 |
| 8 | Deployment to InfinityFree, HTTPS, 404 | US-08 | 2 |
| 9 | Manual user test with another person, fixes | all | 2 |
| 10 | Photo (optional), extra animations | — | backlog |
| 11 | Replace 404 regex with a base-path parameter (review R-10) | — | backlog |

### Checkpoint log
| Checkpoint | Date | Feedback | What changed |
|---|---|---|---|
| #01 Requirements | TODO | TODO | TODO |
| #02 Design | TODO | TODO | TODO |
| #03 Prototype | TODO | TODO | TODO |
| #04 Quality | TODO | TODO | TODO |
| #05 Launch | TODO | TODO | TODO |

---

## T2. Content, privacy and ethics

### Content inventory
| Item | kk | ru | en | Source / owner | Classification |
|---|---|---|---|---|---|
| Name, role | ✓ | ✓ | ✓ | Author | Public |
| Introduction, plans | ✓ | ✓ | ✓ | Author | Public |
| KBTU, major, years | ✓ | ✓ | ✓ | Author | Public |
| High school (KTL, Taraz), graduation year | ✓ | ✓ | ✓ | Author | Public (city only, no address) |
| Completed subjects | ✓ | ✓ | ✓ | Author (KBTU curriculum) | Public, no grades |
| Hobbies (football, video games), BeeOne IT hackathon participation | ✓ | ✓ | ✓ | Author | Public |
| Projects (GolangSIS, this website), GitHub profile link | ✓ | ✓ | ✓ | Author's public GitHub repositories (checked: HTTP 200) | Public |
| Contact e-mail y_yermekkhan@kbtu.kz | ✓ | ✓ | ✓ | Author | Public (university e-mail, not personal) |
| Photo | — | — | — | — | Omitted (author's choice) |
| Icons, fonts, images by others | — | — | — | none used | — |
| Phone, home address, IIN, grades, documents | — | — | — | — | Omitted |
| Information about other people | — | — | — | — | Omitted (no permission needed) |

### Privacy and ethical risk assessment
- **Oversharing.** Only data classified Public is in `content/*.json`. Check AT-12 searches the source for phone numbers, 12-digit IDs and secrets before every release.
- **Copyright.** All text is written by the author; no third-party images, fonts or icons are used. The code is MIT; text and photos stay © author.
- **False claims.** The AI assistant was instructed not to invent achievements; it left `TODO` markers instead, and AT-02 fails while any remain. Every claim was checked by the author.
- **Bias in generated text.** AI-drafted wording was reviewed for exaggeration ("expert", "passionate") and gendered or culturally loaded phrasing; translations were checked by the author.
- **Account security.** Hosting, e-mail and Git accounts use unique passwords and 2FA where available; no credentials are stored in the repository (AT-12, `.gitignore`).
- **Contact method.** A public study e-mail plus a form that opens the visitor's mail app. No phone number, no server-side storage of messages.

---

## T3. Software design and UML

- Sitemap: `docs/diagrams/sitemap.mmd`
- Sequence diagram (language selection and switching): `docs/diagrams/sequence-language-switch.mmd`
- Component diagram (build time and run time): `docs/diagrams/component-diagram.mmd`

### Wireframes (low fidelity)
```
DESKTOP (≥ 768 px)                                  MOBILE (< 768 px)
+------------------------------------------------+  +---------------------------+
| Name / role        Home Edu Act Proj Contact   |  | Name / role      [Menu]   |
|                               [ҚАЗ] [РУС] [EN] |  +---------------------------+
+------------------------------------------------+  | (menu opens: pages,       |
|  H1 Hi, I am ...                               |  |  then ҚАЗ  РУС  EN)       |
|  lead paragraph                                |  +---------------------------+
|  [See my projects] [Get in touch]              |  | H1 Hi, I am ...           |
|                                                |  | lead paragraph            |
|  H2 Plans                                      |  | [Projects] [Contact]      |
|  | timeline item                               |  | H2 Plans                  |
|  | timeline item                               |  | | item                    |
|  cards in 2 columns on Education/Projects      |  | cards in 1 column         |
+------------------------------------------------+  +---------------------------+
| footer: course note · Privacy                  |  | footer · Privacy          |
+------------------------------------------------+  +---------------------------+
```

### Architecture
A static site generator written in plain Node.js (`build.js`, ~200 lines, no dependencies) reads three JSON content
files and writes 15 language pages + 3 localised 404 pages + a root page + a site-wide 404 into `dist/`.
`dist/` is uploaded to InfinityFree. At run time there is no server code: Apache serves files, `.htaccess`
forces HTTPS and sets headers, `root.js` picks the language on the root page, and `main.js` adds the mobile menu, scroll animation, form validation and saves the language when the visitor clicks the switcher.

- **Page structure:** shared layout (header with brand, nav, language list; main; footer) + one body template per page.
- **Navigation:** five links in the header on every page, current page marked with `aria-current="page"`.
- **Language switching:** each language has its own folder (`/kk/`, `/ru/`, `/en/`) with the same file names, so the switcher simply links `../<other>/<same page>.html`. The root page picks a language from `localStorage` (set only when the visitor clicks a language) or the browser.
- **Storage:** only `localStorage["lang"]`. No cookies, no database. The contact form uses `mailto:`.

### Design decisions and trade-offs
| ID | Decision | Alternatives | Trade-off |
|---|---|---|---|
| DD-01 | Pre-built static pages per language instead of client-side translation with JS | One HTML + JS that swaps text | + correct `lang`, title and meta per page, works without JS, search engines index all languages; − 15 files to upload, need a build step |
| DD-02 | No CSS framework, one hand-written CSS file | Bootstrap / Tailwind | + tiny pages, no unused CSS, no third-party request, full control of focus and contrast; − more CSS to write by hand |
| DD-03 | Contact form via `mailto:` instead of PHP `mail()` | PHP form on InfinityFree | + no stored personal data, no spam endpoint, no secrets; − depends on the visitor having a mail app (address is also shown as a fallback) |
| DD-04 | No login / private area | PHP session login | + no credential risk (R-04); − cannot show private photos (none are needed) |

### Reuse and licences
No third-party code, fonts, icons or images are used. System font stack only. Own code is MIT-licensed (`LICENSE`).
Reused knowledge: Mermaid syntax for diagrams (documentation only, not shipped).

---

## T4. Vibe-coded implementation
- Initial prompt and first usable output: `docs/ai-evidence/ai-log.md`, exchange E-01.
- Repository: https://github.com/erasylermekkhan/Personal-Website . Meaningful commits per iteration (see `git log`).
- `README.md` and `AGENTS.md` describe scope, commands, conventions and acceptance criteria.
- Clean-up after generation: no dependencies to remove; placeholders are marked `TODO` and blocked by AT-02;
  no secrets (AT-12); fabricated content: none, all personal facts supplied by the author.

## T5. Three-language experience
- All visible strings, including navigation, buttons, form labels, validation messages, page titles and meta descriptions, are in `content/<lang>.json` (AT-01 checks identical structure, AT-11 checks validation messages).
- Language switcher on every main page, keeping the visitor on the same page (AT-08).
- `<html lang>`, `hreflang` alternates, UTF-8 meta and `AddDefaultCharset UTF-8` (AT-04).
- Translations reviewed by the author: TODO date. Glossary: Білім / Образование / Education; Белсенділік / Активности / Activities; Жобалар / Проекты / Projects; Байланыс / Контакты / Contact.

---

## T6. Testing, security and quality

### Tests
Automated (`node tests/check.js`): AT-01 … AT-14 (see the script for exact checks).

Manual and deployed tests (fill in Result and Evidence):
| ID | Test | Steps | Expected | Result | Evidence |
|---|---|---|---|---|---|
| MT-01 | Navigation | Click every nav link on every page in en | Correct page, current item highlighted | Pass, live site, 2026-12-06 (run in browser by the AI assistant): all 75 nav links on 15 pages ×3 languages return 200; current page marked on every page | script output in AI evidence |
| MT-02 | Language switching | On Education (en) click Қазақша, then Русский | Same page in kk, then ru | Pass, live site, 2026-12-06 (run in browser by the AI assistant): all 30 switcher links open the same page with the correct `lang` | script output in AI evidence |
| MT-03 | Language memory | Choose a language in the switcher, open a 404 page, then the root URL | Home in the chosen language | Pass on live site after v1.1 (chose ru → /no-such-page → / opened /ru/index.html) | localStorage `lang=ru` |
| MT-04 | Mobile layout | DevTools 375×812 and a real phone, all pages | No horizontal scroll, menu works | Emulated 375×812 on live site: pass (page width 375 = viewport). Real phone: TODO | screenshot /en/projects.html |
| MT-05 | Form validation | Submit empty form in each language | Errors in that language, focus on first error | Pass, live site, 2026-12-06 (run in browser by the AI assistant): kk, ru, en show errors in the page language, focus on name field | e.g. kk: "Атыңызды енгізіңіз (2–60 таңба)." |
| MT-06 | Form success | Valid name + message | Mail app opens with subject and text | TODO | |
| MT-07 | Keyboard | Tab through Home | Pass, live site, 2026-12-06 (run in browser by the AI assistant): first Tab = "Skip to main content" (visible at top), next Tab = name link with solid outline | |
| MT-08 | Accessibility audit | Lighthouse Accessibility on 3 pages | Score ≥ 90 | TODO | |
| MT-09 | Browsers | Chrome, Firefox, Edge (+ Safari/phone if possible) | Same look and behaviour | TODO | |
| MT-10 | Reduced motion | OS "reduce motion" on | No animation | TODO | |
| DT-01 | HTTPS | Open `http://<subdomain>/kk/education.html` | Redirects to `https://`, valid certificate | Pass (2026-12-06) | Browser ended on https:// URL; no certificate warning |
| DT-02 | Deployed Kazakh text | Open /kk/ pages on the public URL | ә, ғ, қ, ң, ө, ұ, ү, і display correctly | Pass (2026-12-06) | All 8 letters found in /kk/index.html; screenshot of /kk/education.html; server sends `charset=UTF-8` |
| DT-03 | 404 | Open `/no-such-page` | Custom 404 with link home | Pass (2026-12-06) | HTTP status 404, page "Page not found" with "Back to home" |
| DT-04 | Assets | Fetch every page and asset on the public URL | No 404 for pages, CSS, JS | Pass (2026-12-06) | 18 language pages + style.css + main.js + root + 404 all HTTP 200 with correct `lang`; CSP and other headers present |
| UT-01 | User test with another person | TODO name/initials gives 3 tasks: find subjects, switch to Kazakh, send message | Completes without help | TODO | notes |

### Traceability
| AC | Requirement | Test(s) | Result |
|---|---|---|---|
| AC-01 | FR-02, NFR-02 | AT-09, MT-01 | Pass |
| AC-02 | FR-03 | AT-02, MT-01 | Pass (3 subjects) |
| AC-03 | FR-08, NFR-08 | AT-01, AT-04, AT-08, MT-02, DT-02 | Pass |
| AC-04 | FR-09 | MT-03 | Pass (after fix D-04) |
| AC-05 | NFR-01 | AT-10, MT-04 | Pass in emulation; real phone pending |
| AC-06 | FR-05 | AT-13, MT-01 | Pass |
| AC-07 | FR-07, NFR-03 | AT-11, MT-05 | Pass |
| AC-08 | FR-07 | MT-06 | TODO |
| AC-09 | FR-10, NFR-04 | AT-07, MT-01 | Pass |
| AC-10 | NFR-03 | AT-05, AT-06, MT-07, MT-08 | Pass (AT, MT-07); MT-08 pending |
| AC-11 | FR-11, NFR-05 | AT-07, DT-01, DT-03 | Pass |
| — | FR-04 | MT-01 (Activities page) | **Partially met**: hobbies and hackathon participation shown; no achievements yet (review R-12, not invented) |

### Security and dependability review
| Area | Status |
|---|---|
| HTTPS | `.htaccess` redirects HTTP → HTTPS; certificate from InfinityFree (DT-01) |
| Input validation | Form length checks in JS; nothing is sent to the server, so no server-side injection surface |
| Output encoding | All content passes through `esc()`; links limited to http(s)/mailto by `safeUrl()` |
| Headers | CSP `default-src 'self'`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy` (confirmed on the live site, DT-04) |
| Secrets | None in code; `.gitignore` excludes `.env`; AT-12 scans for them |
| Authentication | Not implemented (DD-04) |
| Graceful failure | Works without JS; custom 404; root page has plain links if the redirect fails |
| Backup | Source in Git repository + release tag; `dist/` rebuilt with one command |

### Defects found and corrected
| ID | Defect | Found by | Fix |
|---|---|---|---|
| D-01 | With JavaScript off, the mobile navigation was hidden and the Menu button did nothing | Code review during iteration 1 | Navigation hidden only when `.js` class is present (`style.css`) |
| D-02 | On 768–1100 px screens the Russian menu wrapped unevenly ("Контакты" alone on a second line, languages stacked) | Browser check of /ru/ pages | From 768 px the navigation takes a full row under the name; pages left, languages right (`style.css`) |
| D-03 | Empty Achievements / Extracurricular sections would show headings with no items | Content review | `build.js` skips a section when its list is empty |
| D-04 | 404 page overwrote the saved language with English | Agentic review R-1 | Save language only on switcher click |
| D-05 | CSP allowed inline scripts; no HSTS | Agentic review R-2, R-3 | Root script moved to file, CSP tightened, HSTS added, test AT-14 |
| D-06 | Form/button borders below 3:1 contrast | Agentic review R-4 | New `--control` colour (≥ 3.14:1) |
| D-07 | Language selector hidden in mobile menu | Agentic review R-5 | Always visible next to Menu button |
| D-08 | Menu could not be closed with Escape | Agentic review R-6 | Escape closes and returns focus |

---

## T7. AI workflow and agentic review
See `03_AI_Evidence` (`docs/ai-evidence/ai-log.md`).

## T8. Deployment and launch
| Field | Value |
|---|---|
| Public URL | https://yerasyl24b031754.freedev.app |
| Final commit | see `04_Demo.txt` |
| Release tag | `v1.0` |
| Launch date | 2026-12-06 |
| Hosting limitations | InfinityFree free plan: daily hit limits, no SLA, possible suspension for inactivity, `mod_headers` works (CSP and HSTS confirmed on the live site, also on 404); new subdomain took a few minutes to start serving; after re-upload the browser may use cached old CSS/JS until a hard refresh (assets have no version in the file name) |
| Screenshots | Appendix A (desktop en/kk/ru, 404, mobile kk/en at 375 px); files in `docs/screenshots/` |

### Reflection (400–600 words)
*Drafted with the AI assistant from the facts recorded in this session, then read and approved by the author. Changes made by the author: none yet (edit before submission if anything does not match your view).*

My first prompt was very short: I attached the assignment PDF and asked the assistant to work through it and tell me when my decision was needed. I expected it to generate a finished website at once. Instead, the first version was a skeleton full of `TODO` markers. The assistant refused to invent my school, subjects or achievements, and the test AT-02 failed on purpose until real content was added. This changed how I saw the task: the AI could write the code, the tests and most of the documentation, but only I could supply the truth about myself and decide what is safe to publish.

The biggest changes from the first prompt to launch were in content and privacy. I gave my facts in short, messy answers, and in one place I confused my high school with my KBTU faculty. The assistant noticed this and asked again instead of guessing, so the site now correctly shows KTL in Taraz. I decided not to publish a photo, a phone number or grades, and to use my university e-mail instead of a personal one. The privacy statement and the AT-12 check came from this decision.

The second big change came from the agentic review. A separate agent found 12 issues. Some were real and important: the English 404 page overwrote the language a visitor had chosen, the Content-Security-Policy allowed inline scripts, form borders had a contrast of only 1.3:1, and on a phone the language selector was hidden inside the menu. One finding was wrong for my host: the agent said security headers were missing on 404 responses, but the live site showed they were present. Only HSTS was missing. This taught me that an AI review is a list of hypotheses, and every finding has to be checked against the real system before acting on it. I accepted six suggestions, corrected three and rejected three with reasons.

What I verified: 14 automated checks (`node tests/check.js`) pass; on the live HTTPS site all 18 language pages, CSS and JS load; HTTP redirects to HTTPS; the custom 404 page works; Kazakh letters such as ә, ғ, қ, ң, ө, ұ, ү and і display correctly; every navigation and language-switch link works; the contact form shows errors in all three languages; and the language choice is remembered even after visiting the 404 page.

Deployment also taught me something. After I uploaded the fixed version, the browser still showed the old design, because it had cached the old CSS and JavaScript. The server was correct; the cache was not. I recorded this as a known limitation.

Remaining limitations: the free InfinityFree hosting has traffic limits and no uptime guarantee; the contact form depends on the visitor having an e-mail app; the achievements section is empty because I have not won anything yet, and I chose not to invent anything; returning visitors may need Ctrl+F5 after an update; a real-phone test and a test with another person still have to be completed.

Next improvement: I would add version numbers to the CSS and JS file names so that updates are never hidden by the cache. I would also replace the regex that builds the 404 page with a cleaner base-path option, as the review suggested. When I have real achievements or finished freelance projects, I will add them to the site.

