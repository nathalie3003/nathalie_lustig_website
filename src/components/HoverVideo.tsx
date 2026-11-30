"use client";

import { useEffect, useRef, useState } from "react";

// A muted demo clip layered over a project's still screenshot. On devices with
// a pointer it plays while the project row is hovered and rewinds on leave; on
// touch devices it plays while the card is on screen. With reduced motion it
// only ever plays on hover, never on its own.
export function HoverVideo({ src }: { src: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [showing, setShowing] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    const play = () => {
      if (video.preload !== "auto") video.preload = "auto";
      video.play().catch(() => {});
    };
    const stop = () => {
      video.pause();
      setShowing(false);
      video.currentTime = 0;
    };

    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (canHover) {
      const row = video.closest(".offdesk-row") ?? video.parentElement;
      if (!row) return;
      row.addEventListener("pointerenter", play);
      row.addEventListener("pointerleave", stop);
      return () => {
        row.removeEventListener("pointerenter", play);
        row.removeEventListener("pointerleave", stop);
      };
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? play() : stop()),
      { threshold: 0.6 },
    );
    io.observe(video);
    return () => io.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      className={`offdesk-video${showing ? " is-showing" : ""}`}
      src={src}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      tabIndex={-1}
      onPlaying={() => setShowing(true)}
    />
  );
}
