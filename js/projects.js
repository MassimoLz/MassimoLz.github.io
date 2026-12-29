/**
 * projects.js — Modale Scheda tecnica (Locksmith Heist) e anteprima interattiva calendario (Taskly)
 */
(function () {
  function initTasklyPreview() {
    const root = document.querySelector("[data-taskly-preview]");
    if (!root) return;

    const dayButtons = root.querySelectorAll("[data-day]");
    const dayTitle = root.querySelector("[data-selected-day-title]");
    const taskCount = root.querySelector("[data-task-count]");
    const taskList = root.querySelector("[data-task-list]");

    const doneState = {
      "t-14-1": true,
      "t-14-2": false,
      "t-16-1": true,
      "t-16-2": false,
      "t-16-3": false,
      "t-18-1": false,
      "t-18-2": false,
      "t-21-1": false
    };

    const schedules = {
      it: {
        completedWord: "completate",
        days: {
          "14": {
            label: "Lunedì 14 Dicembre",
            tasks: [
              { id: "t-14-1", text: "Pianificare sprint settimanale", tag: "Lavoro" },
              { id: "t-14-2", text: "Verificare scadenze mensili", tag: "Personale" }
            ]
          },
          "16": {
            label: "Mercoledì 16 Dicembre",
            tasks: [
              { id: "t-16-1", text: "Aggiornare vista calendario mensile", tag: "Sviluppo" },
              { id: "t-16-2", text: "Revisione filtri categorie e priorità", tag: "Sviluppo" },
              { id: "t-16-3", text: "Preparare release note su GitHub", tag: "Release" }
            ]
          },
          "18": {
            label: "Venerdì 18 Dicembre",
            tasks: [
              { id: "t-18-1", text: "Test notifiche promemoria giornalieri", tag: "QA" },
              { id: "t-18-2", text: "Backup archivio attività completate", tag: "Utility" }
            ]
          },
          "21": {
            label: "Lunedì 21 Dicembre",
            tasks: [
              { id: "t-21-1", text: "Chiusura obiettivi di dicembre", tag: "Piano" }
            ]
          }
        }
      },
      en: {
        completedWord: "completed",
        days: {
          "14": {
            label: "Monday, December 14",
            tasks: [
              { id: "t-14-1", text: "Plan weekly sprint milestones", tag: "Work" },
              { id: "t-14-2", text: "Review monthly deadlines", tag: "Personal" }
            ]
          },
          "16": {
            label: "Wednesday, December 16",
            tasks: [
              { id: "t-16-1", text: "Update monthly calendar layout", tag: "Dev" },
              { id: "t-16-2", text: "Refine category and priority filters", tag: "Dev" },
              { id: "t-16-3", text: "Draft release notes on GitHub", tag: "Release" }
            ]
          },
          "18": {
            label: "Friday, December 18",
            tasks: [
              { id: "t-18-1", text: "Test daily reminder notifications", tag: "QA" },
              { id: "t-18-2", text: "Archive completed task history", tag: "Utility" }
            ]
          },
          "21": {
            label: "Monday, December 21",
            tasks: [
              { id: "t-21-1", text: "Wrap up December goals", tag: "Plan" }
            ]
          }
        }
      },
      es: {
        completedWord: "completadas",
        days: {
          "14": {
            label: "Lunes 14 de diciembre",
            tasks: [
              { id: "t-14-1", text: "Planificar sprint semanal", tag: "Trabajo" },
              { id: "t-14-2", text: "Revisar plazos mensuales", tag: "Personal" }
            ]
          },
          "16": {
            label: "Miércoles 16 de diciembre",
            tasks: [
              { id: "t-16-1", text: "Actualizar vista del calendario mensual", tag: "Dev" },
              { id: "t-16-2", text: "Ajustar filtros de categorías y prioridad", tag: "Dev" },
              { id: "t-16-3", text: "Preparar notas de versión en GitHub", tag: "Release" }
            ]
          },
          "18": {
            label: "Viernes 18 de diciembre",
            tasks: [
              { id: "t-18-1", text: "Probar notificaciones de recordatorio", tag: "QA" },
              { id: "t-18-2", text: "Guardar copia de tareas completadas", tag: "Utilidad" }
            ]
          },
          "21": {
            label: "Lunes 21 de diciembre",
            tasks: [
              { id: "t-21-1", text: "Cerrar objetivos de diciembre", tag: "Plan" }
            ]
          }
        }
      }
    };

    let selectedDay = "16";

    function getActiveSchedule() {
      const lang = window.ML_I18N ? window.ML_I18N.getLang() : "it";
      return schedules[lang] || schedules.it;
    }

    function updateCount(items, word) {
      const done = items.filter((item) => doneState[item.id]).length;
      if (taskCount) {
        taskCount.textContent = `${done}/${items.length} ${word}`;
      }
    }

    function renderDay(dayKey) {
      selectedDay = dayKey;
      const pack = getActiveSchedule();
      const entry = pack.days[dayKey];
      if (!entry || !taskList) return;

      if (dayTitle) {
        dayTitle.textContent = entry.label;
      }

      taskList.innerHTML = "";
      entry.tasks.forEach((task) => {
        const isDone = Boolean(doneState[task.id]);
        const li = document.createElement("li");
        li.className = `task-item${isDone ? " is-done" : ""}`;

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.id = task.id;
        checkbox.checked = isDone;

        const label = document.createElement("label");
        label.htmlFor = task.id;
        label.textContent = task.text;

        const badge = document.createElement("span");
        badge.className = "task-badge";
        badge.textContent = task.tag;

        checkbox.addEventListener("change", () => {
          doneState[task.id] = checkbox.checked;
          li.classList.toggle("is-done", checkbox.checked);
          updateCount(entry.tasks, pack.completedWord);
        });

        li.append(checkbox, label, badge);
        taskList.appendChild(li);
      });

      updateCount(entry.tasks, pack.completedWord);
    }

    dayButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-day");
        if (!schedules.it.days[key]) return;

        dayButtons.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
        renderDay(key);
      });
    });

    window.addEventListener("ml:langchange", () => renderDay(selectedDay));
    renderDay(selectedDay);
  }

  function initModals() {
    const triggers = document.querySelectorAll("[data-modal-open]");
    if (!triggers.length) return;

    let activeModal = null;
    let lastTrigger = null;

    function closeModal() {
      if (!activeModal) return;
      activeModal.hidden = true;
      document.body.style.overflow = "";
      activeModal = null;
      if (lastTrigger) {
        lastTrigger.focus();
        lastTrigger = null;
      }
    }

    function openModal(modal, trigger) {
      if (activeModal) closeModal();
      activeModal = modal;
      lastTrigger = trigger;
      modal.hidden = false;
      document.body.style.overflow = "hidden";
      const closeBtn = modal.querySelector("[data-modal-close]");
      if (closeBtn) closeBtn.focus();
    }

    triggers.forEach((trigger) => {
      const id = trigger.getAttribute("data-modal-open");
      const modal = id ? document.getElementById(id) : null;
      if (!modal) return;

      trigger.addEventListener("click", () => openModal(modal, trigger));

      modal.querySelectorAll("[data-modal-close]").forEach((btn) => {
        btn.addEventListener("click", closeModal);
      });

      modal.addEventListener("click", (event) => {
        if (event.target === modal) {
          closeModal();
        }
      });
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && activeModal) {
        closeModal();
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initTasklyPreview();
    initModals();
  });
})();
