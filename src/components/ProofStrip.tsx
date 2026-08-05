import { proofPoints } from "@/lib/site";

export function ProofStrip() {
  return (
    <section
      aria-label="Credibility highlights"
      className="relative overflow-hidden border-b border-blue/20 bg-white"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(78,180,232,0.1),transparent_30%,transparent_70%,rgba(154,216,245,0.18))]"
      />
      <div className="section-pad container-site relative py-4 sm:py-5">
        <ul className="grid grid-cols-2 gap-x-4 gap-y-3 sm:flex sm:flex-wrap sm:items-center sm:justify-between sm:gap-6">
          {proofPoints.map((point) => (
            <li
              key={point}
              className="flex items-center gap-2.5 text-[0.8rem] font-semibold tracking-wide text-navy sm:text-[0.88rem]"
            >
              <span
                aria-hidden
                className="pulse-dot h-1.5 w-1.5 shrink-0 rounded-full bg-blue"
              />
              {point}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
