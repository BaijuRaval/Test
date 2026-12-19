---
name: cinematic-invitation-studio
description: Build premium animated, interactive invitation websites (wedding, engagement, birthday, anniversary, baby shower, corporate, festival) with cinematic openings (envelope+wax seal, palace/temple doors, scroll, book, 3D card, video, Rive), scroll storytelling, 3D, music/SFX, RSVP, WhatsApp share, Maps, countdown. All event info lives in ONE config file. Use for "invitation website", "wedding invite site", "digital invite", "birthday invite page".
---
# Cinematic Invitation Studio

Template stack: React 19 + Vite + Tailwind 4 + GSAP/ScrollTrigger/SplitText + Framer Motion + Three.js + Lenis + Lottie (+ Rive, lazy). Everything is tested (Playwright, all 8 openings, mobile + desktop).

## Workflow (follow in order)
1. **Creative brief first (never ship the default look).** Read `references/CREATIVE_BRIEF.md`. Ask/decide: event, culture, mood, 3 colour words, ONE signature scroll moment, ONE opening. Write the brief in 5 lines before touching code.
2. **Tell the user before any npm install** (~150 MB, one time). Create the project:
   `python3 ~/.claude/skills/cinematic-invitation-studio/scripts/new_invitation.py ~/invites/<name> [--example birthday-jungle|royal-wedding] [--theme T] [--opening O] [--link-deps /path/to/existing/node_modules]`
3. Edit **only** `src/config/invitation.config.js` first (names, dates ISO with +05:30, venue, schedule, story, gallery, RSVP WhatsApp, music, `sections` order). Text can be `"string"` or `{en, hi}`.
4. Make it unique: override `colors`, `fonts` + `fontsUrl`, pick `hero3d`, `particles`, `motif`, `maskShape`, section `anim` presets, transitions. If the brief needs something new, add a component in `src/sections/` + register in `sections/index.js`, or a new opening in `src/openings/` + `openings/index.js`.
5. Replace placeholders: photos in `public/img/*.webp` (run `python3 scripts/optimize_images.py` on real photos), music in `public/audio/*.mp3`, `public/video/intro.*` for the video opening, optional `public/rive/invitation.riv`.
6. Preview: `npm run dev`. Try URL overrides: `?opening=book&lang=hi&theme=temple&hero3d=heart&particles=confetti`.
7. Test: `npm run build && npm run preview` then `node scripts/test_site.mjs http://localhost:4173 test-output [--openings book,envelope]`. It checks opening, console errors, overflow, WebGL, fps, heap, transfer KB, and saves screenshots. LOOK at the screenshots (contact sheet) before saying done.
8. Deploy: `references/DEPLOY.md`. Set `meta.url` and a real `og.jpg` first.

## Config map (invitation.config.js)
language/languages, theme, colors, fonts, fontsUrl, meta (SEO/OG), event (type, dateISO, endISO, title, kicker, tagline, hashtag, hosts, monogram), opening {preset, monogram, video, rive}, hero3d, particles, motif, maskShape, venue (+mapsQuery), schedule[], story, gallery[], scratch, rsvp {whatsapp, endpoint, maxGuests, meals, deadlineISO}, share, music {tracks opening/main/celebration, volume}, sections[].

## Presets
- Openings: envelope, palaceDoors, templeDoors, scroll, book, cardUnfold, video, rive (Rive falls back to Lottie+GSAP if no .riv).
- Section types: hero, transition (wave|line|iris), story, hosts, events, venue, gallery, scratch, countdown, rsvp, footer.
- Animation presets: see `references/ANIMATION_PRESETS.md` (`src/presets/animations.js`).
- Themes: royal, temple, garden, midnight, festival, playful, pastel, corporate (`src/config/themes.js`; add your own there).
- Audio: music crossfades per section (`music:` key on a section); SFX are synthesized (whoosh, seal, creak, boom, paper, page, chime, bell, tick, pop, scratch, sparkle, success, click). Audio starts only after the first tap (browser rule), with a mute/volume control.

## Rules
- Mobile first (390x844) then desktop. No horizontal overflow. Respect reduced-motion.
- Do not split gsap/framer into manual Vite chunks (breaks init order).
- Honest limits: tested with software WebGL (real phones are faster); audio is measured not heard; Google Maps/Fonts need internet (not testable in sandbox); real .riv file not tested.
- Never put API keys in config. RSVP endpoint = public webhook URL only.
