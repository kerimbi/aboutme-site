# AGENTS.md — instructions for AI coding assistants

## Scope
Static personal website, three languages (kk, ru, en). No backend, no login, no analytics.

## Commands
- Preview: `python3 -m http.server 8000`
- No build, lint or test runner; verify by opening the page in a browser at 360 px and 1440 px width.

## Conventions
- Content lives only in `js/data.js` (per-language objects `{kk, ru, en}`) and `js/i18n.js`. Never hard-code visible text in `app.js`.
- Every new text must exist in all three languages.
- Semantic HTML, one `<h1>`, headings in order, `alt` for meaningful images, visible focus styles.
- Design tokens are CSS variables in `:root`; keep `--radius: 0` and 2px ink borders.
- No new dependencies or external scripts without asking.

## Do not
- Publish phone number, grades, ID/documents, home address or other people's names.
- Invent achievements, links or numbers. Use only facts supplied by the author.

## Acceptance criteria
- Language switcher works on the page; `<html lang>` follows it.
- Text contrast ≥ 4.5:1; no horizontal scroll at 360 px.
- No console errors; all external links open with `rel="noopener noreferrer"`.
