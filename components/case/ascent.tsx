"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const stops = [
  {
    place: "The street",
    text: "Traffic, joggers, ambulances. People stop and stare when you land.",
    image: "/games/harbor/street.webp",
  },
  {
    place: "The skyline",
    text: "Jump, hold, and the rooftops are under your boots.",
    image: "/games/harbor/skyline.webp",
  },
  {
    place: "The clouds",
    text: "Punch through one faster than sound and the boom tears a hole in it.",
    image: "/games/harbor/clouds.webp",
  },
  {
    place: "The edge of space",
    text: "The world curves away, the stars come out, and it goes quiet.",
    image: "/games/harbor/orbit.webp",
  },
];

/** Scrolling down flies you up: street, skyline, clouds, orbit. */
export function Ascent() {
  const track = useRef<HTMLDivElement>(null);
  const [stop, setStop] = useState(0);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      const distance = el.offsetHeight - window.innerHeight;
      const progress = Math.min(1, Math.max(0, -el.getBoundingClientRect().top / distance));
      const height = progress * (stops.length - 1);
      el.style.setProperty("--height", height.toFixed(3));
      setStop(Math.round(height));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div ref={track} className="ascent">
      <div className="ascent-stage">
        {stops.map((s, i) => (
          <figure key={s.place} className="ascent-scene" data-current={stop === i} style={{ "--i": i } as React.CSSProperties}>
            <Image src={s.image} alt="" fill sizes="100vw" className="object-cover" />
            <figcaption className="ascent-caption">
              <span className="ascent-place">{s.place}</span>
              <span className="mt-2 block max-w-[34ch] text-xl leading-snug md:text-2xl">{s.text}</span>
            </figcaption>
          </figure>
        ))}
        <div className="ascent-rail" aria-hidden="true" />
      </div>
    </div>
  );
}
