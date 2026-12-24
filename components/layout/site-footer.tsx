import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { WhatsAppIcon } from "@/components/shared/whatsapp-icon";
import { getPackageCategories, getZones } from "@/lib/db";
import { LEGAL_LINKS, SITE, SOCIAL_LINKS } from "@/lib/site";

function SocialIcon({ id }: { id: (typeof SOCIAL_LINKS)[number]["id"] }) {
  switch (id) {
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
        </svg>
      );
    case "facebook":
      return (
        <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true">
          <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.5-1.5h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.3v3H10v8h3.5Z" />
        </svg>
      );
    case "youtube":
      return (
        <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="2.5" y="5" width="19" height="14" rx="4" />
          <path d="m10 9.5 5 2.5-5 2.5v-5Z" fill="currentColor" stroke="none" />
        </svg>
      );
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true">
          <path d="M6.9 8.9H4V19h2.9V8.9ZM5.5 4.5a1.7 1.7 0 1 0 0 3.4 1.7 1.7 0 0 0 0-3.4ZM20 19h-2.9v-5.3c0-1.3-.5-2.1-1.6-2.1-.9 0-1.4.6-1.7 1.2-.1.2-.1.5-.1.8V19h-2.9V8.9h2.8v1.4h.1c.4-.6 1.2-1.6 2.7-1.6 2 0 3.6 1.3 3.6 4.2V19Z" />
        </svg>
      );
    case "whatsapp":
      return <WhatsAppIcon className="size-4" />;
  }
}

export function SiteFooter() {
  const zones = getZones({ includeStates: true });
  const packageCategories = getPackageCategories();

  return (
    <footer className="bg-brand-950 px-5 pb-10 pt-16 text-white sm:px-8 lg:px-14 lg:pt-20">
      <div className="mx-auto container">
        <div className="grid gap-12 border-b border-white/15 pb-14 lg:grid-cols-[1.2fr_2fr]">
          <div className="max-w-sm">
            <Link
              href="/"
              className="inline-flex shrink-0 items-center"
              aria-label={`${SITE.name} home`}
            >
              <Image
                src="/logo.svg"
                alt={SITE.name}
                width={1990}
                height={504}
                unoptimized
                className="h-11 w-auto object-contain brightness-0 invert sm:h-12 lg:h-[54px]"
              />
            </Link>
            <p className="mt-5 text-xs leading-6 text-white/65 sm:text-sm sm:leading-7">
              Private, tailor-made journeys across India shaped by local hosts,
              unhurried pacing, and two decades on the road from our home in
              Jaipur.
            </p>
            <div className="mt-6 flex flex-col gap-1.5 text-xs text-white/70">
              <span>{SITE.location}</span>
              <a
                href={`mailto:${SITE.email}`}
                className="inline-flex items-center gap-1 text-accent transition hover:text-brand-200"
              >
                {SITE.email}
                <ArrowUpRight className="size-3" />
              </a>
            </div>

            {/* Social Links */}
            <div
              className="mt-6 flex flex-wrap items-center gap-2.5"
              aria-label="Social media links"
            >
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  title={social.label}
                  className="grid size-9 place-items-center rounded-full border border-white/20 text-white/75 transition duration-200 hover:-translate-y-0.5 hover:border-accent hover:bg-accent hover:text-brand-950"
                >
                  <SocialIcon id={social.id} />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-5">
            {zones.map((zone) => (
              <div key={zone.slug}>
                <Link
                  href={zone.href}
                  className="text-[10px] font-medium uppercase tracking-[0.2em] text-accent transition hover:text-brand-200"
                >
                  {zone.name}
                </Link>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {(zone.states ?? []).map((state) => (
                    <li key={state.slug}>
                      <Link
                        href={state.href}
                        className="text-xs text-white/70 transition hover:text-white"
                      >
                        {state.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div>
              <Link
                href="/packages"
                className="text-[10px] font-medium uppercase tracking-[0.2em] text-accent transition hover:text-brand-200"
              >
                Tour Packages
              </Link>
              <ul className="mt-4 flex flex-col gap-2.5">
                {packageCategories.slice(0, 6).map((cat) => (
                  <li key={cat.slug}>
                    <Link
                      href={cat.href}
                      className="text-xs text-white/70 transition hover:text-white"
                    >
                      {cat.shortName}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/packages"
                    className="text-xs font-medium text-brand-200 transition hover:text-white"
                  >
                    All 33 packages →
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-5 pt-8 text-[11px] text-white/55">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {new Date().getFullYear()} {SITE.name}. Private journeys across
              India since {SITE.founded}.
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <Link href="/destinations" className="transition hover:text-white">
                Destinations
              </Link>
              <Link href="/packages" className="transition hover:text-white">
                Packages
              </Link>
              <Link href="/car-rental" className="transition hover:text-white">
                Car Rental
              </Link>
              <Link href="/journeys" className="transition hover:text-white">
                Journeys
              </Link>
              <Link href="/about" className="transition hover:text-white">
                About
              </Link>
              <Link href="/contact" className="transition hover:text-white">
                Contact
              </Link>
            </div>
          </div>

          <div className="flex flex-col gap-3 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <nav
              aria-label="Legal policies"
              className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] text-white/50"
            >
              {LEGAL_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="transition hover:text-accent"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <p className="text-[11px] text-white/40">
              Handcrafted in {SITE.location}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
