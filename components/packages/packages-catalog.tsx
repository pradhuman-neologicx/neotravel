"use client";

import { AnimatePresence, m } from "framer-motion";
import {
  ArrowUpRight,
  Compass,
  Landmark,
  MapPin,
  Moon,
  Search,
  X,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import type { EnrichedPackageCategory, Journey } from "@/types/travel";
import { cn } from "@/lib/utils";

interface PackageCardProps {
  journey: Journey;
  categoryLabel?: string;
  priority?: boolean;
}

export function PackageCard({
  journey,
  categoryLabel,
  priority = false,
}: PackageCardProps) {
  const visibleStops = journey.stops.slice(0, 4);
  const extraStops = Math.max(journey.stops.length - visibleStops.length, 0);

  return (
    <article className="group flex h-full flex-col overflow-hidden border border-border bg-card transition duration-300 hover:border-brand-400 hover:shadow-[0_18px_45px_-28px_rgba(11,42,61,0.35)]">
      <Link href={`/journeys/${journey.slug}`} className="flex h-full flex-col">
        <div className="relative aspect-[16/11] w-full overflow-hidden bg-muted">
          <Image
            src={journey.image}
            alt={journey.imageAlt}
            fill
            priority={priority}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition duration-700 ease-out group-hover:scale-[1.05]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-950/75 via-brand-950/10 to-brand-950/20" />

          <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2">
            <span className="rounded-full border border-white/35 bg-brand-950/40 px-3 py-1.5 text-[9px] font-medium uppercase tracking-[0.16em] text-white backdrop-blur-md">
              {journey.tag}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 font-mono text-[10px] font-medium text-brand-950 shadow-sm">
              <Moon className="size-3 text-brand-600" />
              {journey.nights}N / {journey.daysCount}D
            </span>
          </div>

          <div className="absolute inset-x-4 bottom-3.5 flex items-center gap-4 text-[10px] font-medium uppercase tracking-[0.14em] text-white/90">
            <span className="inline-flex items-center gap-1">
              <MapPin className="size-3 text-accent" />
              {journey.citiesCount} stops
            </span>
            <span className="inline-flex items-center gap-1">
              <Landmark className="size-3 text-accent" />
              {journey.monuments.length} highlights
            </span>
          </div>
        </div>

        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <div className="flex items-center justify-between gap-2">
            <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-brand-600">
              {categoryLabel ?? journey.region}
            </p>
            <span className="text-[10px] tracking-wide text-muted-foreground">
              {journey.pace}
            </span>
          </div>

          <h3 className="mt-2 font-serif text-[25px] leading-[1.12] tracking-[-0.02em] text-foreground transition-colors group-hover:text-brand-600">
            {journey.title}
          </h3>

          <p className="mt-2.5 line-clamp-2 text-xs leading-6 text-muted-foreground sm:text-[13px]">
            {journey.description}
          </p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {visibleStops.map((stop) => (
              <span
                key={stop}
                className="rounded-full bg-surface px-2.5 py-1 text-[10px] font-medium text-brand-800"
              >
                {stop}
              </span>
            ))}
            {extraStops > 0 && (
              <span className="rounded-full border border-border px-2.5 py-1 text-[10px] text-muted-foreground">
                +{extraStops} more
              </span>
            )}
          </div>

          <div className="mt-auto flex items-center justify-between border-t border-border/80 pt-4 text-xs font-medium text-brand-950">
            <span className="text-[11px] font-normal text-muted-foreground">
              Private · Custom quote
            </span>
            <span className="inline-flex items-center gap-1.5 transition group-hover:text-brand-600">
              View itinerary
              <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}

interface PackagesCatalogProps {
  categories: EnrichedPackageCategory[];
  packages: Journey[];
  initialCategory?: string;
}

const DURATION_FILTERS = [
  { id: "all", label: "Any length" },
  { id: "short", label: "Up to 8 nights" },
  { id: "medium", label: "9 – 14 nights" },
  { id: "long", label: "15+ nights" },
] as const;

export function PackagesCatalog({
  categories,
  packages,
  initialCategory = "all",
}: PackagesCatalogProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<string>(initialCategory);
  const [duration, setDuration] = useState<string>("all");
  const [query, setQuery] = useState<string>("");

  const activeCategories = useMemo(
    () => categories.filter((c) => !c.customOnly),
    [categories],
  );

  const categoryMap = useMemo(
    () => new Map(categories.map((c) => [c.slug, c.shortName])),
    [categories],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return packages.filter((pkg) => {
      if (selectedCategory !== "all" && pkg.categorySlug !== selectedCategory) {
        return false;
      }
      if (duration === "short" && pkg.nights > 8) return false;
      if (duration === "medium" && (pkg.nights < 9 || pkg.nights > 14))
        return false;
      if (duration === "long" && pkg.nights < 15) return false;
      if (q) {
        const haystack = [
          pkg.title,
          pkg.region,
          pkg.tag,
          pkg.description,
          ...pkg.stops,
          ...pkg.monuments,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [packages, selectedCategory, duration, query]);

  const hasFilters =
    selectedCategory !== "all" || duration !== "all" || query.trim() !== "";

  return (
    <div>
      {/* Filter Toolbar */}
      <div className="mb-10 border border-border bg-card p-5 sm:p-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-md">
            <Search
              className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-brand-600"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search city, park, monument or tour name..."
              className="w-full rounded-full border border-border bg-background py-2.5 pl-11 pr-10 text-xs text-foreground placeholder:text-brand-800/50 focus:border-brand-600 focus:outline-none sm:text-sm"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted-foreground hover:text-foreground"
              >
                <X className="size-3.5" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {DURATION_FILTERS.map((opt) => {
              const active = duration === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setDuration(opt.id)}
                  className={cn(
                    "rounded-full border px-3.5 py-2 text-[11px] font-medium tracking-wide transition",
                    active
                      ? "border-brand-950 bg-brand-950 text-brand-50"
                      : "border-border bg-transparent text-brand-800 hover:border-brand-600 hover:text-brand-950",
                  )}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-border/80 pt-5">
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={cn(
              "rounded-full border px-4 py-2 text-[11px] font-medium tracking-wide transition",
              selectedCategory === "all"
                ? "border-brand-600 bg-brand-600 text-white"
                : "border-border text-brand-800 hover:border-brand-600",
            )}
          >
            All collections ({packages.length})
          </button>
          {activeCategories.map((cat) => {
            const active = selectedCategory === cat.slug;
            return (
              <button
                key={cat.slug}
                type="button"
                onClick={() => setSelectedCategory(cat.slug)}
                className={cn(
                  "rounded-full border px-4 py-2 text-[11px] font-medium tracking-wide transition",
                  active
                    ? "border-brand-600 bg-brand-600 text-white"
                    : "border-border text-brand-800 hover:border-brand-600",
                )}
              >
                {cat.shortName} ({cat.packageCount})
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Header */}
      <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-muted-foreground sm:text-sm">
          Showing{" "}
          <span className="font-medium text-foreground">{filtered.length}</span>{" "}
          {filtered.length === 1 ? "private package" : "private packages"}
        </p>
        {hasFilters && (
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("all");
              setDuration("all");
              setQuery("");
            }}
            className="text-xs font-medium text-brand-600 underline underline-offset-4 transition hover:text-brand-950"
          >
            Reset filters
          </button>
        )}
      </div>

      {/* Cards Grid */}
      {filtered.length === 0 ? (
        <div className="flex flex-col items-center gap-3 border border-border bg-surface/60 px-6 py-20 text-center">
          <Compass className="size-8 text-brand-400" strokeWidth={1.4} />
          <h3 className="font-serif text-3xl text-foreground">
            No matching routes yet.
          </h3>
          <p className="max-w-md text-xs leading-6 text-muted-foreground sm:text-sm">
            Try clearing your search or tell us the places you have in mind —
            every India Travel route can be crafted from scratch.
          </p>
          <Link
            href="/contact"
            className="mt-3 inline-flex items-center gap-2 rounded-full bg-brand-950 px-6 py-3 text-xs font-medium text-brand-50 transition hover:bg-brand-800"
          >
            Request a custom itinerary
            <ArrowUpRight className="size-3.5" />
          </Link>
        </div>
      ) : (
        <m.div
          layout
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((pkg, idx) => (
              <m.div
                key={pkg.slug}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{
                  duration: 0.3,
                  delay: Math.min(idx * 0.03, 0.18),
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <PackageCard
                  journey={pkg}
                  categoryLabel={categoryMap.get(pkg.categorySlug)}
                  priority={idx < 3}
                />
              </m.div>
            ))}
          </AnimatePresence>
        </m.div>
      )}
    </div>
  );
}
