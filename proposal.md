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

## 1. 🌐 Languages — Add Hebrew (HE)

**Current:** RU (default), UK, EN, ES
**Add:** **HE (Hebrew / עברית)**

- [ ] Add `"he"` to `src/i18n/ui.ts` and `astro.config.mjs`
- [ ] Create `src/content/pages/he/` with all translated pages
- [ ] Configure **RTL** (right-to-left) layout for Hebrew
- [ ] Add language switcher in UI
- [ ] Hebrew-specific fonts (Assistant, Noto Sans Hebrew)
- [ ] Native content — NOT translation from other languages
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

- [ ] **Download ALL 409 images** from Wayback Machine
- [ ] Save originals to `public/images/original/` — **NEVER delete**
- [ ] Create optimized copies (WebP, srcset, AVIF) in `public/images/`
- [ ] Minimum **1 image per page**
- [ ] Alt-texts on all images
- [ ] Preserve original filenames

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
- [ ] Analyze ALL blocks from old site (200+ pages from `archive/cdx-index.txt`)
- [ ] Transfer everything — **do not lose anything**
- [ ] Improve and supplement content
- [ ] Never remove existing content — only add and improve
- [ ] All 5 languages must be complete

---

## 3.5 🎨 Visual Content — Images, Lists, Infographics, Genetics

Every page MUST include rich visual content. No plain text pages.

### Requirements:

**Images (картинки):**
- [ ] **Hero image** (800×533px minimum) — thematic photo matching the page topic
- [ ] **Content images** — 2-5 per page showing products, equipment, or processes
- [ ] **Original archive photos** — restored from Wayback Machine (409 total)
- [ ] **Consistent style** — all images either product shots or infographics

**Lists (списки):**
- [ ] **Bullet lists** for product features, pros/cons, step-by-step
- [ ] **Numbered lists** for instructions, growth stages, usage guides
- [ ] **Table-style comparison lists** (see below)
- [ ] **Checklist items** with `<input type="checkbox">` for interactive guides

**Infographics (инфографики):**
- [ ] **Growth cycle infographic** — seed → sprout → veg → flower → harvest timeline
- [ ] **Nutrient schedule** — visual feeding chart (N-P-K ratios, pH ranges)
- [ ] **Light setup comparison** — HPS vs LED vs CFL in infographic format
- [ ] **Equipment sizing guide** — tent size vs light wattage vs plant count

**Diagrams (схемы):**
- [ ] **Setup diagrams** — grow tent layout, ventilation flow, hydroponic system
- [ ] **Electrical diagrams** — ballast wiring, timer setup, exhaust configuration
- [ ] **Water flow diagrams** — drip system, autopot, hydroponic circulation
- [ ] **Morphology diagrams** — plant anatomy (node, internode, calyx, trichome)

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
