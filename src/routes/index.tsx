import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/marketplace/home";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "FINDER TECH — Find Your Next Favourite Tech" },
      {
        name: "description",
        content:
          "Discover carefully curated phones, audio, laptops, gaming and more. Finder Tech delivers technology across Ghana.",
      },
      { property: "og:title", content: "FINDER TECH — Find it. We ship it." },
      {
        property: "og:description",
        content:
          "Your next great technology find. Browse the collection or request a product, with nationwide Ghana delivery.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});
