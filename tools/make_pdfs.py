"""Build the submission PDFs from the Markdown sources with headless Chrome.

Usage: python tools/make_pdfs.py <out_dir> [<extra_markdown_for_ai_evidence>]
Needs: the `markdown` package (pip install markdown) and Google Chrome.
Mermaid diagrams are rendered in the browser from the jsDelivr CDN (needs internet).
"""
import pathlib, re, subprocess, sys, html
import markdown

ROOT = pathlib.Path(__file__).resolve().parent.parent
DOCS = ROOT / "docs"
OUT = pathlib.Path(sys.argv[1]).resolve()
EXTRA = pathlib.Path(sys.argv[2]).resolve() if len(sys.argv) > 2 else None
CHROME = r"C:\Program Files\Google\Chrome\Application\chrome.exe"

CSS = """
@page { size: A4; margin: 16mm 14mm; }
body { font-family: "Segoe UI", Arial, sans-serif; font-size: 10.5pt; line-height: 1.45; color: #1d1d1b; }
h1 { font-size: 20pt; margin: 0 0 6pt; } h2 { font-size: 14pt; margin-top: 18pt; border-bottom: 1px solid #ccc; padding-bottom: 3pt; break-after: avoid; }
h3 { font-size: 12pt; margin-top: 12pt; break-after: avoid; }
table { border-collapse: collapse; width: 100%; margin: 6pt 0; font-size: 9pt; break-inside: auto; }
th, td { border: 1px solid #bbb; padding: 3pt 5pt; vertical-align: top; text-align: left; } th { background: #eef3f0; }
tr { break-inside: avoid; }
code { font-family: Consolas, monospace; font-size: 9pt; background: #f3f3f1; padding: 0 2pt; }
pre { background: #f6f6f4; padding: 6pt; font-size: 8.5pt; overflow-wrap: anywhere; white-space: pre-wrap; break-inside: avoid; }
pre.mermaid { background: none; text-align: center; }
blockquote { border-left: 3px solid #0b6e4f; margin: 6pt 0; padding: 2pt 8pt; color: #333; }
img.shot { max-width: 100%; border: 1px solid #ccc; margin: 4pt 0 10pt; }
img.mobile { max-height: 150mm; }
.figs { display: flex; gap: 10pt; flex-wrap: wrap; } figure { margin: 0; break-inside: avoid; } figcaption { font-size: 9pt; color: #555; }
hr { border: 0; border-top: 1px solid #ddd; }
"""


def md_to_html(text):
    body = markdown.markdown(text, extensions=["tables", "fenced_code", "sane_lists"])
    # ```mermaid blocks -> <pre class="mermaid"> so mermaid.js renders them
    return re.sub(r'<pre><code class="language-mermaid">(.*?)</code></pre>',
                  lambda m: '<pre class="mermaid">' + m.group(1) + "</pre>", body, flags=re.S)


def page(title, body, mermaid=False):
    js = ('<script type="module">import mermaid from "https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.esm.min.mjs";'
          'mermaid.initialize({startOnLoad:true, theme:"neutral"});</script>') if mermaid else ""
    return f'<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>{html.escape(title)}</title><style>{CSS}</style>{js}</head><body>{body}</body></html>'


def to_pdf(html_text, name):
    OUT.mkdir(parents=True, exist_ok=True)
    src = OUT / (name + ".html")
    src.write_text(html_text, encoding="utf-8")
    pdf = OUT / (name + ".pdf")
    subprocess.run([CHROME, "--headless=new", "--disable-gpu", "--no-first-run", "--no-pdf-header-footer",
                    "--user-data-dir=" + str(OUT / ".chromeprof"), "--virtual-time-budget=15000",
                    "--print-to-pdf=" + str(pdf), src.as_uri()], check=True, capture_output=True)
    src.unlink()
    print("wrote", pdf)


# ---------- 01_Report ----------
report = (DOCS / "report.md").read_text(encoding="utf-8")
diagrams = "\n\n### UML and design diagrams (rendered from the Mermaid sources in `docs/diagrams/`)\n"
for f, cap in [("sitemap.mmd", "Sitemap"), ("sequence-language-switch.mmd", "Sequence diagram: choosing and switching language"),
               ("component-diagram.mmd", "Component diagram: build time and run time")]:
    diagrams += f"\n**{cap}** (`docs/diagrams/{f}`)\n\n```mermaid\n{(DOCS / 'diagrams' / f).read_text(encoding='utf-8')}\n```\n"
report = report.replace("### Wireframes (low fidelity)", diagrams + "\n### Wireframes (low fidelity)", 1)

shots = DOCS / "screenshots"
figs = []
for f in sorted(shots.glob("*.png")):
    cls = "shot mobile" if f.name.startswith("mobile") else "shot"
    figs.append(f'<figure><img class="{cls}" src="{f.as_uri()}"><figcaption>{f.stem} — https://yerasyl24b031754.freedev.app</figcaption></figure>')
appendix = '<h2>Appendix A. Launch screenshots (live site, 2026-12-06)</h2><div class="figs">' + "".join(figs) + "</div>"
to_pdf(page("01_Report", md_to_html(report) + appendix, mermaid=True), "01_Report")

# ---------- 03_AI_Evidence ----------
ai = (DOCS / "ai-evidence" / "ai-log.md").read_text(encoding="utf-8")
body = md_to_html(ai)
if EXTRA:
    body += "<hr>" + md_to_html(EXTRA.read_text(encoding="utf-8"))
to_pdf(page("03_AI_Evidence", body), "03_AI_Evidence")
