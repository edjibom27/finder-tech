import { createFileRoute } from "@tanstack/react-router";
import { InformationPage } from "@/components/marketplace/information";
export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy | FINDER TECH" },
      {
        name: "description",
        content: "How Finder Tech prepares to handle customer privacy and information.",
      },
      { property: "og:title", content: "Privacy Policy | FINDER TECH" },
      {
        property: "og:description",
        content: "How Finder Tech prepares to handle customer privacy and information.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});
function Page() {
  return <InformationPage kind="privacy" />;
}
