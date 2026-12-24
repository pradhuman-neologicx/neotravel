import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { PageHero } from "@/components/shared/page-hero";
import { getZones } from "@/lib/db";
import { LEGAL_LINKS, SITE } from "@/lib/site";

export interface LegalSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

interface LegalPageLayoutProps {
  breadcrumbLabel: string;
  eyebrow: string;
  titleLead: string;
  titleAccent: string;
  description: string;
  lastUpdated: string;
  sections: LegalSection[];
}

export function LegalPageLayout({
  breadcrumbLabel,
  eyebrow,
  titleLead,
  titleAccent,
  description,
  lastUpdated,
  sections,
}: LegalPageLayoutProps) {
  const zones = getZones({ includeStates: true });

  return (
    <>
      <SiteHeader zones={zones} />
      <main>
        <PageHero
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: breadcrumbLabel },
          ]}
          eyebrow={eyebrow}
          showEyebrowLine
          title={
            <>
              {titleLead}{" "}
              <em className="font-normal text-accent">{titleAccent}</em>
            </>
          }
          description={description}
        />

        <section className="mx-auto grid container gap-12 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20 lg:px-14">
          {/* Sticky Table of Contents */}
          <aside className="flex flex-col gap-6 lg:sticky lg:top-28 lg:self-start">
            <div className="border border-border bg-card p-6">
              <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-brand-600">
                On this page
              </p>
              <nav aria-label="Document sections" className="mt-4">
                <ol className="flex flex-col divide-y divide-border/70">
                  {sections.map((section, idx) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="flex items-baseline gap-3 py-2.5 text-xs text-brand-800 transition hover:text-brand-950"
                      >
                        <span className="font-mono text-[10px] text-brand-600">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span className="leading-snug">{section.heading}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </div>

            <div className="border border-border bg-surface p-6">
              <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
                Legal &amp; policies
              </p>
              <ul className="mt-3.5 flex flex-col gap-2 text-xs">
                {LEGAL_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1.5 font-medium text-brand-800 transition hover:text-brand-950"
                    >
                      {item.label}
                      <ArrowUpRight className="size-3 opacity-60" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-brand-950 p-6 text-white">
              <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-accent">
                Questions?
              </p>
              <p className="mt-2 text-xs leading-6 text-white/75">
                Reach our Jaipur office directly if you need clarification on
                any policy before booking your journey.
              </p>
              <a
                href={`mailto:${SITE.email}`}
                className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-accent transition hover:text-brand-200"
              >
                <Mail className="size-3.5" />
                {SITE.email}
              </a>
            </div>
          </aside>

          {/* Main Policy Prose */}
          <article className="min-w-0">
            <div className="mb-10 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-5 text-xs text-muted-foreground">
              <span>
                Applies to{" "}
                <strong className="font-medium text-foreground">
                  {SITE.name}
                </strong>{" "}
                ({SITE.location})
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.12em]">
                Last updated: {lastUpdated}
              </span>
            </div>

            <div className="flex flex-col divide-y divide-border">
              {sections.map((section, idx) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-14 py-5 first:pt-0"
                >
                  <h2 className="mt-2 font-serif text-3xl tracking-[-0.02em] text-foreground sm:text-[34px]">
                    {section.heading}
                  </h2>

                  <div className="mt-4 flex flex-col gap-4 text-sm leading-7 text-muted-foreground sm:text-[15px] sm:leading-8">
                    {section.paragraphs.map((paragraph, pIdx) => (
                      <p key={pIdx}>{paragraph}</p>
                    ))}
                  </div>

                  {section.bullets && section.bullets.length > 0 && (
                    <ul className="mt-5 flex flex-col gap-2.5 text-sm leading-6 text-foreground">
                      {section.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-3">
                          <span
                            aria-hidden="true"
                            className="mt-2.5 size-1.5 shrink-0 rounded-full bg-brand-400"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>
          </article>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
