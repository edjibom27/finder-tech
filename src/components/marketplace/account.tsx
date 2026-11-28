import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  UserRound,
  Package,
  Search,
  FileText,
  Heart,
  MapPin,
  ArrowRight,
  LockKeyhole,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field } from "./commerce";
import { toast } from "sonner";

export function AccountPage() {
  const [tab, setTab] = useState("Overview");
  const [mode, setMode] = useState("Sign in");
  const tabs = [
    { name: "Overview", icon: UserRound },
    { name: "My Orders", icon: Package },
    { name: "My Product Requests", icon: Search },
    { name: "My Quotations", icon: FileText },
    { name: "Saved delivery information", icon: MapPin },
  ];
  return (
    <div className="page-width py-10">
      <span className="eyebrow text-primary">A HOME FOR YOUR NEXT FINDS</span>
      <h1 className="mt-2 text-3xl font-extrabold">Your Finder Tech account.</h1>
      <p className="mt-3 text-sm text-muted-foreground">
        Account interface preview — secure sign-in is not connected yet.
      </p>
      <div className="mt-8 grid gap-9 lg:grid-cols-[230px_1fr]">
        <aside className="flex flex-wrap gap-2 lg:flex-col">
          {tabs.map(({ name, icon: Icon }) => (
            <Button
              key={name}
              variant={tab === name ? "default" : "ghost"}
              className="justify-start text-xs"
              onClick={() => setTab(name)}
            >
              <Icon />
              {name}
            </Button>
          ))}
          <Button asChild variant="ghost" className="justify-start text-xs">
            <Link to="/wishlist">
              <Heart />
              Wishlist
            </Link>
          </Button>
          <Button asChild variant="ghost" className="justify-start text-xs">
            <Link to="/admin">
              <LockKeyhole />
              Admin preview
            </Link>
          </Button>
        </aside>
        <section>
          {tab === "Overview" ? (
            <div className="grid gap-8 md:grid-cols-2">
              <div>
                <h2 className="text-xl font-bold">Welcome to your next great find.</h2>
                <p className="mt-4 text-sm leading-7 text-muted-foreground">
                  A place for your orders, product requests, quotations and saved delivery details.
                  Explore the previews while secure accounts are being prepared.
                </p>
                <div className="mt-6 flex gap-3">
                  <Button asChild variant="outline">
                    <Link to="/track-order">
                      Track an order
                      <ArrowRight />
                    </Link>
                  </Button>
                </div>
              </div>
              <form
                className="rounded-lg border border-border bg-card p-6"
                onSubmit={(e) => {
                  e.preventDefault();
                  toast.info("Secure sign-in is not connected.", {
                    description: "No credentials are sent or stored in this preview.",
                  });
                }}
              >
                <div className="mb-6 flex gap-2">
                  {["Sign in", "Sign up"].map((m) => (
                    <Button
                      key={m}
                      type="button"
                      variant={mode === m ? "dark" : "ghost"}
                      onClick={() => setMode(m)}
                    >
                      {m}
                    </Button>
                  ))}
                </div>
                <div className="grid gap-4">
                  {mode === "Sign up" && <Field label="Display name" required />}
                  <Field label="Email address" type="email" required />
                  <Field label="Password" type="password" required />
                </div>
                <Button type="submit" className="mt-5 w-full">
                  Preview {mode.toLowerCase()}
                  <ArrowRight />
                </Button>
                <p className="mt-3 text-[10px] leading-5 text-muted-foreground">
                  Demo form. Please do not enter a real password.
                </p>
              </form>
            </div>
          ) : tab === "My Orders" ? (
            <PreviewItem
              title="Demo order FT-DEMO-001"
              description="PlayStation 5 Slim · In Transit"
              to="/track-order"
              action="Track demo order"
            />
          ) : tab === "My Quotations" ? (
            <PreviewItem
              title="Demo quotation FT-Q-DEMO-001"
              description="iPhone 15 Pro · Awaiting review"
              to="/quotation"
              action="Review demo quotation"
            />
          ) : tab === "My Product Requests" ? (
            <PreviewItem
              title="Your next find starts with a request."
              description="Your submitted requests will appear here when customer accounts are connected."
              to="/find-a-product"
              action="Find a Product"
            />
          ) : (
            <div>
              <h2 className="text-xl font-bold">Delivery details preview</h2>
              <form
                className="mt-6 grid max-w-xl gap-4 sm:grid-cols-2"
                onSubmit={(e) => {
                  e.preventDefault();
                  toast.info("Delivery details preview only — no information saved.");
                }}
              >
                <Field label="Full name" required />
                <Field label="Phone number" required type="tel" />
                <Field label="Region" required />
                <Field label="City" required />
                <Field label="Address" required />
                <Field label="Landmark" />
                <Button type="submit">Preview saved details</Button>
              </form>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
function PreviewItem({
  title,
  description,
  to,
  action,
}: {
  title: string;
  description: string;
  to: "/track-order" | "/quotation" | "/find-a-product";
  action: string;
}) {
  return (
    <div className="border-y border-border py-7">
      <span className="eyebrow text-primary">PREVIEW</span>
      <h2 className="mt-3 text-xl font-bold">{title}</h2>
      <p className="mt-3 text-sm text-muted-foreground">{description}</p>
      <Button asChild className="mt-6">
        <Link to={to}>
          {action}
          <ArrowRight />
        </Link>
      </Button>
    </div>
  );
}
