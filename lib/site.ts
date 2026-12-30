export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://chanakyasreeharsha.vercel.app";

export const SITE_NAME = "Chanakya Sree Harsha";
export const SITE_TITLE = "Chanakya Sree Harsha | Data Engineering & Software";
export const SITE_DESCRIPTION =
  "Portfolio of Guddanti Chanakya Sree Harsha — Computer Science graduate building data pipelines, applied Edge AI, practical software, SOZO, and SOZO Connects.";

export const NAV_LINKS = [
  { label: "Work", href: "/work" },
  { label: "Ventures", href: "/ventures" },
  { label: "Roadmaps", href: "/roadmaps" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const RESUME_URL = "/Resume/chanakyasreeharsha.pdf";
