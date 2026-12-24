import type { Metadata } from "next";
import {
  LegalPageLayout,
  type LegalSection,
} from "@/components/shared/legal-page-layout";
import { canonicalUrl, SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description:
    "Details on essential cookies, privacy-friendly analytics, and how to control browser preferences on India Travel.",
  alternates: { canonical: canonicalUrl("/cookie-policy") },
};

const SECTIONS: LegalSection[] = [
  {
    id: "what-are-cookies",
    heading: "What cookies are",
    paragraphs: [
      "Cookies are small text files stored by your browser to keep websites reliable, responsive, and easy to navigate. We keep our footprint minimal and avoid intrusive advertising trackers.",
    ],
  },
  {
    id: "cookies-we-use",
    heading: "Types of cookies we use",
    paragraphs: [
      `When you visit ${SITE.url}, we may use only two lightweight categories of browser storage:`,
    ],
    bullets: [
      "Essential functionality: Basic session and UI preferences required for smooth navigation, quick search, and form submissions.",
      "Privacy-friendly analytics: Aggregated, non-identifying performance insights (via Vercel Analytics in production) that help us understand which itineraries travellers find most useful.",
    ],
  },
  {
    id: "third-party-links",
    heading: "External links & services",
    paragraphs: [
      "Pages may include optional links to external services such as WhatsApp or Google Maps directions. Opening those links is subject to each provider’s own privacy and cookie policies.",
    ],
  },
  {
    id: "managing-cookies",
    heading: "Managing your preferences",
    paragraphs: [
      "You can block, clear, or restrict cookies at any time through your browser settings. Please note that disabling essential storage may affect minor interactive features such as search caching or form state.",
    ],
  },
];

export default function CookiePolicyPage() {
  return (
    <LegalPageLayout
      breadcrumbLabel="Cookie Policy"
      eyebrow="Browser privacy"
      titleLead="Cookie"
      titleAccent="Policy."
      description="A clear summary of the minimal browser cookies and privacy-friendly analytics used across our website."
      lastUpdated="December 2026"
      sections={SECTIONS}
    />
  );
}
