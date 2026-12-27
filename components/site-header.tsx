import Link from "next/link";
import { Wordmark } from "@/components/logo";

/** Sits on the studio blue, or over a game's art when `overlay` is set. */
export function SiteHeader({ overlay = false }: { overlay?: boolean }) {
  return (
    <header className={overlay ? "absolute inset-x-0 top-0 z-20 text-cream" : "text-cream"}>
      <div className="gutter flex items-center justify-between gap-6 py-5 max-[374px]:gap-3">
        <Link href="/" className="shrink-0" aria-label="GoMobi Studio, home">
          <Wordmark className="h-10 w-auto max-[374px]:h-9 md:h-12" />
        </Link>
        <nav aria-label="Main" className="flex items-center gap-5 text-lg font-semibold max-[374px]:gap-3 max-[374px]:text-base md:gap-8">
          <Link href="/#games" className="nav-link">
            Games
          </Link>
          <Link href="/#studio" className="nav-link">
            Studio
          </Link>
          <Link href="/#contact" className="nav-link">
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}
