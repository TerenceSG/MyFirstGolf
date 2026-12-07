import { COURSES } from "../data/golf-data.js";

const coursesRoot = document.querySelector("[data-courses-app]");
if (coursesRoot) {
  let activeRegion = "All";
  let searchQuery = "";

  const gridEl = coursesRoot.querySelector("[data-courses-grid]");
  const countEl = coursesRoot.querySelector("[data-courses-count]");
  const searchEl = coursesRoot.querySelector("[data-courses-search]");
  const regionBtns = coursesRoot.querySelectorAll("[data-region-btn]");

  const regionBadgeClass = {
    Singapore: "",
    "Johor Bahru": "badge--gold",
    "Kuala Lumpur": "badge--accent",
    Batam: "badge--gold"
  };

  function render() {
    const q = searchQuery.trim().toLowerCase();
    const filtered = COURSES.filter((course) => {
      const regionMatch = activeRegion === "All" || course.region === activeRegion;
      const textMatch =
        !q ||
        course.name.toLowerCase().includes(q) ||
        course.location.toLowerCase().includes(q) ||
        course.type.toLowerCase().includes(q) ||
        course.highlights.some((h) => h.toLowerCase().includes(q));
      return regionMatch && textMatch;
    });

    regionBtns.forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-region-btn") === activeRegion);
    });

    if (countEl) {
      countEl.textContent = `Showing ${filtered.length} venue${filtered.length === 1 ? "" : "s"}`;
    }

    if (!filtered.length) {
      gridEl.innerHTML = `<div class="callout"><p>No matching courses or ranges found. Try clearing your search or selecting <strong>All Regions</strong>.</p></div>`;
      return;
    }

    gridEl.innerHTML = filtered
      .map(
        (course) => `
      <article class="course-card">
        <div class="product-card__meta">
          <span class="badge ${regionBadgeClass[course.region] || ""}">${course.region}</span>
          <span class="tag">${course.type}</span>
        </div>
        <h4>${course.name}</h4>
        <p class="muted"><strong>Area:</strong> ${course.location}</p>
        <p><strong>Why Beginners Like It:</strong> ${course.beginnerLevel}</p>
        <ul class="product-card__specs">
          ${course.highlights.map((h) => `<li>• ${h}</li>`).join("")}
        </ul>
        <div class="callout callout--warm" style="padding: 0.75rem 1rem; margin-top: auto;">
          <small><strong>Entry / PC Note:</strong> ${course.pcNote}</small>
        </div>
      </article>
    `
      )
      .join("");
  }

  regionBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeRegion = btn.getAttribute("data-region-btn");
      render();
    });
  });

  if (searchEl) {
    searchEl.addEventListener("input", () => {
      searchQuery = searchEl.value;
      render();
    });
  }

  render();
}
