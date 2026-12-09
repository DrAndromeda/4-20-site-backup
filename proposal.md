# 4-20.in.th — Complete Redesign & Expansion

> **Repository:** https://github.com/DrAndromeda/4-20-site-backup
> **Live site:** https://4-20.in.th
> **GitHub Pages:** https://drandromeda.github.io/4-20-site-backup/
> **Original Web Archive:** https://web.archive.org/web/20211204074843/https://4-20.com.ua/
> **Local workspace:** `~/.openclaw/workspace/4-20.in.th/`
> **Backup:** `~/Downloads/4-20-site-backup_20260907_1733.zip`

---

## 🎯 Mission

Create a professional, factual, science-based informational portal about cannabis.

- **Factual, scientific, responsible** — no propaganda
- **5 languages** (RU, UK, EN, ES, HE) — unique content per language, not translation
- **Premium AI/GEO-ready** — Direct Answer + FAQ + JSON-LD on every page
- **Editorial design** — niche, readable, with visualizations
- **Legally protected** — 18+ disclaimer, medical warnings

---

## 📌 Critical Rules for Claude

1. **All medical claims must have disclaimer:** "This information is for educational purposes only. Consult a healthcare professional."
2. **Facts only** — link to PubMed/studies. Never invent facts, studies, statistics, PMIDs or laws.
3. **Each language = unique content.** NOT machine translation. NOT copy-paste from EN.
4. **No duplicate content** across pages. Each page has unique intent.
5. **Brand color:** `#4bd12e` (green)
6. **Content-first:** text leads, design supports.
7. **Static-first:** no CMS, no database.

---

## A. 📊 Status Report — What Is Finished, What Was Skipped, What We Need

### A.0 Product owner: read this first

This proposal is a single high-level brief. It was enough to start, but not to finish: it asks for 200+ pages in 5 languages, a full visual
system, charts with real data, SEO and legal compliance and a shop migration at once, and some requirements contradict each other
(for example product/price comparison tables versus the "no brands, no prices" decision). This is a very large body of work and it cannot
be delivered from a one-shot brief. Please provide a more detailed and well-informed PRD containing:

- the final list of topics per language, in priority order, with the target audience for each;
- which languages are required at launch and which may follow;
- approved data sources for every chart, table and medical statement;
- approved visual assets (photos, illustrations) or a style and licence policy for new ones;
- acceptance criteria per page type (words, images, FAQ, sources, structured data);
- legal and medical review ownership (who signs off, per country);
- measurable targets (performance scores, indexed pages, traffic) and who measures them;
- the deployment target and domain setup.

Until then the team delivers in reviewed batches (section B) and does not guess missing requirements.

**Already confirmed by the owner**

| # | Decision | Answer |
|---|---|---|
| D1 | Shop pages (212 commercial pages) | Rewritten as neutral guides, no brands, no prices |
| D2 | Live domain | `4-20.in.th` |
| D3 | Archive photo rights | The photos are the owner's |
| D4 | Unused archive photos | Not published; kept locally in `archive/images-original/` (git-ignored) |


_State at the end of this work session: **60 pages per language × 5 languages = 300 content files, 306 built pages, 0 broken links, validator 0 problems.** Nothing here is measured by an external tool yet (see Lighthouse below)._

### A.1 Finished

| Area | Result |
|---|---|
| Hebrew (HE) | Locale, RTL layout (`rtl.css`, `dir="rtl"`), Noto Sans Hebrew, language switcher, hreflang/sitemap, 60 Hebrew pages. Numeric ranges fixed for RTL |
| Images | 412 archive originals downloaded; 6 informational photos published as AVIF/WebP/original with dimensions and per-language alt text on 41 topics × 5 languages; also used as `og:image` and in Article JSON-LD |
| Content | 22 → 60 pages per language. New: hydroponics, outdoor, indoor equipment, hashish, pain, health effects, THC vs CBD, CBN, CBG, pinene, caryophyllene, linalool, humulene, harvest & curing, endocannabinoid system, THCA, approved medicines, cannabis use disorder, pregnancy & adolescence, edibles safety, driving, synthetic cannabinoids, drug interactions, mental health, training, light cycles, humidity/VPD, water quality, organic soil + 9 neutral equipment guides |
| Visuals | `PlantAnatomy` SVG (original), `StageTimeline` (growth cycle) on the lifecycle page, `PageImage` component |
| Shop → guides | 212 commercial pages were **not** migrated (owner decision); their categories became 9 brand-free, price-free guides (`archive/migration-map.md`) |
| Domain | Unified to `4-20.in.th` (robots, footer, JSON-LD, picker, legal/sources pages); Wayback links keep the original domain on purpose |
| Quality | Fact-check of the high-risk medical claims (Cochrane, JAMA, CDC/NIDA, National Academies); unsupported claims removed (CBN history, adolescent risk multiplier); scan for brands/prices/shop wording: clean |

### A.2 Open decisions — skipped or not finished, why, and what the product owner must provide

| ID | Item | Why it is not done | Needed from the product owner |
|---|---|---|---|
| O1 | **Lighthouse / Core Web Vitals** (proposal §6) | The run was blocked by the tool-permission layer, and I did not bypass it. Numbers are therefore unmeasured | Run `npm run preview`, then `npx lighthouse http://localhost:4399/en/cannabinoids/thc/ --view` (or allow the command for the assistant) and share the report |
| O2 | **Native Hebrew review** | All 60 HE pages are written by the assistant; no native reader has checked them. A wrong term was already found once (ballast: now "נטל") | A Hebrew-speaking editor; start with `growing/lighting-and-ballasts`, medical pages and numbers |
| O3 | **Charts needing data**: genetics/lineage tree, strain comparison (THC/CBD %, yield, flowering time), nutrient schedule, light comparison, equipment sizing | The proposal forbids invented facts, and I have no approved data set. Each needs real numbers per strain/product | A source or table the owner approves (own grow data, breeder spec sheets with permission, or published papers) |
| O4 | **Product / price comparison tables, "before/after" photos, price comparison** (§3.5) | Contradicts the owner decision (no brands, no prices, no selling). Not feasible without reversing it | Confirm these items are **dropped** from the proposal, or reverse the shop decision |
| O5 | **200+ pages per language** (now 60) | About 140 more topics per language. Every page needs sourced, fact-checked text in 5 languages; I will not publish unverified filler. Topic choice also affects medical/legal risk | The topic list or keyword research (§11: SERP/keyword data, which needs an SEO tool or Search Console access) |
| O6 | **1 image per page / 2-5 content images** | Only 6 archive photos fit informational topics; the other 400 are shop product shots, banners, buttons. Using shop shots would reintroduce brands | New original photos or illustrations (commissioned or owner-made), or approval to use specific archive shots |
| O7 | **Fact-check of figures stated from memory** in the last batches | Verified: first batches and the equipment guides (arithmetic and standard calibration values). Only spot-checked: later medical/growing batches | A reviewer or a pass with agreed sources (PubMed/EUDA/NIDA) for each medical page |
| O8 | **18+ age gate, cookie consent, remaining §4/§7 checkboxes** | Several items exist in code (disclaimer, cookie banner, JSON-LD, sitemap, hreflang) but the checklist was never audited item-by-item, so boxes are left unticked rather than over-claimed | A short acceptance review against §4 and §7 |
| O9 | **Root `/favicon.ico`** | The archive has two files with the same name (`/favicon.ico` and `assets/images/favicon.ico`); only one is stored | Pick which favicon is the real one; the site uses `favicon.svg` today |
| O10 | **GitHub Pages sub-path build** | Not touched in this session; script `rebase-for-subpath.mjs` only had its domain comment updated | Say whether GitHub Pages is still a deployment target |

### A.3 Housekeeping decisions

- Unused archive photos are **not** in `public/` and **not** committed: they would have shipped ~87 MB to every visitor-facing deploy for nothing. They stay local in `archive/images-original/` and are reproducible with the download script.
- Duplicated formats are intentional only for the 6 used images (original + WebP + AVIF + 480w); a test of the built site confirms every file in `public/images/` is referenced and no reference is broken.

---

## B. 🧭 Next Sprint Backlog — Large-Scope Work (hand-off)

_This work is large and was **not** started in this iteration. Each item lists the input it needs and a done-condition, so the next developer can start without questions. Sizes are in pages or batches, taken from the work already done (one batch = 8 topics × 5 languages = 40 pages)._

| ID | Task | Scope | Input required first | Done when |
|---|---|---|---|---|
| S1 | Write pages toward 200+ per language (now 60) | ~140 topics × 5 languages ≈ 700 pages ≈ 17 batches | Topic list from the product owner (O5). Work in batches of 8 topics and review each batch before the next | `find src/content/pages/en -name '*.mdx' \| wc -l` ≥ 200 and `npm run verify` is clean |
| S2 | Language rollout order | every extra language multiplies the work | Owner decides: ship ru + en first, then uk, es, he in later batches, or all 5 at once | each topic exists in the agreed languages |
| S3 | Fact-check pass over all `medical: true` pages | every number and claim on each medical page | Reviewer or approved sources (O7) | every number on a medical page has a source in its `sources:` list |
| S4 | Keyword and SERP research (§11) | topic-by-topic search analysis | Search Console export or SEO-tool access (O5) | ranked topic list in `archive/keywords.md` |
| S5 | Charts: strain lineage, strain comparison, nutrient schedule, light comparison, equipment sizing | one component per chart plus data in 5 languages | Approved data (O3) | chart renders on the target page, data source cited |
| S6 | Images for pages without one | asset production plus alt text in 5 languages | New photos/illustrations or approved archive shots (O6) | every page has a hero image; add via `src/data/page-images.ts`, then `node scripts/optimize-images.mjs` |
| S7 | Visual QA in 5 languages | all page types, LTR and RTL, desktop and mobile | none | Lighthouse scores and link check recorded (O1) |
| S8 | Audit §4 SEO and §7 legal checkboxes against the code | read the code for each checklist item | none | boxes ticked only where the code really does it |
| S9 | Native Hebrew review | human review | Hebrew editor (O2) | edits merged; ballast term "נטל" confirmed |

**Working rules for the next sprint:** one batch at a time; give writers a short topic brief rather than open-ended research; verify with `python3 scripts/validate-content.py` and `npm run verify`; keep reports as summary tables.

---

## 1. 🌐 Languages — Add Hebrew (HE)

**Current:** RU (default), UK, EN, ES
**Add:** **HE (Hebrew / עברית)**

- [x] Add `"he"` to `src/i18n/ui.ts` and `astro.config.mjs`
- [x] Create `src/content/pages/he/` — 22 pages (same set as RU/UK/EN/ES); needs native-speaker review
- [x] Configure **RTL** (right-to-left) layout for Hebrew (`dir` in Base layout, `src/styles/rtl.css`)
- [x] Add language switcher in UI
- [x] Hebrew-specific fonts (Noto Sans Hebrew Variable)
- [x] Native content — NOT translation from other languages (written independently; review pending)
- [ ] Cultural adaptation for Israeli audience

---

## 2. 🖼️ Original Images — Full Archive Restoration

**409 original images** from Wayback Machine (`archive/cdx-index.txt`):

| Type | Count |
|------|-------|
| JPEG (products, banners, equipment) | 233 |
| PNG (icons, diagrams, illustrations) | 163 |
| GIF (animations, buttons) | 12 |
| ICO (favicon) | 1 |

- [x] **Download ALL images** from Wayback Machine (412 files saved from 413 index entries; `scripts/download-archive-images.py`)
- [x] Keep the full set of archive originals in `archive/images-original/` (git-ignored reservoir, 412 files, ~65 MB, **never deployed**; re-create with `python3 scripts/download-archive-images.py`). `public/` holds only the images that pages actually use
- [x] Create optimized copies (WebP, AVIF, 480w srcset variant) **only for used images** in `public/images/` (`scripts/optimize-images.mjs` reads the `file:` entries of `src/data/page-images.ts`). 6 images → 30 files, 3.2 MB. Each used image exists as original + WebP + AVIF (+480w) on purpose: `<picture>` serves AVIF, then WebP, then the original as fallback and as `og:image`
- [ ] Minimum **1 image per page**
- [ ] Alt-texts on all images
- [x] Preserve original filenames

---

## 3. 📝 Content — 200+ Pages

### Content Requirements Per Page

| Content Type | Min Words | Examples |
|---|---|---|
| Pillar | 1500+ | About cannabis, cannabinoids, terpenes, growing |
| Spoke | 800+ | THC, CBD, myrcene, specific strains |
| Blog articles | 1000+ | News, research reviews |
| FAQ | 300+ | Per page |
| Direct Answer | 50-80 words | In hero section |

### Each Page Must Have:
- [ ] **Featured Snippet** (JSON-LD: Article, FAQPage, HowTo)
- [ ] **Micro-markup for AI/LLM** — structured data optimized for neural networks
- [ ] **Minimum 1500 words** of unique text
- [ ] **Numbered & unnumbered lists**
- [ ] **Tables** where appropriate (comparisons, specifications, dosages)
- [ ] **FAQ section** with JSON-LD markup
- [ ] **Images** (original from archive + optimized)
- [ ] **Internal links** to related pages
- [ ] **h1-h2-h3** hierarchy
- [ ] **Semantic HTML5** (`<article>`, `<section>`, `<nav>`, `<aside>`)

### Prohibited Language
❌ "Revolutionary", "breakthrough", "miracle", "bespoke", "holistic", "transformative"
❌ Unverified medical claims, clickbait, promotion of use
❌ Inventing facts, studies, statistics

### Content Migration
- [x] Analyze ALL blocks from old site (200+ pages from `archive/cdx-index.txt`) — see `archive/migration-map.md`; 212 commercial shop pages await an owner decision (conflicts with no-promotion rule)
- [ ] Transfer everything — **do not lose anything**
- [ ] Improve and supplement content
- [ ] Never remove existing content — only add and improve
- [ ] All 5 languages must be complete

---

## 3.5 🎨 Visual Content — Images, Lists, Infographics, Genetics

Every page MUST include rich visual content. No plain text pages.

### Requirements:

**Images (картинки):**
- [~] **Hero image** — `PageImage` (AVIF/WebP/original, dimensions, per-language alt) on 41 topics × 5 languages; mapping in `src/data/page-images.ts`. Photo rights confirmed by the owner ("they are mine"). Pages without a suitable archive photo still have none
- [ ] **Content images** — 2-5 per page showing products, equipment, or processes
- [~] **Original archive photos** — all 412 restored locally; only the 6 that fit informational topics are published (the rest are shop product shots, banners and icons — see section A below)
- [ ] **Consistent style** — all images either product shots or infographics

**Lists (списки):**
- [ ] **Bullet lists** for product features, pros/cons, step-by-step
- [ ] **Numbered lists** for instructions, growth stages, usage guides
- [ ] **Table-style comparison lists** (see below)
- [ ] **Checklist items** with `<input type="checkbox">` for interactive guides

**Infographics (инфографики):**
- [x] **Growth cycle infographic** — seed → sprout → veg → flower → harvest timeline (`StageTimeline` on growing/lifecycle, 5 languages)
- [ ] **Nutrient schedule** — visual feeding chart (N-P-K ratios, pH ranges)
- [ ] **Light setup comparison** — HPS vs LED vs CFL in infographic format
- [ ] **Equipment sizing guide** — tent size vs light wattage vs plant count

**Diagrams (схемы):**
- [ ] **Setup diagrams** — grow tent layout, ventilation flow, hydroponic system
- [ ] **Electrical diagrams** — ballast wiring, timer setup, exhaust configuration
- [ ] **Water flow diagrams** — drip system, autopot, hydroponic circulation
- [x] **Morphology diagrams** — plant anatomy (node, internode, calyx, trichome): `PlantAnatomy` SVG on the about page, 5 languages

**Comparison charts (сравнение):**
- [ ] **Product comparison tables** — side-by-side specs, prices, ratings
- [ ] **Strain comparison** — THC/CBD%, yield, flowering time, height
- [ ] **Before/after visuals** — growth results with/without specific products
- [ ] **Price comparison** — original vs competitor pricing in table format

**Genetics diagrams (схемы генетики):**
- [ ] **Strain lineage tree** — parent strains → hybrid → offspring
- [ ] **Autoflowering × Feminized diagram** — visual cross-breeding chart
- [ ] **Genotype/phenotype comparison** — visual dominant vs recessive traits
- [ ] **CBD vs THC chemotype chart** — cannabinoid profile visualization
- [ ] **Sativa/Indica/Ruderalis spectrum** — visual ancestry mapping

### Implementation
- All visuals in **responsive SVG/HTML** where possible (diagrams, charts)
- Infographics as **high-res images** (1200px wide, properly compressed)
- Genetics diagrams as **interactive SVGs** or clear static charts
- Comparison tables as **HTML tables** with responsive design
- Every visual MUST have `alt` text and schema markup where applicable
- Optimize for **mobile** — stack/scroll, not side-by-side on small screens


## 4. 🔍 SEO & Technical Optimization

- [ ] **Title** (≤70 chars) per page per language
- [ ] **Description** (50-165 chars) per page per language
- [ ] **h1** per page per language
- [ ] **JSON-LD** — Article, FAQPage, HowTo, MedicalWebPage, BreadcrumbList
- [ ] **Open Graph** (og:title, og:description, og:image)
- [ ] **Twitter Cards**
- [ ] **Sitemap** with all 5 languages (via @astrojs/sitemap)
- [ ] **hreflang** for all 5 languages (x-default, ru, uk, en, es, he)
- [ ] **Canonical URLs**
- [ ] **Schema.org** markup
- [ ] **Internal linking** strategy
- [ ] **Alt-texts** on all images
- [ ] **Semantic HTML5** structure
- [ ] **`llms.txt`** + **`llms-full.txt`** — AI-readable content index
- [ ] **`robots.txt`** — allow GPTBot, ClaudeBot, Google-Extended, CCBot

---

## 5. 🎨 Design — Premium Editorial

### Color Scheme
```css
--brand-green:    #4bd12e;
--green-dark:     #2d8a1e;
--green-light:    #7fde63;
--bg:             #ffffff;
--bg-alt:         #f5faf5;
--text:           #1a1a2e;
--text-secondary: #555;
--border:         #e0e0e0;
```

### Typography
- Headings: Inter / Manrope (modern grotesque)
- Body: readable, 16px+, 1.6 interline

### Required Components
| Component | Purpose |
|---|---|
| `HeroInfo` | Hero with large title + Direct Answer |
| `FAQBlock` | Accordion with JSON-LD FAQPage |
| `CannabinoidTable` | Cannabinoid comparison (effects, structure) |
| `TerpeneGrid` | Terpene grid with icons |
| `GrowCalendar` | Monthly growing calendar |
| `ChemicalDiagram` | Chemical structure diagram |
| `ComparisonTable` | Indica/Sativa/Hybrid comparison |
| `DisclosureBanner` | Medical disclaimer |
| `SourceCitation` | Research references block |
| `RelatedArticles` | Related content with internal links |

### Responsive Breakpoints
320 / 375 / 390 / 430 / 768 / 1024 / 1440 / 1920px
- No horizontal scroll
- Font ≥ 16px
- Touch targets ≥ 44×44px
- Burger menu on mobile
- Tables → cards on mobile, columns on desktop

---

## 6. ⚡ Performance Targets

- **Lighthouse:** Performance ≥ 90, SEO 100, A11y ≥ 95
- **Core Web Vitals:** LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1
- AVIF/WebP + lazy loading
- CSS/JS minification
- Critical CSS inline

---

## 7. ⚖️ Legal Requirements

- [ ] 18+ age gate / disclosure
- [ ] Medical disclaimers on all health-related pages
- [ ] "Legal Information" page (jurisdictions, disclaimers)
- [ ] Cookies / GDPR consent (if EEA traffic)

**Disclaimer text (all languages):**
> ⚠️ This information is for educational and informational purposes only. It does not constitute medical advice. Consult a qualified healthcare professional before making any decisions about cannabis use.

---

## 8. 🏗️ Tech Stack

| Component | Tech |
|---|---|
| Framework | Astro 5.x |
| Content | MDX |
| i18n | Built-in Astro i18n (RU/UK/EN/ES/HE) |
| SEO | @astrojs/sitemap + JSON-LD |
| Images | WebP + srcset + AVIF |
| Fonts | Inter, Manrope, Noto Sans Hebrew |
| Deployment | GitHub Pages / Cloudflare Pages |

### Build Requirements
- [ ] `astro build` — zero errors
- [ ] `node scripts/check-links.mjs` — no broken links
- [ ] All changes via PR to `main`

---

## 9. 📋 Already Done (Do Not Break)

| Date | Work |
|---|---|
| Sep 2026 | New layout applied (32 HTML pages from `optimized-4-20-site/`) |
| Sep 2026 | 4 missing auto-flowering strain pages added |
| Sep 2026 | Mobile menu fixed (hamburger + dropdowns on touch) |
| Sep 2026 | Script.js added to all pages |
| Sep 2026 | **133 original images restored** from Web Archive |
| Sep 2026 | **48 missing photos** replaced from archive |
| Sep 2026 | Images distributed between paragraphs on all pages |
| Sep 2026 | sitemap.xml (38 URLs), robots.txt, .nojekyll |
| Sep 2026 | Original intro banner + header search restored |
| Sep 2026 | All 36 pages HTML-validated ✅ |
| Sep 2026 | GitHub Pages prototype: 200 OK |
| Sep 2026 | RU/UK/EN/ES routing structure |
| Sep 2026 | hreflang in header |
| Sep 2026 | Astro project with MDX, sitemap |
| Sep 2026 | Content guide (CONTENT-GUIDE.md) |
| Sep 2026 | Content plan 20 pages per language (CONTENT-PLAN.md) |
| Sep 2026 | Brand design system (colors, typography, components) |
| Dec 2026 | Archive index (cdx-index.txt) with 743 entries |
| Dec 2026 | Comprehensive ТЗ in Issue #3 |
| Dec 2026 | Hebrew (HE): i18n, RTL stylesheet, Noto Sans Hebrew, switcher, 22 pages |
| Dec 2026 | Archive images downloaded (`archive/images-original`, git-ignored); WebP/AVIF/original published only for the 6 used images |
| Dec 2026 | Batch 5, 8 topics × 5 languages (training & pruning, light cycles, humidity/temperature/VPD, water quality, organic soil, synthetic cannabinoids, drug interactions, mental health): 300 content files |
| Dec 2026 | 8 more topics × 5 languages (endocannabinoid system, THCA/decarboxylation, approved medicines, CUD, pregnancy & adolescence, edibles harm-reduction, driving & impairment, humulene): 260 content files, 266 pages built |
| Dec 2026 | Domain unified to 4-20.in.th (robots, footer, JSON-LD, picker); shop categories rewritten as 9 neutral brand-free guides × 5 languages (site: 220 content files, 226 pages built) |
| Dec 2026 | 6 more topics × 5 languages (CBN, CBG, pinene, caryophyllene, linalool, harvest-and-curing): site now 175 content files; CBN sleep/NCCIH claims corrected after fact-check |
| Dec 2026 | `PlantAnatomy` SVG; fact-check of pain/health figures against Cochrane/CDC/JAMA sources (wording corrected in 5 languages) |
| Dec 2026 | `PageImage` + `StageTimeline` components, RTL numeric-range fix (LRM) in Hebrew content |
| Dec 2026 | Archive pages classified (`archive/migration-map.md`): 24 informational, 212 commercial, 8 utility; 7 new educational topics × 5 languages written (35 pages) |

---

## 10. 🎯 Priority Order

1. **Download ALL 409 images from Wayback Machine** → `public/images/original/`
2. **Create HE (Hebrew) language** — i18n, RTL, fonts
3. **Restore all 200+ pages** from archive → Astro MDX
4. **Write content** — 1500+ words per pillar, 800+ per spoke
5. **Add images** to every page
6. **SEO optimization** — JSON-LD, featured snippets, meta tags
7. **Design polish** — premium editorial look
8. **Performance optimization** — Core Web Vitals
9. **LLM/AI readiness** — llms.txt, micro-markup
10. **Legal compliance** — disclaimers, age gate, GDPR

---


## 11. 🔍 Keyword Research & SERP Analysis

### Objective
Analyze current search engine results to identify high-potential queries and create dedicated landing pages.

### Tasks
- [ ] **Analyze top SERP competitors** for cannabis-related queries in all 5 languages (RU, UK, EN, ES, HE)
- [ ] **Identify content gaps** — what are competitors ranking for that we don't have?
- [ ] **Find trending/long-tail queries** with search volume potential
- [ ] **Create landing pages** for identified keywords:
  - Each page optimized for a specific query intent
  - Featured Snippet targeting (position 0)
  - FAQ schema for voice search
  - "People also ask" optimization
- [ ] **Analyze search intent** (informational, commercial, transactional) per query
- [ ] **Monitor rankings** and iterate

### Types of Landing Pages to Consider
- "Что такое [термин]" / "What is [term]" — definition pages
- "[Термин] vs [термин]" — comparison pages
- "Как [действие]" / "How to [action]" — guide pages
- "Лучшие [категория]" / "Best [category]" — review/roundup pages
- "[Симптом/условие] и каннабис" — condition-specific pages
- Законодательство по странам — country-specific legal pages
- Гайды для начинающих — beginner guides

### SEO Data Sources
- Google Search Console (if connected)
- Ahrefs / Semrush / SimilarWeb
- Google Trends
- "People also ask" boxes
- Related searches at bottom of SERP
- AnswerThePublic

### Target Metrics
- [ ] 50+ landing pages in wave 1
- [ ] Each page targets 1 primary + 3-5 secondary keywords
- [ ] Featured Snippet targeting on 80%+ of pages
- [ ] Minimum 1000 words per landing page

## 12. 🏛️ Web Archive — Original Site (4-20.com.ua)

The old site was archived on **4-20.com.ua** with snapshots from 2015 to 2024 in the Wayback Machine.

**Key Wayback Machine URLs:**

| Snapshot | Wayback URL |
|---|---|
| **Homepage (2024, latest)** | https://web.archive.org/web/20240526205918/https://4-20.com.ua/ |
| **Homepage (2022, pre-shutdown)** | https://web.archive.org/web/20220314165757/https://4-20.com.ua/ |
| **Homepage (2021, Dec)** | https://web.archive.org/web/20211204074843/https://4-20.com.ua/ |
| **Homepage (2019)** | https://web.archive.org/web/20191015184456/https://4-20.com.ua/ |
| **Homepage (2017, first HTTPS)** | https://web.archive.org/web/20171013202720/https://4-20.com.ua/ |
| **Homepage (2015, earliest)** | https://web.archive.org/web/20151028203155/http://4-20.com.ua/ |

**All archived pages (latest snapshot each):**

| Page | Wayback URL (latest) |
|---|---|
| `/` (Homepage) | https://web.archive.org/web/20240526205918/https://4-20.com.ua/ |
| `/aeroponika.html` | https://web.archive.org/web/20240526222748/https://4-20.com.ua/aeroponika.html |
| `/airdome-dlya-kornej.html` | https://web.archive.org/web/20240526210228/https://4-20.com.ua/airdome-dlya-kornej.html |
| `/aksessuaryi-dlya-osveshcheniya-v-groubokse.html` | https://web.archive.org/web/20240526220218/https://4-20.com.ua/aksessuaryi-dlya-osveshcheniya-v-groubokse.html |
| `/auto-blue-cheese.html` | https://web.archive.org/web/20240526221619/https://4-20.com.ua/auto-blue-cheese.html |
| `/auto-bomb.html` | https://web.archive.org/web/20240526215513/https://4-20.com.ua/auto-bomb.html |
| `/auto-exodus-cheese-cbd.html` | https://web.archive.org/web/20240530095357/https://4-20.com.ua/auto-exodus-cheese-cbd.html |
| `/auto-jack-herer.html` | https://web.archive.org/web/20240530102259/https://4-20.com.ua/auto-jack-herer.html |
| `/avtoczvetushhie-feminizirovannyie-semena.html` | https://web.archive.org/web/20210805182913/https://4-20.com.ua/avtoczvetushhie-feminizirovannyie-semena.html |
| `/bak-dlya-vodyi-autopot-flexitank.html` | https://web.archive.org/web/20240526215116/https://4-20.com.ua/bak-dlya-vodyi-autopot-flexitank.html |
| `/ballast-eti-control-gear.html` | https://web.archive.org/web/20240526201537/https://4-20.com.ua/ballast-eti-control-gear.html |
| `/ballast-eti-control-gear-hps.html` | https://web.archive.org/web/20240526203128/https://4-20.com.ua/ballast-eti-control-gear-hps.html |
| `/ballast-sunmaster-hobby-digital.html` | https://web.archive.org/web/20240526222321/https://4-20.com.ua/ballast-sunmaster-hobby-digital.html |
| `/big-bang-feminised.html` | https://web.archive.org/web/20240526222350/https://4-20.com.ua/big-bang-feminised.html |
| `/bio-root-plus-stimulyator-kornevoj-sistemyi.html` | https://web.archive.org/web/20240526220749/https://4-20.com.ua/bio-root-plus-stimulyator-kornevoj-sistemyi.html |
| `/bioponic-mix-kupit-smes-dlya-udobreniya.html` | https://web.archive.org/web/20240530094739/https://4-20.com.ua/bioponic-mix-kupit-smes-dlya-udobreniya.html |
| `/biostimulyator-diamond-nectar-kupit.html` | https://web.archive.org/web/20240526210305/https://4-20.com.ua/biostimulyator-diamond-nectar-kupit.html |
| `/biostimulyator-mineral-magis-kupit.html` | https://web.archive.org/web/20210729111753/https://4-20.com.ua/biostimulyator-mineral-magis-kupit.html |
| `/blagodarim-za-obrashchenie.html` | https://web.archive.org/web/20240526220821/https://4-20.com.ua/blagodarim-za-obrashchenie.html |
| `/blumat-i-sistema-kapelnogo-poliva.html` | https://web.archive.org/web/20240530092856/https://4-20.com.ua/blumat-i-sistema-kapelnogo-poliva.html |
| `/boks-dlya-prorashhivaniya-serii-dark-propafator.html` | https://web.archive.org/web/20240530103721/https://4-20.com.ua/boks-dlya-prorashhivaniya-serii-dark-propafator.html |
| `/cannashop/` | https://web.archive.org/web/20231206134323/https://4-20.com.ua/cannashop/ |
| `/chto-takoe-anasha.html` | https://web.archive.org/web/20161117150653/https://4-20.com.ua/chto-takoe-anasha.html |
| `/chto-takoe-kannabis.html` | https://web.archive.org/web/20240526210739/https://4-20.com.ua/chto-takoe-kannabis.html |
| `/chto-takoe-tgk.html` | https://web.archive.org/web/20231206132500/https://4-20.com.ua/chto-takoe-tgk.html |
| `/clonex-mist-sprej-dlya-klonirovaniya-rastishek.html` | https://web.archive.org/web/20240530104647/https://4-20.com.ua/clonex-mist-sprej-dlya-klonirovaniya-rastishek.html |
| `/cool-tube-proizvoditelya-prima-klima.html` | https://web.archive.org/web/20210805180730/https://4-20.com.ua/cool-tube-proizvoditelya-prima-klima.html |
| `/cool-tube-silver-star-150mm.html` | https://web.archive.org/web/20240526211348/https://4-20.com.ua/cool-tube-silver-star-150mm.html |
| `/dlya-prorashhivaniya-i-klonirovaniya.html` | https://web.archive.org/web/20240526203507/https://4-20.com.ua/dlya-prorashhivaniya-i-klonirovaniya.html |
| `/eco-star-cfl-bloom-red-spectrum-2700-k.html` | https://web.archive.org/web/20240526210153/https://4-20.com.ua/eco-star-cfl-bloom-red-spectrum-2700-k.html |
| `/elektromagnitnyij-ballast-sunmaster.html` | https://web.archive.org/web/20240530091716/https://4-20.com.ua/elektromagnitnyij-ballast-sunmaster.html |
| `/elektronnyij-ballast-lucilu.html` | https://web.archive.org/web/20240526221647/https://4-20.com.ua/elektronnyij-ballast-lucilu.html |
| `/emkosti-i-gorshki-dlya-vyirashhivaniya-marixuanyi.html` | https://web.archive.org/web/20240526204534/https://4-20.com.ua/emkosti-i-gorshki-dlya-vyirashhivaniya-marixuanyi.html |
| `/energetik-plagron-vita-race.html` | https://web.archive.org/web/20240526205018/https://4-20.com.ua/energetik-plagron-vita-race.html |
| `/energosberegayushhaya-lampa-mammoth-tcl-yellow.html` | https://web.archive.org/web/20240526215054/https://4-20.com.ua/energosberegayushhaya-lampa-mammoth-tcl-yellow.html |
| `/energosberegayushhaya-lampa-secret-jardin-tcl-t-neon-6500-k-55-w.html` | https://web.archive.org/web/20240530090436/https://4-20.com.ua/energosberegayushhaya-lampa-secret-jardin-tcl-t-neon-6500-k-55-w.html |
| `/feminizirovannyie-semena.html` | https://web.archive.org/web/20240530105226/https://4-20.com.ua/feminizirovannyie-semena.html |
| `/gh-cheese-feminised.html` | https://web.archive.org/web/20240526202441/https://4-20.com.ua/gh-cheese-feminised.html |
| `/gidroponika-marixuanyi.html` | https://web.archive.org/web/20160326080156/https://4-20.com.ua/gidroponika-marixuanyi.html |

**409 original images** (from `archive/cdx-index.txt`): `https://web.archive.org/cdx/search/cdx?url=4-20.com.ua/*&output=text&fl=timestamp,original,statuscode,mimetype&filter=mimetype:image/*`


## 📎 Reference Links

- **Repository:** https://github.com/DrAndromeda/4-20-site-backup
- **GitHub Pages:** https://drandromeda.github.io/4-20-site-backup/
- **Live domain:** https://4-20.in.th
- **Original Web Archive:** https://web.archive.org/web/20211204074843/https://4-20.com.ua/
- **Issue #3 (full ТЗ):** https://github.com/DrAndromeda/4-20-site-backup/issues/3
- **Obsidian:** `~/Documents/Obsidian/kim-business/10 - Проекты/💻 Сайты/4-20 Site.md`
- **Backup:** `~/Downloads/4-20-site-backup_20260907_1733.zip`
- **Local:** `~/.openclaw/workspace/4-20.in.th/`
