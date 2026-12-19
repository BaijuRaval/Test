import React from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
const qs = Object.fromEntries(new URLSearchParams(location.search));
if (qs.art) import("./ArtPage").then(async ({ default: ArtPage }) => { const { applyThemeFor } = await import("./App"); const cfg = applyThemeFor(qs); createRoot(document.getElementById("root")).render(<ArtPage q={qs} cfg={cfg} />); });
else createRoot(document.getElementById("root")).render(<App />);
