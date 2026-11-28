import { createFileRoute } from "@tanstack/react-router";
import { TrackingPage } from "@/components/marketplace/requests";
export const Route = createFileRoute("/track-order")({
  head: () => ({
    meta: [
      { title: "Track Your Order | FINDER TECH" },
      {
        name: "description",
        content: "Follow your Finder Tech order progress from receipt to delivery.",
      },
      { property: "og:title", content: "Track Your Order | FINDER TECH" },
      {
        property: "og:description",
        content: "Follow your Finder Tech order progress from receipt to delivery.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TrackingPage,
});
