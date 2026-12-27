import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export function Legal({ title, updated, children }: { title: string; updated: string; children: React.ReactNode }) {
  return (
    <>
      <div className="bg-blue text-cream">
        <SiteHeader />
        <div className="gutter pb-14 pt-10 md:pb-20 md:pt-16">
          <h1 className="shout-2">{title}</h1>
          <p className="mt-4 text-lg">Last updated: {updated}</p>
        </div>
      </div>
      <main className="bg-white text-night">
        <div className="legal gutter py-16 md:py-20">{children}</div>
      </main>
      <SiteFooter />
    </>
  );
}
