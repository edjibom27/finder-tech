import { Link } from "@tanstack/react-router";
import { ArrowRight, Search, Truck, HeartHandshake } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SupportButton } from "./shell";

const faq = [
  [
    "How does Finder Tech work?",
    "Browse our curated collection or send a product request. We confirm product details and availability, prepare the final offer, and help arrange nationwide delivery or collection.",
  ],
  [
    "Can I request something that is not listed?",
    "Yes. Send a model name, specifications, link, or pictures through Find a Product. You can also describe what you need without knowing the exact model.",
  ],
  [
    "Do you sell new and fairly used products?",
    "Yes. Each listing identifies the condition. Actual product details, images and condition are confirmed before purchase.",
  ],
  [
    "Do I need to pay to request a product?",
    "No. There is no deposit at the initial request stage. Review and approve your final quotation first. The default deposit is 50% of an approved quotation.",
  ],
  [
    "Where do you deliver?",
    "Finder Tech offers nationwide delivery within Ghana and collection from an agreed location. The applicable offer and delivery period are confirmed for each order.",
  ],
  [
    "Are the products and prices on this site real?",
    "This is a store preview. Product images and prices are illustrative, availability is unverified, and no real orders or payments are processed yet.",
  ],
  [
    "How can I track an order?",
    "Use your order reference and phone number on Track Order. Only the explicitly labelled demo order is available in this preview.",
  ],
];
export function InformationPage({
  kind,
}: {
  kind: "about" | "contact" | "faqs" | "terms" | "privacy";
}) {
  const title = {
    about: "Technology, with a personal touch.",
    contact: "Let’s find your next great thing.",
    faqs: "A few things you might be wondering.",
    terms: "Terms & conditions.",
    privacy: "Your privacy matters.",
  }[kind];
  return (
    <div className="page-width py-12">
      <div className="max-w-3xl">
        <span className="eyebrow text-primary">
          FINDER TECH · {kind === "faqs" ? "FREQUENTLY ASKED QUESTIONS" : kind.toUpperCase()}
        </span>
        <h1 className="mt-4 text-3xl font-extrabold">{title}</h1>
        {kind === "about" ? (
          <>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">Find it. We ship it.</p>
            <p className="mt-5 text-sm leading-8 text-muted-foreground">
              Finder Tech is a Ghana-based technology sourcing and retail business. We bring
              together an exciting collection of smartphones, audio, computers, gaming,
              entertainment, security and everyday tech essentials — new and fairly used.
            </p>
            <p className="mt-5 text-sm leading-8 text-muted-foreground">
              We believe finding the right tech should feel personal, not complicated. Browse what
              we’ve curated or tell us exactly what you’re looking for. We’ll check the product
              details and availability, share a clear final quotation, and help you get it.
            </p>
            <div className="mt-9 grid gap-6 sm:grid-cols-3">
              {[
                { Icon: Search, text: "Personally sourced" },
                { Icon: Truck, text: "Nationwide delivery" },
                { Icon: HeartHandshake, text: "People-first support" },
              ].map(({ Icon, text }) => (
                <div key={text}>
                  <Icon className="size-6 text-primary" />
                  <h2 className="mt-4 text-sm font-bold">{text}</h2>
                </div>
              ))}
            </div>
            <Button asChild className="mt-9">
              <Link to="/shop">
                Explore the collection
                <ArrowRight />
              </Link>
            </Button>
          </>
        ) : kind === "contact" ? (
          <>
            <p className="mt-5 text-sm leading-7 text-muted-foreground">
              Questions about a device, a product request, or an order? We’re here to help.
            </p>
            <div className="mt-8 space-y-5 border-y border-border py-6 text-sm">
              <p>
                <strong>Location:</strong> Ghana · Nationwide delivery
              </p>
              <p>
                <strong>WhatsApp:</strong> Business number to be added
              </p>
              <p>
                <strong>Email:</strong> Contact address to be added
              </p>
              <p>
                <strong>Collection:</strong> From an agreed location
              </p>
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              <SupportButton />
              <Button asChild variant="outline">
                <Link to="/find-a-product">
                  Request a product
                  <ArrowRight />
                </Link>
              </Button>
            </div>
          </>
        ) : kind === "faqs" ? (
          <div className="mt-8">
            {faq.map(([q, a]) => (
              <details key={q} className="border-b border-border py-5">
                <summary className="cursor-pointer text-sm font-bold">{q}</summary>
                <p className="mt-4 text-sm leading-7 text-muted-foreground">{a}</p>
              </details>
            ))}
          </div>
        ) : (
          <>
            <p className="mt-6 rounded-md bg-secondary p-4 text-xs leading-6 text-muted-foreground">
              Draft information for the frontend preview. Finder Tech must review and publish its
              final {kind === "terms" ? "terms" : "privacy policy"} before accepting live orders.
            </p>
            {kind === "terms" ? (
              <div className="mt-8 space-y-7">
                <Section title="Products and availability">
                  The current catalogue uses illustrative prices and images. Availability,
                  condition, specifications and delivery information must be confirmed before
                  purchase.
                </Section>
                <Section title="Quotations and deposits">
                  Product requests do not require an initial deposit. Customers review and approve a
                  final quotation before making the required deposit, which defaults to 50%. The
                  balance and payment instructions will be confirmed by Finder Tech.
                </Section>
                <Section title="Delivery and collection">
                  Nationwide Ghana delivery and collection from an agreed location are supported.
                  Delivery periods are communicated only when confirmed.
                </Section>
                <Section title="Returns and cancellations">
                  Final return, refund, warranty and cancellation policies have not yet been
                  provided. These must be agreed before any live purchase.
                </Section>
              </div>
            ) : (
              <div className="mt-8 space-y-7">
                <Section title="This preview">
                  Product requests, account forms, checkout details and newsletter submissions are
                  not transmitted or stored by this frontend preview. The shopping cart is saved
                  locally in your browser.
                </Section>
                <Section title="Future customer information">
                  When live services are connected, order, contact and delivery information will be
                  used to manage customer requests and fulfil purchases. The final policy must
                  identify service providers, retention periods and customer rights.
                </Section>
                <Section title="Business confidentiality">
                  Customers see final retail prices and delivery offers only. Internal business
                  sourcing and cost data is not part of this public preview.
                </Section>
                <Section title="Questions about privacy">
                  The business contact details will be added before the site accepts live customer
                  information.
                </Section>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
function Section({ title, children }: { title: string; children: string }) {
  return (
    <section>
      <h2 className="text-lg font-bold">{title}</h2>
      <p className="mt-3 text-sm leading-7 text-muted-foreground">{children}</p>
    </section>
  );
}
