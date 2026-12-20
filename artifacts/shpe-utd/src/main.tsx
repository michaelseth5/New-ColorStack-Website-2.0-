import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
import "./hover-glow.css";
import { initHoverGlow } from "./lib/hover-glow";

createRoot(document.getElementById("root")!).render(<App />);
initHoverGlow();
