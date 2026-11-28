import { createFileRoute } from "@tanstack/react-router";
import { QuotationPage } from "@/components/marketplace/requests";
export const Route = createFileRoute("/quotation")({
  head: () => ({
    meta: [
      { title: "Review Your Quotation | FINDER TECH" },
      {
        name: "description",
        content: "Review your final offer, specifications, deposit and delivery information.",
      },
      { property: "og:title", content: "Review Your Quotation | FINDER TECH" },
      {
        property: "og:description",
        content: "Review your final offer, specifications, deposit and delivery information.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: QuotationPage,
});
