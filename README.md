# Chanakya Sree Harsha — Portfolio V2

Personal portfolio and product showcase built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS v4**, and **Framer Motion**.

**Visual Direction:** Cinematic Crimson × Monochrome Editorial (`#0A0A0A`, `#F2EFE8`, `#D62839`) with a warm cream chapter for **SOZO**.  
**Production URL:** https://chanakyasreeharsha.vercel.app/

## Highlights
- **Flagship Product — SOZO Connects (`/ventures/sozo-connects`):** Preparing for public release (renamed Tally Connector — single canonical entry) with an interactive, fictional 4-stage workflow preview (zero uploads or backend calls).
- **SOZO Venture (`/ventures/sozo`):** Distinct cream-canvas chapter highlighting web development, application development, and UI/UX design.
- **Engineering Case Studies (`/work` & `/work/[slug]`):** WeatherStream, SQL Terminal Pro, Financial Performance Dashboard, Edge AI Wildlife Detection (ARI internship), and Fake News Detection.
- **Privacy & Accuracy:** No personal phone number exposed in HTML/metadata or the public résumé PDF; zero third-party trackers or fake contact forms.
- **Legacy Preservation:** Existing `/roadmaps`, `/guides/*`, and `/sql-practice` routes remain buildable; `/lab`, `/lab/tally-connector`, and `/lab/sozo-connects` permanently redirect (`308`) to `/ventures` / `/ventures/sozo-connects`.

## Scripts
```bash
npm ci              # Install pinned dependencies
npm run dev         # Start local development server
npm run typecheck   # Generate Next route types + TypeScript check
npm run lint:core   # ESLint check across Portfolio V2 core modules
npm test            # Automated privacy, content, slug, and asset checks
npm run build       # Production static/SSG build
npm start           # Serve production build
```

## Notes
- Private design reference files and source assets remain outside this repository and are excluded via `.gitignore`.
- Nested standalone sub-projects (`databricks-spark-roadmap/`, `standalone-sql-terminal/`) are excluded from root ESLint checks.
