import { createFileRoute } from "@tanstack/react-router";
import { AccountPage } from "@/components/marketplace/account";
export const Route = createFileRoute("/account")({
  head: () => ({
    meta: [
      { title: "Your Account | FINDER TECH" },
      {
        name: "description",
        content: "Explore customer orders, requests, quotations and saved delivery details.",
      },
      { property: "og:title", content: "Your Account | FINDER TECH" },
      {
        property: "og:description",
        content: "Explore customer orders, requests, quotations and saved delivery details.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AccountPage,
});
