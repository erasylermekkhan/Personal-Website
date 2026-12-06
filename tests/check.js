// Automated checks for the built site. Run: node build.js && node tests/check.js
// Exit code 1 if any check fails. Each check has an ID used in the traceability table (docs/report.md).
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const DIST = path.join(ROOT, "dist");
const LANGS = ["kk", "ru", "en"];
const PAGES = ["index", "education", "activities", "projects", "contact", "404"];

let failed = 0;
const results = [];
function check(id, name, fn) {
  let problems = [];
  try { problems = fn() || []; } catch (e) { problems = [e.message]; }
  const ok = problems.length === 0;
  if (!ok) failed++;
  results.push({ id, name, ok, problems });
}

const read = (f) => fs.readFileSync(f, "utf8");
const content = Object.fromEntries(LANGS.map((l) => [l, JSON.parse(read(path.join(ROOT, "content", `${l}.json`)))]));
const pageFile = (l, p) => path.join(DIST, l, `${p}.html`);

// Shape of a JSON value: keys and array lengths, ignoring the text itself.
const shape = (v) =>
  Array.isArray(v) ? v.map(shape) : v && typeof v === "object" ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, shape(v[k])])) : typeof v;

check("AT-01", "Same content structure in kk, ru, en", () => {
  const base = JSON.stringify(shape(content.en));
  return LANGS.filter((l) => JSON.stringify(shape(content[l])) !== base).map((l) => `${l}.json differs from en.json`);
});

check("AT-02", "No TODO placeholders left in content", () => {
  const out = [];
  for (const l of LANGS) {
    const walk = (v, p) => {
      if (typeof v === "string" && /TODO/.test(v)) out.push(`${l}: ${p}`);
      else if (v && typeof v === "object") for (const k of Object.keys(v)) walk(v[k], `${p}.${k}`);
    };
    walk(content[l], "");
  }
  return out.length > 10 ? [...out.slice(0, 10), `... and ${out.length - 10} more`] : out;
});

check("AT-03", "Every page exists in all three languages", () =>
  LANGS.flatMap((l) => PAGES.filter((p) => !fs.existsSync(pageFile(l, p))).map((p) => `missing ${l}/${p}.html`))
);

check("AT-04", "lang attribute, UTF-8, title and description on every page", () => {
  const out = [];
  for (const l of LANGS) for (const p of PAGES) {
    const h = read(pageFile(l, p));
    if (!h.includes(`<html lang="${l}">`)) out.push(`${l}/${p}: wrong lang`);
    if (!/<meta charset="utf-8">/i.test(h)) out.push(`${l}/${p}: no charset`);
    if (!/<title>[^<]{3,}<\/title>/.test(h)) out.push(`${l}/${p}: empty title`);
    if (!/<meta name="description" content="[^"]{3,}">/.test(h)) out.push(`${l}/${p}: no description`);
  }
  return out;
});

check("AT-05", "Exactly one h1 and a skip link on every page", () => {
  const out = [];
  for (const l of LANGS) for (const p of PAGES) {
    const h = read(pageFile(l, p));
    const n = (h.match(/<h1[\s>]/g) || []).length;
    if (n !== 1) out.push(`${l}/${p}: ${n} h1`);
    if (!h.includes('class="skip" href="#main"')) out.push(`${l}/${p}: no skip link`);
  }
  return out;
});

check("AT-06", "Every image has alt text", () => {
  const out = [];
  for (const l of LANGS) for (const p of PAGES) {
    const imgs = read(pageFile(l, p)).match(/<img\b[^>]*>/g) || [];
    imgs.filter((i) => !/\balt="[^"]*"/.test(i)).forEach((i) => out.push(`${l}/${p}: ${i}`));
  }
  return out;
});

check("AT-07", "All internal links and assets resolve", () => {
  const out = [];
  const files = [path.join(DIST, "index.html"), path.join(DIST, "404.html"), ...LANGS.flatMap((l) => PAGES.map((p) => pageFile(l, p)))];
  for (const f of files) {
    const h = read(f);
    for (const m of h.matchAll(/(?:href|src)="([^"#]+)(#[^"]*)?"/g)) {
      const u = m[1];
      if (/^(https?:|mailto:)/.test(u)) continue;
      const target = u.startsWith("/") ? path.join(DIST, u) : path.join(path.dirname(f), u);
      if (!fs.existsSync(target)) out.push(`${path.relative(DIST, f)} -> ${u}`);
    }
  }
  return out;
});

check("AT-08", "Language switcher on every page links to the same page in the other two languages", () => {
  const out = [];
  for (const l of LANGS) for (const p of PAGES.filter((x) => x !== "404")) {
    const h = read(pageFile(l, p));
    for (const o of LANGS.filter((x) => x !== l)) {
      if (!h.includes(`href="../${o}/${p}.html" lang="${o}"`)) out.push(`${l}/${p}: no link to ${o}`);
    }
  }
  return out;
});

check("AT-09", "Navigation lists all five main pages and marks the current one", () => {
  const out = [];
  for (const l of LANGS) for (const p of PAGES.filter((x) => x !== "404")) {
    const h = (read(pageFile(l, p)).match(/<nav[\s\S]*?<\/nav>/) || [""])[0]; // only the <nav>, not page buttons
    for (const t of PAGES.filter((x) => x !== "404")) if (!h.includes(`href="${t}.html"`)) out.push(`${l}/${p}: no nav link ${t}`);
    if (!h.includes(`href="${p}.html" aria-current="page"`)) out.push(`${l}/${p}: current page not marked`);
  }
  return out;
});

check("AT-10", "Viewport meta present (responsive)", () => {
  const out = [];
  for (const l of LANGS) for (const p of PAGES) {
    if (!read(pageFile(l, p)).includes('name="viewport" content="width=device-width, initial-scale=1"')) out.push(`${l}/${p}`);
  }
  return out;
});

check("AT-11", "Contact form has labels and translated validation messages", () => {
  const out = [];
  for (const l of LANGS) {
    const h = read(pageFile(l, "contact"));
    if (!h.includes('<label for="cf-name">') || !h.includes('<label for="cf-message">')) out.push(`${l}: missing label`);
    const f = content[l].pages.contact.form;
    if (!h.includes(`data-err-name="${f.errName}"`)) out.push(`${l}: errName not in page`);
    if (!h.includes(`data-err-message="${f.errMessage}"`)) out.push(`${l}: errMessage not in page`);
  }
  return out;
});

check("AT-12", "No secrets or private data patterns in source and content", () => {
  const out = [];
  const files = ["build.js", "src/js/main.js", "src/js/root.js", "src/.htaccess", ...LANGS.map((l) => `content/${l}.json`),
    ...LANGS.flatMap((l) => PAGES.map((p) => path.relative(ROOT, pageFile(l, p))))];
  const bad = [
    [/\+?7[\s-]?\(?7\d{2}\)?[\s-]?\d{3}[\s-]?\d{2}[\s-]?\d{2}/, "phone number"],
    [/\b\d{12}\b/, "12-digit ID (IIN?)"],
    [/(api[_-]?key|password|secret|token)\s*[:=]/i, "secret"],
  ];
  for (const f of files) {
    const t = read(path.join(ROOT, f));
    for (const [re, what] of bad) if (re.test(t)) out.push(`${f}: looks like ${what}`);
  }
  return out;
});

check("AT-13", "External links open safely (rel=noopener)", () => {
  const out = [];
  for (const l of LANGS) for (const p of PAGES) {
    for (const a of read(pageFile(l, p)).match(/<a [^>]*target="_blank"[^>]*>/g) || []) {
      if (!/rel="noopener noreferrer"/.test(a)) out.push(`${l}/${p}: ${a}`);
    }
  }
  return out;
});

check("AT-14", "No inline scripts or styles (CSP forbids them)", () => {
  const out = [];
  const files = [path.join(DIST, "index.html"), path.join(DIST, "404.html"), ...LANGS.flatMap((l) => PAGES.map((p) => pageFile(l, p)))];
  for (const f of files) {
    const h = read(f);
    if (/<script(?![^>]*\ssrc=)[^>]*>/.test(h)) out.push(`${path.relative(DIST, f)}: inline <script>`);
    if (/\sstyle="|<style[\s>]/.test(h)) out.push(`${path.relative(DIST, f)}: inline style`);
  }
  return out;
});

for (const r of results) {
  console.log(`${r.ok ? "PASS" : "FAIL"}  ${r.id}  ${r.name}`);
  for (const p of r.problems) console.log(`        - ${p}`);
}
console.log(`\n${results.length - failed}/${results.length} passed`);
process.exit(failed ? 1 : 0);
