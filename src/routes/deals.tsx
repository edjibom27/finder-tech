import { createFileRoute } from "@tanstack/react-router";
import { ShopPage } from "@/components/marketplace/shop";
export const Route = createFileRoute("/deals")({
  head: () => ({
    meta: [
      { title: "Deals & Offers | FINDER TECH" },
      {
        name: "description",
        content: "Explore illustrative deals across the Finder Tech technology collection.",
      },
      { property: "og:title", content: "Deals & Offers | FINDER TECH" },
      {
        property: "og:description",
        content: "Explore illustrative deals across the Finder Tech technology collection.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return <ShopPage deals />;
}
