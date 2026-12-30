# Interactive Experiences & Reusable Architecture (Phase 6)

**Goal:** Give every major section a **meaningful, zero-backend, accessible, lightweight** interactive demonstration — without turning the portfolio into a heavy JS app or compromising `100/100/100/100` Lighthouse scores.

---

## 1. Reusable Component Architecture Proposal

```text
components/
├── interactive/
│   ├── ProjectFilterGrid.tsx       # Reusable category filter (URL-synced ?category=... + keyboard tabs)
│   ├── StageStepper.tsx            # Generic accessible N-stage state machine (aria-current="step", aria-live, Prev/Next/Restart, <noscript>)
│   ├── PipelineExplorer.tsx        # Clickable DAG/Medallion node inspector (text-list fallback for mobile/a11y)
│   ├── SqlSnippetSwitcher.tsx      # Safe read-only SQL query + business question tabs (pre-escaped static strings)
│   ├── DaxMeasureInspector.tsx     # Toggle KPI definitions & Star-Schema column lineage
│   └── CaseStudyShell.tsx          # Shared template: Breadcrumb → Status → Overview → Problem → Architecture → Interactive Demo → Evidence → Next
├── motion/
│   ├── MotionRegistry.tsx          # Central reduced-motion preference & easing tokens (cubic-bezier(.2,.8,.2,1))
│   ├── ScrollReveal.tsx            # Lightweight once-only IntersectionObserver / Framer Motion reveal
│   └── ParallaxLayer.tsx           # Scoped rAF/useScroll wrapper with guaranteed unmount cleanup
```

### Design & Performance Principles
1. **Zero Backend / Zero Live Uploads:** Every interactive demo runs strictly on deterministic local TypeScript fixtures. No bank uploads, no external API calls, no runtime database, no trackers.
2. **Code-Splitting Below the Fold:** Use `next/dynamic` (with static server-rendered skeleton/fallback) for heavier below-the-fold interactive demos so the initial Hero V2 bundle stays razor-thin.
3. **Single Motion Authority:** Centralize animation tokens (`EASE_EDITORIAL`, durations, reduced-motion guard) and never attach two engines (CSS transition + WAAPI/Framer Motion) to the same property.
4. **Static / `<noscript>` Fallback:** Every `StageStepper`, `PipelineExplorer`, and `SqlSnippetSwitcher` renders meaningful readable prose even if JavaScript fails or `prefers-reduced-motion: reduce` is enabled.
5. **Typed Data Contract:** Extend `data/types.ts` with `category: 'data-engineering' | 'software-development' | 'business-intelligence' | 'artificial-intelligence'`, `featured: boolean`, `auditStatus: 'verified' | 'needs-asset' | 'needs-reconciliation'`, `demoConfig?`, `assets[]`, and `repoInconsistencies?` *(internal maintainer notes strictly excluded from public serialized HTML)*.

---

## 2. Per-Project Interactive Demo Blueprint

| Project / Venture | Reusable Primitive | Interactive Experience (Deterministic, Local) |
|---|---|---|
| **SOZO Connects** *(Venture Flagship)* | `StageStepper` | Existing 4-stage demo (`Upload → Extract → Validate → Export`) with fictional INR rows, human-review status, CSV preview, zero network calls. |
| **WeatherStream** | `PipelineExplorer` | Click 8 real nodes (`Open-Meteo/OpenAQ → Gate 1 → Kafka KRaft → Bronze → Silver Physics → Gold Haversine+EPA → PostgreSQL → Streamlit`) to inspect exact transformations, drift clamping example, and schemas. |
| **DineDash** | `StageStepper` | 4-stage Bronze → Silver → Gold → Star Schema stepper illustrating a synthetic nested order JSON flattening into `fact_orders`, `fact_order_items`, and 5 dims. |
| **SQL Data Warehouse + EDA** | `PipelineExplorer` + `SqlSnippetSwitcher` | Switch between Part 1 Medallion lineage (`CRM/ERP → Gold`) and Part 2 curated T-SQL queries (`06_ranking`, `08_cumulative`, `10_segmentation`, `12_report_customers`). |
| **SQL Terminal Pro** | `SqlSnippetSwitcher` + CTA | Read-only 3-challenge teaser (Hospital, Northwind, Top-N Pattern) with Clue/Solution toggles linking straight to `sql-terminal-pro.vercel.app` for live WASM execution. |
| **Financial Performance Dashboard** | `DaxMeasureInspector` | Toggle 6 real DAX measures (`Total Amount`, `Total Transactions`, `Avg Value`, `Total Fees`, `Total Tax`, `YoY Growth %`) showing formula & Star-Schema lineage. |
| **Customer Churn & Retention** | `SqlSnippetSwitcher` | Interactive Q1–Q10 browser showing real queries from `scripts/queries.sql` grouped by business theme. |
| **Social Media Ad Campaign** | `DaxMeasureInspector` | Interactive Field Parameter simulation toggling `Impressions / Clicks / Engagements / Purchases` definitions across the 5-table Star Schema. |
| **Wildlife Detection** *(ARI)* | `PipelineExplorer` | Schematic Embedded AI pipeline (`Frame → Preprocess → NNCase Compile → Hardware Validation`) — zero confidential assets. |
| **Fake News Detection** | `StageStepper` | Static NLP pipeline walkthrough (`Raw Text → Stopword Removal → Token IDs → Padded 100-len Vector → Binary Score Concept`) with clear dataset-only disclaimer. |
| **Voice Verse** | `PipelineExplorer` | Audio feature pipeline (`Waveform → Spectrogram → MFCC/Chroma/RMS/ZCR → CNN/LSTM`) — gated on provenance verification before publishing assets. |

---

## 3. Project Filtering UX (`ProjectFilterGrid.tsx`)
- Categories: `All (10)`, `Data Engineering (3)`, `Software Development (1)`, `Business Intelligence (3)`, `Artificial Intelligence (3)`.
- Accessible `role="tablist"` or clean filter buttons with `aria-pressed`, keyboard arrow/Tab support, `aria-live="polite"` result count announcement (`"Showing 3 Data Engineering projects"`).
- URL query-string sync (`?category=data-engineering`) via `router.replace(..., { scroll: false })` so filtered views are shareable while `/projects` remains statically prerendered.
- No jarring layout collapse: maintain consistent grid spacing and `prefers-reduced-motion` respect on card swaps.

---

## 4. Security, Accessibility, Performance & SEO Guardrails
- **Security:** Static TypeScript data only — zero `eval`, zero raw HTML injection (`dangerouslySetInnerHTML` restricted strictly to escaped JSON-LD). Maintain CSP, `X-Frame-Options: DENY`, `nosniff`, `Referrer-Policy`, `Permissions-Policy`.
- **Accessibility:** Full WCAG 2.2 AA compliance (4.5:1 text / 3:1 large contrast, 44×44 touch targets, visible focus rings, `aria-current="step"`, `sr-only` external-link hints, keyboard-only operability).
- **Performance:** Target LCP ≤ `2.5s`, CLS = `0`, Lighthouse `95–100` mobile across `/`, `/projects`, `/projects/[slug]`, and `/ventures/sozo-connects`. All repository PNGs/GIFs converted to compressed WebP/MP4 (`<= 250 KB` hero media; lazy-load below fold).
- **SEO:** Unique metadata, canonical URL, `BreadcrumbList` JSON-LD, and `sitemap.xml` entry for all 10 `/projects/[slug]` + both `/ventures/*` pages. Zero unverified schema ratings, prices, or launch claims.
