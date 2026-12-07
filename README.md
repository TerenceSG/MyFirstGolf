# myfirstgolf.com

A zero-build static educational website built for **adult beginners**, **lady golfers**, and **junior golfers & parents** across **Singapore and Malaysia**, plus a regional public & beginner-friendly golf course directory covering **Singapore, Johor Bahru, Kuala Lumpur, and Batam**.

## Site Structure (Phase 1 Launch · Bilingual EN / 中文)

- Instant **English / Simplified Chinese (`EN` / `中文`)** language toggle persisted across all 7 pages via `localStorage` (`js/data/i18n.js` + `js/components/navigation.js`)
- Instant **Meters / Yards (`m` / `yds`)** toggle across club distances

- `index.html` — Home, audience pathways, interactive Starter Setup Finder, and beginner roadmap
- `start-here.html` — First driving range day guide (SG/MY), interactive range checklist (`localStorage` + printable), and 4-week practice plan
- `gear-and-fit.html` — Lady & adult fitting guide, height/grip chart, and Club & Distance Explorer (live Meters ↔ Yards toggle)
- `juniors-and-parents.html` — Junior height-based club sizing calculator, parent safety checklist, and growth upgrade roadmap
- `courses.html` — Beginner-friendly & public golf courses/ranges across **Singapore**, **Johor Bahru (JB)**, **Kuala Lumpur (KL)**, and **Batam (Indonesia)**
- `fundamentals.html` — Grip, ball position, chip/pitch/full swing SVG diagrams, and tropical 5-minute warm-up
- `etiquette-rules.html` — Course confidence, Proficiency Certificate (PC) overview, tee-box guide, and searchable Golf Glossary
- `IMPLEMENTATION_PLAN.md` — Saved architecture & roadmap (including planned Phase 2 product catalog for Lady Golfer, Junior Golfer, and Accessories)

## Contact & Configuration

- All user inquiries and advice links direct to **`myfirstgolf@outlook.com`** (centralized in `js/data/golf-data.js` under `SITE_CONFIG.email`).

## Deploying to GitHub Pages (`TerenceSG`) & `myfirstgolf.com`

1. Create a public GitHub repository under `https://github.com/TerenceSG` (for example, `myfirstgolf`).
2. Upload or push all files in this folder to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial launch of myfirstgolf.com"
   git branch -M main
   git remote add origin https://github.com/TerenceSG/myfirstgolf.git
   git push -u origin main
   ```
3. In the repository on GitHub, open **Settings → Pages**:
   - **Source**: Deploy from a branch → `main` / `/ (root)`.
   - **Custom domain**: Enter `myfirstgolf.com` (the included `CNAME` file already declares `myfirstgolf.com`).
   - Enable **Enforce HTTPS** once DNS verification completes.
4. At your domain registrar for `myfirstgolf.com`, configure DNS:
   - **A records** for apex (`@`) pointing to GitHub Pages IPs:
     - `185.199.108.153`
     - `185.199.109.153`
     - `185.199.110.153`
     - `185.199.111.153`
   - **CNAME record** for `www` pointing to `terencesg.github.io`.
