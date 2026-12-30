import type { EcosystemCategory, TimelineItem } from "./types";

export const TIMELINE: TimelineItem[] = [
  {
    period: "2021–25",
    title: "Malla Reddy University",
    subtitle: "B.Tech in Computer Science and Engineering · CGPA 7.79/10",
    location: "Telangana, India",
    bullets: [
      "Relevant coursework: Data Structures and Algorithms, Object-Oriented Programming, DBMS, Operating Systems, Computer Networks.",
    ],
    kind: "education",
  },
  {
    period: "Apr–Jul 2025",
    title: "Automotive Robotics India Pvt. Ltd. (ARI)",
    subtitle: "Software Developer Intern",
    location: "Hyderabad, India",
    bullets: [
      "Developed an Edge AI wildlife detection system using Python and TensorFlow for real-time object detection on embedded devices.",
      "Implemented image preprocessing and optimized lightweight deep learning models using NNCase for resource-constrained hardware.",
      "Performed hardware-level testing, model validation, and inference troubleshooting to address deployment constraints.",
    ],
    kind: "experience",
  },
  {
    period: "2026",
    title: "Building products & systems",
    subtitle: "Independent engineering, SOZO, and SOZO Connects",
    bullets: [
      "Shipped WeatherStream (real-time data pipeline), SQL Terminal Pro, and Financial Performance Dashboard.",
      "Building SOZO (digital services) and developing SOZO Connects for planned public release.",
    ],
    kind: "venture",
  },
];

export const ECOSYSTEM: EcosystemCategory[] = [
  {
    id: "data-engineering",
    title: "Data engineering",
    summary: "Event-driven pipelines, layered storage, and relational databases.",
    skills: ["Apache Kafka", "ETL", "Data Warehousing", "Medallion Architecture", "PostgreSQL", "SQL Server"],
    linkedProjects: [{ label: "WeatherStream", href: "/work/weatherstream" }],
  },
  {
    id: "analytics",
    title: "Analytics & BI",
    summary: "Analytical modeling, KPI design, and interactive business reporting.",
    skills: ["SQL", "T-SQL", "Power BI", "DAX", "Power Query", "Data Modeling"],
    linkedProjects: [
      { label: "Financial Performance Dashboard", href: "/work/financial-performance-dashboard" },
      { label: "SQL Terminal Pro", href: "/work/sql-terminal-pro" },
    ],
  },
  {
    id: "development",
    title: "Development & APIs",
    summary: "Backend scripting, web applications, containerization, and version control.",
    skills: ["Python", "REST APIs", "Git", "GitHub", "Docker"],
    linkedProjects: [
      { label: "SOZO Connects", href: "/ventures/sozo-connects" },
      { label: "SQL Terminal Pro", href: "/work/sql-terminal-pro" },
    ],
  },
  {
    id: "cloud",
    title: "Cloud fundamentals",
    summary: "Foundational cloud engineering and deployment familiarity.",
    skills: ["Oracle Cloud Infrastructure (OCI)", "Microsoft Azure"],
    linkedProjects: [{ label: "Credentials", href: "/about#credentials" }],
  },
  {
    id: "ml",
    title: "ML & Edge AI",
    summary: "Embedded inference optimization and sequence-based NLP classification.",
    skills: ["TensorFlow", "NNCase", "NLP", "LSTM"],
    linkedProjects: [
      { label: "Wildlife Detection", href: "/work/wildlife-detection" },
      { label: "Fake News Detection", href: "/work/fake-news-detection" },
    ],
  },
];
