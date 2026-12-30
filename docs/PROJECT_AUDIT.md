# Deep Technical Project Audit (Phase 6)

**Audit Date:** 2026-12-30  
**Method:** Direct inspection of GitHub REST API metadata, recursive file trees (`git/trees/main?recursive=1`), raw `README.md` files, SQL scripts, Python source code (`app.py`), Jupyter notebook outputs (`.ipynb`), and local `standalone-sql-terminal/` source files. **No unverified claims or unsupported metrics are adopted.**

---

## 1. WeatherStream (`Data Engineering` · Featured)
- **GitHub:** `https://github.com/ChanakyaSreeHarshaG/WeatherStream` (110 files, `main`)
- **Live Demo:** `https://weatherstreamapi.streamlit.app/` (Streamlit Community Cloud)
- **Business Problem:** Public weather models (Open-Meteo) and air quality monitors (OpenAQ v3) publish incompatible schemas, frequencies, coordinate grids, and units with sensor drift (negative optical counter values) and no spatial linkage.
- **Objective:** Build a zero-cost, streaming + historical environmental lakehouse platform serving sub-second multi-city analytics across Indian metros.
- **Tech Stack:** Python 3.11+, Async HTTPX, Pydantic v2, Apache Kafka 3.8 (KRaft), `aiokafka`, PyArrow/Snappy Parquet, Polars/PySpark (plus 3 Databricks notebooks), PostgreSQL 16 (`asyncpg`), Streamlit, Plotly, Docker Compose, GitHub Actions CI.
- **Actual Architecture:** Open-Meteo + OpenAQ v3 → Token-bucket rate limiter + HTTPX → Pydantic v2 Gate 1 (`system.dlq` on failure) → Kafka KRaft (`weather.raw.stream`, `airquality.raw.stream`, `system.dlq`) → Snappy Parquet Medallion layers (Bronze → Silver Gate 2 physics & Ideal Gas Law unit normalization → Gold 50 km Haversine spatial join + US EPA AQI) → PostgreSQL 16 (`monitoring_stations`, `pipeline_watermarks`, `gold_station_hourly_mart`, `pipeline_dead_letter_records`) → Streamlit 5-page dashboard with `@st.cache_data(ttl=120)` and synthetic demo fallback.
- **Implemented Functionality:** Multi-page analytics (Overview, Weather, Air Quality, City Comparison with UTF-8 CSV export, Pipeline Health), Gate 1/2 validation, DLQ quarantine, watermark checkpointing, 3 Databricks notebooks (`notebooks/databricks/01..03*.py`), Docker Compose + multi-stage `Dockerfile`, 8 ADRs.
- **Technical Challenges:** Eliminating ZooKeeper via KRaft, handling negative sensor baseline drift, converting gas units (`ppm`/`ppb`/`mg/m³` → `μg/m³`) via Ideal Gas Law at STP, matching air quality stations to nearest weather grids via Haversine great-circle distance.
- **Available Screenshots:** `docs/assets/weatherstream_architecture.png` (`322 KB`), `weatherstream_architecture_bento.png` (`200 KB`), `weatherstream_dashboard.png` (`180 KB`).
- **Verified Outcomes:** Live deployed Streamlit app; 110 repository files including 8 ADRs, CI workflow, runbook, data dictionary, and README badge noting 58 automated tests *(re-run pytest locally before asserting test count as verified runtime evidence)*.
- **Missing Assets:** Short 10–15s recorded UI walkthrough (optional); verify live Streamlit app is awake before publishing.
- **Documentation Inconsistencies:**
  1. GitHub repository description still says **"Power BI"**, whereas the actual dashboard is **Streamlit + Plotly**.
  2. README links ADRs as `0001-api-ingestion-strategy.md`, `0002-kafka-streaming-architecture.md`, `0007-observability-dead-letter-queue.md`, while actual filenames in `docs/decisions/` are `0001-source-selection.md`, `0002-historical-backfill-strategy.md`, `0003-kafka-integration.md`, `0007-ci-cd-and-databricks-lakehouse-integration.md`.
- **Possible Interactive Portfolio Demo:** Interactive **Medallion Pipeline Inspector** — click `Source → Gate 1 → Kafka → Bronze → Silver → Gold → PostgreSQL → Streamlit` nodes to inspect real schema transformations, sample EPA AQI calculation, and Gate 2 drift clamping using static synthetic payloads.

---

## 2. DineDash (`Data Engineering` · Featured)
- **GitHub:** `https://github.com/ChanakyaSreeHarshaG/DineDash-End-to-End-Data-Engineering-Power-BI-Analytics` (32 files, `main`)
- **Live Demo:** None
- **Business Problem:** Food delivery platforms emit relational dimension tables alongside monthly nested JSON order streams that require cleansing, flattening, and dimensional modeling before executive reporting.
- **Objective:** Build an orchestrated Databricks Medallion pipeline transforming raw operational CSV + JSON data into an analytics-ready Star Schema for Power BI.
- **Tech Stack:** Databricks, Spark SQL / PySpark, Jupyter Notebooks, Medallion Architecture, Star Schema, Power BI (`.pbix`).
- **Actual Architecture:** 5 dimension CSVs (`dim_customers`, `dim_delivery_agents`, `dim_locations`, `dim_menu_items`, `dim_restaurants`), `user_updates.csv`, and 12 monthly JSON streams (`orders_2024_01..12.json`) → `01_data_understanding.ipynb` → `02_bronze_ingestion.ipynb` → `03_silver_transformation.ipynb` → `04_gold_modeling.ipynb` (Star Schema: 5 dims + `fact_orders`, `fact_order_items`) → `powerbi file/dinedashanalytics.pbix`.
- **Implemented Functionality:** Deduplication of customer & delivery agent records, invalid order filtering, timestamp/numeric standardization, nested order-item flattening, Star Schema modeling.
- **Technical Challenges:** Flattening nested monthly JSON arrays (`2.2–3.5 MB/month` raw JSON), enforcing consistent schemas across 12 batches, handling user update records.
- **Available Screenshots:** `Ignore/DineDash_Architechture.png` (`1.56 MB`), `Ignore/DineDash_ETL_Pipeline.png` (`184 KB`). *(Compress to WebP before web use!)*
- **Verified Outcomes:** Complete 4-notebook Databricks workflow committed alongside 12 monthly JSON streams and a `7.4 MB` `.pbix` report.
- **Missing Assets:** **Zero Power BI dashboard screenshots** committed (only architecture/ETL diagrams inside `Ignore/`!).
- **Documentation Inconsistencies:**
  1. README says Power BI is *"the planned analytics and visualization layer"*, yet `powerbi file/dinedashanalytics.pbix` (`7.4 MB`) is already committed.
  2. Architecture diagrams live in a folder named `Ignore/` with filename typo `Architechture`.
  3. Empty `place holder` files clutter subdirectories.
- **Possible Interactive Portfolio Demo:** **Bronze → Silver → Gold Data Transformation Stepper** showing a synthetic nested food order JSON flattening cleanly into `fact_orders`, `fact_order_items`, and linked `dim_*` star-schema tables.

---

## 3. SQL Data Warehouse with Advanced Analytics (`Data Engineering` · Featured)
- **GitHub (Part 1):** `https://github.com/ChanakyaSreeHarshaG/SQl-Data_Warehouse_Project` (24 files)
- **GitHub (Part 2):** `https://github.com/ChanakyaSreeHarshaG/EDA-data_warehouse_project-` (23 files)
- **Live Demo:** None (SQL Server / SSMS local execution)
- **Business Problem:** Raw CRM and ERP CSV exports contain inconsistent keys, missing values, and siloed entities preventing unified sales, customer, and product analytics.
- **Objective:** Build a 2-part SQL Server Medallion Data Warehouse (Part 1) plus a complete 14-script T-SQL Exploratory Data Analysis & Advanced Analytics suite (Part 2).
- **Tech Stack:** SQL Server Express, T-SQL, SSMS, DrawIO, CSV, Medallion Architecture, Star Schema.
- **Actual Architecture:**
  - **Part 1 (Warehouse):** CRM (`cust_info`, `prd_info`, `sales_details`) + ERP (`CUST_AZ12`, `LOC_A101`, `PX_CAT_G1V2`) → Bronze (`ddl_bronze.sql`, `load_bronze`) → Silver (`ddl_silver`, `proc_load_silve` + `tests/quality_checks_silver.sql`) → Gold (`ddl_gold`: `fact_sales`, `dim_customers`, `dim_products` + `tests/quality_checks_gold.sql`).
  - **Part 2 (EDA & Analytics):** 14 sequential T-SQL scripts (`00_init_database.sql` → `13_report_products.sql`) covering exploration, measures, magnitude, ranking, change over time, cumulative totals, performance comparisons, segmentation, part-to-whole shares, customer report, and product report.
- **Available Screenshots:** Part 1 has 4 diagrams (`Architecture_Diagram.jpg`, `data_flow_diagram.jpeg`, `integration_model.jpeg`, `sales_data_mart.jpeg`); Part 2 has `docs/project roadmap.jpeg`.
- **Verified Outcomes:** Complete runnable 2-repo T-SQL pipeline with dedicated Silver & Gold quality check scripts and 14 analytical scripts backed by exported Gold CSVs (`fact_sales.csv`, `dim_customers.csv`, `dim_products.csv`).
- **Missing Assets:** Real SSMS query result previews / exported analytical summary charts.
- **Documentation Inconsistencies:**
  1. Part 1 folder typo `scripts/sliver/`, typo `proc_load_silve`, and several SQL files missing `.sql` extension (`load_bronze`, `ddl_gold`, `ddl_silver`, `init_database_sql`).
  2. Both READMEs link `www.linkedin.com/in/chanakyasreeharsha` (missing `https://` protocol — resolves as broken relative link on GitHub!).
  3. Both READMEs reference `.png` diagram filenames while actual committed files are `.jpeg`/`.jpg` (`project roadmap.jpeg` in Part 2).
  4. Part 2 README groups scripts into 8 named folders (`1_database_exploration/`..`8_window_functions/`), whereas actual scripts sit flat in `scripts/00..13*.sql`.
- **Possible Interactive Portfolio Demo:** **Interactive Star-Schema & T-SQL Query Explorer** — switch between Part 1 Medallion lineage (`CRM/ERP → Bronze → Silver → Gold`) and Part 2 curated T-SQL analytical snippets (with real syntax-highlighted queries from `06_ranking`, `08_cumulative`, `10_data_segmentation`, `12_report_customers`).

---

## 4. SQL Terminal Pro (`Software Development` · Featured)
- **GitHub:** `https://github.com/ChanakyaSreeHarshaG/Sql-Terminal-Pro` (20 files; also mirrored in `standalone-sql-terminal/`)
- **Live Demo:** `https://sql-terminal-pro.vercel.app/`
- **Business Problem:** Practicing interview-grade SQL patterns normally requires installing PostgreSQL/MySQL locally, importing seed schemas, or relying on slow remote sandboxes.
- **Objective:** Deliver a fast, zero-backend, in-browser SQL practice platform powered by client-side SQLite in WebAssembly.
- **Tech Stack:** Next.js, TypeScript, Tailwind CSS, SQLite (WASM), `localStorage`.
- **Actual Architecture:** Client-side Next.js app (`app/page.tsx`) with `SqlEditor`, `QuestionCard`, `QuestionNavigator`, `ResultsTable`, `SchemaExplorer`, backed by typed tracks (`hospitalQuestions.ts`, `northwindQuestions.ts`, `patternQuestions.ts`, `patternsData.ts`).
- **Implemented Functionality:** 272 SQL challenges (72 standard Hospital + Northwind, 200 across 20 interview patterns), dynamic question-specific schema explorer, clue & solution drawers, `Ctrl+Enter` execution, persistent `localStorage` progress.
- **Technical Challenges:** Deterministic client-side WASM SQLite execution, dynamic schema expansion per active question, validating arbitrary query results without backend calls.
- **Available Screenshots:** **None committed in the repo.**
- **Verified Outcomes:** Publicly deployed live Vercel web app with zero backend cost; complete standalone repository.
- **Missing Assets:** Real desktop & mobile screenshots + optional 10s query execution GIF captured from `https://sql-terminal-pro.vercel.app/`.
- **Documentation Inconsistencies:** Minor — `Sql-Terminal-Pro` repo README matches local `standalone-sql-terminal/README.md` cleanly. (Confirm exact sync commit between repo and `standalone-sql-terminal/`.)
- **Possible Interactive Portfolio Demo:** Embedded **Mini Live SQL Playground Preview** (read-only teaser with 3 curated interview queries opening straight into `sql-terminal-pro.vercel.app` for the full 272-question workspace — zero duplicate heavy WASM bundle on homepage!).

---

## 5. Financial Performance Intelligence Dashboard (`Business Intelligence`)
- **GitHub:** `https://github.com/ChanakyaSreeHarshaG/Financial-Performance-Intelligence-Dashboard` (10 files)
- **Live Demo:** None
- **Business Problem:** Financial teams need centralized visibility into transaction volume, value, fees, taxes, status success rates, regional concentration, and segment trends without manual spreadsheet compilation.
- **Objective:** Design a Star-Schema Power BI executive dashboard tracking financial KPIs across segments, states, and transaction types.
- **Tech Stack:** Power BI Desktop, Power Query, DAX, Star Schema, CSV (`customers.csv`, `finance_transactions.csv` `5.6 MB`).
- **Actual Architecture:** Star Schema — `Fact_Transactions` + `Dim_Date`, `Dim_Customer`, `Dim_Transaction`, `Dim_Geography` → DAX measures (`Total Amount`, `Total Transactions`, `Average Transaction Value`, `Total Fees`, `Total Tax`, `YoY Growth %`).
- **Implemented Functionality:** Customer segment bar chart (Retail, Premium, SME, Corporate, Wealth), status donut (Success/Failed/Pending), monthly area trend, state-wise bar chart, transaction-type matrix/heatmap, Year/Category/Occupation/Dynamic KPI slicers.
- **Available Screenshots:** `Resources/Financial Performance Intelligence Dashboard.png` (`185 KB`), `FinancialPerformanceIntelligenceDashboardrecoding.gif` (`205 KB`), `.pbix` (`5.2 MB`).
- **Verified Outcomes:** Complete runnable `.pbix` dashboard with real demo GIF and static preview committed. *(No fabricated revenue numbers published!)*
- **Missing Assets:** Star Schema relationship screenshot (`Data Model` view diagram).
- **Documentation Inconsistencies:**
  1. README references `Dashboard/` folder (actual: `power_bi_file/`).
  2. README references `Documentation/Business Requirements.docx` (not present in repo).
  3. README links old portfolio `chanakyasreeharshag.github.io` and `"Product Analyst"`.
- **Possible Interactive Portfolio Demo:** **KPI & DAX Measure Inspector** — toggle between the 6 verified DAX measures to see formula, Star-Schema columns touched, and business question answered (using illustrative conceptual preview, never fake currency totals).

---

## 6. Customer Churn and Retention Analytics (`Business Intelligence`)
- **GitHub:** `https://github.com/ChanakyaSreeHarshaG/customer_chrun_prediction` (10 files)
- **Live Demo:** Private Power BI workspace link only *(omit public button until published to web)*
- **Business Problem:** Retail/subscription businesses lose revenue when non-subscribers and price-sensitive shoppers fail to convert into loyal repeat subscribers.
- **Objective:** Combine Python EDA, SQL Server business analysis, and Power BI reporting across 3,900 customer shopping records.
- **Tech Stack:** Python, Jupyter (`ccp_eda.ipynb`), SQL Server (Docker), SSMS, Power BI Desktop (`.pbix`).
- **Actual Architecture:** `customer_shopping_behavior.csv` (`3,900` rows, `416 KB`) → Python EDA notebook → Dockerized SQL Server → `scripts/queries.sql` (10 verified T-SQL business questions: gender revenue, discount above-avg spend, top ratings, shipping comparison, subscriber spend, discount rates, New/Returning/Loyal segmentation, top-3 per category via `ROW_NUMBER()`, repeat buyer subscription rate, age-group revenue) → Power BI dashboard.
- **Available Screenshots:** `docs/Customer_churn_prediction.png` (`141 KB`), `docs/architechture.png` (`1.36 MB`), `.pbix` (`108 KB`).
- **Verified Outcomes:** Verified 10 T-SQL queries in `queries.sql` and 3,900-row dataset; README KPI summary notes `3,900 customers`, `27% subscribers / 73% non-subscribers`, `$59.76` avg purchase, `3.75/5` avg rating *(verify directly against notebook output before displaying numerically)*.
- **Missing Assets:** Public Power BI publish-to-web URL (if desired).
- **Documentation Inconsistencies:**
  1. **Title/Scope mismatch:** Repository is named `customer_chrun_prediction` (typo `chrun`), **but there is NO ML churn-prediction model committed** — it is a **Customer Shopping & Retention Analytics** pipeline (`EDA + SQL + Power BI`). Calling it *Customer Churn and Retention Analytics* (Phase 6 name!) fixes this honestly!
  2. README lists `eda_notebook.ipynb` / `analysis.sql` (actual files: `ccp_eda.ipynb` / `queries.sql`).
  3. Typo `docs/architechture.png`.
- **Possible Interactive Portfolio Demo:** **10 Business Questions SQL Switcher** — click Q1–Q10 to inspect the real T-SQL query from `queries.sql` alongside the exact business question it answers.

---

## 7. Social Media Ad Campaign Dashboard (`Business Intelligence`)
- **GitHub:** `https://github.com/ChanakyaSreeHarshaG/Social_Media_Ad_Campaign_Dashboard` (12 files)
- **Live Demo:** `https://app.powerbi.com/groups/me/reports/...` (**private Power BI workspace link — requires login; omit from public CTA until public link exists**)
- **Business Problem:** Marketing teams running multi-format Meta (Facebook/Instagram) campaigns need granular event-level visibility across demographics, geographies, and ad formats (`Carousel`, `Image`, `Stories`, `Video`).
- **Objective:** Model event-level ad telemetry into a Star Schema with DAX field parameters for interactive multi-KPI exploration.
- **Tech Stack:** Power BI Desktop, Power Query (M), DAX, Field Parameters, Star Schema, CSV (`ad_events.csv` `25 MB`, `ads.csv`, `campaigns.csv`, `users.csv`).
- **Actual Architecture:** 3 dimension tables (`campaigns`, `ads`, `users`) + `Calendar Table` + `ad_events` fact table → DAX (`CTR`, `Engagement Rate`, `Conversion Rate`, `Purchase Rate`, `Avg Budget Per Campaign`, dynamic Field Parameter slicer).
- **Available Screenshots:** `Resources/Social_media_campaign_dashboard.png` (`213 KB`), `Data_Modeling.png` (`100 KB`), `social_media_campaign_rec.gif` (`3.3 MB`), `.pbix` (`14.7 MB`).
- **Verified Outcomes:** Complete Star Schema + runnable `.pbix` + demo GIF. Simulated dataset README metrics: `216.0K` impressions, `25.4K` clicks, `11.76%` CTR, `13.56%` engagement rate, `5.21%` conversion rate, `0.61%` purchase rate.
- **Missing Assets:** Publicly viewable Power BI link (or compressed MP4 walkthrough replacing `3.3 MB` GIF).
- **Documentation Inconsistencies:**
  1. **Critical old-portfolio fabrication caught:** Old `data/portfolio.ts` claimed **`4.2x ROAS`** and **`$0.18 CPC`** — **neither metric exists anywhere in the actual repository README!** Strictly excluded.
  2. README tree lists `social_media_campaign_recording.mp4` (actual file is `.gif`).
  3. Live link is a private `groups/me/` workspace URL (not publicly accessible).
- **Possible Interactive Portfolio Demo:** **Marketing Funnel & Field Parameter Demo** — toggle metric (`Impressions` → `Clicks` → `Engagements` → `Purchases`) to illustrate how Power BI Field Parameters dynamically swap KPI context across simulated data.

---

## 8. Wildlife Detection System (`Artificial Intelligence` · ARI Internship)
- **GitHub:** **None public** (completed during Software Developer Internship at Automotive Robotics India Pvt. Ltd., Apr–Jul 2025 — treat as confidential unless written company approval exists).
- **Live Demo:** None (embedded hardware target).
- **Business Problem:** Deploying real-time wildlife object detection on resource-constrained embedded hardware where desktop GPU models fail due to memory, latency, and compute ceilings.
- **Objective:** Build, preprocess, optimize, and validate a lightweight Edge AI detection pipeline suitable for embedded deployment.
- **Tech Stack:** Python, TensorFlow, NNCase, embedded hardware validation. *(Do not claim K210/FPS/mAP unless verified.)*
- **Actual Architecture:** Image preprocessing → TensorFlow lightweight detection model → NNCase model compilation/optimization → hardware-level testing, validation & inference troubleshooting.
- **Available Screenshots:** **None public.**
- **Verified Outcomes:** Verified solely from latest résumé internship bullets — zero invented accuracy, FPS, or power metrics.
- **Missing Assets:** Written approval for any sanitized diagram, anonymized frame, or exact hardware board name.
- **Documentation Inconsistencies:** Old `PortifolioV2` `data/portfolio.ts` previously listed ARI as *"Data Analytics Intern"* with `"25%"` and `"40%"` claims — **contradicts the latest résumé** (*"Software Developer Intern — Edge AI wildlife detection"*). Always use the latest résumé.
- **Possible Interactive Portfolio Demo:** **Embedded Optimization Stage Diagram** (`Raw Frame → Preprocessing → Quantized/Compiled NNCase Graph → Hardware Inference Check`) clearly labeled as an architectural schematic.

---

## 9. Fake News Detection System (`Artificial Intelligence`)
- **GitHub:** `https://github.com/ChanakyaSreeHarshaG/Fake-News-Detection` (3 files)
- **Live Demo:** None (requires missing `fake_news_model.h5` and `tokenizer.pkl`)
- **Business Problem:** Exploring automated sequence-based NLP classification on labeled real/fake news datasets.
- **Objective:** Clean and tokenize article text, train an LSTM classifier in TensorFlow/Keras, and expose local inference through a UI.
- **Tech Stack (Actual Code):** Python, NLTK, TensorFlow/Keras (LSTM, Embedding, Dropout, Dense), Streamlit (`app.py`), SQLite (`news_predictions.db`).
- **Actual Architecture:** Notebook (`fake news detection.ipynb`) performs stopword removal, tokenization, padding (`maxlen=100`), binary cross-entropy LSTM training. `app.py` loads `fake_news_model.h5` + `tokenizer.pkl`, scores text, classifies `> 0.5` as likely FAKE, and logs to local SQLite.
- **Available Screenshots:** **None.**
- **Verified Outcomes (Critical Audit Catch!):**
  - Actual notebook output cell prints: **`Training Accuracy: 0.6523`, `Test Accuracy: 0.6497`, `F1 Score: 0.7328`, `Recall: 0.9614`, `Specificity: 0.3383`**.
- **Missing Assets:** Committed model weights (or link), `requirements.txt`, UI screenshot, cleaned evaluation plot/confusion matrix.
- **Documentation Inconsistencies (CRITICAL — Fix Before Publishing!):**
  1. **Major metric discrepancy:** README claims `Logistic Regression 92%`, `Naive Bayes 88%`, `Random Forest 94%`, `LSTM 96%`, **none of which match the actual notebook output (`64.97%` test accuracy!)**. **Do NOT publish `96%`!**
  2. **Directory fantasy:** README displays a large multi-folder layout (`src/preprocessing/`, `src/training/`, `models/`, `assets/`, `main.py`, `requirements.txt`), whereas actual repo contains **only 3 files** (`README.md`, `app.py`, `fake news detection.ipynb`).
  3. **UI mismatch:** Latest résumé describes an *"offline desktop application for file-based prediction"*, whereas committed `app.py` is a **Streamlit text-input web app** with confidence UI commented out and `unsafe_allow_html=True`.
- **Possible Interactive Portfolio Demo:** **NLP Tokenization & Sequence Pipeline Visualizer** (client-side static text cleaning → stopword filter → token IDs → padded vector preview — NO claim of live factual truth verification!).

---

## 10. Voice Verse (`Artificial Intelligence`)
- **GitHub:** `https://github.com/ChanakyaSreeHarshaG/voice-verse` (199 files)
- **Live Demo:** None
- **Business Problem:** Extracting acoustic prosody features from raw human speech to classify emotional tone for HCI and voice-analytics research.
- **Objective:** Train CNN / LSTM deep learning models on labeled speech emotion datasets using MFCC and spectral audio features.
- **Tech Stack:** Python, TensorFlow/Keras (`model.h5`, `model_cnn.h5`), Librosa (ZCR, Chroma STFT, MFCC, RMS, Mel Spectrogram), NumPy, Pandas, Scikit-learn, Flask (`app.py`, top 100+ lines commented out).
- **Available Screenshots:** 9 PNGs + 1 JPG inside `Speech_Emotion_Recognition-main/images/` (`wave.png`, `spec.png`, `data_augmentation.png`, `features_extraction.png`, `cnn_acc_and_.png`, `predictions.png`, `predicting_emotion.png`, etc.).
- **Missing Assets:** Clean working `app.py`, verified training log / confusion matrix confirming authorship & final accuracy.
- **Documentation Inconsistencies (CRITICAL — Verify Before Featuring!):**
  1. **Provenance flag:** Code lives inside a nested folder named **`Speech_Emotion_Recognition-main/`** containing its own separate README (`Speech Emotion Analyzer`) and third-party thesis figure citation (`©Fabien_Ringeval_PhD_Thesis`). **Verify your exact authorship/modifications before publishing as an original portfolio case study!**
  2. **Dataset mismatch:** Outer README cites `RAVDESS, TESS, CREMA-D`; inner README cites `RAVDESS, SAVEE, TESS`.
  3. **Metric mismatch:** Outer README claims **`91% accuracy / 89% precision / 90% recall / 89% F1`**; inner README says **"more than 85% accuracy"** and then contradicts itself in Conclusion with **"100% accuracy"**.
  4. **Folder mismatch:** Outer README shows `src/`, `train.py`, `app.py` at root, while actual app lives inside `Speech_Emotion_Recognition-main/` with Flask routes commented out.
- **Possible Interactive Portfolio Demo:** **Audio Feature Pipeline Explorer** (Waveform → Spectrogram → MFCC/Chroma/RMS/ZCR → CNN/LSTM Classifier) using verified non-copyrighted visuals once provenance is confirmed.
