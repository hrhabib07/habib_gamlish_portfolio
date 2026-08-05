import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { landingImages, siteConfig } from "@/lib/site";

export function Contact() {
  return (
    <section
      id="contact"
      className="relative scroll-mt-20 overflow-hidden border-t border-blue/20 bg-navy text-white"
    >
      <div
        aria-hidden
        className="breathe-slow pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_0%,rgba(78,180,232,0.28),transparent_45%),radial-gradient(ellipse_at_90%_80%,rgba(154,216,245,0.12),transparent_40%)]"
      />

      <div className="section-pad container-site relative grid items-center gap-8 py-14 sm:gap-10 sm:py-16 md:grid-cols-[200px_1fr] md:gap-12 md:py-20">
        <Reveal>
          <div className="img-frame relative mx-auto aspect-square w-36 overflow-hidden rounded-full ring-4 ring-blue/30 shadow-[0_0_40px_rgba(78,180,232,0.35)] sm:w-44 md:mx-0 md:w-full">
            <Image
              src={landingImages.contact}
              alt="Portrait of MD Habibur Rahman"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 176px, 220px"
            />
          </div>
        </Reveal>

        <Reveal delay={120} className="text-center md:text-left">
          <p className="text-[0.7rem] font-bold uppercase tracking-[0.2em] text-light-blue">
            Contact
          </p>
          <h2 className="font-display mx-auto mt-2 max-w-xl text-[1.65rem] font-semibold tracking-tight sm:text-3xl md:mx-0 md:text-4xl">
            Building in public. Happy to talk product, partnerships, or
            feedback.
          </h2>
          <p className="mt-3 text-sm text-white/70 sm:text-base">
            Email only. Based in {siteConfig.location}.
          </p>
          <div className="mt-6 flex flex-col gap-2.5 sm:mt-7 sm:flex-row sm:flex-wrap sm:justify-center md:justify-start">
            <a
              href={`mailto:${siteConfig.email}`}
              className="btn-primary break-all"
            >
              {siteConfig.email}
            </a>
            <a
              href={siteConfig.links.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost-light"
            >
              Resume
            </a>
            <a
              href={siteConfig.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost-light"
            >
              LinkedIn
            </a>
            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost-light"
            >
              GitHub
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
