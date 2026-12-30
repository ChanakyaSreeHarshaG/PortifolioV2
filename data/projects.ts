import type { ProjectItem } from "./types";

export const PROJECTS: ProjectItem[] = [
  {
    slug: "weatherstream",
    title: "WeatherStream — Real-Time Data Pipeline",
    shortTitle: "WeatherStream.",
    category: "Data engineering",
    year: "2026",
    status: "completed",
    statusLabel: "Completed · 2026",
    summary:
      "Event-driven data pipeline ingesting weather and air quality data from two public APIs across 10 Indian cities into PostgreSQL and Streamlit.",
    stack: ["Python", "Apache Kafka", "Medallion Architecture", "Parquet", "PostgreSQL", "Streamlit"],
    featuredOrder: 1,
    isFeatured: true,
    liveUrl: "https://weatherstreamapi.streamlit.app/",
    githubUrl: "https://github.com/ChanakyaSreeHarshaG/WeatherStream",
    diagramType: "weatherstream",
    overview:
      "WeatherStream is an end-to-end event-driven data engineering project designed to ingest, validate, transform, store, and visualize live environmental telemetry across 10 Indian cities.",
    problem:
      "Public weather and air quality endpoints deliver heterogeneous JSON payloads at different cadences. Turning raw feeds into reliable, queryable historical trends requires structured validation and decoupled storage layers.",
    solution:
      "Built a Python ingestion layer streaming events through Apache Kafka, applying Medallion Architecture stages for validation, transformation, and partitioned Parquet storage, then serving curated tables via PostgreSQL and an interactive Streamlit dashboard.",
    sections: [
      {
        heading: "Pipeline architecture",
        body: [
          "The architecture separates raw ingestion from analytical consumption so malformed payloads or schema changes do not corrupt downstream reporting.",
        ],
        bullets: [
          "Source layer: 2 public APIs providing weather and air quality readings across 10 Indian cities.",
          "Ingestion layer: Python producers publishing structured events into Apache Kafka.",
          "Processing & storage: Medallion Architecture handling validation, transformation, and partitioned Parquet storage.",
          "Serving & visualization: PostgreSQL backing a Streamlit dashboard for environmental trends and air quality metrics.",
        ],
      },
      {
        heading: "Engineering focus",
        body: [
          "Prioritized clear layer boundaries, reproducible local setup, and honest separation between streaming ingestion and analytical storage rather than unnecessary infrastructure complexity.",
        ],
      },
    ],
    evidenceNote:
      "Architecture diagram illustrates the verified résumé & repository flow. No unverified throughput or latency claims are published.",
  },
  {
    slug: "sql-terminal-pro",
    title: "SQL Terminal Pro",
    shortTitle: "SQL Terminal Pro",
    category: "Developer tool",
    year: "2026",
    status: "deployed",
    statusLabel: "Deployed",
    summary:
      "Interactive in-browser SQL practice terminal powered by client-side SQLite in WebAssembly with 272 hands-on challenges and dynamic schema exploration.",
    stack: ["Next.js", "TypeScript", "SQLite (WASM)", "SQL"],
    featuredOrder: 2,
    liveUrl: "https://sql-terminal-pro.vercel.app/",
    diagramType: "sql-terminal",
    overview:
      "A zero-backend interactive SQL practice platform running SQLite directly inside browser memory via WebAssembly for instant query feedback.",
    problem:
      "Practicing interview-grade SQL patterns often requires spinning up local database servers, importing datasets, or relying on slow remote sandboxes.",
    solution:
      "Engineered a browser-native SQL terminal combining 72 standard Hospital and Northwind challenges with 200 interview pattern questions, complete with a dynamic question-specific schema explorer, clue/solution drawers, and localStorage progress persistence.",
    sections: [
      {
        heading: "Capabilities verified from source",
        body: [],
        bullets: [
          "272 SQL challenges across Standard (Hospital & Northwind schemas) and 20 interview pattern tracks.",
          "100% client-side SQLite WebAssembly execution with zero backend database requirement.",
          "Dynamic schema explorer that expands tables relevant to the active question with one-click previews.",
          "Persistent localStorage progress tracking alongside structured clue and solution drawers.",
        ],
      },
    ],
    evidenceNote:
      "Product capabilities reflect the standalone SQL Terminal Pro codebase and deployed Vercel application.",
  },
  {
    slug: "financial-performance-dashboard",
    title: "Financial Performance Dashboard",
    shortTitle: "Financial Performance Dashboard",
    category: "Business intelligence",
    year: "2026",
    status: "completed",
    statusLabel: "Completed · 2026",
    summary:
      "Interactive Power BI solution analyzing revenue, profitability, expenses, and financial KPIs using Power Query, DAX measures, and structured data modeling.",
    stack: ["Power BI", "DAX", "Power Query", "Data Modeling"],
    featuredOrder: 3,
    githubUrl: "https://github.com/ChanakyaSreeHarshaG/Financial-Performance-Intelligence-Dashboard",
    diagramType: "financial-bi",
    overview:
      "An analytical Power BI reporting model built to surface revenue drivers, expense structure, and profitability trends across business segments.",
    problem:
      "Raw transactional exports make it difficult to compare profitability, fees, and segment performance consistently across periods.",
    solution:
      "Cleaned and transformed financial datasets with Power Query, designed a structured analytical data model, and authored dynamic DAX KPI measures powering interactive executive drill-downs.",
    sections: [
      {
        heading: "Implementation highlights",
        body: [],
        bullets: [
          "Power Query transformations preparing structured financial datasets for repeatable refresh.",
          "Dynamic DAX KPI measures supporting revenue, expense, and profitability reporting.",
          "Analytical data model designed to compare business segments and performance trends clearly.",
        ],
      },
    ],
    evidenceNote:
      "Visual schematic summarizes the modeling workflow; no fictional revenue numbers or invented business outcomes are claimed.",
  },
  {
    slug: "wildlife-detection",
    title: "Edge AI Wildlife Detection System",
    shortTitle: "Wildlife Detection System",
    category: "Applied Edge AI",
    year: "2025",
    status: "internship",
    statusLabel: "ARI Internship · 2025",
    summary:
      "Real-time object detection pipeline built for embedded devices using Python, TensorFlow, and NNCase during software development internship at Automotive Robotics India.",
    stack: ["Python", "TensorFlow", "NNCase", "Embedded AI"],
    featuredOrder: 4,
    diagramType: "wildlife",
    overview:
      "Completed during the Software Developer Internship at Automotive Robotics India Pvt. Ltd. (ARI), Hyderabad (Apr 2025 – Jul 2025).",
    problem:
      "Running real-time wildlife object detection on resource-constrained embedded hardware requires careful preprocessing and compact model optimization without losing reliability during deployment.",
    solution:
      "Developed the Edge AI detection pipeline using Python and TensorFlow, implemented image preprocessing and NNCase optimization for constrained hardware targets, and executed hardware-level testing, validation, and inference troubleshooting.",
    sections: [
      {
        heading: "Internship contributions",
        body: [],
        bullets: [
          "Built an Edge AI wildlife detection pipeline in Python and TensorFlow targeting real-time embedded inference.",
          "Implemented image preprocessing and optimized lightweight models with NNCase for resource-constrained hardware.",
          "Performed hardware-level testing, model validation, and inference troubleshooting under deployment constraints.",
        ],
      },
    ],
    evidenceNote:
      "No proprietary company code, imagery, unverified speed metrics, or confidential hardware assets are published.",
  },
  {
    slug: "fake-news-detection",
    title: "Fake News Detection System",
    shortTitle: "Fake News Detection System",
    category: "Machine learning & NLP",
    year: "2025",
    status: "completed",
    statusLabel: "Completed · 2025",
    summary:
      "Offline LSTM-based news classification system built with Python, TensorFlow, and NLP preprocessing for file-based article prediction.",
    stack: ["Python", "TensorFlow", "NLP", "LSTM"],
    featuredOrder: 5,
    githubUrl: "https://github.com/ChanakyaSreeHarshaG/Fake-News-Detection",
    diagramType: "fake-news",
    overview:
      "An NLP classification project exploring text preprocessing, tokenization, vectorization, and recurrent neural network inference inside an offline desktop workflow.",
    problem:
      "Demonstrating sequence-based text classification requires a disciplined end-to-end pipeline from raw noisy text files to reproducible local inference.",
    solution:
      "Implemented text cleaning, tokenization, and vectorization stages feeding an LSTM classifier in Python and TensorFlow, wrapped in an offline desktop application for file-based prediction.",
    sections: [
      {
        heading: "Workflow stages",
        body: [],
        bullets: [
          "Text cleaning, tokenization, and vectorization preparing articles for sequence modeling.",
          "LSTM classification model implemented with Python and TensorFlow.",
          "Offline desktop interface supporting file-based classification and prediction.",
        ],
      },
    ],
    evidenceNote:
      "Classified dataset experiments only — does not claim general factual truth verification or unverified accuracy benchmarks.",
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  prev?: ProjectItem;
  next?: ProjectItem;
} {
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  if (index === -1) return {};
  return {
    prev: index > 0 ? PROJECTS[index - 1] : PROJECTS[PROJECTS.length - 1],
    next: index < PROJECTS.length - 1 ? PROJECTS[index + 1] : PROJECTS[0],
  };
}
