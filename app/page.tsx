import type { Metadata } from "next";
import { DifferenceSection } from "@/components/home/difference-section";
import { FeaturedPackagesSection } from "@/components/home/featured-packages-section";
import { GuestStorySection } from "@/components/home/guest-story-section";
import { HeroSection } from "@/components/home/hero-section";
import { IntroSection } from "@/components/home/intro-section";
import { JourneysShowcase } from "@/components/home/journeys-showcase";
import { ZonesSection } from "@/components/home/zones-section";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ContactBanner } from "@/components/shared/contact-banner";
import {
  getJourneys,
  getPackageCategories,
  getTestimonials,
  getZones,
} from "@/lib/db";
import { canonicalUrl, SITE } from "@/lib/site";
import { EnjoyYourTravelVideo } from "@/components/home/enjoy-video-section";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Explore India, Made Personal | India Travel",
  description:
    "Discover India by zone, state and city with local travel experts. Private journeys across Rajasthan, Kerala, Gujarat, the Himalayas and beyond.",
  alternates: { canonical: canonicalUrl("/") },
  openGraph: {
    title: "Private India Tours, Made Personal | India Travell",
    description: SITE.description,
    url: canonicalUrl("/"),
    siteName: SITE.name,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/rajasthan-hero.png",
        width: 1536,
        height: 1024,
        alt: "Rajasthan fort city at dusk",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Private India Tours, Made Personal | India Travel",
    description: SITE.description,
  },
};

export default function HomePage() {
  const zones = getZones({ includeStates: true });
  const categories = getPackageCategories();
  const journeys = getJourneys();
  const testimonials = getTestimonials();

  return (
    <>
      <SiteHeader zones={zones} variant="overlay" />
      <main>
        <HeroSection />
        <IntroSection />
        <ZonesSection zones={zones} />
        <JourneysShowcase
          categories={categories}
          totalPackages={journeys.length}
        />
        <EnjoyYourTravelVideo />
        <FeaturedPackagesSection categories={categories} packages={journeys} />

        <DifferenceSection />
        <GuestStorySection testimonials={testimonials} />
        <ContactBanner />
      </main>
      <SiteFooter />
    </>
  );
}
