import Image from "next/image";
import Link from "next/link";
import { landingImages, siteConfig } from "@/lib/site";

export function Hero() {
  return (
    <section className="relative isolate min-h-[min(92svh,640px)] overflow-hidden bg-navy text-white sm:min-h-[min(100svh-3.5rem,720px)]">
      <Image
        src={landingImages.hero}
        alt="Gamlish product visual"
        fill
        priority
        className="ken-burns object-cover object-[70%_30%] opacity-55 sm:object-[center_30%] sm:opacity-60"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/70 to-navy/35 sm:bg-gradient-to-r sm:from-navy sm:via-navy/75 sm:to-navy/20" />
      <div className="breathe absolute inset-0 bg-[radial-gradient(ellipse_at_80%_30%,rgba(78,180,232,0.35),transparent_50%)]" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-navy to-transparent" />

      <div className="section-pad container-site relative flex min-h-[min(92svh,640px)] flex-col justify-end pb-10 pt-16 sm:min-h-[min(100svh-3.5rem,720px)] sm:pb-12 md:pb-16">
        <p className="fade-up text-[0.65rem] font-bold uppercase tracking-[0.2em] text-light-blue sm:text-[0.72rem]">
          Founder and Full-Stack Developer
        </p>
        <h1 className="fade-up-delay font-display mt-3 max-w-[12ch] text-[clamp(2.25rem,9vw,4.75rem)] font-semibold leading-[1.02] tracking-tight sm:max-w-[14ch] sm:leading-[0.98]">
          {siteConfig.name}
        </h1>
        <p className="fade-up-delay-2 mt-4 max-w-xl text-[0.95rem] leading-relaxed text-white/85 sm:mt-5 sm:text-base md:text-lg">
          Building Gamlish, Bangladesh&apos;s first gamified English learning
          platform for learners who need practical English, not rote grammar.
        </p>
        <div className="fade-up-delay-2 mt-6 flex w-full flex-col gap-2.5 sm:mt-7 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
          <Link href="/gamlish" className="btn-primary">
            View case study
          </Link>
          <a
            href={siteConfig.links.gamlish}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost-light"
          >
            gamlish.com
          </a>
        </div>
      </div>
    </section>
  );
}
