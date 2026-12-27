"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { games } from "@/lib/site";
import { PlayButton } from "@/components/play-button";

const choices = [
  {
    id: "savannah",
    who: "The lion",
    line: "One whole life in the wild, from first hunt to last roar.",
    video: "/games/savannah/roar.mp4",
    poster: "/games/savannah/roar.webp",
    game: games.savannah,
  },
  {
    id: "harbor",
    who: "The hero",
    line: "He can fly faster than sound. The city has nobody else.",
    video: "/games/harbor/flight.mp4",
    poster: "/games/harbor/flight.webp",
    game: games.harbor,
  },
] as const;

type Choice = (typeof choices)[number]["id"];

/** A character select screen: the chosen side opens up and starts to move. */
export function PlayerSelect() {
  const [active, setActive] = useState<Choice>("savannah");

  return (
    <div className="select" data-active={active} id="games">
      {choices.map((choice) => (
        <article
          key={choice.id}
          className="select-side"
          data-side={choice.id}
          onPointerEnter={() => setActive(choice.id)}
          onFocus={() => setActive(choice.id)}
        >
          <Loop src={choice.video} poster={choice.poster} playing={active === choice.id} />
          <div className="select-plate">
            <h3 className="select-who">{choice.who}</h3>
            <p className="text-xl font-bold md:text-2xl">{choice.game.title}</p>
            <p className="mt-1 max-w-[34ch] text-lg leading-snug">{choice.line}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <PlayButton href={choice.game.itch} game={choice.game.title} />
              <Link href={choice.game.href} className="btn btn-quiet">
                How we made it
              </Link>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

function Loop({ src, poster, playing }: { src: string; poster: string; playing: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // On touch screens both sides are visible at once and nothing hovers, so both play.
    const touch = window.matchMedia("(hover: none)").matches;
    if (!still && (playing || touch)) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [playing]);

  return (
    <video ref={ref} className="select-video" src={src} poster={poster} muted loop playsInline preload="metadata" aria-hidden="true" tabIndex={-1} />
  );
}
