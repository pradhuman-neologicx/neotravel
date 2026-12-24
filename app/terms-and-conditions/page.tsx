import type { Metadata } from "next";
import {
  LegalPageLayout,
  type LegalSection,
} from "@/components/shared/legal-page-layout";
import { canonicalUrl, SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Booking terms, service scope, guest responsibilities, and legal conditions for private tailor-made India journeys arranged by India Travel.",
  alternates: { canonical: canonicalUrl("/terms-and-conditions") },
};

const SECTIONS: LegalSection[] = [
  {
    id: "scope-of-services",
    heading: "Scope of our travel services",
    paragraphs: [
      `${SITE.name} designs and coordinates private, tailor-made journeys across India from our office in ${SITE.location}. Sample itineraries displayed on this website are starting inspirations rather than fixed group departures.`,
      "Final inclusions, hotel categories, vehicle types, guide assignments, and pricing are confirmed in writing within your personalised travel proposal prior to deposit.",
    ],
  },
  {
    id: "quotations-and-payments",
    heading: "Quotations, deposits & confirmation",
    paragraphs: [
      "All proposals are issued on request based on travel dates, seasonal availability, and chosen stays. A booking is considered confirmed only after written confirmation and receipt of the agreed advance deposit.",
      "Balance payments are due prior to arrival in accordance with the schedule stated on your invoice. Domestic flights, peak festival properties (such as Pushkar Fair or Ranthambore safaris), and luxury trains may require full prepayment at the time of booking.",
    ],
  },
  {
    id: "itinerary-changes",
    heading: "Itinerary flexibility & local conditions",
    paragraphs: [
      "Because road conditions, weather, monument closure days, and wildlife park schedules occasionally change, we reserve the right to adjust route sequencing or substitute comparable stays when necessary for safety or comfort.",
      "Wherever possible, adjustments are discussed with you in advance and guided by our 24/7 Jaipur concierge team.",
    ],
  },
  {
    id: "guest-responsibilities",
    heading: "Passports, visas & travel insurance",
    paragraphs: [
      "Guests are responsible for holding valid passports (with at least six months remaining validity), appropriate Indian visas or e-Visas, and recommended personal vaccinations.",
      "We strongly advise comprehensive travel insurance covering medical emergencies, flight disruptions, baggage loss, and trip cancellation before departing home.",
    ],
  },
  {
    id: "liability-and-force-majeure",
    heading: "Liability & force majeure",
    paragraphs: [
      "While we work exclusively with vetted hotels, drivers, boat operators, and guides, we cannot accept liability for delays, losses, or cancellations caused by events beyond our reasonable control — including extreme weather, natural disasters, strikes, airspace closures, or government directives.",
    ],
  },
  {
    id: "governing-law",
    heading: "Governing law & jurisdiction",
    paragraphs: [
      "These terms are governed by the laws of India. Any dispute arising from services arranged through India Travel shall be subject to the exclusive jurisdiction of the courts in Jaipur, Rajasthan, India.",
    ],
  },
];

export default function TermsPage() {
  return (
    <LegalPageLayout
      breadcrumbLabel="Terms & Conditions"
      eyebrow="Booking framework"
      titleLead="Terms &"
      titleAccent="Conditions."
      description="Clear, plain-language terms covering custom proposals, confirmations, flexibility on the road, and shared responsibilities."
      lastUpdated="December 2026"
      sections={SECTIONS}
    />
  );
}
