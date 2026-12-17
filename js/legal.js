/**
 * legal.js — Selettore lingua IT/EN sincronizzato con i18n, indice con scroll-spy e barra di lettura
 */
(function () {
  function initLegalReader() {
    const langButtons = document.querySelectorAll("[data-legal-lang]");
    const panes = document.querySelectorAll("[data-lang-pane]");
    const tocList = document.querySelector("[data-toc-list]");
    const tocHeading = document.querySelector("[data-toc-title]");
    const progressBar = document.querySelector("[data-reading-progress]");
    const printBtn = document.querySelector("[data-print-doc]");
    const esNotice = document.querySelector("[data-legal-es-note]");

    if (!langButtons.length || !panes.length) return;

    let observer = null;

    function buildToc(activePane, docLang) {
      if (!tocList) return;
      tocList.innerHTML = "";

      if (tocHeading) {
        const siteLang = window.ML_I18N ? window.ML_I18N.getLang() : docLang;
        if (siteLang === "es") {
          tocHeading.textContent = "Índice de secciones";
        } else if (docLang === "en") {
          tocHeading.textContent = "Table of contents";
        } else {
          tocHeading.textContent = "Indice delle sezioni";
        }
      }

      const sections = activePane.querySelectorAll("section.legal-section[id]");
      const linksById = new Map();

      sections.forEach((sec) => {
        const heading = sec.querySelector("h2");
        if (!heading) return;

        const li = document.createElement("li");
        const a = document.createElement("a");
        a.href = `#${sec.id}`;
        a.textContent = heading.textContent.trim();
        li.appendChild(a);
        tocList.appendChild(li);
        linksById.set(sec.id, a);
      });

      if (observer) {
        observer.disconnect();
      }

      if ("IntersectionObserver" in window && sections.length) {
        observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (!entry.isIntersecting) return;
              linksById.forEach((link) => link.classList.remove("is-active"));
              const activeLink = linksById.get(entry.target.id);
              if (activeLink) {
                activeLink.classList.add("is-active");
              }
            });
          },
          { rootMargin: "-20% 0px -65% 0px", threshold: 0 }
        );

        sections.forEach((sec) => observer.observe(sec));
      }

      const firstLink = tocList.querySelector("a");
      if (firstLink) firstLink.classList.add("is-active");
    }

    function setDocumentLanguage(docLang) {
      let activePane = null;

      langButtons.forEach((btn) => {
        const selected = btn.getAttribute("data-legal-lang") === docLang;
        btn.setAttribute("aria-selected", String(selected));
      });

      panes.forEach((pane) => {
        const match = pane.getAttribute("data-lang-pane") === docLang;
        pane.hidden = !match;
        if (match) activePane = pane;
      });

      if (activePane) {
        buildToc(activePane, docLang);
      }
    }

    function syncFromSiteLang(siteLang) {
      if (esNotice) {
        esNotice.hidden = siteLang !== "es";
      }
      const targetDocLang = siteLang === "it" ? "it" : "en";
      setDocumentLanguage(targetDocLang);
    }

    langButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        setDocumentLanguage(btn.getAttribute("data-legal-lang"));
      });
    });

    window.addEventListener("ml:langchange", (event) => {
      syncFromSiteLang(event.detail.lang);
    });

    const params = new URLSearchParams(window.location.search);
    if (params.get("lang") === "en" || window.location.hash === "#en") {
      syncFromSiteLang("en");
    } else if (params.get("lang") === "es") {
      syncFromSiteLang("es");
    } else {
      const siteLang = window.ML_I18N ? window.ML_I18N.getLang() : "it";
      syncFromSiteLang(siteLang);
    }

    if (progressBar) {
      const updateProgress = () => {
        const scrollTop = window.scrollY;
        const maxScroll =
          document.documentElement.scrollHeight - window.innerHeight;
        const pct = maxScroll > 0 ? Math.min(100, (scrollTop / maxScroll) * 100) : 0;
        progressBar.style.width = `${pct}%`;
      };

      window.addEventListener("scroll", updateProgress, { passive: true });
      window.addEventListener("resize", updateProgress);
      updateProgress();
    }

    if (printBtn) {
      printBtn.addEventListener("click", () => window.print());
    }
  }

  document.addEventListener("DOMContentLoaded", initLegalReader);
})();
