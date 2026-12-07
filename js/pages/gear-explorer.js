import { CLUBS } from "../data/golf-data.js";
import { getUnit } from "../utils/storage.js";

const explorerRoot = document.querySelector("[data-club-explorer]");
if (explorerRoot) {
  let activeCat = "All";
  const gridEl = explorerRoot.querySelector("[data-club-grid]");
  const filterBtns = explorerRoot.querySelectorAll("[data-club-cat]");

  function render() {
    const unit = getUnit();
    const list =
      activeCat === "All"
        ? CLUBS
        : CLUBS.filter((club) => club.category === activeCat);

    filterBtns.forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-club-cat") === activeCat);
    });

    gridEl.innerHTML = list
      .map(
        (club) => `
      <article class="card">
        <div class="product-card__meta">
          <span class="badge ${club.starterEssential ? "badge--gold" : ""}">
            ${club.starterEssential ? "Starter Half-Set Pick" : club.category}
          </span>
          <span class="muted">Loft: <strong>${club.loft}</strong></span>
        </div>
        <h4>${club.name}</h4>
        <p><strong>Typical Ladies / Beginner Carry:</strong> ${
          unit === "yards" ? club.yardsRange : club.metersRange
        }</p>
        <p class="muted">${club.tip}</p>
        <div class="card__footer">
          <span class="tag">Ease of Hit: ${club.difficulty}</span>
        </div>
      </article>
    `
      )
      .join("");
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCat = btn.getAttribute("data-club-cat");
      render();
    });
  });

  window.addEventListener("mfg:unitchange", render);
  render();
}
