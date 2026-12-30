import type { ProjectItem } from "@/data/types";

export function WeatherPipelineDiagram() {
  const nodes = [
    {
      title: "Weather + air quality APIs",
      meta: "2 public APIs · 10 Indian cities",
      accent: false,
    },
    {
      title: "Python + Apache Kafka",
      meta: "Event-driven ingestion stream",
      accent: false,
    },
    {
      title: "Medallion layers + Parquet",
      meta: "Validation · transformation · partitioned storage",
      accent: false,
    },
    {
      title: "PostgreSQL",
      meta: "Structured analytical storage",
      accent: false,
    },
    {
      title: "Streamlit dashboard",
      meta: "Environmental trends and air quality metrics",
      accent: true,
    },
  ];

  return (
    <div className="border border-[#343434] bg-[linear-gradient(155deg,#171a1e_0%,#0d0e10_100%)] p-5 sm:p-7">
      <p className="ed-eyebrow text-[#b7c0c4]">
        WeatherStream · Architecture schematic
      </p>
      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
        {nodes.map((node, idx) => (
          <div
            key={node.title}
            className={[
              "flex min-h-[86px] flex-col justify-center border p-4",
              node.accent
                ? "border-[#a94454] bg-[#261319] sm:col-span-2"
                : "border-[#465156] bg-[#121518]",
            ].join(" ")}
          >
            <div className="flex items-center justify-between gap-3">
              <strong className="font-display text-[0.98rem] font-bold text-[#f2efe8]">
                {node.title}
              </strong>
              <span className="font-mono text-[0.7rem] text-[#a5a5a5]">
                0{idx + 1}
              </span>
            </div>
            <span className="mt-1 text-[0.8rem] text-[#b8c3c7]">{node.meta}</span>
          </div>
        ))}
      </div>
      <p className="mt-5 text-xs text-[#a5a5a5]">
        Conceptual diagram grounded in verified résumé and repository stack.
      </p>
    </div>
  );
}

export function ProjectSchematic({
  type,
}: {
  type?: ProjectItem["diagramType"];
}) {
  if (type === "weatherstream") {
    return <WeatherPipelineDiagram />;
  }

  const schematics: Record<
    Exclude<NonNullable<ProjectItem["diagramType"]>, "weatherstream">,
    { label: string; steps: { name: string; detail: string }[] }
  > = {
    "sql-terminal": {
      label: "Client-side execution architecture",
      steps: [
        { name: "SQL Editor & Schema Tree", detail: "Dynamic table hints per active challenge" },
        { name: "SQLite WebAssembly (WASM)", detail: "100% browser-memory execution · zero backend" },
        { name: "272 Practice Challenges", detail: "Hospital · Northwind · 20 interview patterns" },
        { name: "Local Progress State", detail: "Saved automatically in localStorage" },
      ],
    },
    "financial-bi": {
      label: "Analytical BI workflow",
      steps: [
        { name: "Raw Financial Exports", detail: "Revenue, expense, and segment records" },
        { name: "Power Query Cleaning", detail: "Repeatable transformation & typing" },
        { name: "Analytical Data Model", detail: "Structured relationships for reporting" },
        { name: "DAX KPI Measures", detail: "Interactive Power BI drill-downs" },
      ],
    },
    wildlife: {
      label: "Embedded Edge AI pipeline",
      steps: [
        { name: "Image Preprocessing", detail: "Prepared frames for constrained hardware" },
        { name: "TensorFlow Detection Model", detail: "Lightweight wildlife object detection" },
        { name: "NNCase Optimization", detail: "Compiled for embedded device inference" },
        { name: "Hardware Validation", detail: "On-device testing & troubleshooting" },
      ],
    },
    "fake-news": {
      label: "Offline NLP classification flow",
      steps: [
        { name: "Article File Input", detail: "Offline desktop file-based workflow" },
        { name: "Text Cleaning & Tokenization", detail: "Normalization and vectorization" },
        { name: "LSTM Sequence Model", detail: "Python + TensorFlow classification" },
        { name: "Predicted Label Output", detail: "Dataset-based classification result" },
      ],
    },
  };

  const config = type ? schematics[type] : undefined;
  if (!config) return null;

  return (
    <div className="border border-[#343434] bg-[#121212] p-5 sm:p-7">
      <p className="ed-eyebrow text-[#b8b3ad]">{config.label}</p>
      <ol className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {config.steps.map((step, idx) => (
          <li
            key={step.name}
            className="border border-[#2e2e2e] bg-[#171717] p-4"
          >
            <span className="font-mono text-[0.7rem] text-[#ff6675]">
              0{idx + 1}
            </span>
            <p className="font-display mt-1.5 text-[0.98rem] font-bold text-[#f2efe8]">
              {step.name}
            </p>
            <p className="mt-1 text-[0.82rem] text-[#a5a5a5]">{step.detail}</p>
          </li>
        ))}
      </ol>
      <p className="mt-4 text-xs text-[#a5a5a5]">
        Truthful schematic — no fabricated UI screenshots or unverified metrics.
      </p>
    </div>
  );
}
