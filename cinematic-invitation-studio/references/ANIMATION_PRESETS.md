# Animation presets (src/presets/animations.js)
Section `anim:` values used in config: splitChars, wordScrub, maskSides, drawLine, irisMap, horizontalPin.
Library: `reveal.*` (fade/slide/scale/blur entrance, triggered on scroll), `scrub.*` (tied to scroll position: parallax, pin, zoom, rotate), `splitReveal(el,{type:chars|words|lines, style:up|rotate|blur|scale|flip, cls})`, `wordScrub` (words light up as you scroll). Devanagari uses words, not chars.
Print all: `grep -n "export" src/presets/animations.js` or read ANIM_NAMES.
Add one: export a function (el, ctx) using gsap + ScrollTrigger inside `useGsap`, then reference its name from a section.
Components: Countdown(flip), ScratchCard, Gallery (pinned horizontal + lightbox), Timeline, Rsvp, MaskImage, Transition, Stage3D (rings/heart/balloons/gem + particles), LottieIcon, AudioControl.
