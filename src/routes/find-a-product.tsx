import { createFileRoute } from "@tanstack/react-router";
import { RequestPage } from "@/components/marketplace/requests";
export const Route = createFileRoute("/find-a-product")({
  head: () => ({
    meta: [
      { title: "Find a Product | FINDER TECH" },
      {
        name: "description",
        content: "Tell Finder Tech the device, specifications or idea you want us to help find.",
      },
      { property: "og:title", content: "Find a Product | FINDER TECH" },
      {
        property: "og:description",
        content: "Tell Finder Tech the device, specifications or idea you want us to help find.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: RequestPage,
});
