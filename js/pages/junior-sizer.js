import { JUNIOR_SIZING } from "../data/golf-data.js";
import { buildMailtoUrl } from "../utils/storage.js";

const sizerRoot = document.querySelector("[data-junior-sizer]");
if (sizerRoot) {
  const heightRange = sizerRoot.querySelector("[data-height-input]");
  const heightReadout = sizerRoot.querySelector("[data-height-readout]");
  const tierEl = sizerRoot.querySelector("[data-sizer-tier]");
  const ageEl = sizerRoot.querySelector("[data-sizer-age]");
  const clubsEl = sizerRoot.querySelector("[data-sizer-clubs]");
  const loftEl = sizerRoot.querySelector("[data-sizer-loft]");
  const putterEl = sizerRoot.querySelector("[data-sizer-putter]");
  const shaftEl = sizerRoot.querySelector("[data-sizer-shaft]");
  const tipEl = sizerRoot.querySelector("[data-sizer-tip]");
  const emailBtn = sizerRoot.querySelector("[data-sizer-email]");

  function render() {
    const cm = Number(heightRange.value);
    const feet = Math.floor(cm / 30.48);
    const inches = Math.round((cm / 2.54) % 12);
    heightReadout.textContent = `${cm} cm (${feet}'${inches}")`;

    const match =
      JUNIOR_SIZING.find((tier) => cm >= tier.minCm && cm <= tier.maxCm) ||
      JUNIOR_SIZING[JUNIOR_SIZING.length - 1];

    tierEl.textContent = match.tierName;
    ageEl.textContent = match.ageLabel;
    clubsEl.textContent = match.recommendedClubs;
    loftEl.textContent = match.driverLoft;
    putterEl.textContent = match.putterLength;
    if (shaftEl) shaftEl.textContent = match.shaftSpec;
    tipEl.textContent = match.safetyTip;

    if (emailBtn) {
      emailBtn.href = buildMailtoUrl(
        `Junior Sizing Query (${cm} cm · ${match.tierName})`,
        `Hi MyFirstGolf,\n\nI'm looking for beginner junior guidance for height ${cm} cm (${match.tierName} — ${match.recommendedClubs}).\n\nPlease advise!`
      );
    }
  }

  heightRange.addEventListener("input", render);
  render();
}
