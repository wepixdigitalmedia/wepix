import { createRoot } from "react-dom/client";
import "@fontsource-variable/outfit";
import App from "./App.tsx";
import "./index.css";
import { loadDeferredScripts } from "./lib/deferredScripts";
import { startSiteTracking } from "./lib/track";
import { startMetaPixel } from "./lib/metaPixel";

createRoot(document.getElementById("root")!).render(<App />);
loadDeferredScripts();
startSiteTracking();
startMetaPixel();
