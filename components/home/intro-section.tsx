import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Bus,
  CheckCircle,
  MessageCircle,
  Smile,
} from "lucide-react";
import { SITE } from "@/lib/site";

const FEATURES_DATA = [
  {
    icon: MessageCircle,
    title: "24-Hour VIP Support",
    desc: "Our dedicated Jaipur concierge team is on standby day and night, ready to assist with reservations, custom itineraries, or real-time travel needs anywhere you go.",
  },
  {
    icon: Smile,
    title: "Zero Hidden Fees",
    desc: "Enjoy 100% transparent pricing with all taxes, heritage stay fees, and private excursion costs clearly outlined upfront — never any surprise charges.",
  },
  {
    icon: CheckCircle,
    title: "Booking Flexibility",
    desc: "Travel with confidence thanks to complimentary date modifications, flexible deposit structures, and generous cancellation policies designed around your schedule.",
  },
  {
    icon: Bus,
    title: "Included VIP Transfers",
    desc: "Every curated getaway includes private chauffeur pickups, scenic boat crossings, or seamless airport connections directly from your arrival terminal.",
  },
] as const;

export function IntroSection() {
  return (
    <section
      id="who-we-are"
      aria-label="Who We Are - Short Intro"
      className="overflow-hidden border-b border-border bg-card pt-20 lg:pt-28"
    >
      {/* Top Centered Statement Quote */}
      <div className="mx-auto mb-16 max-w-4xl px-5 text-center sm:mb-24 sm:px-8 lg:px-10">
        <h2 className="font-serif text-[clamp(1.9rem,3.6vw,3.1rem)] leading-[1.18] tracking-[-0.03em] text-balance text-foreground">
          {SITE.name} is a travel house that connects you with local hosts and{" "}
          <span className="text-brand-600">authentic India experiences.</span>
        </h2>
      </div>

      {/* 3-Column Curved Visual Section */}
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-4">
          {/* Left Column: Curved Right Image */}
          <div className="order-2 lg:order-1 lg:col-span-4">
            <div className="group relative h-[400px] w-full overflow-hidden rounded-r-[100px] border-y border-r border-border bg-surface shadow-2xl sm:h-[480px] sm:rounded-r-[160px] lg:h-[540px] lg:rounded-r-[220px]">
              <Image
                src="/images/intro-left-india.jpg"
                alt="Travelers walking through a historic Jaipur archway at dawn"
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-950/30 via-transparent to-transparent"
              />
            </div>
          </div>

          {/* Center Column: Who We Are Content */}
          <div className="order-1 mx-auto max-w-xl px-6 py-6 text-left sm:px-12 lg:order-2 lg:col-span-4 lg:px-10">
            <span className="mb-3 block text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-600">
              Who We Are
            </span>

            <h3 className="mb-6 font-serif text-3xl leading-[1.08] tracking-[-0.03em] text-foreground sm:text-4xl lg:text-[42px]">
              The Ultimate India Experience
            </h3>

            <p className="mb-8 text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
              {SITE.name} is a Jaipur-based travel company dedicated to crafting
              unforgettable journeys for curious explorers and unhurried
              travelers alike. With a passion for personal service and deep
              local roots, we curate bespoke routes tailored to your pace and
              interests.
            </p>

            <div>
              <Link
                href="/about"
                className="inline-flex items-center gap-2.5 rounded-full bg-brand-950 px-7 py-3.5 text-sm font-medium text-brand-50 shadow-lg transition-all duration-200 hover:scale-[1.03] hover:bg-brand-800 hover:shadow-brand-950/25"
              >
                <span>Read more</span>
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>

          {/* Right Column: Curved Left Image */}
          <div className="order-3 lg:col-span-4">
            <div className="group relative h-[400px] w-full overflow-hidden rounded-l-[100px] border-y border-l border-border bg-surface shadow-2xl sm:h-[480px] sm:rounded-l-[160px] lg:h-[540px] lg:rounded-l-[220px]">
              <Image
                src="/images/intro-right-india.jpg"
                alt="Scenic private road trip winding through the Indian Himalayas"
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-950/30 via-transparent to-transparent"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom 4-Column Features Strip */}
      <div className="relative mt-20 w-full overflow-hidden border-t border-border bg-surface py-16 sm:py-20 lg:mt-28">
        {/* Wavy Dashed Background Curve */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full fill-none stroke-brand-600/20"
          viewBox="0 0 1200 200"
          preserveAspectRatio="none"
        >
          <path
            d="M0,140 C250,20 400,20 600,100 C800,180 950,20 1200,80"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
        </svg>

        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {FEATURES_DATA.map((item) => {
              const IconComponent = item.icon;
              return (
                <div
                  key={item.title}
                  className="group flex flex-col items-start text-left"
                >
                  <div className="relative mb-6 inline-flex items-center justify-center">
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-1 -left-1 z-0 size-9 rounded-full bg-brand-200 transition-transform duration-300 group-hover:scale-110"
                    />
                    <div className="relative z-10 flex size-11 items-center justify-center rounded-full border border-brand-950 bg-transparent">
                      <IconComponent className="size-5 stroke-[1.75] text-brand-950" />
                    </div>
                  </div>

                  <h4 className="mb-2 text-base font-bold text-foreground sm:text-lg">
                    {item.title}
                  </h4>
                  <p className="max-w-[260px] text-sm leading-relaxed text-muted-foreground">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
