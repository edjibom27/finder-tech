import { createFileRoute } from "@tanstack/react-router";
import { DetailPage } from "@/components/marketplace/detail";
import { products } from "@/data/catalog";
export const Route = createFileRoute("/product/$id")({
  head: ({ params }) => {
    const p = products.find((x) => x.id === params.id);
    const title = `${p?.name ?? "Product"} | FINDER TECH`;
    const description = p
      ? `${p.name} · ${p.spec}. Explore this illustrative Finder Tech listing, with availability confirmed before purchase.`
      : "Explore curated technology at Finder Tech.";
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
  const { id } = Route.useParams();
  return <DetailPage key={id} id={id} />;
}
