import type { Metadata } from "next";
import {
  LegalPageLayout,
  type LegalSection,
} from "@/components/shared/legal-page-layout";
import { canonicalUrl, SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Learn how India Travel collects, protects, and uses personal details shared during trip planning and private journey bookings.",
  alternates: { canonical: canonicalUrl("/privacy-policy") },
};

const SECTIONS: LegalSection[] = [
  {
    id: "information-we-collect",
    heading: "Information we collect",
    paragraphs: [
      `When you reach out to ${SITE.name} to plan a private India journey, we collect only the details needed to respond thoughtfully and prepare accurate travel arrangements.`,
    ],
    bullets: [
      "Contact details such as your full name, email address, and optional phone or WhatsApp number.",
      "Trip preferences including preferred destinations, travel window, group size, pace, and special requests.",
      "Guest identification details (such as passport copies or park-permit IDs) only when required to confirm flights, trains, or wildlife safaris.",
      "Anonymous usage insights gathered through lightweight analytics to understand how visitors browse our itineraries.",
    ],
  },
  {
    id: "how-we-use-information",
    heading: "How we use your details",
    paragraphs: [
      "Your information is used strictly to design, quote, coordinate, and support your trip — never sold, rented, or traded to third-party advertisers.",
    ],
    bullets: [
      "Preparing custom itineraries, accommodation recommendations, and private quotes.",
      "Communicating itinerary updates, arrival instructions, and 24/7 concierge support during your travels.",
      "Securing reservations with trusted hotels, houseboats, domestic airlines, local guides, and national park authorities.",
      "Complying with applicable Indian tourism, hospitality, and accounting record requirements.",
    ],
  },
  {
    id: "sharing-and-security",
    heading: "Sharing & data protection",
    paragraphs: [
      "We share relevant booking details strictly with vetted travel partners directly fulfilling your confirmed itinerary (for example, your hotel host, private driver, or safari permit office).",
      "We limit internal access to authorised Jaipur planning staff and use encrypted connections across our website and email communications to safeguard personal records.",
    ],
  },
  {
    id: "retention",
    heading: "Data retention",
    paragraphs: [
      "Unbooked inquiry notes are retained only as long as helpful for follow-up conversations. Confirmed booking records are kept for the period required by tax and legal obligations, after which sensitive identity documents are securely deleted.",
    ],
  },
  {
    id: "your-rights",
    heading: "Your privacy rights",
    paragraphs: [
      `You may request access to, correction of, or deletion of your personal data at any time by writing to ${SITE.email}. We aim to respond to all privacy requests within 10 business days.`,
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPageLayout
      breadcrumbLabel="Privacy Policy"
      eyebrow="Legal & trust"
      titleLead="Privacy"
      titleAccent="Policy."
      description="How we handle your personal details with care — from your very first inquiry to your final airport transfer home."
      lastUpdated="December 2026"
      sections={SECTIONS}
    />
  );
}
