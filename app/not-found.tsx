import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-blue text-cream">
      <SiteHeader />
      <main className="gutter flex flex-1 flex-col justify-center py-16">
        <div>
          <h1 className="shout-2 max-w-[12ch]">You left the map</h1>
          <p className="mt-6 max-w-[44ch] text-xl leading-relaxed">
            This page has wandered off, perhaps in search of some delicious injera it couldn’t resist.
          </p>
          <Link href="/" className="btn btn-play mt-8">
            Back to the start
          </Link>
        </div>
      </main>
    </div>
  );
}
