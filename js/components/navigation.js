import { TRANSLATIONS } from "../data/i18n.js";
import { getUnit, setUnit, getLang, setLang, trackEvent } from "../utils/storage.js";

export function initSiteShell() {
  initMobileNav();
  initUnitToggles();
  initLangToggles();
  initLeadForms();
  initEmailTracking();
  applyTranslations(getLang());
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
      trackEvent("mfg_unit_toggle", { unit: next });
    });
  });

  window.addEventListener("mfg:unitchange", (event) => {
    applyActiveState(event.detail.unit);
  });
}

function initLangToggles() {
  const buttons = document.querySelectorAll("[data-lang-btn]");
  if (!buttons.length) return;

  const applyActiveState = (currentLang) => {
    buttons.forEach((btn) => {
      const btnLang = btn.getAttribute("data-lang-btn");
      btn.setAttribute("aria-pressed", String(btnLang === currentLang));
    });
  };

  applyActiveState(getLang());

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = setLang(btn.getAttribute("data-lang-btn"));
      applyActiveState(next);
      applyTranslations(next);
      trackEvent("mfg_lang_toggle", { lang: next });
    });
  });

  window.addEventListener("mfg:langchange", (event) => {
    applyActiveState(event.detail.lang);
    applyTranslations(event.detail.lang);
  });
}

export function applyTranslations(lang) {
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
  document.documentElement.lang = lang === "zh" ? "zh-Hans" : "en";

  const pageKey = document.body.getAttribute("data-page-title");
  if (pageKey && dict[pageKey]) {
    document.title = dict[pageKey];
  }

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] !== undefined) {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (dict[key] !== undefined) {
      el.setAttribute("placeholder", dict[key]);
    }
  });
}

function initLeadForms() {
  document.querySelectorAll("[data-lead-form]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const input = form.querySelector("input[type='email']");
      const status = form.parentElement?.querySelector("[data-lead-status]");
      if (!input || !input.value.trim()) return;

      const email = input.value.trim();
      const lang = getLang();
      if (status) {
        status.textContent =
          lang === "zh"
            ? `感谢！我们已记录 ${email} 的新加坡与马来西亚新手练习场指南请求。如有任何问题，欢迎随时写信至 myfirstgolf@outlook.com。`
            : `Thanks! Your Singapore & Malaysia Beginner Range Guide request for ${email} is noted. For any questions, email us anytime at myfirstgolf@outlook.com.`;
        status.style.color = "#faf8f3";
      }
      trackEvent("mfg_guide_signup", { page_path: window.location.pathname });
      input.value = "";
    });
  });
}

function initEmailTracking() {
  document.addEventListener("click", (event) => {
    const link = event.target.closest('a[href^="mailto:"]');
    if (!link) return;
    trackEvent("mfg_email_click", { page_path: window.location.pathname });
  });
}

initSiteShell();
