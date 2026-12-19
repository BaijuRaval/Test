# Deploy (static site, build output = dist/)
Before: set `meta.url` (final https URL), `meta.ogImage` (/img/og.jpg, 1200x630), real photos/music, `rsvp.whatsapp`. Run `npm run build`.
SEO/OG/Twitter/JSON-LD tags are injected at build from the config. WhatsApp preview needs an absolute https `meta.url` + og.jpg.

## Netlify (easiest): drag-drop `dist/` at app.netlify.com/drop. Or `npx netlify deploy --prod --dir=dist`.
## Vercel: `npx vercel --prod` (framework Vite, output dist).
## Cloudflare Pages: `npx wrangler pages deploy dist`.
## GitHub Pages: set `base: "/repo/"` in vite.config.js, build, push dist to gh-pages branch.
## Hostinger / cPanel: upload everything inside dist/ to public_html/ (File Manager or FTP). Enable HTTPS.
Single-page site, no server rules needed. Custom domain: add in host panel, point DNS (CNAME/A) as shown.

## RSVP to a Google Sheet (optional)
Google Sheet > Extensions > Apps Script: doPost(e){ const d=JSON.parse(e.postData.contents); SpreadsheetApp.getActiveSheet().appendRow([new Date(),d.name,d.guests,d.attending,d.meal,d.message]); return ContentService.createTextOutput("ok"); }
Deploy > Web app > Anyone. Paste the URL in `rsvp.endpoint`. WhatsApp message always works without it.
## Checklist
HTTPS on; test on a real phone (tap to open, sound, RSVP, share); compress music <600 KB; photos webp <150 KB each.
