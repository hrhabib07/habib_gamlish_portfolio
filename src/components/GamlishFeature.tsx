import Image from "next/image";
import Link from "next/link";
import { CountUp } from "@/components/CountUp";
import { GamlishCarousel } from "@/components/GamlishCarousel";
import { Reveal } from "@/components/Reveal";
import { landingImages, siteConfig } from "@/lib/site";

const stats = [
  { end: 100, suffix: "+", label: "Users" },
  { end: 40, suffix: "+", label: "Paid before launch" },
  { end: 21, suffix: "", label: "Missions" },
  { end: 4, suffix: " weeks", label: "Journey" },
];

export function GamlishFeature() {
  return (
    <section
      id="work"
      className="relative isolate scroll-mt-20 overflow-hidden bg-sky text-navy"
    >
      <Image
        src={landingImages.work}
        alt=""
        fill
        aria-hidden
        className="ken-burns object-cover object-top opacity-35"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-white via-white/92 to-white/70" />
      <div className="absolute inset-0 bg-gradient-to-t from-sky/90 via-transparent to-white/80" />
      <div className="breathe absolute inset-0 bg-[radial-gradient(ellipse_at_85%_40%,rgba(78,180,232,0.18),transparent_50%)]" />

      <div className="section-pad container-site relative py-16 sm:py-20 md:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-14 xl:gap-16">
          <Reveal className="max-w-xl">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-blue" />
              <p className="text-[0.68rem] font-bold uppercase tracking-[0.2em] text-blue">
                Featured product
              </p>
            </div>

            <div className="mt-5 flex items-center gap-3">
              <Image
                src="https://res.cloudinary.com/daqvhd097/image/upload/v1772646945/gamlish_logo-no-bg_rr1d5e.png"
                alt="Gamlish logo"
                width={44}
                height={44}
                className="h-10 w-10 object-contain sm:h-11 sm:w-11"
              />
              <h2 className="font-display text-[clamp(2.4rem,6vw,3.75rem)] font-semibold leading-none tracking-tight text-navy">
                Gamlish
              </h2>
            </div>

            <p className="mt-2 text-sm font-semibold text-blue sm:text-base">
              Bangladesh&apos;s first gamified English learning platform
            </p>

            <p className="mt-5 max-w-md text-[1.02rem] leading-relaxed text-muted sm:text-[1.08rem]">
              Practical English through missions, not rote grammar. Built end to
              end as a solo technical founder across product, branding,
              curriculum, and code.
            </p>

            <div className="mt-9 grid grid-cols-2 gap-x-6 gap-y-6 border-y border-navy/10 py-6 sm:grid-cols-4 sm:gap-4">
              {stats.map((stat, i) => (
                <div key={stat.label}>
                  <p className="font-display text-3xl font-semibold tracking-tight text-navy sm:text-[1.85rem] md:text-3xl">
                    <CountUp
                      end={stat.end}
                      suffix={stat.suffix}
                      duration={1600 + i * 120}
                    />
                  </p>
                  <p className="mt-1.5 text-[0.68rem] uppercase tracking-[0.14em] text-muted">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row sm:flex-wrap sm:gap-3">
              <Link href="/gamlish" className="btn-primary">
                Full case study
              </Link>
              <a
                href={siteConfig.links.gamlish}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost-dark"
              >
                Open gamlish.com
              </a>
            </div>
          </Reveal>

          <Reveal delay={160}>
            <GamlishCarousel />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
