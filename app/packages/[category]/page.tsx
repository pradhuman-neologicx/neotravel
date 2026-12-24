import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";
import { InquiryForm } from "@/components/contact/inquiry-form";
import { WhatsAppIcon } from "@/components/shared/whatsapp-icon";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { PackageCard } from "@/components/packages/packages-catalog";
import { ContactBanner } from "@/components/shared/contact-banner";
import {
  getAllPackageCategoryParams,
  getJourneys,
  getPackageCategories,
  getPackageCategoryBySlug,
  getZones,
} from "@/lib/db";
import { canonicalUrl, SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

type Props = { params: Promise<{ category: string }> };

export function generateStaticParams() {
  return getAllPackageCategoryParams();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category: slug } = await params;
  const category = getPackageCategoryBySlug(slug);
  if (!category) return { title: "Collection not found" };

  return {
    title: `${category.name} — Private India Packages`,
    description: category.description,
    alternates: { canonical: canonicalUrl(`/packages/${category.slug}`) },
    openGraph: {
      title: `${category.name} | ${SITE.name}`,
      description: category.tagline,
      images: [{ url: category.image, alt: category.imageAlt }],
    },
  };
}

export default async function PackageCategoryPage({ params }: Props) {
  const { category: slug } = await params;
  const category = getPackageCategoryBySlug(slug);
  if (!category) notFound();

  const zones = getZones({ includeStates: true });
  const allCategories = getPackageCategories();
  const categoryPackages = getJourneys({ categorySlug: slug });

  return (
    <>
      <SiteHeader zones={zones} />
      <main>
        {/* Full-bleed editorial category hero */}
        <section className="relative flex min-h-[54vh] items-end overflow-hidden bg-brand-950 text-white sm:min-h-[60vh]">
          <Image
            src={category.image}
            alt={category.imageAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-950/92 via-brand-950/50 to-brand-950/25" />

          <div className="relative mx-auto w-full container px-5 pb-14 pt-20 sm:px-8 sm:pb-16 lg:px-14">
            <Breadcrumbs
              inverted
              items={[
                { label: "Home", href: "/" },
                { label: "Packages", href: "/packages" },
                { label: category.shortName },
              ]}
            />
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-white/35 bg-brand-950/40 px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.18em] text-white backdrop-blur-md">
                {category.badge}
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                {category.customOnly
                  ? "Tailored on request"
                  : `${categoryPackages.length} curated routes · ${category.durationRange}`}
              </span>
            </div>
            <h1 className="mt-4 max-w-4xl font-serif text-[clamp(3rem,7.8vw,6.4rem)] leading-[0.93] tracking-[-0.045em] text-balance">
              {category.name}
            </h1>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-white/85 sm:text-base sm:leading-8">
              {category.description}
            </p>
          </div>
        </section>

        {/* Horizontal collection switcher */}
        <section className="border-b border-border bg-surface/80 px-5 py-5 sm:px-8 lg:px-14">
          <div className="mx-auto flex container items-center gap-2 overflow-x-auto pb-1">
            <Link
              href="/packages"
              className="shrink-0 rounded-full border border-border bg-card px-4 py-2 text-[11px] font-medium text-brand-800 transition hover:border-brand-950 hover:text-brand-950"
            >
              All ({allCategories.reduce((sum, c) => sum + c.packageCount, 0)})
            </Link>
            {allCategories.map((cat) => {
              const active = cat.slug === category.slug;
              return (
                <Link
                  key={cat.slug}
                  href={cat.href}
                  className={cn(
                    "shrink-0 rounded-full border px-4 py-2 text-[11px] font-medium transition",
                    active
                      ? "border-brand-950 bg-brand-950 text-brand-50"
                      : "border-border bg-card text-brand-800 hover:border-brand-600",
                  )}
                >
                  {cat.shortName}
                  {cat.customOnly ? " · Custom" : ` (${cat.packageCount})`}
                </Link>
              );
            })}
          </div>
        </section>

        {/* Packages Grid OR Custom Request Studio */}
        {category.customOnly ? (
          <section className="mx-auto grid container gap-12 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:px-14">
            <div>
              <p className="mb-4 flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.22em] text-brand-600">
                <Sparkles className="size-3.5" />
                Made exclusively for you
              </p>
              <h2 className="font-serif text-4xl leading-[1.06] tracking-[-0.03em] text-foreground sm:text-5xl">
                Every {category.shortName} route begins with a conversation.
              </h2>
              <p className="mt-5 text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
                Because local festivals, monastery calendars, retreat masters
                and seasonal roads shape this collection, we design each
                itinerary individually — never off the shelf.
              </p>

              <div className="mt-8 border border-border bg-surface p-6">
                <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
                  Prefer a quick chat?
                </p>
                <p className="mt-2 text-sm leading-6 text-foreground">
                  Message our Jaipur planners directly on WhatsApp with your
                  approximate month and group size.
                </p>
                <a
                  href={`${SITE.whatsapp}?text=${encodeURIComponent(`Hi India Travel, I would love to plan a custom ${category.name} itinerary.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2.5 rounded-full bg-brand-950 px-5 py-3 text-xs font-medium text-brand-50 transition hover:bg-brand-800"
                >
                  <WhatsAppIcon className="size-4 text-[#25D366]" />
                  Chat on WhatsApp
                  <ArrowUpRight className="size-3.5" />
                </a>
              </div>
            </div>

            <InquiryForm defaultDestination={category.name} />
          </section>
        ) : (
          <section className="mx-auto container px-5 py-16 sm:px-8 sm:py-24 lg:px-14">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-brand-600">
                  {category.eyebrow}
                </p>
                <h2 className="mt-2 font-serif text-4xl tracking-[-0.03em] text-foreground sm:text-5xl">
                  {categoryPackages.length} ready-to-tailor{" "}
                  <em className="font-normal text-brand-600">
                    {categoryPackages.length === 1 ? "route." : "routes."}
                  </em>
                </h2>
              </div>
              <Link
                href={`/contact?destination=${encodeURIComponent(category.name)}`}
                className="group inline-flex items-center gap-2 border-b border-brand-950/30 pb-2 text-xs font-medium text-brand-950 transition hover:border-brand-600 hover:text-brand-600"
              >
                Need a custom duration?
                <ArrowRight className="size-3.5 transition group-hover:translate-x-1" />
              </Link>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
              {categoryPackages.map((pkg, idx) => (
                <PackageCard
                  key={pkg.slug}
                  journey={pkg}
                  categoryLabel={category.shortName}
                  priority={idx < 3}
                />
              ))}
            </div>
          </section>
        )}

        <ContactBanner />
      </main>
      <SiteFooter />
    </>
  );
}
