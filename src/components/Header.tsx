"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { siteConfig } from "@/lib/site";

const nav = [
  { href: "/#work", label: "Work" },
  { href: "/gamlish", label: "Gamlish" },
  { href: "/#leadership", label: "Leadership" },
  { href: "/#path", label: "Background" },
  { href: "/#contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-blue/25 bg-navy/95 text-white shadow-[0_8px_30px_-18px_rgba(78,180,232,0.55)] backdrop-blur-md">
      <div className="section-pad container-site flex h-14 items-center justify-between gap-3">
        <Link
          href="/"
          className="font-display shrink-0 text-[1.05rem] font-semibold tracking-tight"
          onClick={() => setOpen(false)}
        >
          {siteConfig.shortName}
          <span className="text-blue">.</span>gamlish
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-7 text-[0.82rem] font-medium text-white/80 md:flex"
        >
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="transition hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`mailto:${siteConfig.email}`}
            className="hidden rounded-full bg-white px-3.5 py-1.5 text-[0.82rem] font-semibold text-navy transition hover:bg-light-blue sm:inline-flex"
          >
            Email
          </a>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? "Close" : "Menu"}</span>
            <span className="relative block h-3.5 w-4">
              <span
                className={`absolute left-0 block h-0.5 w-4 bg-white transition ${
                  open ? "top-1.5 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 top-1.5 block h-0.5 w-4 bg-white transition ${
                  open ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute left-0 block h-0.5 w-4 bg-white transition ${
                  open ? "top-1.5 -rotate-45" : "top-3"
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        className={`border-t border-white/10 bg-navy md:hidden ${
          open ? "block" : "hidden"
        }`}
      >
        <nav
          aria-label="Mobile"
          className="section-pad container-site flex flex-col gap-1 py-3"
        >
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-3 text-base font-medium text-white/90 transition hover:bg-white/5"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <a
            href={`mailto:${siteConfig.email}`}
            className="btn-primary mt-2 text-center"
            onClick={() => setOpen(false)}
          >
            {siteConfig.email}
          </a>
        </nav>
      </div>
    </header>
  );
}
