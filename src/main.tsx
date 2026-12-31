import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { initTheme } from "./lib/themePresets";

// Apply saved theme on boot
initTheme();

// Guard SW registration in preview/iframe contexts
const isInIframe = (() => {
  try {
    return window.self !== window.top;
  } catch {
    return true;
  }
})();

const isPreviewHost =
  window.location.hostname.includes("id-preview--") ||
  window.location.hostname.includes("lovableproject.com");

if (isPreviewHost || isInIframe) {
  navigator.serviceWorker?.getRegistrations().then((registrations) => {
    registrations.forEach((r) => {
      const path = new URL(r.active?.scriptURL || r.waiting?.scriptURL || r.installing?.scriptURL || window.location.href).pathname;
      if (path === '/sw.js' || path === '/sw-advanced.js') void r.unregister();
    });
  });
}

createRoot(document.getElementById("root")!).render(<App />);
