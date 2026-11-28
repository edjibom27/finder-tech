import { createFileRoute } from "@tanstack/react-router";
import { InformationPage } from "@/components/marketplace/information";
export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Finder Tech | FINDER TECH" },
      {
        name: "description",
        content: "Get help with your next technology find, product request or order.",
      },
      { property: "og:title", content: "Contact Finder Tech | FINDER TECH" },
      {
        property: "og:description",
        content: "Get help with your next technology find, product request or order.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});
function Page() {
  return <InformationPage kind="contact" />;
}
