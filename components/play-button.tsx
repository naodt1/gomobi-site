import { ArrowUpRight } from "lucide-react";

export function PlayButton({ href, game, children = "Play free" }: { href: string; game: string; children?: string }) {
  return (
    <a href={href} className="btn btn-play" aria-label={`${children}: ${game} on itch.io`}>
      {children}
      <ArrowUpRight aria-hidden="true" className="h-5 w-5" strokeWidth={2.5} />
    </a>
  );
}
