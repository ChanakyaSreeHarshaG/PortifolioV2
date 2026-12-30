import Link from "next/link";
import { ArrowUpRight, ChevronRight } from "lucide-react";

export function StatusIndicator({
  label,
  tone = "crimson",
}: {
  label: string;
  tone?: "crimson" | "neutral" | "cream";
}) {
  const dotClass =
    tone === "crimson"
      ? "bg-[#ff6675]"
      : tone === "cream"
        ? "bg-[#8e1828]"
        : "bg-[#a5a5a5]";
  const textClass =
    tone === "crimson"
      ? "text-[#f8cfd3]"
      : tone === "cream"
        ? "text-[#56534d]"
        : "text-[#c8c5be]";

  return (
    <span className={`inline-flex items-center gap-2.5 text-sm font-medium ${textClass}`}>
      <span className={`h-2 w-2 shrink-0 rounded-full ${dotClass}`} aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}

export function Breadcrumbs({
  items,
  cream = false,
}: {
  items: { label: string; href?: string }[];
  cream?: boolean;
}) {
  return (
    <nav aria-label="Breadcrumb" className="mb-8">
      <ol
        className={`flex flex-wrap items-center gap-2 text-xs font-medium tracking-[0.08em] uppercase ${
          cream ? "text-[#56534d]" : "text-[#a5a5a5]"
        }`}
      >
        {items.map((item, idx) => (
          <li key={`${item.label}-${idx}`} className="inline-flex items-center gap-2">
            {item.href ? (
              <Link
                href={item.href}
                className={
                  cream
                    ? "hover:text-[#171717] transition-colors"
                    : "hover:text-[#f2efe8] transition-colors"
                }
              >
                {item.label}
              </Link>
            ) : (
              <span
                aria-current="page"
                className={cream ? "text-[#171717]" : "text-[#f2efe8]"}
              >
                {item.label}
              </span>
            )}
            {idx < items.length - 1 && (
              <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function ExternalEditorialLink({
  href,
  label,
  className = "",
}: {
  href: string;
  label: string;
  className?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label} (opens in a new tab)`}
      className={`ed-inline-link group ${className}`}
    >
      <span>{label}</span>
      <ArrowUpRight
        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        aria-hidden="true"
      />
    </a>
  );
}
