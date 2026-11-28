import { createFileRoute } from "@tanstack/react-router";
import { InformationPage } from "@/components/marketplace/information";
export const Route = createFileRoute("/faqs")({
  head: () => ({
    meta: [
      { title: "Frequently Asked Questions | FINDER TECH" },
      {
        name: "description",
        content: "Answers about product requests, quotations, deposits and Ghana delivery.",
      },
      { property: "og:title", content: "Frequently Asked Questions | FINDER TECH" },
      {
        property: "og:description",
        content: "Answers about product requests, quotations, deposits and Ghana delivery.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});
function Page() {
  return <InformationPage kind="faqs" />;
}
