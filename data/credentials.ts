import type { CredentialItem } from "./types";

/**
 * Single shared source of truth for featured credentials across Homepage and /about.
 * Order is strictly locked: DP-700, PL-300, OCI Data Science, NPTEL Data Analytics, IELTS Academic.
 * Expired Oracle 2024 GenAI credential is excluded.
 * Only permanently sanitized raster previews (zero IDs, signatures, QR codes, or photos) are linked.
 * Original IELTS Test Report Form is intentionally never published.
 */
export const FEATURED_CREDENTIALS: CredentialItem[] = [
  {
    id: "dp-700",
    code: "DP-700",
    title: "Microsoft Certified: Fabric Data Engineer Associate",
    shortTitle: "Fabric Data Engineer Associate",
    issuer: "Microsoft",
    issuerFull: "Microsoft Certified",
    year: "2026",
    dateLabel: "Earned 13 July 2026",
    earnedDate: "13 July 2026",
    expiryDate: "14 July 2027",
    description:
      "Implementing data ingestion, lakehouse engineering, transformation pipelines, and analytics workloads in Microsoft Fabric.",
    category: "certification",
    kindLabel: "Certification",
    accentHex: "#146661",
    artwork: "fabric",
    previewImage: "/images/credentials/dp-700-preview.webp",
    previewAlt:
      "Sanitized preview of Microsoft Certified: Fabric Data Engineer Associate (DP-700) certificate earned 13 July 2026, expires 14 July 2027, with identifiers and signature redacted.",
    privacyNote: "Credential ID, certification number, and signature removed for privacy.",
  },
  {
    id: "pl-300",
    code: "PL-300",
    title: "Microsoft Certified: Power BI Data Analyst Associate",
    shortTitle: "Power BI Data Analyst Associate",
    issuer: "Microsoft",
    issuerFull: "Microsoft Certified",
    year: "2026",
    dateLabel: "Earned 7 August 2026",
    earnedDate: "7 August 2026",
    expiryDate: "8 August 2027",
    description:
      "Preparing data, designing dimensional models, writing DAX measures, and delivering interactive Power BI reporting.",
    category: "certification",
    kindLabel: "Certification",
    accentHex: "#7c6014",
    artwork: "powerbi",
    previewImage: "/images/credentials/pl-300-preview.webp",
    previewAlt:
      "Sanitized preview of Microsoft Certified: Power BI Data Analyst Associate (PL-300) certificate earned 7 August 2026, expires 8 August 2027, with identifiers and signature redacted.",
    privacyNote: "Credential ID, certification number, and signature removed for privacy.",
  },
  {
    id: "oci-ds-2025",
    code: "OCI",
    title: "Oracle Cloud Infrastructure 2025 Certified Data Science Professional",
    shortTitle: "Certified Data Science Professional",
    issuer: "Oracle",
    issuerFull: "Oracle Cloud Infrastructure 2025",
    year: "2025",
    dateLabel: "Earned 29 October 2025",
    earnedDate: "29 October 2025",
    description:
      "Building, training, evaluating, and deploying machine learning models on Oracle Cloud Infrastructure.",
    category: "certification",
    kindLabel: "Certification",
    accentHex: "#a9202a",
    artwork: "oracle",
    previewImage: "/images/credentials/oracle-ds-preview.webp",
    previewAlt:
      "Sanitized preview of Oracle Cloud Infrastructure 2025 Certified Data Science Professional certificate earned 29 October 2025, with certificate ID and signature redacted.",
    privacyNote: "Certificate identifier and signature removed for privacy.",
  },
  {
    id: "nptel-dap-2024",
    code: "NPTEL",
    title: "NPTEL: Data Analytics with Python",
    shortTitle: "Data Analytics with Python",
    issuer: "NPTEL",
    issuerFull: "NPTEL · IIT Roorkee",
    year: "2024",
    dateLabel: "January–April 2024",
    earnedDate: "January–April 2024",
    description:
      "Twelve-week Elite course applying Python to statistical analysis, visualization, and structured dataset exploration.",
    category: "certification",
    kindLabel: "Certification",
    accentHex: "#274b7a",
    artwork: "nptel",
    previewImage: "/images/credentials/nptel-data-analytics-preview.webp",
    previewAlt:
      "Sanitized preview of NPTEL Elite Data Analytics with Python certificate (Jan–Apr 2024, IIT Roorkee), with roll number, QR code, photograph, and signatures redacted.",
    privacyNote: "Roll number, QR code, photograph, and signatures removed for privacy.",
  },
  {
    id: "ielts-academic",
    code: "IELTS",
    title: "IELTS Academic — Overall Band 7.0 / 9.0",
    shortTitle: "IELTS Academic",
    issuer: "IELTS",
    issuerFull: "IELTS Academic",
    year: "2025",
    dateLabel: "September 2025",
    earnedDate: "September 2025",
    description:
      "Academic English proficiency across listening, reading, writing, and speaking (CEFR C1).",
    category: "language",
    kindLabel: "Language qualification",
    accentHex: "#6f6a61",
    artwork: "ielts",
    scoreHighlight: {
      label: "Overall Band",
      value: "7.0",
      outOf: "/ 9.0",
      cefr: "CEFR C1",
    },
  },
];

export const VOLUNTEERING_CREDENTIALS: CredentialItem[] = [
  {
    id: "ui-volunteer",
    code: "U&I",
    title: "U&I — Volunteer Educator",
    shortTitle: "Volunteer Educator",
    issuer: "U&I",
    issuerFull: "U&I Community Volunteering",
    dateLabel: "Community volunteering",
    description:
      "Academic guidance and educational support through community volunteering.",
    category: "volunteering",
    kindLabel: "Community volunteering",
  },
];

export const CREDENTIALS: CredentialItem[] = [
  ...FEATURED_CREDENTIALS,
  ...VOLUNTEERING_CREDENTIALS,
];
