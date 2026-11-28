import { createFileRoute } from "@tanstack/react-router";
import { CartPage } from "@/components/marketplace/commerce";
export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "Your Shopping Cart | FINDER TECH" },
      {
        name: "description",
        content: "Review your selected technology and nationwide delivery offer.",
      },
      { property: "og:title", content: "Your Shopping Cart | FINDER TECH" },
      {
        property: "og:description",
        content: "Review your selected technology and nationwide delivery offer.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CartPage,
});
