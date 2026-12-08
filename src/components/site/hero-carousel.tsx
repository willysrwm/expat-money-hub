// FILE LOCATION: src/components/site/hero-carousel.tsx — homepage hero image carousel.
// Auto-rotating illustrations (public/hero-1.jpg, hero-2.jpg, hero-3.jpg).
// Pauses on hover; disables auto-rotation when the user prefers reduced motion.
"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const SLIDES = [
  {
    src: "/hero-1.jpg",
    alt: "Illustration of a newcomer arriving in a new city with a banking app on their phone",
    kicker: "Start from zero",
    caption: "Open accounts without a credit history",
  },
  {
    src: "/hero-2.jpg",
    alt: "Illustration of money being sent across the globe to family",
    kicker: "Send money home",
    caption: "See the real cost of every corridor",
  },
  {
    src: "/hero-3.jpg",
    alt: "Illustration of multi-currency cards, coins and a growing plant",
    kicker: "Grow it, slowly",
    caption: "Beginner-safe investing setups",
  },
];

const ROTATE_MS = 5000;

export function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reduceMotion.current = mq.matches;
  }, []);

  const next = useCallback(() => {
    setIndex((i) => (i + 1) % SLIDES.length);
  }, []);

  useEffect(() => {
    if (paused || reduceMotion.current) return;
    const id = setInterval(next, ROTATE_MS);
    return () => clearInterval(id);
  }, [paused, next]);

  return (
    <div
      className="relative w-full overflow-hidden rounded-2xl border bg-card shadow-lg"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      role="region"
      aria-label="Featured topics carousel"
    >
      <div className="relative aspect-[7/4] w-full">
        {SLIDES.map((slide, i) => (
          <figure
            key={slide.src}
            className={`absolute inset-0 transition-opacity duration-700 ${
              i === index ? "opacity-100" : "opacity-0"
            }`}
            aria-hidden={i !== index}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={slide.src}
              alt={slide.alt}
              className="size-full object-cover"
              loading={i === 0 ? "eager" : "lazy"}
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 pt-12 text-white">
              <p className="text-xs font-semibold uppercase tracking-wide text-white/85">
                {slide.kicker}
              </p>
              <p className="text-sm font-medium sm:text-base">{slide.caption}</p>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="absolute right-3 top-3 flex gap-1.5">
        {SLIDES.map((slide, i) => (
          <button
            key={slide.src}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Show slide ${i + 1}: ${slide.kicker}`}
            className={`size-2.5 rounded-full transition-colors ${
              i === index ? "bg-white" : "bg-white/50 hover:bg-white/80"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
