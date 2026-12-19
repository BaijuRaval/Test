// ============================================================================
//  EDIT THIS FILE ONLY. Everything on the site comes from here.
//  Plain JavaScript, no imports. Text can be "string" or { en: "...", hi: "..." }.
// ============================================================================
export default {
  language: "en",                 // default language ("en" | "hi" | add more in i18n.js). Guests can switch if `languages` has 2+.
  languages: ["en", "hi"],
  theme: "royal",                 // royal | temple | garden | midnight | festival | playful | pastel | corporate  (see config/themes.js)
  colors: {},                     // override any theme colour: { paper, ink, accent, accent2, deep }
  fonts: {},                      // override fonts: { display, body, script }  (Google Font names)
  fontsUrl: "https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@400;700&family=Cormorant+Garamond:wght@400;600&family=Great+Vibes&family=Noto+Serif+Devanagari:wght@400;700&display=swap",

  meta: {
    title: { en: "Aarav & Ananya — Wedding Invitation", hi: "आरव और अनन्या — विवाह निमंत्रण" },
    description: { en: "Join us for the wedding of Aarav and Ananya, 14 February 2027, Udaipur.", hi: "आरव और अनन्या के विवाह में पधारें — 14 फ़रवरी 2027, उदयपुर।" },
    url: "https://example.com/aarav-ananya", ogImage: "/img/og.jpg", favicon: "/img/favicon.svg",
  },

  event: {
    type: "wedding",              // wedding | engagement | birthday | anniversary | babyshower | corporate | festival
    dateISO: "2027-02-14T18:30:00+05:30",
    endISO: "2027-02-14T23:30:00+05:30",
    title: { en: "The Wedding of Aarav & Ananya", hi: "आरव और अनन्या का विवाह" },
    kicker: { en: "Together with their families", hi: "अपने परिवारों के साथ" },
    tagline: { en: "invite you to celebrate their wedding", hi: "आपको अपने विवाह समारोह में आमंत्रित करते हैं" },
    hashtag: "#AaravWedsAnanya",
    hosts: [
      { name: { en: "Aarav", hi: "आरव" }, role: { en: "The Groom", hi: "वर" }, parents: { en: "Son of Mr. & Mrs. Mehta", hi: "श्री एवं श्रीमती मेहता के सुपुत्र" }, photo: "/img/groom.webp" },
      { name: { en: "Ananya", hi: "अनन्या" }, role: { en: "The Bride", hi: "वधू" }, parents: { en: "Daughter of Mr. & Mrs. Rathore", hi: "श्री एवं श्रीमती राठौड़ की सुपुत्री" }, photo: "/img/bride.webp" },
    ],
    monogram: "A&A",
  },

  // ---- Opening experience: envelope | palaceDoors | templeDoors | scroll | book | cardUnfold | video | rive
  opening: {
    preset: "palaceDoors",
    monogram: "A&A",
    video: { src: "/video/intro.mp4", srcWebm: "/video/intro.webm", poster: "/img/video-poster.webp" },       // used by preset "video"
    rive: { src: "/rive/invitation.riv", stateMachine: "State Machine 1", trigger: "open", duration: 4500 }, // preset "rive" (falls back to Lottie if file missing)
  },

  hero3d: "rings",                // rings | heart | balloons | gem | none      (Three.js object in the hero)
  particles: "petals",            // petals | sparkles | diyas | confetti | snow | none  (floating particles everywhere)
  motif: "mandala",               // mandala | jali | floral | geometric | confetti (decorative background art)
  maskShape: "arch",              // arch | circle | diamond | blob | rect (photo masks)

  venue: {
    name: { en: "City Palace Lake Garden", hi: "सिटी पैलेस लेक गार्डन" },
    address: { en: "Gangaur Ghat Marg, Udaipur, Rajasthan 313001", hi: "गणगौर घाट मार्ग, उदयपुर, राजस्थान 313001" },
    mapsQuery: "City Palace, Udaipur, Rajasthan",
    image: "/img/venue.webp",
  },

  schedule: [
    { time: "2027-02-13T11:00:00+05:30", icon: "flower", title: { en: "Haldi & Mehendi", hi: "हल्दी और मेहंदी" }, desc: { en: "Turmeric, henna and folk songs in the garden courtyard.", hi: "बाग़ के आँगन में हल्दी, मेहंदी और लोकगीत।" } },
    { time: "2027-02-13T20:00:00+05:30", icon: "music", title: { en: "Sangeet Night", hi: "संगीत संध्या" }, desc: { en: "An evening of dance, music and laughter.", hi: "नृत्य, संगीत और हँसी की एक शाम।" } },
    { time: "2027-02-14T18:30:00+05:30", icon: "car", title: { en: "Baraat", hi: "बारात" }, desc: { en: "The groom arrives with drums, horses and dancing.", hi: "ढोल, घोड़ों और नाच के साथ वर का आगमन।" } },
    { time: "2027-02-14T21:00:00+05:30", icon: "fire", title: { en: "Pheras", hi: "फेरे" }, desc: { en: "Seven vows around the sacred fire.", hi: "पवित्र अग्नि के सात फेरे।" } },
    { time: "2027-02-14T22:30:00+05:30", icon: "dinner", title: { en: "Wedding Dinner", hi: "प्रीतिभोज" }, desc: { en: "A royal feast with the people we love.", hi: "अपनों के साथ शाही दावत।" } },
  ],

  story: {
    heading: { en: "Two hearts, one story", hi: "दो दिल, एक कहानी" },
    text: { en: "We met over chai on a rainy evening in Jaipur. Seven years, a thousand conversations and one very surprised proposal later, we are ready to begin forever. Your blessings and your presence will make our day complete.",
            hi: "जयपुर की एक बरसाती शाम चाय पर हम मिले। सात साल, हज़ारों बातें और एक अनोखे प्रस्ताव के बाद, हम जीवन भर के साथ के लिए तैयार हैं। आपका आशीर्वाद और उपस्थिति हमारे दिन को पूर्ण करेगी।" },
    image: "/img/story.webp",
  },

  gallery: [
    { src: "/img/g1.webp", alt: "Engagement" }, { src: "/img/g2.webp", alt: "Pre-wedding" }, { src: "/img/g3.webp", alt: "Together" },
    { src: "/img/g4.webp", alt: "Laughter" }, { src: "/img/g5.webp", alt: "Sunset" }, { src: "/img/g6.webp", alt: "Forever" },
  ],

  scratch: { // scratch-to-reveal card
    prompt: { en: "A little secret from us…", hi: "हमारी ओर से एक छोटा सा राज़…" },
    reveal: { en: "Dress code: Royal Rajasthani ✦ Wear your brightest colours!", hi: "पोशाक: शाही राजस्थानी ✦ अपने सबसे चमकीले रंग पहनें!" },
  },

  rsvp: {
    whatsapp: "919999999999",     // host number (country code + number, no +). RSVP opens a ready WhatsApp message to this number.
    endpoint: "",                 // optional: Google Apps Script / webhook URL that receives the RSVP as JSON
    maxGuests: 6, meals: ["Vegetarian", "Jain", "Non-vegetarian"],
    deadlineISO: "2027-02-01T00:00:00+05:30",
  },

  share: { text: { en: "You are invited to Aarav & Ananya's wedding! 💍", hi: "आरव और अनन्या के विवाह में आपका स्वागत है! 💍" } },

  music: { // files in /public/audio. Missing file = silently skipped. Names: opening, main, celebration
    tracks: { opening: "/audio/cinematic.mp3", main: "/audio/emotional.mp3", celebration: "/audio/upbeat.mp3" }, volume: 0.55,
  },

  // ---- Scroll storytelling: order + animation preset of every section. Reorder / remove freely.
  sections: [
    { type: "hero", music: "main", anim: "splitChars" },
    { type: "transition", preset: "wave" },
    { type: "story", anim: "wordScrub", mask: "arch" },
    { type: "hosts", anim: "maskSides" },
    { type: "transition", preset: "line" },
    { type: "events", anim: "drawLine" },
    { type: "venue", anim: "irisMap" },
    { type: "gallery", anim: "horizontalPin" },
    { type: "scratch" },
    { type: "countdown", music: "celebration" },
    { type: "rsvp" },
    { type: "footer" },
  ],
};
