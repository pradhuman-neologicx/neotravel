import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const PILLARS = [
  {
    number: "01",
    title: "People before places",
    body: "Our guides and drivers aren’t a hand-off. They’re the storytellers who make each city feel like yours.",
  },
  {
    number: "02",
    title: "Planned, not packaged",
    body: "We listen first, then shape a route around how you like to travel — with breathing room built into every day.",
  },
  {
    number: "03",
    title: "Here when it matters",
    body: "A Jaipur-based team, a real person on call, and calm support from your first question to your flight home.",
  },
];

export function DifferenceSection() {
  return (
    <section
      id="difference"
      className="bg-brand-950 px-5 py-20 text-white sm:px-8 sm:py-28 lg:px-14 lg:py-32"
    >
      <div className="mx-auto grid container gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
        <div>
          <p className="mb-5 flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.22em] text-white/65">
            <span className="h-px w-8 bg-accent" />
            The India Travel difference
          </p>
          <h2 className="font-serif text-[clamp(2.8rem,5vw,5rem)] leading-[1.02] tracking-[-0.04em] text-balance">
            Local knowledge.
            <br />
            <em className="font-normal text-accent">Personal by design.</em>
          </h2>
          <p className="mt-7 max-w-md text-sm leading-7 text-white/70">
            Twenty years of crafting journeys across India has taught us what no
            guidebook can: when to linger, who to ask, and when to take the
            quieter road.
          </p>
          <Link
            href="/about"
            className="mt-8 inline-flex items-center gap-2.5 border-b border-white/30 pb-3 text-xs tracking-wide text-white transition hover:border-accent hover:text-accent"
          >
            Meet our Jaipur team
            <ArrowUpRight className="size-4" />
          </Link>
        </div>

        <div className="flex flex-col">
          {PILLARS.map((item) => (
            <div
              key={item.number}
              className="grid grid-cols-[44px_1fr] gap-4 border-t border-white/15 py-7 sm:grid-cols-[64px_1fr] sm:gap-6 sm:py-9"
            >
              <span className="pt-1 font-mono text-[11px] text-accent">
                {item.number}
              </span>
              <div>
                <h3 className="font-serif text-2xl sm:text-[30px]">
                  {item.title}
                </h3>
                <p className="mt-3 max-w-lg text-xs leading-6 text-white/68 sm:text-sm sm:leading-7">
                  {item.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
