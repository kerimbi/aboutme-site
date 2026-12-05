# Zhanerke Kerimbi — personal website

Trilingual (Kazakh / Russian / English) personal portfolio. TSIS #01, Software Engineering, KBTU.

- Live site: https://zhanerke-kerimbi.infinityfree.me/
- Stack: plain HTML, CSS and vanilla JavaScript. No build step, no dependencies.
- Hosting: InfinityFree (free subdomain, HTTPS).

## Structure
```
index.html      page skeleton, semantic sections, data-i18n attributes
css/style.css   design (square "bold" style, responsive grid, marquee)
js/i18n.js      interface strings in kk / ru / en
js/data.js      content (education, projects, activity...) in kk / ru / en
js/app.js       renders content, language switcher, copy-email, reveal on scroll
```

## Run locally
Open `index.html` in a browser, or run `python3 -m http.server 8000` and visit http://localhost:8000.

## Deploy
Upload the contents of this folder into `htdocs/` on InfinityFree (File Manager or FTP). Paths are case-sensitive.

## Languages
Switch with the ҚАЗ / РУС / ENG buttons in the header. The choice is stored in `localStorage` and `<html lang>` is updated.

## Privacy
Phone number, grades, ID numbers, documents and names of other people are intentionally omitted. Contact is by e-mail and Telegram only.

## Third-party
Fonts: Montserrat and Inter (SIL Open Font License, via Google Fonts). No other libraries or images are reused.

## License
Code: MIT. Personal content and text © Zhanerke Kerimbi.
