"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";

/** Loads YouTube only after a click, so nothing is fetched from it before that. */
export function Trailer({ youtubeId, title, poster }: { youtubeId: string; title: string; poster: string }) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="relative aspect-video overflow-hidden rounded-xl bg-black">
      {playing ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      ) : (
        <button type="button" onClick={() => setPlaying(true)} className="trailer-button" aria-label={`Play: ${title}`}>
          <Image src={poster} alt="" fill sizes="(max-width: 768px) 100vw, 60vw" className="object-cover" />
          <span className="btn btn-play relative">
            <Play aria-hidden="true" className="h-5 w-5" fill="currentColor" />
            Watch the trailer
          </span>
        </button>
      )}
    </div>
  );
}
