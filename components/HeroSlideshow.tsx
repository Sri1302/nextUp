"use client";

import { useEffect, useState } from "react";

// Homepage hero: a real creator for each kind of creator, crossfading every few seconds,
// with the headline's last word matching the photo ("Your fans pick your next recipe.").
// Photos from Pexels (Pexels License) and Unsplash (Unsplash License, stage photo by Gonzalo Poblete).
const SLIDES: { src: string; word: string; pos: string; posM?: string }[] = [
  { src: "/img/hero-vlog.jpg", word: "vlog", pos: "50% 50%", posM: "72% 50%" },
  { src: "/img/hero-travel.jpg", word: "trip", pos: "60% 55%" },
  { src: "/img/hero-tech.jpg", word: "review", pos: "40% 40%" },
  { src: "/img/hero-gaming.jpg", word: "stream", pos: "35% 40%", posM: "45% 40%" },
  { src: "/img/hero-music.jpg", word: "song", pos: "50% 35%" },
  { src: "/img/hero-food.jpg", word: "recipe", pos: "50% 50%" },
  { src: "/img/hero-fitness.jpg", word: "workout", pos: "50% 60%" },
  { src: "/img/hero-style.jpg", word: "look", pos: "40% 40%", posM: "34% 40%" },
];
const INTERVAL_MS = 3500;

export default function HeroSlideshow({ children }: { children: React.ReactNode }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setActive((i) => (i + 1) % SLIDES.length), INTERVAL_MS);
    return () => clearInterval(t);
  }, []);

  return (
    <>
      <div className="hb-slides" aria-hidden>
        {SLIDES.map((s, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={s.src}
            src={s.src}
            alt=""
            className={i === active ? "on" : ""}
            style={{ "--pos": s.pos, "--pos-m": s.posM ?? s.pos } as React.CSSProperties}
            loading={i < 2 ? "eager" : "lazy"}
          />
        ))}
      </div>
      <div className="hb-hero-shade" />
      <div className="hb-hero-inner">
        <h1>
          Your fans pick
          <span className="hb-line2">
            your next{" "}
            <em key={active} className="hb-word">
              {SLIDES[active].word}.
            </em>
          </span>
        </h1>
        {children}
      </div>
    </>
  );
}
