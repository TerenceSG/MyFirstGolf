# Implementation Plan: myfirstgolf.com

## Goal Description

Build **myfirstgolf.com** — an educational, beginner-friendly golf resource tailored for **Singapore and Malaysia**, serving three core segments:
1. **Adult beginner golfers** taking their first steps at driving ranges, indoor simulators, and public courses.
2. **Women golfers new to the sport** seeking welcoming guidance on lightweight clubs, fitting, attire, and confidence.
3. **Junior golfers and parents** sizing safe, height-matched starter clubs and learning range safety.

Hosted via **GitHub Pages (`TerenceSG`)** under custom domain `https://myfirstgolf.com` using a **zero-build static architecture (HTML5 + modular CSS + Vanilla ES Modules)**.

```mermaid
flowchart TD
    Home["index.html<br/>Audience Pathways + Setup Finder + Roadmap"] --> Start["start-here.html<br/>SG/MY First Range Day & 4-Week Plan"]
    Home --> Gear["gear-and-fit.html<br/>Lady & Adult Fitting + Club Explorer"]
    Home --> Juniors["juniors-and-parents.html<br/>Junior Height Sizing & Safety Guide"]
    Home --> Courses["courses.html<br/>Public Courses: SG · JB · KL · Batam"]
    Home --> Swing["fundamentals.html<br/>Grip, Ball Position & Warm-Up"]
    Home --> Rules["etiquette-rules.html<br/>Course Confidence, PC Basics & Glossary"]
    Home -. "Email Queries" .-> Contact["myfirstgolf@outlook.com"]
    Phase2["Phase 2 (Future): products.html<br/>Lady Golfer · Junior Golfer · Accessories"] -. "When SKUs Ready" .-> Home
```

---

## Phased Rollout Decisions

### Phase 1 — Educational Launch & Regional Directory (Current Live Scope)
- **Bilingual English / Simplified Chinese (`EN` / `中文`)**: Header pill switcher persists language choice (`localStorage` + `?lang=en|zh` support) across all 7 pages, translating static UI copy, Setup Finder, Club Explorer, Junior Height Sizer, 16 SG/JB/KL/Batam courses, Range Checklist, 4-Week Plan, and 30-term Golf Glossary.
- **No product catalog or shopping bag yet**: Product pages and bag/cart UI are intentionally deferred until product SKUs, specs, and pricing are finalized.
- **Email-only contact**: All inquiries, kit advice requests, and footer/header links route cleanly to **`myfirstgolf@outlook.com`** (WhatsApp contact removed).
- **7 Core Pages**:
  - `index.html`: Audience pathways, interactive **Starter Setup Finder** (educational club-fit recommendation + email inquiry), SG/JB/KL/Batam preview, beginner FAQ.
  - `start-here.html`: Singapore & Malaysia driving range guide, persistent/printable **First Range Session Checklist**, and tabbed **4-Week Practice Plan**.
  - `gear-and-fit.html`: Lady & adult shaft/loft guide, Petite/Standard/Tall height table, and **Club & Distance Explorer** with live `m` / `yds` toggle.
  - `juniors-and-parents.html`: Interactive **Junior Height Club Sizing Calculator** (100–175 cm), safety rules, why never to cut down adult clubs, and growth milestones.
  - `courses.html`: Filterable directory of 16 popular public & beginner-accessible courses and driving ranges across **Singapore**, **Johor Bahru (JB)**, **Kuala Lumpur (KL)**, and **Batam (Indonesia)**.
  - `fundamentals.html`: Inline SVG diagrams (Ball Position by Club, Chip vs Pitch vs Full Swing), 5-minute tropical warm-up, and beginner miss fixes.
  - `etiquette-rules.html`: Proficiency Certificate (PC) overview, Forward Tees & Ready Golf etiquette, and searchable 30-term Golf Glossary.

### Phase 2 — Future E-Commerce & Product Catalog (Planned Expansion)
When product catalog details, inventory, and pricing are ready, restore/add:
- **`products.html`** + **`js/pages/products.js`** segmented into:
  1. **Lady Golfer** (starter half-sets, complete sets, forgiving single clubs)
  2. **Junior Golfer** (height-matched Explorer, Riser, Academy kits)
  3. **Accessories** (humid-weather all-weather gloves, soft-feel beginner balls, UV arm sleeves & visors, range pouches)
- **Interactive Starter Inquiry Bag / Checkout** and repeat-customer replenishment loops (glove rotation, ball packs, junior size-up upgrades).

---

## Architecture & File Map

- **Foundation & GitHub Pages (`TerenceSG`)**: `CNAME` (`myfirstgolf.com`), `robots.txt`, `sitemap.xml`, `site.webmanifest`, `.gitignore`, `README.md`
- **Design System**: `css/tokens.css`, `css/base.css`, `css/components.css` (*Warm Editorial Clubhouse* palette: `#1E4D3B`, `#FAF8F3`, `#C86D51`, `#C49A45`)
- **Data & Utilities**:
  - `js/data/golf-data.js`: Single source of truth for `SITE_CONFIG` (`email: "myfirstgolf@outlook.com"`), `CLUBS`, `COURSES`, `JUNIOR_SIZING`, `PRACTICE_WEEKS`, and `GLOSSARY`.
  - `js/utils/storage.js`: `localStorage` persistence for `m` / `yds` unit preference and range checklist state, plus `buildMailtoUrl()`.
  - `js/components/navigation.js`: Mobile drawer toggle, unit switcher sync, and lead form status feedback.
- **Page Modules**: `js/pages/kit-finder.js`, `js/pages/gear-explorer.js`, `js/pages/junior-sizer.js`, `js/pages/courses.js`, `js/pages/start-checklist.js`, `js/pages/glossary.js`
- **Visual Assets**: `assets/favicon.svg`, `assets/images/hero-range.jpg`, `assets/images/ladies-kit.svg`, `assets/images/junior-putting.svg`, `assets/images/courses-map.svg`

---

## Verification Plan

1. **Static Audit (PowerShell)**:
   - Confirm all 7 HTML files include `<title>`, `<meta name="description">`, canonical `https://myfirstgolf.com/...` URLs, and 100% valid local `href`/`src` paths.
   - Confirm zero leftover references to `products.html`, `whatsapp`, `wa.me`, or `hello@myfirstgolf.com`.
2. **Browser End-to-End Verification**:
   - Inspect all 7 pages on desktop (`1280×800`) and mobile (`390×844`) with zero console errors, zero 404s, zero horizontal overflow, and verified interactive widgets (Setup Finder, Club Explorer `m`/`yds` toggle, Junior Sizer, Courses region/search filters, Start Here checklist & tabs, Glossary search, and `mailto:myfirstgolf@outlook.com` links).
