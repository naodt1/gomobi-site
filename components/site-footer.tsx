import Link from "next/link";
import { games, site } from "@/lib/site";
import { Wordmark } from "@/components/logo";

export function SiteFooter() {
  return (
    <footer className="bg-night text-cream">
      <div className="gutter flex flex-col gap-10 py-14 md:flex-row md:items-end md:justify-between">
        <div>
          <Wordmark className="h-14 w-auto" />
          <p className="mt-5 text-lg">
            <a href={`mailto:${site.email}`} className="text-link">
              {site.email}
            </a>
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-7 gap-y-3 text-lg">
          <Link href={games.savannah.href} className="nav-link">Savannah Survival</Link>
          <Link href={games.harbor.href} className="nav-link">Harbor City</Link>
          <a href={site.itch} className="nav-link">itch.io</a>
          <a href={site.linkedin} className="nav-link">LinkedIn</a>
          <Link href="/privacy" className="nav-link">Privacy</Link>
          <Link href="/tos" className="nav-link">Terms</Link>
        </nav>
      </div>
      <p className="gutter pb-8 text-base text-cream/70">© {new Date().getFullYear()} GoMobi Studio</p>
    </footer>
  );
}
