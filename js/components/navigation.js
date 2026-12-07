import { getUnit, setUnit } from "../utils/storage.js";

export function initSiteShell() {
  initMobileNav();
  initUnitToggles();
  initLeadForms();
}

function initMobileNav() {
  const toggleBtn = document.querySelector("[data-nav-toggle]");
  const mobileNav = document.querySelector("[data-nav-mobile]");
  if (!toggleBtn || !mobileNav) return;

  toggleBtn.addEventListener("click", () => {
    const isOpen = mobileNav.classList.toggle("is-open");
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
  });
}

function initUnitToggles() {
  const buttons = document.querySelectorAll("[data-unit-btn]");
  if (!buttons.length) return;

  const applyActiveState = (currentUnit) => {
    buttons.forEach((btn) => {
      const btnUnit = btn.getAttribute("data-unit-btn");
      btn.setAttribute("aria-pressed", String(btnUnit === currentUnit));
    });
  };

  applyActiveState(getUnit());

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = setUnit(btn.getAttribute("data-unit-btn"));
      applyActiveState(next);
    });
  });

  window.addEventListener("mfg:unitchange", (event) => {
    applyActiveState(event.detail.unit);
  });
}

function initLeadForms() {
  document.querySelectorAll("[data-lead-form]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const input = form.querySelector("input[type='email']");
      const status = form.parentElement?.querySelector("[data-lead-status]");
      if (!input || !input.value.trim()) return;

      if (status) {
        status.textContent = `Thanks! Your Singapore & Malaysia Beginner Range Guide request for ${input.value.trim()} is noted. For any questions, email us anytime at myfirstgolf@outlook.com.`;
        status.style.color = "#faf8f3";
      }
      input.value = "";
    });
  });
}

initSiteShell();
