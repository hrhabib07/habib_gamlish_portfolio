"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { gamlishSlides } from "@/lib/site";

type GamlishCarouselProps = {
  size?: "default" | "large";
  showCaption?: boolean;
};

export function GamlishCarousel({
  size = "default",
  showCaption = true,
}: GamlishCarouselProps) {
  const [index, setIndex] = useState(0);
  const total = gamlishSlides.length;
  const current = gamlishSlides[index];
  const isLarge = size === "large";

  const goTo = useCallback(
    (next: number) => {
      setIndex(((next % total) + total) % total);
    },
    [total],
  );

  const previous = useCallback(() => goTo(index - 1), [goTo, index]);
  const next = useCallback(() => goTo(index + 1), [goTo, index]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((value) => (value + 1) % total);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [index, total]);

  return (
    <div
      className={`relative mx-auto w-full ${
        isLarge ? "max-w-5xl" : "max-w-lg lg:max-w-none"
      }`}
    >
      <div
        aria-hidden
        className={`absolute rounded-[1.5rem] bg-gradient-to-br from-blue/25 via-light-blue/15 to-transparent blur-2xl ${
          isLarge ? "-inset-4 sm:-inset-8" : "-inset-6 sm:-inset-8"
        }`}
      />

      <div
        className="relative overflow-hidden rounded-[1.1rem] border border-navy/10 bg-white shadow-[0_30px_70px_-28px_rgba(12,23,42,0.35)]"
        aria-roledescription="carousel"
        aria-label="Gamlish product screenshots"
      >
        <div className="flex items-center gap-2 border-b border-navy/8 bg-sky/60 px-3.5 py-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/80" />
          <span className="ml-2 truncate text-[0.7rem] text-muted">
            {current.caption}
          </span>
          <span className="ml-auto text-[0.68rem] font-medium text-navy/45">
            {index + 1}/{total}
          </span>
        </div>

        <div
          className={`img-frame relative ${
            isLarge ? "aspect-[16/9] sm:aspect-[16/10]" : "aspect-[16/11]"
          }`}
        >
          {gamlishSlides.map((slide, slideIndex) => (
            <Image
              key={slide.src}
              src={slide.src}
              alt={`Gamlish ${slide.label}`}
              fill
              className={`object-cover object-top transition-opacity duration-500 ${
                slideIndex === index ? "opacity-100" : "opacity-0"
              }`}
              sizes={
                isLarge
                  ? "(max-width: 1024px) 100vw, 960px"
                  : "(max-width: 1024px) 100vw, 560px"
              }
              priority={slideIndex === 0}
            />
          ))}
        </div>

        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-navy/55 via-navy/10 to-transparent p-3 pt-12 sm:p-4">
          <p className="text-xs font-semibold tracking-wide text-white sm:text-sm">
            {current.label}
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={previous}
              aria-label="Previous screenshot"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/30 bg-white/15 text-white backdrop-blur-sm transition hover:bg-white/25 sm:h-9 sm:w-9"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next screenshot"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/30 bg-white/15 text-white backdrop-blur-sm transition hover:bg-white/25 sm:h-9 sm:w-9"
            >
              ›
            </button>
          </div>
        </div>
      </div>

      {isLarge && (
        <div className="mt-4 grid grid-cols-5 gap-2 sm:gap-3">
          {gamlishSlides.map((slide, slideIndex) => (
            <button
              key={slide.src}
              type="button"
              onClick={() => goTo(slideIndex)}
              aria-label={`Show ${slide.label}`}
              className={`img-frame relative aspect-[16/10] overflow-hidden ring-2 transition ${
                slideIndex === index
                  ? "ring-blue"
                  : "ring-transparent opacity-70 hover:opacity-100"
              }`}
            >
              <Image
                src={slide.src}
                alt=""
                fill
                className="object-cover object-top"
                sizes="120px"
              />
            </button>
          ))}
        </div>
      )}

      <div className="mt-4 flex items-center justify-between gap-3">
        {showCaption ? (
          <p className="text-xs tracking-wide text-muted">
            Live product · Launched 1 August 2026
          </p>
        ) : (
          <span />
        )}
        <div className="flex items-center gap-1.5" role="tablist" aria-label="Slides">
          {gamlishSlides.map((slide, slideIndex) => (
            <button
              key={slide.src}
              type="button"
              role="tab"
              aria-selected={slideIndex === index}
              aria-label={`Show ${slide.label}`}
              onClick={() => goTo(slideIndex)}
              className={`h-1.5 rounded-full transition-all ${
                slideIndex === index
                  ? "w-5 bg-blue"
                  : "w-1.5 bg-navy/20 hover:bg-navy/35"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
