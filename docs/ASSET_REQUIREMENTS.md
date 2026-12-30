# Asset Requirements & Remediation Tracker (Phase 6)

**Origin Audit:** Based on direct inspection of `tree.json` and `media.txt` across all 10 target GitHub repositories on `2026-12-30`.  
**Golden Rule:** Never hotlink huge raw GitHub GIFs/PNGs (`1.5–3.3 MB`) directly into production pages — download approved assets, inspect for private data, optimize to WebP (or compressed MP4/poster) under `public/images/projects/`, strip EXIF metadata, and set explicit `width`/`height`.

---

## 1. Existing Assets Found in Public Repos (Ready to Optimize)

| Project | Repo Asset Path | Size | Optimization Action | Status |
|---|---|---:|---|---|
| **WeatherStream** | `docs/assets/weatherstream_architecture.png` | `322 KB` | Resize max `1400w` → WebP (`~85 KB`) | Ready |
| **WeatherStream** | `docs/assets/weatherstream_architecture_bento.png` | `200 KB` | Resize max `1200w` → WebP (`~65 KB`) | Ready |
| **WeatherStream** | `docs/assets/weatherstream_dashboard.png` | `181 KB` | Resize max `1400w` → WebP (`~70 KB`) | Ready |
| **DineDash** | `Ignore/DineDash_Architechture.png` | `1.56 MB` | **Too heavy!** Compress → WebP (`<= 140 KB`) | Ready (compress) |
| **DineDash** | `Ignore/DineDash_ETL_Pipeline.png` | `184 KB` | Compress → WebP (`~60 KB`) | Ready |
| **SQL Data Warehouse** | `docs/Architecture_Diagram.jpg` | `120 KB` | Convert → WebP (`~55 KB`) | Ready |
| **SQL Data Warehouse** | `docs/data_flow_diagram.jpeg` | `80 KB` | Convert → WebP (`~45 KB`) | Ready |
| **SQL Data Warehouse** | `docs/integration_model.jpeg` | `125 KB` | Convert → WebP (`~55 KB`) | Ready |
| **SQL Data Warehouse** | `docs/sales_data_mart.jpeg` | `68 KB` | Convert → WebP (`~35 KB`) | Ready |
| **SQL EDA (Part 2)** | `docs/project roadmap.jpeg` | `96 KB` | Rename cleanly (`sql-eda-roadmap.webp`) | Ready |
| **Financial Performance BI** | `Resources/Financial Performance Intelligence Dashboard.png` | `185 KB` | Convert → WebP (`~75 KB`) | Ready |
| **Financial Performance BI** | `Resources/FinancialPerformanceIntelligenceDashboardrecoding.gif` | `206 KB` | Optional MP4/WebP loop (prefer static PNG + click-to-play!) | Ready |
| **Customer Churn & Retention** | `docs/Customer_churn_prediction.png` | `141 KB` | Convert → WebP (`~60 KB`) | Ready |
| **Customer Churn & Retention** | `docs/architechture.png` | `1.36 MB` | **Too heavy!** Compress → WebP (`<= 130 KB`) | Ready (compress) |
| **Social Media Ad Campaign** | `Resources/Social_media_campaign_dashboard.png` | `213 KB` | Convert → WebP (`~85 KB`) | Ready |
| **Social Media Ad Campaign** | `Resources/Data_Modeling.png` | `100 KB` | Convert → WebP (`~45 KB`) | Ready |
| **Social Media Ad Campaign** | `Resources/social_media_campaign_rec.gif` | **`3.30 MB`** | **DO NOT embed raw GIF!** Convert to muted WebM/MP4 (`< 400 KB`) or omit | Needs conversion |
| **Voice Verse** | `Speech_Emotion_Recognition-main/images/*.png` (9 files) | `16–290 KB` | **Hold pending provenance verification** (verify authorship & third-party thesis credit!) | **Blocked** |

---

## 2. Missing Assets Needed from Owner (Requested Prior to Section Implementation)

| Priority | Project / Venture | Missing Asset | Why Needed | Interim Fallback |
|---|---|---|---|---|
| **P0** | **SQL Terminal Pro** | 1 desktop screenshot (`1440×900`) + 1 mobile screenshot (`390×844`) of `sql-terminal-pro.vercel.app` (can capture directly via Playwright once approved!) | Zero images exist in the repo | Capture from live URL or bespoke schematic |
| **P0** | **SOZO — The Art of Creation** | Approved SVG/PNG logo + sanitized desktop screenshot of `workwithsozo.in` | Authentic cream venture chapter | Clean editorial `SOZO` wordmark + link |
| **P1** | **SOZO Connects** | Sanitized product UI screenshot(s) (optional, only when ready) & logo if finalized | Strengthen flagship showcase alongside 4-stage demo | Existing deterministic 4-stage fictional demo |
| **P1** | **DineDash** | 1 exported Power BI dashboard screenshot from `dinedashanalytics.pbix` | Repo contains `.pbix` + diagrams, **no rendered dashboard image** | Architecture diagrams + interactive JSON→Star Schema stepper |
| **P1** | **Financial Performance BI** | 1 Power BI Star Schema Model view screenshot | Complements main dashboard PNG | Textual/SVG Star Schema diagram |
| **P1** | **Fake News Detection** | Clean Streamlit UI screenshot + **reconciled evaluation report** (explain `64.97%` notebook vs `96%` README!) | Zero images in repo; major metric conflict | Truthful schematic; **omit accuracy claim** |
| **P1** | **Voice Verse** | Confirmation of exact authorship vs `Speech_Emotion_Recognition-main/`, plus real training evaluation screenshot | Repo wraps a nested folder with conflicting `85% / 91% / 100%` claims | Hold card out or mark clearly pending verification |
| **P2** | **Wildlife Detection (ARI)** | Written employer clearance if any non-confidential diagram/photo is ever shared | Proprietary internship project | Truthful Edge AI schematic (zero confidential imagery) |
| **P2** | **Public Power BI Links** | Publish-to-web URLs (optional) for `Customer Churn` & `Social Media Ads` | Existing `app.powerbi.com/groups/me/...` URLs require owner login | Omit broken private links; show screenshots + GitHub |

---

## 3. Repository Hygiene Recommendations (Optional Cleanup — Separate From Portfolio)
- `WeatherStream`: update GitHub description (`Power BI` → `Streamlit + Plotly`) and fix broken ADR filenames inside `README.md`.
- `SQl-Data_Warehouse_Project`: add `https://` to LinkedIn URL; fix `.sql` extensions (`load_bronze`, `ddl_gold`, `ddl_silver`, `proc_load_silve`) and `sliver/` folder typo.
- `EDA-data_warehouse_project-`: add `https://` to LinkedIn URL; align README directory tree with actual flat `scripts/00..13*.sql`.
- `customer_chrun_prediction`: clarify README title/scope (`Shopping & Retention Analytics` rather than ML prediction); fix `eda_notebook.ipynb` / `analysis.sql` references.
- `Social_Media_Ad_Campaign_Dashboard`: replace private `groups/me/` link with public link or remove live badge; fix `.mp4` → `.gif` in README tree.
- `Financial-Performance-Intelligence-Dashboard`: fix `Dashboard/` → `power_bi_file/`, remove missing `Business Requirements.docx` mention, update portfolio link to `https://chanakyasreeharsha.vercel.app/`.
- `Fake-News-Detection`: **urgently reconcile README accuracy (`96%`) vs actual notebook output (`64.97%`)** and update folder tree to reflect the 3 actual files.
- `voice-verse`: clarify attribution/provenance for `Speech_Emotion_Recognition-main/`, fix conflicting accuracy (`85% / 91% / 100%`) and dataset lists (`CREMA-D` vs `SAVEE`).
- `PortifolioV2`: optionally scrub pre-existing untouched `databricks-spark-roadmap/data/portfolio.ts` containing old phone number + Business Analyst title.
