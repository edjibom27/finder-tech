import { createFileRoute } from "@tanstack/react-router";
import { ComparePage } from "@/components/marketplace/commerce";
export const Route = createFileRoute("/compare")({
  head: () => ({
    meta: [
      { title: "Compare Technology | FINDER TECH" },
      {
        name: "description",
        content:
          "Compare product prices, condition and category-specific specifications side by side.",
      },
      { property: "og:title", content: "Compare Technology | FINDER TECH" },
      {
        property: "og:description",
        content:
          "Compare product prices, condition and category-specific specifications side by side.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ComparePage,
});
