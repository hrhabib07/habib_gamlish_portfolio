import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CountUp } from "@/components/CountUp";
import { GamlishCarousel } from "@/components/GamlishCarousel";
import { Reveal } from "@/components/Reveal";
import { assets, siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Gamlish Case Study",
  description:
    "Case study: how MD Habibur Rahman founded and built Gamlish, Bangladesh's first gamified English learning platform, with Next.js, TypeScript, a 21-mission roadmap, 100+ users, and 40+ paid users before launch.",
  keywords: [
    "Gamlish case study",
    "Gamlish EdTech",
    "MD Habibur Rahman founder",
    "gamified English learning Bangladesh",
    "Next.js EdTech startup",
  ],
  alternates: {
    canonical: "/gamlish",
  },
  openGraph: {
    type: "article",
    title: "Gamlish Case Study | MD Habibur Rahman",
    description:
      "Founder case study: product design, curriculum, full-stack build, and launch of Gamlish.",
    url: `${siteConfig.url}/gamlish`,
    images: [
      {
        url: "/gamlish/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Gamlish case study by MD Habibur Rahman",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gamlish Case Study | MD Habibur Rahman",
    description:
      "Founder case study of Bangladesh's first gamified English learning platform.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const story = [
  {
    step: "01",
    title: "Problem",
    body: "Most English learning for Bengali speakers still leans on rote grammar. Learners memorize rules, then freeze in real conversations.",
  },
  {
    step: "02",
    title: "Insight",
    body: "People finish what feels like progress. Short missions, visible XP, and practical communication beat passive drills.",
  },
  {
    step: "03",
    title: "Solution",
    body: "Gamlish turns foundational English into a 4-week journey across 21 interactive missions designed for Bangladesh.",
  },
  {
    step: "04",
    title: "Role",
    body: "Solo technical founder: product design, branding, curriculum, full-stack engineering, and launch execution.",
  },
];

const stack = [
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Product design",
  "Curriculum design",
  "Brand system",
];

const execution = [
  {
    title: "Founded and shipped solo",
    body: "Started in Sylhet, January 2026. Built the web app from scratch while owning branding and content.",
  },
  {
    title: "Mission-based learning system",
    body: "Structured a complete roadmap: 4 weeks, 21 interactive missions, progress that learners can feel.",
  },
  {
    title: "Validated before and after launch",
    body: "40+ paid users before launch. 100+ users after going live on 1 August 2026.",
  },
  {
    title: "Curriculum rooted in teaching",
    body: "Years of English instruction and CEFR C1 fluency shaped a communication-first learning path.",
  },
];

const stats = [
  { end: 100, suffix: "+", label: "Users" },
  { end: 40, suffix: "+", label: "Paid before launch" },
  { end: 21, suffix: "", label: "Missions" },
  { end: 4, suffix: " weeks", label: "Journey" },
];

export default function GamlishPage() {
  const caseStudyLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Gamlish Case Study",
    description:
      "How MD Habibur Rahman founded and built Gamlish, Bangladesh's first gamified English learning platform.",
    author: {
      "@type": "Person",
      name: "MD Habibur Rahman",
      url: siteConfig.url,
    },
    datePublished: "2026-08-01",
    dateModified: new Date().toISOString().slice(0, 10),
    mainEntityOfPage: `${siteConfig.url}/gamlish`,
    about: {
      "@type": "SoftwareApplication",
      name: "Gamlish",
      url: siteConfig.links.gamlish,
      applicationCategory: "EducationalApplication",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(caseStudyLd) }}
      />
      <section className="relative isolate min-h-[min(82svh,620px)] overflow-hidden bg-navy text-white">
        <Image
          src={assets.gamlish.cover}
          alt="Gamlish product cover"
          fill
          priority
          className="ken-burns object-cover object-[center_28%] opacity-50"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/80 to-navy/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/20 to-navy/40" />
        <div className="breathe absolute inset-0 bg-[radial-gradient(ellipse_at_80%_35%,rgba(78,180,232,0.32),transparent_50%)]" />

        <div className="section-pad container-site relative flex min-h-[min(82svh,620px)] flex-col justify-end pb-12 pt-16 sm:pb-16">
          <Reveal>
            <p className="text-[0.68rem] font-bold uppercase tracking-[0.2em] text-light-blue">
              Case study
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <Image
                src={assets.logo}
                alt="Gamlish logo"
                width={48}
                height={48}
                className="h-11 w-11 object-contain"
              />
              <h1 className="font-display text-[clamp(2.6rem,7vw,4.5rem)] font-semibold leading-none tracking-tight">
                Gamlish
              </h1>
            </div>
            <p className="mt-3 text-sm font-semibold text-blue-bright sm:text-base">
              Bangladesh&apos;s first gamified English learning platform
            </p>
            <p className="mt-4 max-w-2xl text-[1.02rem] leading-relaxed text-white/80 sm:text-lg">
              A founder case study in product, curriculum, and full-stack
              execution. Built to make practical English engaging, affordable,
              and finishable.
            </p>
            <div className="mt-7 flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row sm:flex-wrap sm:gap-3">
              <a
                href={siteConfig.links.gamlish}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Visit gamlish.com
              </a>
              <Link href="/#contact" className="btn-ghost-light">
                Contact founder
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="relative overflow-hidden border-b border-blue/15 bg-white">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(78,180,232,0.08),transparent_40%,rgba(154,216,245,0.14))]"
        />
        <div className="section-pad container-site relative grid grid-cols-2 gap-6 py-8 sm:gap-8 md:grid-cols-4 md:py-10">
          {stats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 80}>
              <p className="font-display text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
                <CountUp
                  end={stat.end}
                  suffix={stat.suffix}
                  duration={1600 + i * 120}
                />
              </p>
              <p className="mt-1.5 text-[0.68rem] uppercase tracking-[0.14em] text-muted">
                {stat.label}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="surface-light py-16 sm:py-20 md:py-24">
        <div className="section-pad container-site relative">
          <Reveal className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-blue" />
              <p className="eyebrow">Product story</p>
            </div>
            <h2 className="font-display mt-3 text-[clamp(1.8rem,4vw,2.75rem)] font-semibold tracking-tight text-navy">
              From classroom friction to shippable product
            </h2>
            <p className="mt-4 text-[1.05rem] leading-relaxed text-muted">
              Gamlish started from a teaching problem: learners needed practice
              that felt alive. The product became the answer.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:gap-10">
            {story.map((item, i) => (
              <Reveal key={item.title} delay={100 + i * 90}>
                <article className="border-t border-navy/10 pt-5">
                  <p className="font-display text-sm font-semibold text-blue">
                    {item.step}
                  </p>
                  <h3 className="font-display mt-2 text-xl font-semibold tracking-tight text-navy sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[0.98rem] leading-relaxed text-muted sm:text-[1.02rem]">
                    {item.body}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-navy py-16 text-white sm:py-20 md:py-24">
        <div
          aria-hidden
          className="breathe-slow pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(78,180,232,0.22),transparent_50%)]"
        />
        <div className="section-pad container-site relative">
          <Reveal className="mx-auto max-w-3xl text-center">
            <div className="flex items-center justify-center gap-3">
              <span className="h-px w-8 bg-blue" />
              <p className="text-[0.68rem] font-bold uppercase tracking-[0.2em] text-light-blue">
                Product tour
              </p>
              <span className="h-px w-8 bg-blue" />
            </div>
            <h2 className="font-display mt-3 text-[clamp(1.8rem,4vw,2.75rem)] font-semibold tracking-tight">
              Every screen, in motion
            </h2>
            <p className="mt-4 text-[1.02rem] leading-relaxed text-white/70">
              Cover, leaderboard, missions, learning flow, and founder wall.
              Browse the live product visuals below.
            </p>
          </Reveal>

          <Reveal delay={140} className="mt-10 sm:mt-12">
            <GamlishCarousel size="large" showCaption={false} />
          </Reveal>
        </div>
      </section>

      <section className="border-y border-blue/15 bg-white py-16 sm:py-20">
        <div className="section-pad container-site grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-16">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-blue" />
              <p className="eyebrow">Stack and craft</p>
            </div>
            <h2 className="font-display mt-3 text-[clamp(1.7rem,3.5vw,2.4rem)] font-semibold tracking-tight text-navy">
              Built end to end
            </h2>
            <p className="mt-4 leading-relaxed text-muted">
              One founder across product, curriculum, brand, and code. The same
              stack powers this portfolio.
            </p>
          </Reveal>

          <Reveal delay={120}>
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {stack.map((item) => (
                <li
                  key={item}
                  className="border border-navy/10 bg-sky/40 px-4 py-3 text-sm font-semibold text-navy"
                >
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="surface-light py-16 sm:py-20 md:py-24">
        <div className="section-pad container-site relative max-w-3xl">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-blue" />
              <p className="eyebrow">Execution</p>
            </div>
            <h2 className="font-display mt-3 text-[clamp(1.7rem,3.5vw,2.4rem)] font-semibold tracking-tight text-navy">
              What it took to launch
            </h2>
          </Reveal>

          <div className="relative mt-10 space-y-0">
            <span
              aria-hidden
              className="absolute bottom-4 left-[0.85rem] top-4 w-px bg-gradient-to-b from-blue via-light-blue to-navy/10 sm:left-[1.05rem]"
            />
            {execution.map((item, index) => (
              <Reveal
                key={item.title}
                delay={100 + index * 90}
                className={`relative grid grid-cols-[2.2rem_1fr] gap-4 py-5 sm:grid-cols-[3.2rem_1fr] sm:gap-5 sm:py-6 ${
                  index < execution.length - 1 ? "border-b border-line" : ""
                }`}
              >
                <div className="relative z-[1] flex justify-center pt-1">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-navy text-[0.62rem] font-semibold text-light-blue ring-4 ring-sky sm:h-8 sm:w-8">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-navy sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[0.98rem] leading-relaxed text-muted">
                    {item.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={200} className="mt-10 flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row sm:gap-3">
            <a
              href={siteConfig.links.gamlish}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Explore live platform
            </a>
            <Link href="/" className="btn-ghost-dark">
              Back to portfolio
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="relative overflow-hidden bg-navy py-14 text-white sm:py-16">
        <div
          aria-hidden
          className="breathe pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_50%,rgba(78,180,232,0.2),transparent_45%)]"
        />
        <div className="section-pad container-site relative">
          <Reveal className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-xl">
              <p className="text-[0.68rem] font-bold uppercase tracking-[0.2em] text-light-blue">
                Next step
              </p>
              <h2 className="font-display mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                Want to collaborate on Gamlish or similar EdTech?
              </h2>
            </div>
            <Link href="/#contact" className="btn-primary shrink-0">
              Email Habib
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
