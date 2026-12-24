import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowUpRight,
  Briefcase,
  CalendarClock,
  Check,
  Cog,
  FileCheck2,
  Fuel,
  Headphones,
  MapPin,
  Minus,
  ShieldCheck,
  Snowflake,
  Sparkles,
  UserCheck,
  Users,
} from "lucide-react";
import { CarFaqs } from "@/components/car-rental/car-faqs";
import { CarPhotoGallery } from "@/components/car-rental/car-photo-gallery";
import { CarCard } from "@/components/car-rental/car-rental-catalog";
import { CarRentalEnquiryCard } from "@/components/car-rental/car-rental-enquiry-card";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ContactBanner } from "@/components/shared/contact-banner";
import {
  getAllCarRentalParams,
  getCarRentalBySlug,
  getCarRentals,
  getRelatedCarRentals,
  getZones,
} from "@/lib/db";
import { canonicalUrl, SITE } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getAllCarRentalParams();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const car = getCarRentalBySlug(slug);
  if (!car) return { title: "Vehicle not found" };

  return {
    title: `${car.name} (${car.modelHint}) — Chauffeur Hire`,
    description: car.overview,
    alternates: { canonical: canonicalUrl(`/car-rental/${car.slug}`) },
    openGraph: {
      title: `${car.name} | ${SITE.name}`,
      description: car.tagline,
      images: [{ url: car.image, alt: car.imageAlt }],
    },
  };
}

const ASSURANCES = [
  {
    icon: ShieldCheck,
    title: "Fully Sanitized Vehicles",
    desc: "Deep-cleaned cabin, fresh white seat covers, and high-touch disinfection before every dispatch.",
  },
  {
    icon: UserCheck,
    title: "Professional English Driver",
    desc: "Verified, uniformed local chauffeur trained in safe highway driving and guest hospitality.",
  },
  {
    icon: Headphones,
    title: "24/7 Roadside Assistance",
    desc: "Standby support desk and backup vehicle coverage reachable anytime across India.",
  },
] as const;

export default async function CarRentalDetailPage({ params }: Props) {
  const { slug } = await params;
  const car = getCarRentalBySlug(slug);
  if (!car) notFound();

  const zones = getZones({ includeStates: true });
  const allCars = getCarRentals();
  const relatedCars = getRelatedCarRentals(car, 3);

  const keySpecs = [
    { icon: Users, label: "Seating Capacity", value: car.passengers },
    { icon: Briefcase, label: "Luggage Space", value: car.luggage },
    { icon: Cog, label: "Transmission", value: car.transmission },
    { icon: Snowflake, label: "Air Conditioning", value: car.ac },
    { icon: Fuel, label: "Fuel / Powertrain", value: car.fuelType },
    { icon: UserCheck, label: "Chauffeur", value: car.driverIncluded },
    { icon: FileCheck2, label: "Road Permit", value: car.permit },
    {
      icon: CalendarClock,
      label: "Ideal Trip Length",
      value: car.idealTripLength,
    },
  ];

  return (
    <>
      <SiteHeader zones={zones} />
      <main>
        {/* Editorial Hero Header */}
        <section className="relative flex min-h-[48vh] items-end overflow-hidden bg-brand-950 text-white sm:min-h-[54vh]">
          <Image
            src={car.image}
            alt={car.imageAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-950/92 via-brand-950/72 to-brand-950/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-950/88 via-transparent to-brand-950/30" />

          <div className="relative mx-auto w-full container px-5 pb-12 pt-16 sm:px-8 sm:pb-16 lg:px-14">
            <Breadcrumbs
              inverted
              items={[
                { label: "Home", href: "/" },
                { label: "Car Rental", href: "/car-rental" },
                { label: car.name },
              ]}
            />
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-white/35 bg-brand-950/45 px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.18em] text-white backdrop-blur-md">
                {car.badge}
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                {car.category} · {car.modelHint}
              </span>
            </div>
            <h1 className="mt-4 max-w-4xl font-serif text-[clamp(2.8rem,7vw,5.8rem)] leading-[0.94] tracking-[-0.04em] text-balance">
              {car.name}
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-white/85 sm:text-base sm:leading-8">
              {car.tagline}
            </p>
          </div>
        </section>

        {/* Sticky Section Navigation Bar */}
        <div className="sticky top-[68px] z-20 border-b border-border bg-background/95 px-5 backdrop-blur-md sm:px-8 lg:top-[82px] lg:px-14">
          <div className="mx-auto flex container items-center justify-between gap-4 overflow-x-auto py-3.5">
            <nav
              aria-label="Vehicle detail sections"
              className="flex items-center gap-6 text-xs font-medium text-brand-800"
            >
              <a
                href="#gallery"
                className="shrink-0 transition hover:text-brand-950"
              >
                Gallery
              </a>
              <a
                href="#specs"
                className="shrink-0 transition hover:text-brand-950"
              >
                Specifications
              </a>
              <a
                href="#about"
                className="shrink-0 transition hover:text-brand-950"
              >
                About
              </a>
              <a
                href="#onboard"
                className="shrink-0 transition hover:text-brand-950"
              >
                On Board
              </a>
              <a
                href="#faqs"
                className="shrink-0 transition hover:text-brand-950"
              >
                FAQs
              </a>
              <a
                href="#rent-form"
                className="shrink-0 font-semibold text-brand-600 transition hover:text-brand-950"
              >
                Request quote
              </a>
            </nav>
            <span className="hidden shrink-0 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground sm:inline">
              {car.passengers} · {car.luggage}
            </span>
          </div>
        </div>

        {/* Main Content Grid + Sticky Assurance & Quote Sidebar */}
        <section className="mx-auto grid container gap-12 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[1.24fr_0.76fr] lg:gap-14 lg:px-14">
          {/* LEFT COLUMN */}
          <div className="min-w-0 flex flex-col gap-14">
            {/* 1. Multi-Angle Photo Gallery */}
            <CarPhotoGallery vehicleName={car.name} images={car.gallery} />

            {/* 2. Key Specifications */}
            <div
              id="specs"
              className="scroll-mt-32 border-t border-border pt-12"
            >
              <p className="mb-2 text-[10px] font-medium uppercase tracking-[0.22em] text-brand-600">
                Technical &amp; comfort profile
              </p>
              <h2 className="font-serif text-3xl tracking-[-0.025em] text-foreground sm:text-4xl">
                Key Specifications.
              </h2>

              <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {keySpecs.map((spec) => {
                  const Icon = spec.icon;
                  return (
                    <div
                      key={spec.label}
                      className="flex flex-col justify-between border border-border bg-card p-4 sm:p-5"
                    >
                      <span className="grid size-9 place-items-center rounded-full bg-surface text-brand-600">
                        <Icon className="size-4" strokeWidth={1.7} />
                      </span>
                      <div className="mt-4">
                        <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
                          {spec.label}
                        </p>
                        <p className="mt-1 text-xs font-semibold leading-snug text-foreground sm:text-[13px]">
                          {spec.value}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 3. About this Vehicle */}
            <div
              id="about"
              className="scroll-mt-32 border-t border-border pt-12"
            >
              <p className="mb-2 text-[10px] font-medium uppercase tracking-[0.22em] text-brand-600">
                Editorial overview
              </p>
              <h2 className="font-serif text-3xl tracking-[-0.025em] text-foreground sm:text-4xl">
                About this Vehicle.
              </h2>
              <p className="mt-5 text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
                {car.overview}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-l-2 border-brand-400 bg-surface/70 px-5 py-4 text-xs text-foreground sm:text-sm">
                <Sparkles className="size-4 shrink-0 text-brand-600" />
                <span>
                  <strong className="font-semibold">Best suited for:</strong>{" "}
                  {car.bestFor}
                </span>
              </div>

              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                {car.features.map((feat) => (
                  <div
                    key={feat}
                    className="flex items-start gap-3 border border-border bg-card p-4 text-xs leading-6 text-foreground sm:text-[13px]"
                  >
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-brand-400" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 4. What's Included on Board */}
            <div
              id="onboard"
              className="scroll-mt-32 border-t border-border pt-12"
            >
              <p className="mb-2 text-[10px] font-medium uppercase tracking-[0.22em] text-brand-600">
                Prepared before every pickup
              </p>
              <h2 className="font-serif text-3xl tracking-[-0.025em] text-foreground sm:text-4xl">
                What&apos;s Included on Board.
              </h2>

              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                {car.onBoardAmenities.map((amenity) => (
                  <div
                    key={amenity}
                    className="flex items-center gap-3 border border-border bg-surface/70 px-4 py-3.5 text-xs font-medium text-brand-950 sm:text-[13px]"
                  >
                    <span className="grid size-6 shrink-0 place-items-center rounded-full bg-card text-brand-600">
                      <Check className="size-3.5" strokeWidth={2.2} />
                    </span>
                    <span>{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 5. Popular Routes */}
            <div className="border-t border-border pt-12">
              <p className="mb-2 text-[10px] font-medium uppercase tracking-[0.22em] text-brand-600">
                Recommended itineraries
              </p>
              <h2 className="font-serif text-3xl tracking-[-0.025em] text-foreground sm:text-4xl">
                Popular routes in this vehicle.
              </h2>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {car.idealRoutes.map((route) => (
                  <div
                    key={route}
                    className="flex items-center gap-3 border border-border bg-card px-4 py-3.5 text-xs font-medium text-brand-950 sm:text-sm"
                  >
                    <MapPin className="size-4 shrink-0 text-brand-600" />
                    <span>{route}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 6. Helpful FAQs */}
            <CarFaqs faqs={car.faqs} />
          </div>

          {/* RIGHT STICKY SIDEBAR */}
          <aside className="flex flex-col gap-6 lg:sticky lg:top-32 lg:self-start">
            {/* Assurance Highlights requested by user */}
            <div className="border border-border bg-card p-6">
              <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-brand-600">
                India Travel promise
              </p>
              <ul className="mt-4 flex flex-col divide-y divide-border/80">
                {ASSURANCES.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li
                      key={item.title}
                      className="flex items-start gap-3.5 py-4 first:pt-1 last:pb-1"
                    >
                      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-surface text-brand-600">
                        <Icon className="size-4.5" strokeWidth={1.7} />
                      </span>
                      <div>
                        <h3 className="text-sm font-semibold text-foreground">
                          {item.title}
                        </h3>
                        <p className="mt-0.5 text-xs leading-5 text-muted-foreground">
                          {item.desc}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Validated Car Rental Requirement Form */}
            <CarRentalEnquiryCard
              vehicleName={car.name}
              modelHint={car.modelHint}
            />

            {/* Quick Vehicle Switcher */}
            <div className="border border-border bg-card p-6">
              <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
                Compare other classes
              </p>
              <ul className="mt-4 flex flex-col divide-y divide-border/70">
                {allCars.map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={`/car-rental/${item.slug}`}
                      className={`flex items-center justify-between py-2.5 text-xs transition ${
                        item.slug === car.slug
                          ? "font-semibold text-brand-600"
                          : "font-medium text-brand-800 hover:text-brand-950"
                      }`}
                    >
                      <span>{item.name}</span>
                      <span className="font-mono text-[10px] text-muted-foreground">
                        {item.passengers}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </section>

        {/* Related Vehicles Rail */}
        {relatedCars.length > 0 && (
          <section className="border-t border-border bg-surface px-5 py-16 sm:px-8 sm:py-24 lg:px-14">
            <div className="mx-auto container">
              <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.22em] text-brand-600">
                    Explore more classes
                  </p>
                  <h2 className="font-serif text-4xl tracking-[-0.03em] sm:text-5xl">
                    Other vehicles in our fleet.
                  </h2>
                </div>
                <Link
                  href="/car-rental"
                  className="inline-flex items-center gap-2 border-b border-brand-950/30 pb-2 text-xs font-medium text-brand-950 transition hover:border-brand-600 hover:text-brand-600"
                >
                  View all {allCars.length} vehicles
                  <ArrowUpRight className="size-3.5" />
                </Link>
              </div>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
                {relatedCars.map((item) => (
                  <CarCard key={item.slug} car={item} />
                ))}
              </div>
            </div>
          </section>
        )}

        <ContactBanner />
      </main>
      <SiteFooter />
    </>
  );
}
