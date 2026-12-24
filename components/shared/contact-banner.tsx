import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";

interface ContactBannerProps {
  eyebrow?: string;
  title?: string;
  emphasis?: string;
  description?: string;
  ctaLabel?: string;
  href?: string;
}

export function ContactBanner({
  eyebrow = "Your India story starts here",
  title = "Tell us what",
  emphasis = "moves you.",
  description = "A first conversation, no fixed plans. Share the places you're drawn to and our Jaipur team will shape a private route around you.",
  ctaLabel = "Start planning",
  href = "/contact",
}: ContactBannerProps) {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-brand-950 px-5 py-20 text-white sm:px-8 sm:py-24 lg:px-14 lg:py-28"
    >
      <Image
        src="/images/contact-banner-bg.jpg"
        alt=""
        fill
        sizes="100vw"
        aria-hidden="true"
        className="object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-brand-950/90 via-brand-950/60 to-brand-950/25"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-950/55 via-transparent to-brand-950/20"
      />
      <div className="relative mx-auto flex container flex-col justify-between gap-10 md:flex-row md:items-end">
        <div className="max-w-3xl">
          <p className="mb-5 flex items-center gap-2.5 text-[10px] font-medium uppercase tracking-[0.22em] text-accent">
            <Sparkles className="size-3.5" />
            {eyebrow}
          </p>
          <h2 className="font-serif text-[clamp(3rem,7vw,6.8rem)] leading-[0.92] tracking-[-0.045em] text-balance">
            {title}
            <br />
            <em className="font-normal text-brand-200">{emphasis}</em>
          </h2>
          <p className="mt-6 max-w-md text-sm leading-7 text-white/85">
            {description}
          </p>
        </div>

        <Link
          href={href}
          className="group inline-flex shrink-0 items-center gap-4 self-start rounded-full border border-white/55 bg-brand-950/35 px-6 py-3.5 text-xs font-medium tracking-wide text-white backdrop-blur-sm transition hover:border-white hover:bg-white hover:text-brand-950 md:self-auto"
        >
          {ctaLabel}
          <span className="grid size-8 place-items-center rounded-full bg-accent text-brand-950 transition group-hover:bg-brand-950 group-hover:text-brand-50">
            <ArrowUpRight className="size-4" />
          </span>
        </Link>
      </div>
    </section>
  );
}
