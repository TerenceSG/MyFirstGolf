import { GLOSSARY } from "../data/golf-data.js";

const glossaryRoot = document.querySelector("[data-glossary-app]");
if (glossaryRoot) {
  let activeCat = "All";
  let query = "";

  const searchInput = glossaryRoot.querySelector("[data-glossary-search]");
  const gridEl = glossaryRoot.querySelector("[data-glossary-grid]");
  const catBtns = glossaryRoot.querySelectorAll("[data-glossary-cat]");

  function render() {
    const q = query.trim().toLowerCase();
    const list = GLOSSARY.filter((item) => {
      const catOk = activeCat === "All" || item.cat === activeCat;
      const textOk =
        !q ||
        item.term.toLowerCase().includes(q) ||
        item.def.toLowerCase().includes(q);
      return catOk && textOk;
    });

    catBtns.forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-glossary-cat") === activeCat);
    });

    if (!list.length) {
      gridEl.innerHTML = `<div class="callout"><p data-empty-msg></p></div>`;
      gridEl.querySelector("[data-empty-msg]").textContent =
        `No golf terms matched "${query}". Try another word like Hybrid, Par, or PC.`;
      return;
    }

    gridEl.innerHTML = list
      .map(
        (item) => `
      <article class="card">
        <span class="badge">${item.cat}</span>
        <h4>${item.term}</h4>
        <p class="muted">${item.def}</p>
      </article>
    `
      )
      .join("");
  }

  catBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCat = btn.getAttribute("data-glossary-cat");
      render();
    });
  });

  searchInput?.addEventListener("input", () => {
    query = searchInput.value;
    render();
  });

  render();
}
