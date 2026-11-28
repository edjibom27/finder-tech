import { createFileRoute } from "@tanstack/react-router";
import { ShopPage } from "@/components/marketplace/shop";
import { categories } from "@/data/catalog";
export const Route = createFileRoute("/category/$slug")({
  head: ({ params }) => {
    const cat = categories.find((c) => c.slug === params.slug);
    const title = `${cat?.name ?? "Category"} | FINDER TECH`;
    const description = `Browse ${cat?.name ?? "technology"} at Finder Tech. Discover illustrative prices, flexible specifications and nationwide Ghana delivery.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: Page,
});
function Page() {
  const { slug } = Route.useParams();
  return <ShopPage key={slug} category={slug} />;
}
