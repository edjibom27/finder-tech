import { createFileRoute } from "@tanstack/react-router";
import { InformationPage } from "@/components/marketplace/information";
export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Finder Tech | FINDER TECH" },
      {
        name: "description",
        content: "Get to know the Ghana-based technology marketplace with a personal touch.",
      },
      { property: "og:title", content: "About Finder Tech | FINDER TECH" },
      {
        property: "og:description",
        content: "Get to know the Ghana-based technology marketplace with a personal touch.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});
function Page() {
  return <InformationPage kind="about" />;
}
