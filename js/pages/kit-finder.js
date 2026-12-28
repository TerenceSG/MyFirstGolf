import { buildMailtoUrl, getLang, trackEvent } from "../utils/storage.js";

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

  function pickRecommendation(lang) {
    const zh = lang === "zh";

    if (state.player === "junior") {
      if (state.height === "petite") {
        return {
          name: zh
            ? "青少年探索入门 4 支装配置（身高 100–115 cm · 4–6 岁）"
            : "Junior Explorer 4-Club Setup (Heights 100–115 cm · Ages 4–6)",
          summary: zh
            ? "专为低龄儿童挥杆节奏打造的超轻彩色入门杆，绝不像截短成人杆那样沉重僵硬。"
            : "Color-coded ultra-light starter clubs built for young swings—never heavy or stiff like cut-down adult clubs.",
          specs: zh
            ? [
                "建议包含：高倾角球道木（16°–18°）、7 号铁、挖起杆、推杆（23\"–25\"）",
                "匹配 100–115 cm 身高的柔韧儿童碳素杆身",
                "建议搭配软质海绵或低压缩练习球安全练习"
              ]
            : [
                "Clubs to look for: Fairway Driver (16°–18°), 7-Iron, Wedge, Putter (23\"–25\")",
                "Flexible junior graphite shafts matched to 100–115 cm standing height",
                "Pair with soft foam or low-compression practice balls"
              ],
          guideHref: "juniors-and-parents.html"
        };
      }
      if (state.height === "tall") {
        return {
          name: zh
            ? "青少年学院升级 6 支装配置（身高 133–150+ cm · 10–12+ 岁）"
            : "Junior Academy 6-Club Setup (Heights 133–150+ cm · Ages 10–12+)",
          summary: zh
            ? "适合正在从练习场迈向 9 洞行政短球场的成长型青少年。"
            : "Balanced starter setup for growing juniors transitioning from the driving range onto 9-hole executive courses.",
          specs: zh
            ? [
                "建议包含：14° 青少年一号木、球道木/混合杆、7 号铁、9 号铁/PW、推杆",
                "匹配 133–150 cm 身高（超过 150 cm 可考虑女士或成人轻量版）",
                "可使用青少年身高计算器查看精确推杆长度与倾角"
              ]
            : [
                "Clubs to look for: 14° Junior Driver, Wood/Hybrid, 7-Iron, 9-Iron/PW, Putter",
                "Matched to 133–150 cm height (or transition to Ladies/Adult Lite above 150 cm)",
                "Check our Junior Height Calculator for exact putter and loft specs"
              ],
          guideHref: "juniors-and-parents.html"
        };
      }
      return {
        name: zh
          ? "青少年进阶成长 5 支装配置（身高 116–132 cm · 7–9 岁）"
          : "Junior Riser 5-Club Setup (Heights 116–132 cm · Ages 7–9)",
        summary: zh
          ? "轻量 5 支组合配备易打的混合杆，让孩子自然建立节奏并享受扎实触球的成就感。"
          : "Lightweight 5-club setup with a forgiving hybrid so kids build smooth tempo and enjoy clean contact.",
        specs: zh
          ? [
              "建议包含：15° 青少年一号木、混合杆、7 号铁、沙坑杆、推杆",
              "匹配 116–132 cm 身高，站姿自然直立不伤腰背",
              "练习场务必教孩子站在打击垫后方 2 米安全区外"
            ]
          : [
              "Clubs to look for: 15° Junior Driver, Rescue Hybrid, 7-Iron, Sand Wedge, Putter",
              "Matched to 116–132 cm height for upright, pain-free posture",
              "Always prioritize a 2-meter safety zone behind driving range mats"
            ],
        guideHref: "juniors-and-parents.html"
      };
    }

    if (state.player === "adult") {
      return {
        name: zh
          ? state.goal === "course"
            ? "成人新手 8–10 支完整配置（Regular / Lite 轻量碳素）"
            : "成人新手 6 支半套配置（练习场起步推荐）"
          : state.goal === "course"
          ? "Adult Beginner 8–10 Club Setup (Regular / Lite Flex)"
          : "Adult Beginner 6-Club Half-Set Setup (Range Starter)",
        summary: zh
          ? "以高容错为先：凹背铁杆、用 5 号混合杆替代长铁杆，并搭配 12°–14° 高倾角一号木与 Regular 或 Lite 碳素杆身。"
          : "Focus on forgiveness first: cavity-back irons, a 5-Hybrid instead of long irons, and a 12°–14° Driver in Regular (R) or Adult Lite graphite.",
        specs: zh
          ? [
              "核心起步球杆：12° 一号木、5 号混合杆、7 号铁、9 号铁/PW、沙坑杆、槌型推杆",
              "起步先跳过难打的 3/4/5 号长铁杆——混合杆起球更高更直",
              "在新加坡与马来西亚湿热天气建议备妥全天候透气手套"
            ]
          : [
              "Core Starter Clubs: 12° Driver, 5-Hybrid, 7-Iron, 9-Iron/PW, Sand Wedge, Mallet Putter",
              "Skip 3, 4, and 5-irons at the start—hybrids launch higher and straighter",
              "Pack an all-weather breathable glove for Singapore & Malaysia humidity"
            ],
        guideHref: "gear-and-fit.html"
      };
    }

    if (state.goal === "course") {
      return {
        name: zh
          ? "女士完整 8–10 支配置（下场与 PC 考核就绪）"
          : "Ladies Complete 8–10 Club Setup (Course & PC Ready)",
        summary: zh
          ? "覆盖从发球台到果岭的每段距离，助你自信备考合格证（PC）并畅打 9 洞或 18 洞。"
          : "Covers every distance gap from tee to green so you feel confident preparing for your Proficiency Certificate (PC) and 9/18-hole rounds.",
        specs: zh
          ? [
              "核心球杆：12.5°–14° 一号木、5 号木、5 号混合杆、7–9 号铁、PW、SW、槌型推杆",
              "杆身：45–55 克超轻女士（L-Flex）碳素杆身，起球轻松省力",
              "建议搭配细软防滑握把与 UPF 50+ 防晒袖套应对热带户外球局"
            ]
          : [
              "Core Clubs: 12.5°–14° Driver, 5-Wood, 5-Hybrid, 7–9 Irons, PW, SW, Mallet Putter",
              "Shaft: Ultra-light Ladies (L) flex graphite (45–55g) for effortless launch",
              "Soft tapered grips and breathable UV sun sleeves for tropical rounds"
            ],
        guideHref: "gear-and-fit.html"
      };
    }

    return {
      name: zh
        ? "女士 6 支轻量半套配置（最佳入门第一步）"
        : "Ladies 6-Club Starter Half-Set (Best First Setup)",
      summary: zh
        ? "轻便易背、选杆不纠结——精选 6 支球杆足以应付 95% 新手球局，是最聪明的起步方案。"
        : "Light to carry and simple to learn—six well-spaced clubs cover 95% of shots without overwhelming a new lady golfer.",
      specs: zh
        ? [
            "核心球杆：13° 一号木或 5 号木、5 号混合杆、7 号铁、9 号铁/PW、沙坑杆、推杆",
            "杆身：女士（L）柔顺碳素杆身（提供娇小 / 标准 / 加长身高选择）",
            "刚开始去练习场可先专注练习 7 号铁与混合杆建立手感"
          ]
        : [
            "Core Clubs: 13° Driver or 5-Wood, 5-Hybrid, 7-Iron, 9-Iron/PW, Sand Wedge, Putter",
            "Shaft: Ladies (L) flex graphite (Petite / Standard / Tall height options)",
            "Start at the driving range with just a 7-iron and hybrid before expanding"
          ],
      guideHref: "gear-and-fit.html"
    };
  }

  function render() {
    const lang = getLang();
    const zh = lang === "zh";
    const rec = pickRecommendation(lang);

    const fitNote =
      state.player === "junior"
        ? zh
          ? "按儿童身高匹配，确保挥杆平衡安全。"
          : "Sized to junior height for balanced, injury-free swing tempo."
        : state.height === "petite"
        ? zh
          ? "建议选择娇小版（-1\" 至 -2\"）杆身长度与偏细握把。"
          : "Recommended with Petite (-1\" to -2\") shaft length and slim grip."
        : state.height === "tall"
        ? zh
          ? "建议选择标准或加长（+0.5\"）杆身长度。"
          : "Recommended with Standard/Tall (+0.5\") shaft length."
        : zh
        ? "建议选择标准长度碳素杆身。"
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
        zh
          ? `您好 MyFirstGolf 团队，\n\n我在 myfirstgolf.com 使用了选配助手（${state.player}, ${state.height}, ${state.goal}），想咨询关于「${rec.name}」的入门建议。\n\n谢谢！`
          : `Hi MyFirstGolf team,\n\nI used the Starter Kit Guide on myfirstgolf.com (${state.player}, ${state.height}, ${state.goal}) and would love guidance on: ${rec.name}.\n\nThanks!`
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
        trackEvent("mfg_kit_finder_select", { ...state });
        render();
      });
    });
  });

  window.addEventListener("mfg:langchange", render);
  render();
}
