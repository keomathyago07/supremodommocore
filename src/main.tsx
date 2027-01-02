import { Component, type ReactNode } from "react";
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
  }).catch(() => {});
}

class AppOpeningBoundary extends Component<{children:ReactNode},{failed:boolean}> {
  state={failed:false};
  static getDerivedStateFromError(){return {failed:true};}
  render(){
    if(this.state.failed)return <div className="min-h-screen bg-background text-foreground flex items-center justify-center p-6"><div role="alert" className="max-w-sm text-center space-y-4"><h1 className="text-xl font-display text-primary">Não foi possível abrir o aplicativo</h1><p>Verifique sua conexão e tente abrir novamente. Seus jogos continuam salvos na conta.</p><button className="rounded-lg bg-primary text-primary-foreground px-5 py-3" onClick={()=>window.location.reload()}>Tentar novamente</button></div></div>;
    return this.props.children;
  }
}
createRoot(document.getElementById("root")!).render(<AppOpeningBoundary><App /></AppOpeningBoundary>);
