import { createFileRoute } from "@tanstack/react-router";
import { AdminPage } from "@/components/marketplace/admin";
export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin Workspace Preview | FINDER TECH" },
      {
        name: "description",
        content: "Non-sensitive preview of Finder Tech catalogue, order and request management.",
      },
      { property: "og:title", content: "Admin Workspace Preview | FINDER TECH" },
      {
        property: "og:description",
        content: "Non-sensitive preview of Finder Tech catalogue, order and request management.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AdminPage,
});
