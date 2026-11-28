import { createFileRoute } from "@tanstack/react-router";
import { ShopPage } from "@/components/marketplace/shop";
export const Route = createFileRoute("/shop")({
  validateSearch: (search: Record<string, unknown>): { q?: string; brand?: string } => ({
    ...(typeof search["q"] === "string" ? { q: search["q"] } : {}),
    ...(typeof search["brand"] === "string" ? { brand: search["brand"] } : {}),
  }),
  head: () => ({
    meta: [
      { title: "Explore Technology | FINDER TECH" },
      {
        name: "description",
        content: "Browse curated technology with category, brand, price and specification filters.",
      },
      { property: "og:title", content: "Explore Technology | FINDER TECH" },
      {
        property: "og:description",
        content: "Browse curated technology with category, brand, price and specification filters.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  const search = Route.useSearch();
  return <ShopPage key={`${search.q ?? ""}-${search.brand ?? ""}`} search={search} />;
}
