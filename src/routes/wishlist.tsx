import { createFileRoute } from "@tanstack/react-router";
import { WishlistPage } from "@/components/marketplace/commerce";
export const Route = createFileRoute("/wishlist")({
  head: () => ({
    meta: [
      { title: "Your Wishlist | FINDER TECH" },
      { name: "description", content: "Save the technology you love for your next great find." },
      { property: "og:title", content: "Your Wishlist | FINDER TECH" },
      {
        property: "og:description",
        content: "Save the technology you love for your next great find.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: WishlistPage,
});
