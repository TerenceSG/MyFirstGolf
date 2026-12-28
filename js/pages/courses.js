import { COURSES } from "../data/golf-data.js";
import { getLang, trackEvent } from "../utils/storage.js";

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

  function getDomainLabel(url) {
    try {
      return new URL(url).hostname.replace(/^www\./, "");
    } catch {
      return url;
    }
  }

  function render() {
    const zh = getLang() === "zh";
    const q = searchQuery.trim().toLowerCase();
    const filtered = COURSES.filter((course) => {
      const regionMatch = activeRegion === "All" || course.region === activeRegion;
      const haystacks = [
        course.name,
        course.nameZh,
        course.region,
        course.regionZh,
        course.location,
        course.locationZh,
        course.type,
        course.typeZh,
        ...course.highlights,
        ...course.highlightsZh
      ];
      const textMatch = !q || haystacks.some((item) => item.toLowerCase().includes(q));
      return regionMatch && textMatch;
    });

    regionBtns.forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-region-btn") === activeRegion);
    });

    if (countEl) {
      countEl.textContent = zh
        ? `当前显示 ${filtered.length} 个球场 / 练习场`
        : `Showing ${filtered.length} golf course${filtered.length === 1 ? "" : "s"} & range${filtered.length === 1 ? "" : "s"}`;
    }

    if (!filtered.length) {
      gridEl.innerHTML = `<div class="callout"><p>${
        zh
          ? "未找到匹配的球场或练习场。请清除搜索词或点击<strong>全部地区</strong>。"
          : "No matching courses or ranges found. Try clearing your search or selecting <strong>All Regions</strong>."
      }</p></div>`;
      return;
    }

    gridEl.innerHTML = filtered
      .map((course) => {
        const displayName = zh ? course.nameZh : course.name;
        const linkLabel = course.websiteIsPortal
          ? zh
            ? "查看球场信息 ↗"
            : "Course Info Portal ↗"
          : zh
          ? "访问球场官网 ↗"
          : "Visit Official Website ↗";

        return `
      <article class="course-card">
        <img class="course-card__img" src="${course.image}" alt="${displayName}" loading="lazy">
        <div class="product-card__meta">
          <span class="badge ${regionBadgeClass[course.region] || ""}">${
          zh ? course.regionZh : course.region
        }</span>
          <span class="tag">${zh ? course.typeZh : course.type}</span>
        </div>
        <h4>${displayName}</h4>
        <p class="muted"><strong>${zh ? "地点：" : "Area:"}</strong> ${
          zh ? course.locationZh : course.location
        }</p>
        <p><strong>${zh ? "新手推荐理由：" : "Why Beginners Like It:"}</strong> ${
          zh ? course.beginnerLevelZh : course.beginnerLevel
        }</p>
        <ul class="product-card__specs">
          ${(zh ? course.highlightsZh : course.highlights)
            .map((h) => `<li>• ${h}</li>`)
            .join("")}
        </ul>
        <div class="callout callout--warm" style="padding: 0.75rem 1rem; margin-top: auto;">
          <small><strong>${zh ? "入场与 PC 提示：" : "Entry / PC Note:"}</strong> ${
          zh ? course.pcNoteZh : course.pcNote
        }</small>
        </div>
        <div class="course-card__actions">
          <span class="muted" style="font-size: 0.82rem;">${getDomainLabel(course.website)}</span>
          <a class="btn btn--primary btn--sm" data-course-link="${course.id}" href="${course.website}" target="_blank" rel="noopener noreferrer">${linkLabel}</a>
        </div>
      </article>
    `;
      })
      .join("");

    gridEl.querySelectorAll("[data-course-link]").forEach((link) => {
      link.addEventListener("click", () => {
        const courseId = link.getAttribute("data-course-link");
        const courseObj = COURSES.find((c) => c.id === courseId);
        if (courseObj) {
          trackEvent("mfg_course_outbound_click", {
            course_id: courseObj.id,
            course_name: courseObj.name,
            region: courseObj.region,
            website: courseObj.website
          });
        }
      });
    });
  }

  regionBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeRegion = btn.getAttribute("data-region-btn");
      trackEvent("mfg_course_filter", { region: activeRegion });
      render();
    });
  });

  if (searchEl) {
    searchEl.addEventListener("input", () => {
      searchQuery = searchEl.value;
      render();
    });
  }

  window.addEventListener("mfg:langchange", render);
  render();
}
