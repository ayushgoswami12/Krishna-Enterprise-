import { useEffect } from "react";

const loadedScripts = new Set();

function loadModuleScript(src) {
  if (loadedScripts.has(src)) {
    return Promise.resolve();
  }
  return new Promise((resolve) => {
    const script = document.createElement("script");
    script.type = "module";
    script.src = src;
    script.async = false;
    script.onload = () => {
      loadedScripts.add(src);
      resolve();
    };
    script.onerror = () => resolve();
    document.head.appendChild(script);
  });
}

function mountMomentsBridge() {
  return new Promise((resolve) => {
    if (window.__keMomentsModule) {
      resolve(window.__keMomentsModule);
      return;
    }
    const onReady = () => {
      window.removeEventListener("ke-moments-ready", onReady);
      resolve(window.__keMomentsModule || null);
    };
    window.addEventListener("ke-moments-ready", onReady);

    if (!document.getElementById("ke-moments-bridge")) {
      const script = document.createElement("script");
      script.id = "ke-moments-bridge";
      script.type = "module";
      script.textContent = `
        import * as mod from "${window.location.origin}/assets/moments/moments.js";
        window.__keMomentsModule = mod;
        window.dispatchEvent(new CustomEvent("ke-moments-ready"));
      `;
      document.head.appendChild(script);
    }
  });
}

/**
 * Loads taste-skill runtime scripts via DOM <script type="module"> tags after React commits,
 * keeping public/assets/ out of Vite JS source transforms.
 */
export function useTasteKit({ hasMoment = false } = {}) {
  useEffect(() => {
    let active = true;
    const handles = [];

    async function boot() {
      await loadModuleScript("/assets/system.js");
      await loadModuleScript("/assets/motion/motion.js");
      await loadModuleScript("/assets/layout/layout.js");
      if (!active || !hasMoment) return;

      const mod = await mountMomentsBridge();
      if (!active || !mod || typeof mod.mount !== "function") return;

      const els = document.querySelectorAll("[data-moment]");
      for (const el of els) {
        if (el.dataset.momentMounted) continue;
        const h = await mod.mount(el);
        if (h && typeof h.destroy === "function") {
          handles.push(h);
        }
      }
    }

    boot();

    return () => {
      active = false;
      for (const h of handles) {
        try {
          h.destroy();
        } catch {
          // ignore cleanup errors on unmount
        }
      }
    };
  }, [hasMoment]);
}
