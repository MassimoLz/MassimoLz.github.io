/**
 * main.js — Gestione navigazione mobile accessibile
 */
(function () {
  function tr(key, fallback) {
    if (window.ML_I18N && typeof window.ML_I18N.t === "function") {
      const val = window.ML_I18N.t(key);
      if (val && val !== key) return val;
    }
    return fallback;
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
      if (window.innerWidth > 768 && toggle.getAttribute("aria-expanded") === "true") {
        setOpen(false);
      }
    });

    window.addEventListener("ml:langchange", () => {
      syncLabel(toggle.getAttribute("aria-expanded") === "true");
    });
  }

  document.addEventListener("DOMContentLoaded", initMobileMenu);
})();
