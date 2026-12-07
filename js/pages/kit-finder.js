import { buildMailtoUrl } from "../utils/storage.js";

const finderRoot = document.querySelector("[data-kit-finder]");
if (finderRoot) {
  const state = {
    player: "lady",
    height: "standard",
    goal: "range"
  };

  const titleEl = finderRoot.querySelector("[data-finder-title]");
  const summaryEl = finderRoot.querySelector("[data-finder-summary]");
  const listEl = finderRoot.querySelector("[data-finder-bullets]");
  const guideLink = finderRoot.querySelector("[data-finder-guide]");
  const emailLink = finderRoot.querySelector("[data-finder-email]");

  function pickRecommendation() {
    if (state.player === "junior") {
      if (state.height === "petite") {
        return {
          name: "Junior Explorer 4-Club Setup (Heights 100–115 cm · Ages 4–6)",
          summary: "Color-coded ultra-light starter clubs built for young swings—never heavy or stiff like cut-down adult clubs.",
          specs: [
            "Clubs to look for: Fairway Driver (16°–18°), 7-Iron, Wedge, Putter (23\"–25\")",
            "Flexible junior graphite shafts matched to 100–115 cm standing height",
            "Pair with soft foam or low-compression practice balls"
          ],
          guideHref: "juniors-and-parents.html"
        };
      }
      if (state.height === "tall") {
        return {
          name: "Junior Academy 6-Club Setup (Heights 133–150+ cm · Ages 10–12+)",
          summary: "Balanced starter setup for growing juniors transitioning from the driving range onto 9-hole executive courses.",
          specs: [
            "Clubs to look for: 14° Junior Driver, Wood/Hybrid, 7-Iron, 9-Iron/PW, Putter",
            "Matched to 133–150 cm height (or transition to Ladies/Adult Lite above 150 cm)",
            "Check our Junior Height Calculator for exact putter and loft specs"
          ],
          guideHref: "juniors-and-parents.html"
        };
      }
      return {
        name: "Junior Riser 5-Club Setup (Heights 116–132 cm · Ages 7–9)",
        summary: "Lightweight 5-club setup with a forgiving hybrid so kids build smooth tempo and enjoy clean contact.",
        specs: [
          "Clubs to look for: 15° Junior Driver, Rescue Hybrid, 7-Iron, Sand Wedge, Putter",
          "Matched to 116–132 cm height for upright, pain-free posture",
          "Always prioritize a 2-meter safety zone behind driving range mats"
        ],
        guideHref: "juniors-and-parents.html"
      };
    }

    if (state.player === "adult") {
      return {
        name:
          state.goal === "course"
            ? "Adult Beginner 8–10 Club Setup (Regular / Lite Flex)"
            : "Adult Beginner 6-Club Half-Set Setup (Range Starter)",
        summary:
          "Focus on forgiveness first: cavity-back irons, a 5-Hybrid instead of long irons, and a 12°–14° Driver in Regular (R) or Adult Lite graphite.",
        specs: [
          "Core Starter Clubs: 12° Driver, 5-Hybrid, 7-Iron, 9-Iron/PW, Sand Wedge, Mallet Putter",
          "Skip 3, 4, and 5-irons at the start—hybrids launch higher and straighter",
          "Pack an all-weather breathable glove for Singapore & Malaysia humidity"
        ],
        guideHref: "gear-and-fit.html"
      };
    }

    if (state.goal === "course") {
      return {
        name: "Ladies Complete 8–10 Club Setup (Course & PC Ready)",
        summary:
          "Covers every distance gap from tee to green so you feel confident preparing for your Proficiency Certificate (PC) and 9/18-hole rounds.",
        specs: [
          "Core Clubs: 12.5°–14° Driver, 5-Wood, 5-Hybrid, 7–9 Irons, PW, SW, Mallet Putter",
          "Shaft: Ultra-light Ladies (L) flex graphite (45–55g) for effortless launch",
          "Soft tapered grips and breathable UV sun sleeves for tropical rounds"
        ],
        guideHref: "gear-and-fit.html"
      };
    }

    return {
      name: "Ladies 6-Club Starter Half-Set (Best First Setup)",
      summary:
        "Light to carry and simple to learn—six well-spaced clubs cover 95% of shots without overwhelming a new lady golfer.",
      specs: [
        "Core Clubs: 13° Driver or 5-Wood, 5-Hybrid, 7-Iron, 9-Iron/PW, Sand Wedge, Putter",
        "Shaft: Ladies (L) flex graphite (Petite / Standard / Tall height options)",
        "Start at the driving range with just a 7-iron and hybrid before expanding"
      ],
      guideHref: "gear-and-fit.html"
    };
  }

  function render() {
    const rec = pickRecommendation();
    const fitNote =
      state.player === "junior"
        ? "Sized to junior height for balanced, injury-free swing tempo."
        : state.height === "petite"
        ? "Recommended with Petite (-1\" to -2\") shaft length and slim grip."
        : state.height === "tall"
        ? "Recommended with Standard/Tall (+0.5\") shaft length."
        : "Recommended with Standard length graphite shaft.";

    titleEl.textContent = rec.name;
    summaryEl.textContent = `${rec.summary} (${fitNote})`;
    listEl.innerHTML = rec.specs.map((spec) => `<li>${spec}</li>`).join("");

    if (guideLink) {
      guideLink.href = rec.guideHref;
    }

    if (emailLink) {
      emailLink.href = buildMailtoUrl(
        `MyFirstGolf Starter Advice: ${rec.name}`,
        `Hi MyFirstGolf team,\n\nI used the Starter Kit Guide on myfirstgolf.com (${state.player}, ${state.height}, ${state.goal}) and would love guidance on: ${rec.name}.\n\nThanks!`
      );
    }
  }

  finderRoot.querySelectorAll("[data-choice-group]").forEach((group) => {
    const key = group.getAttribute("data-choice-group");
    group.querySelectorAll("[data-choice-val]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state[key] = btn.getAttribute("data-choice-val");
        group.querySelectorAll("[data-choice-val]").forEach((b) => {
          b.classList.toggle("is-active", b === btn);
        });
        render();
      });
    });
  });

  render();
}
