/**
 * main.js — Navigazione, gestione tema chiaro/scuro e utility globali
 */
(function () {
  const THEME_KEY = "ml-portal-theme";
  const root = document.documentElement;

  function applyTheme(theme) {
    if (theme === "light") {
      root.setAttribute("data-theme", "light");
    } else {
      root.removeAttribute("data-theme");
    }

    const btn = document.querySelector("[data-theme-toggle]");
    if (btn) {
      const isLight = theme === "light";
      btn.setAttribute("aria-pressed", String(isLight));
      btn.setAttribute(
        "aria-label",
        isLight ? "Attiva tema scuro" : "Attiva tema chiaro"
      );
      btn.setAttribute(
        "title",
        isLight ? "Passa al tema scuro" : "Passa al tema chiaro"
      );
    }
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

    const setOpen = (open) => {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute(
        "aria-label",
        open ? "Chiudi menu di navigazione" : "Apri menu di navigazione"
      );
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
        const original = button.getAttribute("data-copy-default") || label.textContent;
        button.setAttribute("data-copy-default", original);
        button.classList.add("is-copied");
        label.textContent = "Copiato";

        clearTimeout(timer);
        timer = setTimeout(() => {
          button.classList.remove("is-copied");
          label.textContent = original;
        }, 2000);
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initMobileMenu();
    initCopyButtons();
  });
})();
