import Image from "next/image";
import { CountUp } from "@/components/CountUp";
import { Reveal } from "@/components/Reveal";
import { landingImages } from "@/lib/site";

const outcomes = [
  { end: 250, suffix: "+", label: "People reached" },
  { end: 50, suffix: "+", label: "Field hours" },
  { end: 30, suffix: "+", label: "Direct talks" },
  { end: 10, suffix: "", label: "Team members" },
];

export function Leadership() {
  return (
    <section
      id="leadership"
      className="relative isolate scroll-mt-20 overflow-hidden bg-navy text-white"
    >
      <Image
        src={landingImages.leadership}
        alt=""
        fill
        aria-hidden
        className="ken-burns object-cover object-[center_35%] opacity-45"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/85 to-navy/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/30 to-navy/55" />
      <div className="breathe-slow absolute inset-0 bg-[radial-gradient(ellipse_at_70%_60%,rgba(78,180,232,0.28),transparent_50%)]" />

      <div className="section-pad container-site relative py-16 sm:py-20 md:py-24">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-end lg:gap-16">
          <Reveal className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-3">
              <span className="h-px w-8 bg-blue" />
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-light-blue">
                Leadership
              </p>
              <span className="hidden text-white/25 sm:inline">·</span>
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-white/55">
                Save Flowers · BYLC
              </p>
            </div>

            <h2 className="font-display mt-5 max-w-[14ch] text-[clamp(2.15rem,5.5vw,3.5rem)] font-semibold leading-[1.05] tracking-tight">
              Leadership that shows up in the field
            </h2>

            <p className="mt-5 max-w-xl text-[1.02rem] leading-relaxed text-white/75 sm:text-[1.1rem]">
              Co-led a grassroots initiative to reduce excessive screen use
              among children and promote active habits. In two weeks, a
              10-person team turned strategy into real conversations with
              families and youth across the community.
            </p>

            <p className="mt-4 max-w-xl text-[0.95rem] leading-relaxed text-white/55 sm:text-base">
              24 June to 9 July 2026. The same execution mindset now shapes how
              I build Gamlish: listen locally, ship fast, measure what matters.
            </p>

            <div className="mt-9 grid grid-cols-2 gap-x-5 gap-y-6 border-t border-white/15 pt-7 sm:grid-cols-4 sm:gap-4">
              {outcomes.map((item, i) => (
                <Reveal key={item.label} delay={120 + i * 90}>
                  <p className="font-display text-3xl font-semibold tracking-tight text-white sm:text-[1.9rem] md:text-3xl">
                    <CountUp
                      end={item.end}
                      suffix={item.suffix}
                      duration={1700 + i * 150}
                    />
                  </p>
                  <p className="mt-1.5 text-[0.68rem] uppercase tracking-[0.14em] text-white/50">
                    {item.label}
                  </p>
                </Reveal>
              ))}
            </div>
          </Reveal>

          <Reveal delay={180} className="relative lg:justify-self-end lg:self-stretch">
            <div className="float-soft flex h-full flex-col justify-between gap-8 border border-white/15 bg-white/[0.06] p-6 backdrop-blur-md sm:p-7 lg:max-w-sm">
              <div>
                <p className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-light-blue">
                  Proof of practice
                </p>
                <p className="font-display mt-3 text-xl font-semibold tracking-tight text-white sm:text-2xl">
                  From classroom theory to community action
                </p>
                <p className="mt-3 text-sm leading-relaxed text-white/65">
                  Personally logged 50+ fieldwork hours and spoke with 30+ youth
                  and parents to run engagement strategies on the ground.
                </p>
              </div>

              <div className="border-t border-white/12 pt-5">
                <p className="font-display text-lg font-semibold text-white">
                  BYLC BBLT Graduate
                </p>
                <p className="mt-1 text-sm text-white/55">
                  Bangladesh Youth Leadership Center · 11 July 2026
                </p>
                <p className="mt-3 text-sm leading-relaxed text-white/65">
                  Adaptive leadership, communication, conflict resolution, and
                  project management under real constraints.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
