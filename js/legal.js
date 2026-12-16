/**
 * legal.js — Selettore lingua IT/EN, indice interattivo con scroll-spy e barra di lettura
 */
(function () {
  function initLegalReader() {
    const langButtons = document.querySelectorAll("[data-legal-lang]");
    const panes = document.querySelectorAll("[data-lang-pane]");
    const tocList = document.querySelector("[data-toc-list]");
    const tocHeading = document.querySelector("[data-toc-title]");
    const progressBar = document.querySelector("[data-reading-progress]");
    const printBtn = document.querySelector("[data-print-doc]");

    if (!langButtons.length || !panes.length) return;

    let observer = null;

    function buildToc(activePane, lang) {
      if (!tocList) return;
      tocList.innerHTML = "";

      if (tocHeading) {
        tocHeading.textContent = lang === "en" ? "Table of contents" : "Indice delle sezioni";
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

    function setLanguage(lang) {
      let activePane = null;

      langButtons.forEach((btn) => {
        const selected = btn.getAttribute("data-legal-lang") === lang;
        btn.setAttribute("aria-selected", String(selected));
      });

      panes.forEach((pane) => {
        const match = pane.getAttribute("data-lang-pane") === lang;
        pane.hidden = !match;
        if (match) activePane = pane;
      });

      if (activePane) {
        buildToc(activePane, lang);
      }
    }

    langButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        setLanguage(btn.getAttribute("data-legal-lang"));
      });
    });

    const params = new URLSearchParams(window.location.search);
    const initialLang =
      params.get("lang") === "en" || window.location.hash === "#en" ? "en" : "it";
    setLanguage(initialLang);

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
