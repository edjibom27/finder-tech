import { createFileRoute } from "@tanstack/react-router";
import { CategoriesPage } from "@/components/marketplace/shop";
export const Route = createFileRoute("/categories")({
  head: () => ({
    meta: [
      { title: "Browse Categories | FINDER TECH" },
      {
        name: "description",
        content:
          "Discover phones, audio, laptops, gaming, TVs, cameras, office equipment and accessories.",
      },
      { property: "og:title", content: "Browse Categories | FINDER TECH" },
      {
        property: "og:description",
        content:
          "Discover phones, audio, laptops, gaming, TVs, cameras, office equipment and accessories.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CategoriesPage,
});
