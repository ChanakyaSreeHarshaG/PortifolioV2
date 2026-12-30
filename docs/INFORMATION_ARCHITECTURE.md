# Information Architecture — Portfolio V2 (Phase 6)

**Status:** Approved target IA separating **Engineering Projects** and **Entrepreneurial Ventures** completely. Hero V2 (`b67249b`) remains locked at position 1.

---

## 1. Final Homepage Section Order

| # | Section | Purpose | Visual Character (to be built from approved prototypes) |
|---:|---|---|---|
| 1 | **Cinematic Hero V2** *(Locked @ `b67249b`)* | Immediate visual signature: centered black-suit portrait behind single-line tall condensed crimson `CHANAKYA` SVG | Pure `#020202` + restrained `#1b0708` glow |
| 2 | **About Me** | Human story: computer science graduate, Edge AI intern, data engineer, and builder | Editorial obsidian/cream chapter (pending prototype) |
| 3 | **Featured Engineering Projects** | 4 deep showcase stories: **WeatherStream**, **DineDash**, **SQL Data Warehouse with Advanced Analytics**, **SQL Terminal Pro** | Distinct high-impact alternating layouts |
| 4 | **Explore All Projects** | Filterable index of all **10** engineering projects across 4 categories (`Data Engineering`, `Software Development`, `Business Intelligence`, `Artificial Intelligence`) | Clean category tabs + interactive cards |
| 5 | **Entrepreneurial Ventures** | Completely separate chapter for **SOZO — The Art of Creation** (agency/services) and **SOZO Connects** (flagship commercial product in development; renamed Tally Connector — single entry!) | Distinct brand-shifted visual identity (SOZO cream + Connects crimson) |
| 6 | **Technical Ecosystem** | Linked capabilities across Data Engineering, Analytics/BI, Development/APIs, Cloud Fundamentals, ML/Edge AI — mapped directly to real projects | No arbitrary percentage bars |
| 7 | **Professional Journey** | Chronological timeline: B.Tech CSE (`2021–25`), ARI Software Developer Intern (`Apr–Jul 2025`), Independent Building (`2026`) — **zero Business Analyst content** | Oversized years editorial split |
| 8 | **Certifications & Community** | DP-700 (`2026`), PL-300 (`2026`), OCI Gen AI Professional (`2024`), NPTEL Data Analytics (`2024`), IELTS Band 7.0 (`language qualification`), U&I Volunteer Educator | Clean hairline rows with honest labels |
| 9 | **Contact** | Strong closer + direct email, GitHub, LinkedIn, SOZO, Résumé PDF (zero fake contact form, zero phone number exposure) | Bold typographic closer |

---

## 2. Primary Navigation Bar (Single Line)

```text
CSH.   |   About   Projects   Ventures   Experience   Contact   Résumé ↗
```

- Desktop: `CSH.` anchored left, 5 primary links centered/right (`About`, `Projects`, `Ventures`, `Experience`, `Contact`), bordered `Résumé ↗` action on right.
- Anchor vs Route behavior:
  - On `/`: smooth anchors (`#about`, `#projects`, `#ventures`, `#experience`, `#contact`) or direct canonical routes (`/about`, `/work`, `/ventures`, `/about#journey`, `/contact`) — recommend direct routes for multi-page SEO & deep linking, with homepage section IDs matching cleanly!
- Mobile (`< md`): `CSH.` + `Résumé ↗` + `Menu` dialog (with `Escape` close & focus return).

---

## 3. Secondary Navigation Proposal for Learning Resources (`/roadmaps`, `/guides/*`, `/sql-practice`)

Keep **every existing URL** alive (`200 OK`, zero broken links or lost SEO equity!) while keeping the primary header razor-sharp and executive-focused:

| Location | Contents | Rationale |
|---|---|---|
| **Footer — "Learning Resources" Column** *(Recommended primary home)* | `Roadmaps Hub` (`/roadmaps`), `SQL Practice` (`/sql-practice`), `DE Vocabulary` (`/guides/de-vocabulary`), `SQL Interview Master` (`/guides/sql-interview-master`), `Power BI Roadmap` (`/guides/powerbi-roadmap`) | Zero clutter in the top cinematic bar; always 1 click away from every page; great internal crawlability. |
| **Mobile Menu — Secondary Divider Section** | `Learning Resources →` (`/roadmaps`) beneath the 5 primary links + Résumé CTA | Easy mobile discovery without pushing main recruiter links off-screen. |
| **Contextual Cross-Links** | Link `/sql-practice` inside **SQL Terminal Pro** case study; link `/guides/databricks-spark-roadmap` inside **DineDash** & **WeatherStream** case studies; link `/guides/powerbi-roadmap` inside BI case studies | Turns guides into natural proof of domain depth inside relevant engineering projects. |

*(Optional: keep `/roadmaps` link in `SiteHeader` ONLY if owner prefers keeping it visible at top level; current `main` has it in the top bar while Phase 6's target IA specifies `CSH. | About | Projects | Ventures | Experience | Contact | Resume`.)*

---

## 4. Complete Route Architecture

```text
/                                              Homepage (9 sections above)
/about                                         Full biography, education, ARI, credentials, U&I
/projects                                      All 10 engineering projects (filterable by 4 categories)
/projects/[slug]                               SSG case study route for all 10 engineering projects:
  ├── /projects/weatherstream
  ├── /projects/dinedash
  ├── /projects/sql-data-warehouse
  ├── /projects/sql-terminal-pro
  ├── /projects/financial-performance-dashboard
  ├── /projects/customer-churn-analytics
  ├── /projects/social-media-ad-campaign
  ├── /projects/wildlife-detection
  ├── /projects/fake-news-detection
  └── /projects/voice-verse
/ventures                                      Ventures index (SOZO + SOZO Connects)
/ventures/sozo                                 SOZO — The Art of Creation (services)
/ventures/sozo-connects                        SOZO Connects — Flagship product + 4-stage demo
/contact                                       Direct verified contact options
/roadmaps                                      Preserved Data Engineering & Analytics Hub
/sql-practice                                  Preserved in-browser SQL practice terminal
/guides/*                                      All 7 preserved guides
/sitemap.xml & /robots.txt                     Canonical URLs (no preview indexing)
```

### Permanent Redirects (`308`) to Preserve Existing Links & Prevent Duplication
- `/work` → `/projects` *(once `/projects` becomes canonical, flip existing `/projects → /work` redirect cleanly without chains or loops!)*
- `/work/[slug]` → `/projects/[slug]`
- `/lab` → `/ventures`
- `/lab/tally-connector` → `/ventures/sozo-connects`
- `/lab/sozo-connects` → `/ventures/sozo-connects`
- `/projects/customer-chrun-prediction` → `/projects/customer-churn-analytics` *(clean typo safety net)*
