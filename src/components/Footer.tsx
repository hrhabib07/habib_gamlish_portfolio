import Link from "next/link";
import { siteConfig } from "@/lib/site";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(78,180,232,0.16),transparent_45%)]"
      />
      <div className="section-pad container-site relative flex flex-col gap-5 border-t border-blue/20 py-7 sm:py-8 md:flex-row md:items-center md:justify-between">
        <div className="text-center md:text-left">
          <p className="text-sm text-white/60">
            © {new Date().getFullYear()} {siteConfig.name}
            <span className="hidden sm:inline"> · {siteConfig.location}</span>
          </p>
          <p className="mt-1 text-xs text-white/40">
            Founder of Gamlish · Full-Stack Developer
          </p>
        </div>
        <nav
          aria-label="Footer"
          className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-white/75 md:justify-end"
        >
          <Link href="/gamlish" className="transition hover:text-light-blue">
            Case study
          </Link>
          <a
            href={siteConfig.links.linkedin}
            target="_blank"
            rel="noopener noreferrer me"
            className="transition hover:text-light-blue"
          >
            LinkedIn
          </a>
          <a
            href={siteConfig.links.github}
            target="_blank"
            rel="noopener noreferrer me"
            className="transition hover:text-light-blue"
          >
            GitHub
          </a>
          <a
            href={`mailto:${siteConfig.email}`}
            className="transition hover:text-light-blue"
          >
            Email
          </a>
          <a href="/llms.txt" className="transition hover:text-light-blue">
            llms.txt
          </a>
          <a href="/profile.json" className="transition hover:text-light-blue">
            profile.json
          </a>
          <a href="/sitemap.xml" className="transition hover:text-light-blue">
            Sitemap
          </a>
        </nav>
      </div>
    </footer>
  );
}
