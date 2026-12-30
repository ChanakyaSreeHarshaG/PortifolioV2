import type { VentureItem } from "./types";

export const VENTURES: VentureItem[] = [
  {
    slug: "sozo-connects",
    name: "SOZO Connects",
    displayLines: ["SOZO", "CONNECTS."],
    tagline: "Connecting financial data with business systems.",
    category: "Flagship product",
    status: "In development",
    statusDetail: "In development · Preparing for public release",
    summary:
      "SOZO Connects simplifies how financial documents are structured, reviewed, and prepared for accounting workflows — designed as a single flagship product currently in development for planned public release.",
    relationship: "Built under SOZO",
    problem:
      "Moving transaction records from financial documents into accounting workflows frequently involves manual re-entry, formatting mismatches, and repetitive field verification.",
    vision:
      "Provide a calm, reliable workflow that structures transaction records from uploaded statements, surfaces fields that require human review, and prepares clean accounting-ready output.",
    pillars: [
      {
        title: "Document intake",
        detail: "Structured intake concept for financial PDF and CSV statements.",
      },
      {
        title: "Extract",
        detail: "Parse date, description, direction, and amount fields into inspectable rows.",
      },
      {
        title: "Review & map",
        detail: "Highlight format checks and ledger mappings that require explicit review.",
      },
      {
        title: "Export",
        detail: "Prepare structured accounting-ready output for intended system integration.",
      },
    ],
    limitations: [
      "Currently under active development for planned public release — not a launched commercial product.",
      "Interactive demo on this site uses fixed, fictional sample rows with zero file uploads, API calls, or live backend connections.",
      "Intended Tally integration implies no affiliation, certification, or endorsement by Tally Solutions.",
    ],
  },
  {
    slug: "sozo",
    name: "SOZO",
    displayLines: ["SOZO"],
    tagline: "The Art of Creation.",
    category: "Digital services venture",
    status: "Active venture",
    statusDetail: "Digital product & design practice",
    summary:
      "Thoughtful and functional digital experiences built with engineering clarity and editorial design discipline.",
    externalUrl: "https://www.workwithsozo.in/",
    externalLabel: "Visit SOZO",
    services: [
      "Web Development",
      "Application Development",
      "UI/UX Design",
    ],
    pillars: [
      {
        title: "Web Development",
        detail: "Fast, accessible, responsive websites and web applications.",
      },
      {
        title: "Application Development",
        detail: "Practical software products shaped around real user workflows.",
      },
      {
        title: "UI/UX Design",
        detail: "Clear visual systems, readable hierarchy, and purposeful interaction design.",
      },
    ],
  },
];

export const FLAGSHIP_DEMO_STAGES = [
  {
    id: "upload",
    step: "1 · Upload",
    title: "Sample document",
    description:
      "Receive a fictional financial statement for processing. No real file is uploaded, read, or transmitted.",
    fileName: "sample_statement.pdf",
    fileType: "PDF",
    note: "Sample document — illustration only",
  },
  {
    id: "extract",
    step: "2 · Extract",
    title: "Extract sample transactions",
    description:
      "Fixed fictional rows illustrate how transaction fields are surfaced for inspection.",
    rows: [
      { date: "01 Jan 2026", description: "Office supplies", type: "Debit", amount: "₹1,200" },
      { date: "02 Jan 2026", description: "Client payment", type: "Credit", amount: "₹15,000" },
      { date: "03 Jan 2026", description: "Internet", type: "Debit", amount: "₹999" },
    ],
    note: "Fictional sample data — not parsed from a live file",
  },
  {
    id: "validate",
    step: "3 · Validate",
    title: "Validate & map fields",
    description:
      "Illustrative format checks and explicit human-in-the-loop ledger review. Not live accounting validation.",
    checks: [
      { label: "Date format", status: "Sample check passed" },
      { label: "Amount & debit/credit direction", status: "Sample check passed" },
      { label: "Ledger mapping", status: "Requires review" },
    ],
    note: "Simulated review state — illustration only",
  },
  {
    id: "export",
    step: "4 · Export",
    title: "Structured output preview",
    description:
      "Preview of accounting-ready output format. No file is exported and no Tally system is connected.",
    fileName: "accounting_export.csv",
    fileType: "CSV",
    csvPreview: [
      "date,description,type,amount_inr,ledger_status",
      "2026-01-01,Office supplies,Debit,1200,requires_review",
      "2026-01-02,Client payment,Credit,15000,requires_review",
      "2026-01-03,Internet,Debit,999,requires_review",
    ],
    note: "Intended integration; not a live connection",
  },
] as const;

export function getVentureBySlug(slug: string): VentureItem | undefined {
  return VENTURES.find((v) => v.slug === slug);
}
