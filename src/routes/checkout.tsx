import { createFileRoute } from "@tanstack/react-router";
import { CheckoutPage } from "@/components/marketplace/commerce";
export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Checkout Preview | FINDER TECH" },
      {
        name: "description",
        content:
          "Review your order, delivery details and deposit before the final offer is confirmed.",
      },
      { property: "og:title", content: "Checkout Preview | FINDER TECH" },
      {
        property: "og:description",
        content:
          "Review your order, delivery details and deposit before the final offer is confirmed.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CheckoutPage,
});
