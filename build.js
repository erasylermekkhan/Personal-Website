// Static site generator: content/<lang>.json + templates below -> dist/<lang>/<page>.html
// No dependencies. Run: node build.js
const fs = require("fs");
const path = require("path");

const ROOT = __dirname;
const DIST = path.join(ROOT, "dist");
const LANGS = ["kk", "ru", "en"];
const PAGES = ["index", "education", "activities", "projects", "contact"];

const esc = (s) =>
  String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const load = (lang) => JSON.parse(fs.readFileSync(path.join(ROOT, "content", `${lang}.json`), "utf8"));
const content = Object.fromEntries(LANGS.map((l) => [l, load(l)]));

// Only http(s) and mailto links are rendered as links; anything else is dropped.
const safeUrl = (u) => (/^(https?:\/\/|mailto:)/i.test(u || "") ? u : "");

const cards = (items) =>
  `<ul class="cards">${items
    .map((i) => {
      const url = safeUrl(i.link);
      return `<li class="card"><h3>${esc(i.name)}</h3><p>${esc(i.text)}</p>${
        url ? `<p><a href="${esc(url)}" rel="noopener noreferrer" target="_blank">${esc(i.linkLabel)}</a></p>` : ""
      }</li>`;
    })
    .join("")}</ul>`;

const tags = (items) => `<ul class="tags">${items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`;

const bodies = {
  index: (p) => `
    <section class="hero reveal">
      <h1>${esc(p.heading)}</h1>
      <p class="lead">${esc(p.intro)}</p>
      <p class="cta">
        <a class="btn" href="projects.html">${esc(p.ctaProjects)}</a>
        <a class="btn btn-ghost" href="contact.html">${esc(p.ctaContact)}</a>
      </p>
    </section>
    <section class="reveal" aria-labelledby="plans">
      <h2 id="plans">${esc(p.plansHeading)}</h2>
      <ul class="timeline">${p.plans.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
    </section>`,
  education: (p) => `
    <h1>${esc(p.heading)}</h1>
    <section class="reveal" aria-labelledby="uni">
      <h2 id="uni">${esc(p.universityHeading)}</h2>
      <p><strong>${esc(p.university)}</strong></p>
      <p>${esc(p.major)} · ${esc(p.years)}</p>
    </section>
    <section class="reveal" aria-labelledby="school">
      <h2 id="school">${esc(p.schoolHeading)}</h2>
      <p>${esc(p.school)} · ${esc(p.schoolYears)}</p>
    </section>
    <section class="reveal" aria-labelledby="subjects">
      <h2 id="subjects">${esc(p.subjectsHeading)}</h2>
      ${cards(p.subjects)}
    </section>`,
  activities: (p) => `
    <h1>${esc(p.heading)}</h1>
    <section class="reveal" aria-labelledby="hobbies">
      <h2 id="hobbies">${esc(p.hobbiesHeading)}</h2>
      ${tags(p.hobbies)}
    </section>
    ${p.achievements.length ? `<section class="reveal" aria-labelledby="ach">
      <h2 id="ach">${esc(p.achievementsHeading)}</h2>
      ${cards(p.achievements)}
    </section>` : ""}
    ${p.extra.length ? `<section class="reveal" aria-labelledby="extra">
      <h2 id="extra">${esc(p.extraHeading)}</h2>
      ${cards(p.extra)}
    </section>` : ""}`,
  projects: (p) => `
    <h1>${esc(p.heading)}</h1>
    <section class="reveal" aria-labelledby="skills">
      <h2 id="skills">${esc(p.skillsHeading)}</h2>
      ${tags(p.skills)}
    </section>
    <section class="reveal" aria-labelledby="proj">
      <h2 id="proj">${esc(p.projectsHeading)}</h2>
      ${cards(p.items.map((i) => ({ ...i, linkLabel: p.linkLabel })))}
    </section>`,
  contact: (p) => `
    <h1>${esc(p.heading)}</h1>
    <p class="lead">${esc(p.intro)}</p>
    <section class="reveal" aria-labelledby="links">
      <h2 id="links">${esc(p.linksHeading)}</h2>
      <ul class="links">
        <li>${esc(p.emailLabel)}: <a href="mailto:${esc(p.email)}">${esc(p.email)}</a></li>
        ${p.links
          .filter((l) => safeUrl(l.url))
          .map((l) => `<li><a href="${esc(l.url)}" rel="noopener noreferrer" target="_blank">${esc(l.label)}</a></li>`)
          .join("")}
      </ul>
    </section>
    <form id="contact-form" class="reveal" novalidate
      data-email="${esc(p.email)}" data-subject="${esc(p.form.subject)}"
      data-err-name="${esc(p.form.errName)}" data-err-message="${esc(p.form.errMessage)}" data-ok="${esc(p.form.ok)}">
      <label for="cf-name">${esc(p.form.name)}</label>
      <input id="cf-name" name="name" type="text" autocomplete="name" minlength="2" maxlength="60" required aria-describedby="cf-name-err">
      <p id="cf-name-err" class="error" aria-live="polite"></p>
      <label for="cf-message">${esc(p.form.message)}</label>
      <textarea id="cf-message" name="message" rows="5" minlength="10" maxlength="1000" required aria-describedby="cf-message-err"></textarea>
      <p id="cf-message-err" class="error" aria-live="polite"></p>
      <button class="btn" type="submit">${esc(p.form.send)}</button>
      <p id="cf-status" class="status" role="status"></p>
    </form>
    <section id="privacy" class="reveal" aria-labelledby="privacy-h">
      <h2 id="privacy-h">${esc(p.privacyHeading)}</h2>
      <p>${esc(p.privacy)}</p>
    </section>`,
  404: (p) => `
    <h1>${esc(p.heading)}</h1>
    <p class="lead">${esc(p.text)}</p>
    <p><a class="btn" href="index.html">${esc(p.back)}</a></p>`,
};

function layout(lang, page, prefix = "") {
  const c = content[lang];
  const p = c.pages[page];
  const nav = PAGES.map(
    (pg) =>
      `<li><a href="${prefix}${pg}.html"${pg === page ? ' aria-current="page"' : ""}>${esc(c.nav[pg])}</a></li>`
  ).join("");
  const target = PAGES.includes(page) ? page : "index";
  const langs = LANGS.map((l) =>
    l === lang
      ? `<li><span aria-current="true" lang="${l}">${esc(content[l].langName)}</span></li>`
      : `<li><a href="${prefix}../${l}/${target}.html" lang="${l}" hreflang="${l}" data-lang="${l}">${esc(content[l].langName)}</a></li>`
  ).join("");
  const alternates = PAGES.includes(page)
    ? LANGS.map((l) => `<link rel="alternate" hreflang="${l}" href="../${l}/${page}.html">`).join("\n  ")
    : "";
  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(p.title)} · ${esc(c.site.name)}</title>
  <meta name="description" content="${esc(p.description)}">
  ${alternates}
  <link rel="stylesheet" href="${prefix}../assets/style.css">
  <script src="${prefix}../assets/main.js" defer></script>
</head>
<body>
  <a class="skip" href="#main">${esc(c.site.skip)}</a>
  <header class="site-header">
    <a class="brand" href="${prefix}index.html">${esc(c.site.name)}<span>${esc(c.site.role)}</span></a>
    <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="site-nav">${esc(c.site.menu)}</button>
    <nav id="site-nav" aria-label="${esc(c.site.menu)}">
      <ul class="nav">${nav}</ul>
      <ul class="langs" aria-label="${esc(c.site.langLabel)}">${langs}</ul>
    </nav>
  </header>
  <main id="main" tabindex="-1">${bodies[page](p)}
  </main>
  <footer class="site-footer">
    <p>${esc(c.site.footer)} <a href="${prefix}contact.html#privacy">${esc(c.site.privacyLink)}</a></p>
  </footer>
</body>
</html>
`;
}

// Root page: picks a language (saved choice -> browser language -> English) and offers all three links.
function rootIndex() {
  const links = LANGS.map((l) => `<li><a href="${l}/index.html" lang="${l}" data-lang="${l}">${esc(content[l].langName)}</a></li>`).join("");
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(content.en.site.name)}</title>
  <meta name="description" content="${esc(content.en.pages.index.description)}">
  <link rel="stylesheet" href="assets/style.css">
  <script>
    (function () {
      var langs = ${JSON.stringify(LANGS)}, pick = null;
      try { pick = localStorage.getItem("lang"); } catch (e) {}
      if (langs.indexOf(pick) < 0) {
        var nav = (navigator.languages || [navigator.language || "en"]).map(function (x) { return String(x).slice(0, 2); });
        pick = nav.filter(function (x) { return langs.indexOf(x) >= 0; })[0] || "en";
      }
      location.replace(pick + "/index.html");
    })();
  </script>
</head>
<body>
  <main id="main" class="lang-pick">
    <h1>${esc(content.en.site.name)}</h1>
    <ul class="langs">${links}</ul>
  </main>
</body>
</html>
`;
}

fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(path.join(DIST, "assets"), { recursive: true });
for (const lang of LANGS) {
  fs.mkdirSync(path.join(DIST, lang), { recursive: true });
  for (const page of [...PAGES, "404"]) {
    fs.writeFileSync(path.join(DIST, lang, `${page}.html`), layout(lang, page));
  }
}
fs.writeFileSync(path.join(DIST, "index.html"), rootIndex());
// Site-wide 404 lives at the root and points into /en/.
fs.writeFileSync(
  path.join(DIST, "404.html"),
  layout("en", "404").replace(/href="(?:\.\.\/)?(assets|kk|ru|en)\//g, 'href="/$1/').replace(/src="\.\.\/assets\//g, 'src="/assets/').replace(/href="(index|education|activities|projects|contact)\.html/g, 'href="/en/$1.html')
);
for (const f of fs.readdirSync(path.join(ROOT, "src"), { withFileTypes: true })) {
  if (f.isDirectory()) {
    for (const g of fs.readdirSync(path.join(ROOT, "src", f.name))) {
      fs.copyFileSync(path.join(ROOT, "src", f.name, g), path.join(DIST, "assets", g));
    }
  }
}
fs.copyFileSync(path.join(ROOT, "src", ".htaccess"), path.join(DIST, ".htaccess"));
console.log(`Built ${LANGS.length * (PAGES.length + 1) + 2} pages into dist/`);
