// Opening registry. Each opening is lazy-loaded, so only the chosen one is downloaded.
import { lazy } from "react";
export const OPENING_COMPONENTS = {
  envelope: lazy(() => import("./Envelope.jsx")),
  palaceDoors: lazy(() => import("./Doors.jsx").then((m) => ({ default: (p) => m.default({ ...p, variant: "palace" }) }))),
  templeDoors: lazy(() => import("./Doors.jsx").then((m) => ({ default: (p) => m.default({ ...p, variant: "temple" }) }))),
  scroll: lazy(() => import("./ScrollOpening.jsx")),
  book: lazy(() => import("./Book.jsx")),
  cardUnfold: lazy(() => import("./CardUnfold.jsx")),
  video: lazy(() => import("./VideoIntro.jsx")),
  rive: lazy(() => import("./RiveIntro.jsx")),
};
