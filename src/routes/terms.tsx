import { createFileRoute } from "@tanstack/react-router";
import { InformationPage } from "@/components/marketplace/information";
export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms & Conditions | FINDER TECH" },
      {
        name: "description",
        content: "Draft terms for Finder Tech products, quotations, delivery and payments.",
      },
      { property: "og:title", content: "Terms & Conditions | FINDER TECH" },
      {
        property: "og:description",
        content: "Draft terms for Finder Tech products, quotations, delivery and payments.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});
function Page() {
  return <InformationPage kind="terms" />;
}
