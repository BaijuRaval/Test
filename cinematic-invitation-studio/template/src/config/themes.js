// Cultural / visual themes. Pick one with `theme: "royal"` in invitation.config.js and override anything under `colors` / `fonts`.
// motif = background ornament style, opening = default opening, hero3d/particles = default 3D object + floating particles.
export const THEMES = {
  royal: { // Rajasthani / Mughal palace wedding
    colors: { paper: "#fff3dc", ink: "#3a1a12", accent: "#d4a537", accent2: "#9b1b30", deep: "#3d0a17" },
    fonts: { display: "Cinzel Decorative", body: "Cormorant Garamond", script: "Great Vibes" },
    gf: "family=Cinzel+Decorative:wght@400;700&family=Cormorant+Garamond:wght@400;600&family=Great+Vibes&family=Noto+Serif+Devanagari:wght@400;700",
    motif: "mandala", opening: "palaceDoors", hero3d: "rings", particles: "petals", mask: "arch", transition: "wave",
  },
  temple: { // South-Indian / temple wedding
    colors: { paper: "#fff1d6", ink: "#3b1d0e", accent: "#e0a526", accent2: "#c2410c", deep: "#4a1d06" },
    fonts: { display: "Cinzel", body: "Cormorant Garamond", script: "Pinyon Script" },
    gf: "family=Cinzel:wght@400;700&family=Cormorant+Garamond:wght@400;600&family=Pinyon+Script&family=Noto+Serif+Devanagari:wght@400;700",
    motif: "jali", opening: "templeDoors", hero3d: "heart", particles: "diyas", mask: "arch", transition: "line",
  },
  garden: { // soft floral engagement / garden wedding
    colors: { paper: "#fff7f5", ink: "#3b2a2f", accent: "#c27a8a", accent2: "#6e8b6a", deep: "#3a2230" },
    fonts: { display: "Playfair Display", body: "Cormorant Garamond", script: "Allura" },
    gf: "family=Playfair+Display:wght@400;600&family=Cormorant+Garamond:wght@400;600&family=Allura&family=Noto+Serif+Devanagari:wght@400;700",
    motif: "floral", opening: "envelope", hero3d: "heart", particles: "petals", mask: "circle", transition: "wave",
  },
  midnight: { // black-tie anniversary / luxury
    colors: { paper: "#f4efe6", ink: "#14161f", accent: "#c9a85c", accent2: "#5b6b9a", deep: "#0b0e1a" },
    fonts: { display: "Cormorant SC", body: "Cormorant Garamond", script: "Italianno" },
    gf: "family=Cormorant+SC:wght@400;600&family=Cormorant+Garamond:wght@400;600&family=Italianno&family=Noto+Serif+Devanagari:wght@400;700",
    motif: "geometric", opening: "book", hero3d: "gem", particles: "sparkles", mask: "diamond", transition: "line",
  },
  festival: { // Diwali / Navratri / Eid style celebrations
    colors: { paper: "#fff4e0", ink: "#2d1408", accent: "#ff9f1c", accent2: "#d00000", deep: "#1b0a3a" },
    fonts: { display: "Cinzel Decorative", body: "Cormorant Garamond", script: "Great Vibes" },
    gf: "family=Cinzel+Decorative:wght@400;700&family=Cormorant+Garamond:wght@400;600&family=Great+Vibes&family=Noto+Serif+Devanagari:wght@400;700",
    motif: "mandala", opening: "scroll", hero3d: "gem", particles: "diyas", mask: "circle", transition: "wave",
  },
  playful: { // birthdays, baby showers
    colors: { paper: "#fff9ec", ink: "#27214a", accent: "#ff6b6b", accent2: "#14b8a6", deep: "#3b2a7a" },
    fonts: { display: "Fredoka", body: "Nunito", script: "Pacifico" },
    gf: "family=Fredoka:wght@400;600;700&family=Nunito:wght@400;700&family=Pacifico&family=Noto+Sans+Devanagari:wght@400;700",
    motif: "confetti", opening: "envelope", hero3d: "balloons", particles: "confetti", mask: "blob", transition: "wave",
  },
  pastel: { // baby shower / gender reveal
    colors: { paper: "#fffaf4", ink: "#3a3550", accent: "#8ec5fc", accent2: "#f6a6c1", deep: "#4a4a7a" },
    fonts: { display: "Quicksand", body: "Nunito", script: "Dancing Script" },
    gf: "family=Quicksand:wght@500;700&family=Nunito:wght@400;700&family=Dancing+Script:wght@600&family=Noto+Sans+Devanagari:wght@400;700",
    motif: "floral", opening: "cardUnfold", hero3d: "balloons", particles: "sparkles", mask: "circle", transition: "wave",
  },
  corporate: { // company events, launches
    colors: { paper: "#f6f8fb", ink: "#0f172a", accent: "#2563eb", accent2: "#06b6d4", deep: "#0b1220" },
    fonts: { display: "Space Grotesk", body: "Inter", script: "Space Grotesk" },
    gf: "family=Space+Grotesk:wght@400;600;700&family=Inter:wght@400;500;600&family=Noto+Sans+Devanagari:wght@400;700",
    motif: "geometric", opening: "cardUnfold", hero3d: "gem", particles: "sparkles", mask: "rect", transition: "line",
  },
};
export const OPENINGS = ["envelope", "palaceDoors", "templeDoors", "scroll", "book", "cardUnfold", "video", "rive"];
