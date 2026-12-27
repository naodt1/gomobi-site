import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";
import { PlayButton } from "@/components/play-button";
import { SiteHeader } from "@/components/site-header";

type Game = { title: string; href: string; itch: string };

export function CaseHero({
  game,
  subtitle,
  intro,
  video,
  poster,
  position,
}: {
  game: Game;
  subtitle: string;
  intro: string;
  video: string;
  poster: string;
  position?: string;
}) {
  return (
    <div className="relative flex min-h-[92svh] flex-col justify-end overflow-hidden bg-night text-white">
      <SiteHeader overlay />
      <video
        className="case-video absolute inset-0 h-full w-full object-cover"
        style={{ objectPosition: position }}
        src={video}
        poster={poster}
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
        tabIndex={-1}
      />
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/60 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-black/85 via-black/45 to-transparent" />
      <div className="gutter relative pb-12 pt-32 md:pb-16">
        <h1 className="case-title">{game.title}</h1>
        <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-2xl font-bold md:text-3xl">
          {subtitle}
          <span className="tag">New release</span>
        </p>
        <div className="mt-6 flex flex-col gap-7 md:flex-row md:items-end md:justify-between">
          <p className="max-w-[56ch] text-xl leading-relaxed">{intro}</p>
          <PlayButton href={game.itch} game={game.title}>
            Play free on itch.io
          </PlayButton>
        </div>
      </div>
    </div>
  );
}

export function Facts({ facts }: { facts: [string, string][] }) {
  return (
    <dl className="gutter case-rule grid grid-cols-2 gap-x-6 gap-y-7 pb-4 pt-12 md:grid-cols-4">
      {facts.map(([term, detail]) => (
        <div key={term}>
          <dt className="text-base opacity-80">{term}</dt>
          <dd className="mt-0.5 text-xl font-bold leading-snug">{detail}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Chapter({
  title,
  children,
  aside,
  className,
}: {
  title: string;
  children: React.ReactNode;
  aside?: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("py-14 md:py-20", className)}>
      <div className={cn("gutter grid gap-10 lg:gap-16", aside ? "items-center lg:grid-cols-2" : undefined)}>
        <div>
          <h2 className="case-h2 max-w-[18ch]">{title}</h2>
          <div className="case-copy mt-6">{children}</div>
        </div>
        {aside}
      </div>
    </section>
  );
}

export function Picture({
  src,
  alt,
  caption,
  ratio = "aspect-video",
  sizes = "(max-width: 1024px) 100vw, 50vw",
  position,
}: {
  src: string;
  alt: string;
  caption?: string;
  ratio?: string;
  sizes?: string;
  position?: string;
}) {
  return (
    <figure>
      <div className={cn("relative overflow-hidden rounded-xl", ratio)}>
        <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" style={{ objectPosition: position }} />
      </div>
      {caption && <figcaption className="mt-3 max-w-[60ch] text-lg">{caption}</figcaption>}
    </figure>
  );
}

export function FullBleed({ src, alt, children }: { src: string; alt: string; children?: React.ReactNode }) {
  return (
    <div className="relative flex min-h-[70svh] items-end overflow-hidden bg-night text-white md:min-h-[92svh]">
      <Image src={src} alt={alt} fill sizes="100vw" className="object-cover" />
      {children && (
        <>
          <div className="absolute inset-x-0 bottom-0 h-4/5 bg-gradient-to-t from-black/85 via-black/50 to-transparent" />
          <div className="gutter relative py-12 md:py-16">{children}</div>
        </>
      )}
    </div>
  );
}

export function Credits({ children }: { children: React.ReactNode }) {
  return (
    <section className="gutter py-14 md:py-20">
      <div className="case-rule border-t pt-10">
        <h2 className="case-h3">Credits</h2>
        <div className="mt-4 max-w-[75ch] space-y-3 text-base leading-relaxed">{children}</div>
      </div>
    </section>
  );
}

export function CaseEnd({ game, next, invite }: { game: Game; next: Game; invite: string }) {
  return (
    <div className="bg-blue text-cream">
      <div className="gutter py-20 md:py-28">
        <p className="shout-2 max-w-[13ch]">{invite}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <PlayButton href={game.itch} game={game.title}>
            Play free on itch.io
          </PlayButton>
          <Link href={next.href} className="btn btn-line">
            Next: {next.title}
          </Link>
        </div>
      </div>
    </div>
  );
}
