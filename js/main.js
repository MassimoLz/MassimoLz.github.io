/**
 * main.js — Navigazione, gestione tema chiaro/scuro e utility globali
 */
(function () {
  const THEME_KEY = "ml-portal-theme";
  const root = document.documentElement;

  function tr(key, fallback) {
    if (window.ML_I18N && typeof window.ML_I18N.t === "function") {
      const val = window.ML_I18N.t(key);
      if (val && val !== key) return val;
    }
    return fallback;
  }

  function updateThemeButtonA11y() {
    const btn = document.querySelector("[data-theme-toggle]");
    if (!btn) return;
    const isLight = root.getAttribute("data-theme") === "light";
    const label = isLight
      ? tr("theme.toDark", "Attiva tema scuro")
      : tr("theme.toLight", "Attiva tema chiaro");
    btn.setAttribute("aria-pressed", String(isLight));
    btn.setAttribute("aria-label", label);
    btn.setAttribute("title", label);
  }

  function applyTheme(theme) {
    if (theme === "light") {
      root.setAttribute("data-theme", "light");
    } else {
      root.removeAttribute("data-theme");
    }
    updateThemeButtonA11y();
  }

  function initTheme() {
    let saved = null;
    try {
      saved = localStorage.getItem(THEME_KEY);
    } catch {
      saved = null;
    }

    applyTheme(saved === "light" ? "light" : "dark");

    const toggle = document.querySelector("[data-theme-toggle]");
    if (!toggle) return;

    toggle.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      applyTheme(next);
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch {
        // Ignora se lo storage non è disponibile
      }
    });
  }

  function initMobileMenu() {
    const toggle = document.querySelector("[data-menu-toggle]");
    const drawer = document.querySelector("[data-mobile-drawer]");
    if (!toggle || !drawer) return;

    const syncLabel = (open) => {
      toggle.setAttribute(
        "aria-label",
        open
          ? tr("menu.close", "Chiudi menu di navigazione")
          : tr("menu.open", "Apri menu di navigazione")
      );
    };

    const setOpen = (open) => {
      toggle.setAttribute("aria-expanded", String(open));
      syncLabel(open);
      drawer.classList.toggle("is-open", open);
      drawer.hidden = !open;
      document.body.style.overflow = open ? "hidden" : "";
    };

    toggle.addEventListener("click", () => {
      const isOpen = toggle.getAttribute("aria-expanded") === "true";
      setOpen(!isOpen);
    });

    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setOpen(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        toggle.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 900 && toggle.getAttribute("aria-expanded") === "true") {
        setOpen(false);
      }
    });

    window.addEventListener("ml:langchange", () => {
      syncLabel(toggle.getAttribute("aria-expanded") === "true");
    });
  }

  function initCopyButtons() {
    document.querySelectorAll("[data-copy-target]").forEach((button) => {
      let timer = null;

      button.addEventListener("click", async () => {
        const selector = button.getAttribute("data-copy-target");
        const target = selector ? document.querySelector(selector) : null;
        if (!target) return;

        const text = target.textContent.trim();
        try {
          await navigator.clipboard.writeText(text);
        } catch {
          const area = document.createElement("textarea");
          area.value = text;
          area.style.position = "fixed";
          area.style.opacity = "0";
          document.body.appendChild(area);
          area.select();
          document.execCommand("copy");
          document.body.removeChild(area);
        }

        const label = button.querySelector("[data-copy-label]") || button;
        button.classList.add("is-copied");
        label.textContent = tr("copy.done", "Copiato");

        clearTimeout(timer);
        timer = setTimeout(() => {
          button.classList.remove("is-copied");
          label.textContent = tr("copy.default", "Copia");
        }, 2000);
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initMobileMenu();
    initCopyButtons();

    window.addEventListener("ml:langchange", updateThemeButtonA11y);
  });
})();
