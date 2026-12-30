import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="flex min-h-[75svh] items-center bg-[#0a0a0a] text-[#f2efe8]"
    >
      <div className="ed-wrap py-24">
        <p className="ed-eyebrow text-[#ff6675]">404 · Not found</p>
        <h1 className="ed-h2 mt-5 max-w-3xl">
          Page not <span className="text-[#d62839]">found.</span>
        </h1>
        <p className="mt-6 max-w-xl text-base text-[#a5a5a5] sm:text-lg">
          The page you requested does not exist or may have moved to a new URL.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link href="/" className="ed-btn ed-btn-primary">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to home</span>
          </Link>
          <Link href="/work" className="ed-btn">
            <span>Explore selected work</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </main>
  );
}
