import Link from "next/link";
import { PROFILE } from "@/data/profile";
import { RESUME_URL } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-[#242424] bg-[#0a0a0a] text-[#a5a5a5]">
      <div className="ed-wrap flex flex-col gap-6 py-10 text-sm sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-medium text-[#f2efe8]">{PROFILE.fullName}</p>
          <p className="mt-1 text-xs text-[#a5a5a5]">
            {PROFILE.location} · Built with editorial restraint
          </p>
        </div>

        <nav aria-label="Footer links" className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <Link href="/work" className="min-h-[44px] inline-flex items-center hover:text-[#f2efe8]">
            Work
          </Link>
          <Link href="/ventures" className="min-h-[44px] inline-flex items-center hover:text-[#f2efe8]">
            Ventures
          </Link>
          <Link href="/about" className="min-h-[44px] inline-flex items-center hover:text-[#f2efe8]">
            About
          </Link>
          <Link href="/contact" className="min-h-[44px] inline-flex items-center hover:text-[#f2efe8]">
            Contact
          </Link>
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] inline-flex items-center hover:text-[#ff6675]"
          >
            Résumé (PDF)
          </a>
        </nav>
      </div>
    </footer>
  );
}
