import { JUNIOR_SIZING } from "../data/golf-data.js";
import { buildMailtoUrl, getLang, trackEvent } from "../utils/storage.js";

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
    const zh = getLang() === "zh";
    const cm = Number(heightRange.value);
    const feet = Math.floor(cm / 30.48);
    const inches = Math.round((cm / 2.54) % 12);
    heightReadout.textContent = `${cm} cm (${feet}'${inches}")`;

    const match =
      JUNIOR_SIZING.find((tier) => cm >= tier.minCm && cm <= tier.maxCm) ||
      JUNIOR_SIZING[JUNIOR_SIZING.length - 1];

    tierEl.textContent = zh ? match.tierNameZh : match.tierName;
    ageEl.textContent = zh ? match.ageLabelZh : match.ageLabel;
    clubsEl.textContent = zh ? match.recommendedClubsZh : match.recommendedClubs;
    loftEl.textContent = zh ? match.driverLoftZh : match.driverLoft;
    putterEl.textContent = match.putterLength;
    if (shaftEl) shaftEl.textContent = zh ? match.shaftSpecZh : match.shaftSpec;
    tipEl.textContent = zh ? match.safetyTipZh : match.safetyTip;

    if (emailBtn) {
      emailBtn.href = buildMailtoUrl(
        `Junior Sizing Query (${cm} cm · ${match.tierName})`,
        zh
          ? `您好 MyFirstGolf，\n\n孩子目前身高 ${cm} cm，在网站测得推荐级别为「${match.tierNameZh}（${match.recommendedClubsZh}）」，想进一步咨询青少年选杆建议。\n\n谢谢！`
          : `Hi MyFirstGolf,\n\nI'm looking for beginner junior guidance for height ${cm} cm (${match.tierName} — ${match.recommendedClubs}).\n\nPlease advise!`
      );
    }
  }

  heightRange.addEventListener("input", render);
  heightRange.addEventListener("change", () => {
    const cm = Number(heightRange.value);
    const match =
      JUNIOR_SIZING.find((tier) => cm >= tier.minCm && cm <= tier.maxCm) ||
      JUNIOR_SIZING[JUNIOR_SIZING.length - 1];
    trackEvent("mfg_junior_height_change", { height_cm: cm, tier: match.tierName });
  });
  window.addEventListener("mfg:langchange", render);
  render();
}
