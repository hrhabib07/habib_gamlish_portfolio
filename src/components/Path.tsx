import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { landingImages } from "@/lib/site";

const milestones = [
  {
    period: "2022",
    title: "English Language Instructor",
    detail: "Sylhet · Private mentorship and small batches",
    note: "Practical communication for Bengali speakers. Progress tracking that later became Gamlish curriculum.",
  },
  {
    period: "C1",
    title: "IELTS Certified",
    detail: "CEFR C1 Advanced English",
    note: "Domain fluency that shapes how learning paths are designed, not just taught.",
  },
  {
    period: "2028",
    title: "B.Sc. in CSE",
    detail: "Metropolitan University · Expected May 2028",
    note: "Engineering depth behind every product decision, shipped while building Gamlish.",
  },
];

export function Path() {
  return (
    <section
      id="path"
      className="surface-light relative scroll-mt-20 overflow-hidden py-16 sm:py-20 md:py-24"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_100%_0%,rgba(102,187,231,0.16),transparent_55%)]"
      />
      <div
        aria-hidden
        className="breathe pointer-events-none absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-light-blue/25 blur-3xl"
      />

      <div className="section-pad container-site relative">
        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16 xl:gap-20">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-blue" />
              <p className="eyebrow !text-[0.68rem]">Background</p>
            </div>

            <h2 className="font-display mt-4 max-w-[11ch] text-[clamp(2rem,5vw,3.25rem)] font-semibold leading-[1.05] tracking-tight text-navy">
              The path behind the product
            </h2>

            <p className="mt-5 max-w-md text-[1.02rem] leading-relaxed text-muted sm:text-[1.08rem]">
              Teaching came first. Engineering followed. Gamlish is where both
              meet: practical English, built as software learners actually
              finish.
            </p>

            <ol className="relative mt-10 space-y-0">
              <span
                aria-hidden
                className="absolute bottom-3 left-[0.85rem] top-3 w-px bg-gradient-to-b from-blue via-light-blue to-navy/15 sm:left-[1.05rem]"
              />

              {milestones.map((item, index) => (
                <li
                  key={item.title}
                  className={`relative grid grid-cols-[2.2rem_1fr] gap-4 py-5 sm:grid-cols-[3.2rem_1fr] sm:gap-5 sm:py-6 ${
                    index < milestones.length - 1 ? "border-b border-line" : ""
                  }`}
                >
                  <div className="relative z-[1] flex justify-center pt-1">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-navy text-[0.62rem] font-semibold tracking-wide text-light-blue ring-4 ring-sky sm:h-8 sm:w-8 sm:text-[0.68rem]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <Reveal delay={120 + index * 110} className="min-w-0">
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <span className="font-display text-sm font-semibold text-blue">
                        {item.period}
                      </span>
                      <h3 className="font-display text-lg font-semibold tracking-tight text-navy sm:text-xl">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-1 text-sm text-muted">{item.detail}</p>
                    <p className="mt-2 max-w-md text-[0.92rem] leading-relaxed text-navy/75 sm:text-[0.95rem]">
                      {item.note}
                    </p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal delay={160} className="relative lg:sticky lg:top-24">
            <div
              aria-hidden
              className="absolute -right-3 top-6 hidden h-[88%] w-[92%] bg-gradient-to-br from-blue/35 to-navy/20 sm:block lg:-right-5"
            />
            <figure className="relative">
              <div className="img-frame relative aspect-[4/5] max-h-[34rem] w-full shadow-[0_28px_70px_-32px_rgba(12,23,42,0.55)] ring-1 ring-navy/10 sm:aspect-[5/6]">
                <Image
                  src={landingImages.path}
                  alt="Habib receiving recognition at BYLC graduation"
                  fill
                  className="object-cover object-[center_20%]"
                  sizes="(max-width: 1024px) 100vw, 480px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/10 to-transparent" />
                <figcaption className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <p className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-light-blue">
                    BYLC BBLT
                  </p>
                  <p className="font-display mt-1.5 text-xl font-semibold tracking-tight text-white sm:text-2xl">
                    Leadership that stays with the work
                  </p>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/75">
                    Graduated July 2026. Adaptive leadership and real community
                    practice, carried into how Gamlish is built and taught.
                  </p>
                </figcaption>
              </div>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
