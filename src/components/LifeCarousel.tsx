"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { lifeShots } from "@/content/life";

// How long each photo holds before the next fades in. The fade itself is
// 900ms (see .life-img in about.css), so this leaves about 2.5s fully shown.
const HOLD_MS = 3500;

// One frame that fades through the life photos on its own. No controls: the
// caption appears on hover (always shown on touch screens), and hovering holds
// the current photo so the caption you are reading doesn't change under you.
export function LifeCarousel() {
  const [index, setIndex] = useState(0);
  const paused = useRef(false);

  useEffect(() => {
    // Reduced motion: stay on the first photo rather than cycling.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (!paused.current) setIndex((i) => (i + 1) % lifeShots.length);
    }, HOLD_MS);
    return () => window.clearInterval(id);
  }, []);

  const current = lifeShots[index];

  return (
    <figure
      className="life"
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
    >
      <div className="life-frame">
        {lifeShots.map((shot, i) => (
          <Image
            key={shot.src}
            src={shot.src}
            alt={i === index ? shot.alt : ""}
            aria-hidden={i === index ? undefined : true}
            fill
            sizes="(max-width: 940px) 420px, 340px"
            priority={i === 0}
            // The set auto-advances within seconds, so lazy loading would risk
            // a blank frame while the next one decodes. They all share one
            // frame and are all requested anyway.
            loading={i === 0 ? undefined : "eager"}
            className={`life-img${i === index ? " is-on" : ""}`}
            style={shot.position ? { objectPosition: shot.position } : undefined}
          />
        ))}
      </div>
      <figcaption className="life-caption">{current.caption}</figcaption>
    </figure>
  );
}
