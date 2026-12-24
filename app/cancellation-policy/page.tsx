import type { Metadata } from "next";
import {
  LegalPageLayout,
  type LegalSection,
} from "@/components/shared/legal-page-layout";
import { canonicalUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Cancellation & Refund Policy",
  description:
    "Transparent date-change flexibility, cancellation tiers, safari permit rules, and refund timelines for India Travel private tours.",
  alternates: { canonical: canonicalUrl("/cancellation-policy") },
};

const SECTIONS: LegalSection[] = [
  {
    id: "date-changes",
    heading: "Flexible date changes",
    paragraphs: [
      "Plans evolve. Whenever hotel and transport partners permit, we happily shift travel dates without charging an internal India Travel administrative fee. Any supplier fare difference or peak-season rate adjustment is shared clearly before you confirm.",
    ],
  },
  {
    id: "cancellation-tiers",
    heading: "Standard cancellation schedule",
    paragraphs: [
      "If you must cancel a confirmed private land arrangement, charges are calculated from the date we receive written notice by email:",
    ],
    bullets: [
      "45 days or more before arrival: Deposit refunded after deducting non-recoverable third-party booking fees.",
      "30 to 44 days before arrival: 25% of total confirmed land cost retained.",
      "15 to 29 days before arrival: 50% of total confirmed land cost retained.",
      "Less than 15 days before arrival or no-show: No refund applicable for unused land services.",
    ],
  },
  {
    id: "non-refundable-items",
    heading: "Permits, flights & peak-season stays",
    paragraphs: [
      "Certain third-party reservations are strictly non-refundable once issued under government or supplier rules. These typically include:",
    ],
    bullets: [
      "National park tiger safari permits (Ranthambore, Corbett, Bandhavgarh, Kanha, Pench, Gir).",
      "Domestic airline tickets and Indian Railways bookings.",
      "Festive and winter peak bookings (Diwali, Pushkar Fair, Christmas & New Year, Rann Utsav tents).",
    ],
  },
  {
    id: "refund-timeline",
    heading: "Refund processing timeline",
    paragraphs: [
      "Approved refunds are issued back to the original payment method within 10 to 14 business days after partner settlements are finalised. Bank conversion fees or intermediary wire charges remain outside our control.",
    ],
  },
];

export default function CancellationPolicyPage() {
  return (
    <LegalPageLayout
      breadcrumbLabel="Cancellation & Refund Policy"
      eyebrow="Booking confidence"
      titleLead="Cancellation &"
      titleAccent="Refunds."
      description="Transparent timelines for modifying dates, cancelling private arrangements, and handling non-refundable safari or festival permits."
      lastUpdated="December 2026"
      sections={SECTIONS}
    />
  );
}
