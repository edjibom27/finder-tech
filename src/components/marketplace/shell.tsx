import { Link, useNavigate, useLocation } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowUpRight,
  Search,
  Heart,
  ShoppingBag,
  UserRound,
  Menu,
  X,
  Truck,
  MapPin,
  ChevronDown,
  MessageCircle,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useStore } from "./store";
import { toast } from "sonner";

const navigation = [
  { to: "/", label: "Home" },
  { to: "/shop", label: "Shop" },
  { to: "/categories", label: "Categories" },
  { to: "/find-a-product", label: "Find a Product" },
  { to: "/deals", label: "Deals" },
  { to: "/track-order", label: "Track Order" },
] as const;
export function Wordmark() {
  return (
    <span className="flex items-center gap-2.5">
      <span className="flex size-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
        <ArrowUpRight className="size-6" strokeWidth={2.6} />
      </span>
      <span className="text-xl font-extrabold">
        FINDER<span className="font-normal"> TECH</span>
      </span>
    </span>
  );
}
export function SupportButton({
  label = "WhatsApp support",
  iconOnly = false,
}: {
  label?: string;
  iconOnly?: boolean;
}) {
  return (
    <Button
      variant="outline"
      size={iconOnly ? "icon" : "default"}
      aria-label={label}
      title={label}
      onClick={() =>
        toast.info("WhatsApp contact is not configured yet.", {
          description: "The business number will be added before launch.",
        })
      }
    >
      <MessageCircle />
      {!iconOnly && label}
    </Button>
  );
}
export function SiteHeader() {
  const store = useStore();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [menu, setMenu] = useState(false);
  const count = store.cart.reduce((a, b) => a + b.quantity, 0);
  return (
    <>
      <div className="bg-ink text-on-ink">
        <div className="page-width flex h-8 items-center justify-between text-[10px] sm:text-[11px]">
          <span className="flex items-center gap-2">
            <Truck className="size-3.5" />
            Great tech. Nationwide delivery.
          </span>
          <span className="hidden sm:block text-on-ink-muted">Find it. We ship it.</span>
          <span className="flex items-center gap-1.5">
            <MapPin className="size-3" />
            Ghana <span className="mx-1 text-on-ink-muted">|</span> GH₵
          </span>
        </div>
      </div>
      <header className="bg-card border-b border-border">
        <div className="page-width flex h-[83px] items-center justify-between gap-7">
          <Link to="/" aria-label="Finder Tech home">
            <Wordmark />
          </Link>
          <form
            className="hidden max-w-[580px] flex-1 items-center gap-3 rounded-md border border-border bg-background px-4 lg:flex"
            onSubmit={(event) => {
              event.preventDefault();
              navigate({ to: "/shop", search: { q: query } });
            }}
          >
            <Search className="size-[18px] text-muted-foreground" />
            <input
              className="h-10 min-w-0 flex-1 bg-transparent text-xs outline-none"
              aria-label="Search products"
              placeholder="Search phones, laptops, speakers and more..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <Button type="submit" variant="ghost" size="icon" aria-label="Submit search">
              <ArrowRight />
            </Button>
          </form>
          <div className="flex items-center gap-1 sm:gap-4">
            <Button asChild variant="ghost" size="icon" title="Your account">
              <Link to="/account" aria-label="Your account">
                <UserRound className="size-5" />
              </Link>
            </Button>
            <Button asChild variant="ghost" size="icon" title="Wishlist">
              <Link to="/wishlist" aria-label="Wishlist" className="relative">
                <Heart className="size-5" />
                {store.wishlist.length > 0 && (
                  <span className="absolute right-0 top-0 flex size-4 items-center justify-center rounded-full bg-primary text-[9px] text-primary-foreground">
                    {store.wishlist.length}
                  </span>
                )}
              </Link>
            </Button>
            <Button asChild variant="ghost" className="gap-2 px-1 sm:px-3">
              <Link to="/cart" aria-label={`Shopping cart, ${count} items`}>
                <span className="relative">
                  <ShoppingBag className="size-5" />
                  <span className="absolute -right-2 -top-2 flex size-4 items-center justify-center rounded-full bg-primary text-[9px] text-primary-foreground">
                    {count}
                  </span>
                </span>
                <span className="ml-1 hidden text-xs sm:block">Cart</span>
              </Link>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              aria-label={menu ? "Close menu" : "Open menu"}
              onClick={() => setMenu(!menu)}
            >
              {menu ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
        <div className="hidden border-t border-border lg:block">
          <div className="page-width flex h-[49px] items-center justify-between">
            <nav className="flex items-center gap-8">
              {navigation.map((n) => (
                <Link key={n.to} to={n.to} className="nav-link" activeOptions={{ exact: true }}>
                  {n.label}
                  {n.to === "/categories" && <ChevronDown className="ml-1 inline size-3" />}
                  {n.to === "/deals" && (
                    <span className="ml-1.5 rounded bg-offer-surface px-1.5 py-0.5 text-[9px] text-offer">
                      HOT
                    </span>
                  )}
                </Link>
              ))}
            </nav>
            <span className="flex items-center gap-2 text-xs text-muted-foreground">
              <MessageCircle className="size-4" />
              <SupportButton label="Need help? Let's talk" />
            </span>
          </div>
        </div>
        {menu && (
          <div className="page-width border-t border-border py-4 lg:hidden">
            <form
              className="mb-4 flex gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                setMenu(false);
                navigate({ to: "/shop", search: { q: query } });
              }}
            >
              <input
                aria-label="Search products"
                className="field-input"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search products..."
              />
              <Button type="submit" size="icon" aria-label="Search">
                <Search />
              </Button>
            </form>
            <nav className="grid grid-cols-2 gap-4">
              {navigation.map((n) => (
                <Link key={n.to} to={n.to} className="nav-link" onClick={() => setMenu(false)}>
                  {n.label}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
export function SiteFooter() {
  const [subscribed, setSubscribed] = useState(false);
  const location = useLocation();
  if (location.pathname.startsWith("/admin")) return null;
  return (
    <>
      <section className="border-y border-border bg-card">
        <div className="page-width flex flex-col justify-between gap-6 py-9 md:flex-row md:items-center">
          <div>
            <h3 className="text-xl font-bold">Good tech. Straight to your inbox.</h3>
            <p className="mt-2 text-xs text-muted-foreground">
              New arrivals, curated finds and offers worth opening.
            </p>
          </div>
          <form
            className="flex w-full max-w-md gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              setSubscribed(true);
            }}
          >
            <input
              type="email"
              required
              aria-label="Email for updates"
              placeholder="Your email address"
              className="field-input text-sm"
              disabled={subscribed}
            />
            <Button type="submit" className="h-11" disabled={subscribed}>
              {subscribed ? "Preview saved" : "Keep me updated"}
              <ArrowRight />
            </Button>
          </form>
        </div>
        {subscribed && (
          <p className="page-width pb-4 text-sm text-positive" role="status">
            Subscription preview only — your email has not been sent or stored.
          </p>
        )}
      </section>
      <footer className="bg-ink text-on-ink">
        <div className="page-width grid grid-cols-2 gap-8 py-14 md:grid-cols-[2fr_1fr_1fr_1fr]">
          <div className="col-span-2 md:col-span-1">
            <Link to="/">
              <Wordmark />
            </Link>
            <p className="mt-4 text-sm text-on-ink-muted">Find it. We ship it.</p>
            <p className="mt-4 max-w-xs text-xs leading-6 text-on-ink-muted">
              Thoughtfully curated technology.
              <br />
              Personally sourced. Made for Ghana.
            </p>
            <span className="mt-5 inline-flex items-center gap-2 text-xs">
              <MapPin className="size-4 text-primary" />
              Ghana · Nationwide delivery
            </span>
          </div>
          <FooterGroup
            title="Discover"
            links={[
              { to: "/shop", label: "Shop all products" },
              { to: "/categories", label: "Browse categories" },
              { to: "/deals", label: "Deals & offers" },
              { to: "/find-a-product", label: "Find a Product" },
            ]}
          />
          <FooterGroup
            title="Here to help"
            links={[
              { to: "/track-order", label: "Track your order" },
              { to: "/contact", label: "Contact us" },
              { to: "/faqs", label: "FAQs" },
              { to: "/account", label: "My account" },
            ]}
          />
          <FooterGroup
            title="Finder Tech"
            links={[
              { to: "/about", label: "About us" },
              { to: "/terms", label: "Terms & conditions" },
              { to: "/privacy", label: "Privacy policy" },
            ]}
          />
        </div>
        <div className="page-width flex flex-wrap justify-between gap-4 border-t border-on-ink/10 py-6 text-[10px] text-on-ink-muted">
          <span>© {new Date().getFullYear()} Finder Tech. All rights reserved.</span>
          <span>
            Store preview · Illustrative prices & product imagery · Availability unverified
          </span>
        </div>
      </footer>
      <div className="fixed bottom-5 right-5 z-40">
        <SupportButton iconOnly />
      </div>
    </>
  );
}
type FooterPath =
  | "/shop"
  | "/categories"
  | "/deals"
  | "/find-a-product"
  | "/track-order"
  | "/contact"
  | "/faqs"
  | "/account"
  | "/about"
  | "/terms"
  | "/privacy";
function FooterGroup({
  title,
  links,
}: {
  title: string;
  links: { to: FooterPath; label: string }[];
}) {
  return (
    <div>
      <h4 className="text-xs font-bold">{title}</h4>
      <div className="mt-5 flex flex-col gap-3">
        {links.map((link) => (
          <Link key={link.to} to={link.to} className="text-xs text-on-ink-muted hover:text-on-ink">
            {link.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
