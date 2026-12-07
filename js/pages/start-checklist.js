import { PRACTICE_WEEKS } from "../data/golf-data.js";
import { getChecklistState, setChecklistState, getLang } from "../utils/storage.js";

const checklistRoot = document.querySelector("[data-range-checklist]");
if (checklistRoot) {
  const checkboxes = checklistRoot.querySelectorAll("input[type='checkbox']");
  const progressFill = checklistRoot.querySelector("[data-progress-fill]");
  const progressText = checklistRoot.querySelector("[data-progress-text]");
  const resetBtn = checklistRoot.querySelector("[data-checklist-reset]");
  const printBtn = checklistRoot.querySelector("[data-checklist-print]");

  function syncUI() {
    const zh = getLang() === "zh";
    const state = getChecklistState();
    let checkedCount = 0;

    checkboxes.forEach((box) => {
      const checked = Boolean(state[box.id]);
      box.checked = checked;
      box.closest(".checklist-item")?.classList.toggle("is-checked", checked);
      if (checked) checkedCount += 1;
    });

    const pct = Math.round((checkedCount / checkboxes.length) * 100);
    if (progressFill) progressFill.style.width = `${pct}%`;
    if (progressText) {
      progressText.textContent = zh
        ? `已准备 ${checkedCount} / ${checkboxes.length} 项 (${pct}%)`
        : `${checkedCount} of ${checkboxes.length} ready (${pct}%)`;
    }
  }

  checkboxes.forEach((box) => {
    box.addEventListener("change", () => {
      const state = getChecklistState();
      state[box.id] = box.checked;
      setChecklistState(state);
      syncUI();
    });
  });

  resetBtn?.addEventListener("click", () => {
    setChecklistState({});
    syncUI();
  });

  printBtn?.addEventListener("click", () => {
    window.print();
  });

  window.addEventListener("mfg:langchange", syncUI);
  syncUI();
}

const practiceRoot = document.querySelector("[data-practice-plan]");
if (practiceRoot) {
  let activeWeek = 1;
  const tabBtns = practiceRoot.querySelectorAll("[data-week-btn]");
  const panelEl = practiceRoot.querySelector("[data-week-panel]");

  function renderWeek() {
    const zh = getLang() === "zh";
    const data = PRACTICE_WEEKS.find((w) => w.week === activeWeek) || PRACTICE_WEEKS[0];
    tabBtns.forEach((btn) => {
      const w = Number(btn.getAttribute("data-week-btn"));
      btn.classList.toggle("is-active", w === activeWeek);
      btn.setAttribute("aria-selected", String(w === activeWeek));
    });

    panelEl.innerHTML = `
      <h4>${zh ? data.titleZh : data.title}</h4>
      <p class="lead" style="font-size: 1rem;"><strong>${
        zh ? "本周目标：" : "Session Goal:"
      }</strong> ${zh ? data.goalZh : data.goal}</p>
      <ul>
        ${(zh ? data.drillsZh : data.drills).map((d) => `<li>${d}</li>`).join("")}
      </ul>
    `;
  }

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeWeek = Number(btn.getAttribute("data-week-btn"));
      renderWeek();
    });
  });

  window.addEventListener("mfg:langchange", renderWeek);
  renderWeek();
}
