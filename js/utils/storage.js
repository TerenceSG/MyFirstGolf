import { SITE_CONFIG } from "../data/golf-data.js";

const memoryStore = new Map();

function safeGet(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return memoryStore.has(key) ? memoryStore.get(key) : fallback;
  }
}

function safeSet(key, value) {
  memoryStore.set(key, value);
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private browsing errors
  }
}

export function getUnit() {
  const saved = safeGet("mfg_unit", SITE_CONFIG.defaultUnit);
  return saved === "yards" ? "yards" : "meters";
}

export function setUnit(unit) {
  const normalized = unit === "yards" ? "yards" : "meters";
  safeSet("mfg_unit", normalized);
  window.dispatchEvent(new CustomEvent("mfg:unitchange", { detail: { unit: normalized } }));
  return normalized;
}

export function getChecklistState() {
  return safeGet("mfg_range_checklist", {});
}

export function setChecklistState(state) {
  safeSet("mfg_range_checklist", state);
}

export function buildMailtoUrl(subject, body) {
  return `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
