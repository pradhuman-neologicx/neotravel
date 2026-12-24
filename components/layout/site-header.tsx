"use client";

import { ArrowUpRight, ChevronDown, Menu, Search, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { QuickSearch } from "@/components/layout/quick-search";
import {
  HeaderDestinationsMegaMenu,
  HeaderMobileDrawer,
  HeaderPackagesMegaMenu,
} from "@/components/layout/site-header-menus";
import { SITE } from "@/lib/site";
import type { EnrichedZone } from "@/types/travel";
import { cn } from "@/lib/utils";

interface SiteHeaderProps {
  zones: EnrichedZone[];
  variant?: "overlay" | "solid";
}

function getNavLinkClass(isTransparent: boolean, isActive: boolean) {
  if (isTransparent) return "text-white/85 hover:text-white";
  return isActive ? "text-brand-600" : "text-brand-800 hover:text-brand-950";
}

export function SiteHeader({ zones, variant = "solid" }: SiteHeaderProps) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeMega, setActiveMega] = useState<
    "destinations" | "packages" | null
  >(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isOverlay = variant === "overlay";
  const isTransparent = isOverlay && !scrolled && !activeMega;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  useEffect(() => {
    setActiveMega(null);
    setMenuOpen(false);
  }, [pathname]);

  const iconButtonClass = cn(
    "grid size-10 place-items-center rounded-full border transition",
    isTransparent
      ? "border-white/35 text-white hover:bg-white/10"
      : "border-border text-brand-950 hover:bg-surface",
  );

  return (
    <>
      <header
        onMouseLeave={() => setActiveMega(null)}
        className={cn(
          "z-40 w-full transition-all duration-300",
          isOverlay ? "fixed inset-x-0 top-0" : "sticky top-0",
          isTransparent
            ? "border-b border-transparent bg-transparent text-white"
            : "border-b border-border/80 bg-background/95 text-foreground shadow-sm backdrop-blur-md",
        )}
      >
        <div className="mx-auto flex container items-center justify-between px-5 py-1 sm:px-8 lg:px-14 lg:py-2">
          {/* Brand */}
          <Link
            href="/"
            className="flex shrink-0 items-center"
            aria-label={`${SITE.name} home`}
          >
            <Image
              src="/logo.svg"
              alt={SITE.name}
              width={1990}
              height={504}
              priority
              unoptimized
              className="h-11 w-auto object-contain transition sm:h-12 lg:h-[54px]"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="hidden items-center gap-7 lg:flex"
            aria-label="Main navigation"
          >
            <div
              className="relative"
              onMouseEnter={() => setActiveMega("destinations")}
            >
              <Link
                href="/destinations"
                aria-expanded={activeMega === "destinations"}
                className={cn(
                  "inline-flex items-center gap-1.5 py-2 text-xs font-medium tracking-[0.06em] transition",
                  getNavLinkClass(
                    isTransparent,
                    pathname.startsWith("/destinations"),
                  ),
                )}
              >
                Destinations
                <ChevronDown
                  className={cn(
                    "size-3.5 transition-transform",
                    activeMega === "destinations" && "rotate-180",
                  )}
                />
              </Link>
            </div>

            <div
              className="relative"
              onMouseEnter={() => setActiveMega("packages")}
            >
              <Link
                href="/packages"
                aria-expanded={activeMega === "packages"}
                className={cn(
                  "inline-flex items-center gap-1.5 py-2 text-xs font-medium tracking-[0.06em] transition",
                  getNavLinkClass(
                    isTransparent,
                    pathname.startsWith("/packages") ||
                      pathname.startsWith("/journeys"),
                  ),
                )}
              >
                Packages
                <ChevronDown
                  className={cn(
                    "size-3.5 transition-transform",
                    activeMega === "packages" && "rotate-180",
                  )}
                />
              </Link>
            </div>

            <Link
              href="/car-rental"
              onMouseEnter={() => setActiveMega(null)}
              className={cn(
                "text-xs font-medium tracking-[0.06em] transition",
                getNavLinkClass(
                  isTransparent,
                  pathname.startsWith("/car-rental"),
                ),
              )}
            >
              Car Rental
            </Link>

            <Link
              href="/about"
              onMouseEnter={() => setActiveMega(null)}
              className={cn(
                "text-xs font-medium tracking-[0.06em] transition",
                getNavLinkClass(isTransparent, pathname === "/about"),
              )}
            >
              About
            </Link>

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search destinations"
              className={cn(
                "inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-[11px] tracking-wide transition",
                isTransparent
                  ? "border-white/30 text-white/85 hover:border-white/60 hover:bg-white/10 hover:text-white"
                  : "border-border text-brand-800 hover:border-brand-600 hover:bg-surface hover:text-brand-950",
              )}
            >
              <Search className="size-3.5" />
              <span>Search</span>
              <kbd className="hidden rounded border border-current/25 px-1.5 py-0.5 font-mono text-[9px] opacity-70 xl:inline">
                ⌘K
              </kbd>
            </button>

            <Link
              href="/contact"
              className={cn(
                "group inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-xs font-medium tracking-wide transition",
                isTransparent
                  ? "border-white/55 text-white hover:bg-white hover:text-brand-950"
                  : "border-brand-950 bg-brand-950 text-brand-50 hover:border-brand-800 hover:bg-brand-800",
              )}
            >
              Plan your journey
              <ArrowUpRight className="size-3.5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </nav>

          {/* Mobile Actions */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Open search"
              className={iconButtonClass}
            >
              <Search className="size-4" />
            </button>
            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
              className={iconButtonClass}
            >
              {menuOpen ? (
                <X className="size-5" />
              ) : (
                <Menu className="size-5" />
              )}
            </button>
          </div>
        </div>

        <HeaderDestinationsMegaMenu
          open={activeMega === "destinations"}
          zones={zones}
        />
        <HeaderPackagesMegaMenu open={activeMega === "packages"} />
        <HeaderMobileDrawer open={menuOpen} zones={zones} />
      </header>

      <QuickSearch open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
