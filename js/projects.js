/**
 * projects.js — Filtri catalogo home, tab funzionalità Locksmith Heist e anteprima interattiva Taskly
 */
(function () {
  function initProjectFilters() {
    const buttons = document.querySelectorAll("[data-filter]");
    const cards = document.querySelectorAll("[data-category]");
    if (!buttons.length || !cards.length) return;

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.getAttribute("data-filter");

        buttons.forEach((b) => {
          b.setAttribute("aria-pressed", String(b === btn));
        });

        cards.forEach((card) => {
          const category = card.getAttribute("data-category");
          const visible = filter === "all" || category === filter;
          card.hidden = !visible;
        });
      });
    });
  }

  function initFeatureTabs() {
    const tablist = document.querySelector('[role="tablist"][data-feature-tabs]');
    if (!tablist) return;

    const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
    const panels = tabs
      .map((tab) => document.getElementById(tab.getAttribute("aria-controls")))
      .filter(Boolean);

    function selectTab(targetTab, focusTab) {
      tabs.forEach((tab, index) => {
        const selected = tab === targetTab;
        tab.setAttribute("aria-selected", String(selected));
        tab.setAttribute("tabindex", selected ? "0" : "-1");
        if (panels[index]) {
          panels[index].hidden = !selected;
        }
      });

      if (focusTab) {
        targetTab.focus();
      }
    }

    tabs.forEach((tab, idx) => {
      tab.addEventListener("click", () => selectTab(tab, false));

      tab.addEventListener("keydown", (event) => {
        if (event.key === "ArrowDown" || event.key === "ArrowRight") {
          event.preventDefault();
          selectTab(tabs[(idx + 1) % tabs.length], true);
        } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
          event.preventDefault();
          selectTab(tabs[(idx - 1 + tabs.length) % tabs.length], true);
        }
      });
    });
  }

  function initTasklyPreview() {
    const root = document.querySelector("[data-taskly-preview]");
    if (!root) return;

    const dayButtons = root.querySelectorAll("[data-day]");
    const dayTitle = root.querySelector("[data-selected-day-title]");
    const taskCount = root.querySelector("[data-task-count]");
    const taskList = root.querySelector("[data-task-list]");

    const schedule = {
      "14": {
        label: "Lunedì 14 Dicembre",
        tasks: [
          { id: "t-14-1", text: "Pianificare sprint settimanale", tag: "Lavoro", done: true },
          { id: "t-14-2", text: "Verificare scadenze mensili", tag: "Personale", done: false }
        ]
      },
      "16": {
        label: "Mercoledì 16 Dicembre",
        tasks: [
          { id: "t-16-1", text: "Aggiornare vista calendario mensile", tag: "Sviluppo", done: true },
          { id: "t-16-2", text: "Revisione filtri categorie e priorità", tag: "Sviluppo", done: false },
          { id: "t-16-3", text: "Preparare release note su GitHub", tag: "Release", done: false }
        ]
      },
      "18": {
        label: "Venerdì 18 Dicembre",
        tasks: [
          { id: "t-18-1", text: "Test notifiche promemoria giornalieri", tag: "QA", done: false },
          { id: "t-18-2", text: "Backup archivio attività completate", tag: "Utility", done: false }
        ]
      },
      "21": {
        label: "Lunedì 21 Dicembre",
        tasks: [
          { id: "t-21-1", text: "Chiusura obiettivi di dicembre", tag: "Pianificazione", done: false }
        ]
      }
    };

    function updateCount(items) {
      const done = items.filter((item) => item.done).length;
      if (taskCount) {
        taskCount.textContent = `${done}/${items.length} completate`;
      }
    }

    function renderDay(dayKey) {
      const entry = schedule[dayKey];
      if (!entry || !taskList) return;

      if (dayTitle) {
        dayTitle.textContent = entry.label;
      }

      taskList.innerHTML = "";
      entry.tasks.forEach((task) => {
        const li = document.createElement("li");
        li.className = `task-item${task.done ? " is-done" : ""}`;

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.id = task.id;
        checkbox.checked = task.done;

        const label = document.createElement("label");
        label.htmlFor = task.id;
        label.textContent = task.text;

        const badge = document.createElement("span");
        badge.className = "task-badge";
        badge.textContent = task.tag;

        checkbox.addEventListener("change", () => {
          task.done = checkbox.checked;
          li.classList.toggle("is-done", task.done);
          updateCount(entry.tasks);
        });

        li.append(checkbox, label, badge);
        taskList.appendChild(li);
      });

      updateCount(entry.tasks);
    }

    dayButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-day");
        if (!schedule[key]) return;

        dayButtons.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
        renderDay(key);
      });
    });

    renderDay("16");
  }

  document.addEventListener("DOMContentLoaded", () => {
    initProjectFilters();
    initFeatureTabs();
    initTasklyPreview();
  });
})();
