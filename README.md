# Divine Devotional Chants – PWA

Plain static app (no build step, no npm). Free hosting: GitHub Pages or Vercel Hobby.

- Tabs: Today (Panchang + mantra of the day + next vrats), Jaap (108 counter), Mantras (list + meanings), Watch (live from https://devotionalchants.in/data/videos.json), More (festivals, language, theme, install, links).
- Panchang, festival dates and mantra data are the website's own files (`js/panchang.js`, `vrat.js`, `vrats-data.js`, `mantras-data.js`, `i18n.js`). Refresh them with `scripts/sync-from-site.sh <path-to-website-repo>`, then bump `CACHE` in `sw.js`.
- Myth or truth card (Today tab) reads the website's `data/myths.json` live, with a saved copy for offline. It is not synced by the script; edit entries on the website.
- Offline: app shell and last video list are cached; thumbnails cached as seen.
- Local preview: `python3 -m http.server 3109` in this folder.

## Deploy (not done yet)
1. New GitHub repo (author must be bhardwajgaurav1408@users.noreply.github.com), push this folder to `main`.
2. Host at a subdomain, e.g. `app.devotionalchants.in` (CNAME in the domain's DNS to the host).
3. Bump `CACHE` in `sw.js` on every release.
