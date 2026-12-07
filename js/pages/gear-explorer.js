import { CLUBS } from "../data/golf-data.js";
import { getUnit, getLang } from "../utils/storage.js";

const explorerRoot = document.querySelector("[data-club-explorer]");
if (explorerRoot) {
  let activeCat = "All";
  const gridEl = explorerRoot.querySelector("[data-club-grid]");
  const filterBtns = explorerRoot.querySelectorAll("[data-club-cat]");

  function render() {
    const unit = getUnit();
    const zh = getLang() === "zh";
    const list =
      activeCat === "All"
        ? CLUBS
        : CLUBS.filter((club) => club.category === activeCat);

    filterBtns.forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-club-cat") === activeCat);
    });

    gridEl.innerHTML = list
      .map((club) => {
        const range =
          unit === "yards"
            ? zh && club.yardsRangeZh
              ? club.yardsRangeZh
              : club.yardsRange
            : zh && club.metersRangeZh
            ? club.metersRangeZh
            : club.metersRange;

        const badgeText = club.starterEssential
          ? zh
            ? "半套入门必选"
            : "Starter Half-Set Pick"
          : zh
          ? club.categoryZh
          : club.category;

        return `
      <article class="card">
        <div class="product-card__meta">
          <span class="badge ${club.starterEssential ? "badge--gold" : ""}">
            ${badgeText}
          </span>
          <span class="muted">${zh ? "倾角" : "Loft"}: <strong>${club.loft}</strong></span>
        </div>
        <h4>${zh ? club.nameZh : club.name}</h4>
        <p><strong>${zh ? "女士/新手常见飞行距离：" : "Typical Ladies / Beginner Carry:"}</strong> ${range}</p>
        <p class="muted">${zh ? club.tipZh : club.tip}</p>
        <div class="card__footer">
          <span class="tag">${zh ? "上手难度：" : "Ease of Hit: "}${zh ? club.difficultyZh : club.difficulty}</span>
        </div>
      </article>
    `;
      })
      .join("");
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCat = btn.getAttribute("data-club-cat");
      render();
    });
  });

  window.addEventListener("mfg:unitchange", render);
  window.addEventListener("mfg:langchange", render);
  render();
}
