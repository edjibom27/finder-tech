import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Truck,
  BadgeCheck,
  Headphones,
  Sparkles,
  Search,
  Check,
  ChevronRight,
} from "lucide-react";
import hero from "@/assets/tech-collection.jpg";
import { Button } from "@/components/ui/button";
import { categories, products } from "@/data/catalog";
import { ProductGrid, CompareBar } from "./products";

export function HomePage() {
  const [tab, setTab] = useState("Featured");
  const items =
    tab === "Featured"
      ? products.filter((p) => p.featured)
      : tab === "Trending"
        ? [...products].sort((a, b) => b.popularity - a.popularity).slice(0, 4)
        : [...products].reverse().slice(0, 4);
  return (
    <>
      <section className="market-hero">
        <img
          src={hero}
          alt="A curated collection of laptops, phones, audio and gaming technology"
          width={1792}
          height={1024}
          fetchPriority="high"
        />
        <div className="page-width">
          <div className="hero-copy">
            <span className="inline-flex items-center gap-2 rounded-full border border-on-ink/20 bg-on-ink/5 px-3 py-1.5 text-[10px] font-semibold">
              <span className="size-1.5 rounded-full bg-primary" />
              YOUR NEXT GREAT FIND STARTS HERE
            </span>
            <h1>
              Find Your Next
              <br />
              Favourite Tech<span className="text-primary">.</span>
            </h1>
            <p>
              Great devices. Leading brands. Endless possibilities.
              <br className="hidden md:block" />
              Discover our collection, or tell us what you’re looking for.
              <br className="hidden md:block" />
              We’ll take it from there.
            </p>
            <div className="mt-7 flex gap-3">
              <Button asChild variant="hero" size="lg" className="h-11 px-5 text-xs">
                <Link to="/shop">
                  Explore Products
                  <ArrowRight />
                </Link>
              </Button>
              <Button asChild variant="heroOutline" size="lg" className="h-11 px-5 text-xs">
                <Link to="/find-a-product">
                  Find a Product
                  <ArrowUpRight />
                </Link>
              </Button>
            </div>
            <div className="mt-7 flex items-center gap-5 text-[10px] text-on-ink-muted">
              <span className="flex items-center gap-1.5">
                <Check className="size-3 text-primary" />
                Curated, not complicated
              </span>
              <span className="flex items-center gap-1.5">
                <Truck className="size-3 text-primary" />
                Delivered across Ghana
              </span>
            </div>
          </div>
        </div>
      </section>
      <div className="border-b border-border bg-card">
        <div className="page-width grid grid-cols-2 gap-4 py-5 md:grid-cols-4">
          {[
            { icon: Truck, title: "Nationwide delivery", sub: "Great tech, wherever you are" },
            { icon: BadgeCheck, title: "Carefully curated", sub: "Products worth discovering" },
            { icon: Search, title: "Can’t find it? We can.", sub: "Personalised product sourcing" },
            { icon: Headphones, title: "Real people. Real help.", sub: "Support when you need it" },
          ].map(({ icon: Icon, title, sub }) => (
            <div key={title} className="flex items-center gap-3 md:justify-center">
              <Icon className="size-5 shrink-0 text-primary" strokeWidth={1.5} />
              <div>
                <p className="text-[11px] font-bold">{title}</p>
                <p className="mt-1 text-[10px] text-muted-foreground">{sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <section className="page-width py-10">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <span className="eyebrow text-primary">A WORLD OF TECHNOLOGY</span>
            <h2 className="section-title mt-1.5">What are you looking for?</h2>
          </div>
          <Link
            to="/categories"
            className="hidden items-center gap-2 text-xs font-semibold sm:flex"
          >
            All categories
            <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className="grid grid-cols-4 gap-3 lg:grid-cols-8">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              to="/category/$slug"
              params={{ slug: cat.slug }}
              className="group text-center"
            >
              <div className="flex aspect-square items-center justify-center overflow-hidden rounded-lg border border-border bg-card p-2">
                <img
                  src={cat.image}
                  alt={cat.name}
                  width={150}
                  height={150}
                  loading="lazy"
                  className="h-full w-full object-contain mix-blend-multiply transition-transform group-hover:scale-110"
                />
              </div>
              <h3 className="mt-3 text-[10px] font-semibold sm:text-xs">{cat.short}</h3>
            </Link>
          ))}
        </div>
      </section>
      <section className="page-width pb-12">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="eyebrow text-primary">CURATED FOR YOU</span>
            <h2 className="section-title mt-1.5">Good tech. Great finds.</h2>
          </div>
          <div className="flex items-center gap-5">
            <div className="flex gap-1 rounded-md border border-border bg-card p-1">
              {["Featured", "Trending", "New arrivals"].map((t) => (
                <Button
                  key={t}
                  variant={tab === t ? "dark" : "ghost"}
                  size="sm"
                  className="text-[11px]"
                  onClick={() => setTab(t)}
                >
                  {t}
                </Button>
              ))}
            </div>
            <Link to="/shop" className="hidden items-center gap-1 text-xs font-semibold lg:flex">
              View all products
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
        <ProductGrid items={items} />
        <p className="mt-3 text-[10px] text-muted-foreground">
          Illustrative product images and demo prices. All availability must be confirmed.
        </p>
      </section>
      <section className="bg-ink text-on-ink">
        <div className="page-width flex flex-col justify-between gap-7 py-11 md:flex-row md:items-center">
          <div>
            <span className="eyebrow flex items-center gap-2 text-primary">
              <Sparkles className="size-4" />
              THE FINDER TECH WAY
            </span>
            <h2 className="mt-3 text-[28px] font-bold">Can’t find what you’re looking for?</h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-on-ink-muted">
              That’s what we’re here for. Tell us the device, the specs, or just the idea.
              <br className="hidden md:block" />
              We’ll help you find it — and get it to your door.
            </p>
          </div>
          <Button asChild variant="hero" size="lg" className="h-12 shrink-0 px-6 text-xs">
            <Link to="/find-a-product">
              Request a Product
              <ArrowUpRight />
            </Link>
          </Button>
        </div>
      </section>
      <section className="page-width py-12">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <span className="eyebrow text-offer">MORE TECH. LESS SPEND.</span>
            <h2 className="section-title mt-1.5">Find a little more for less.</h2>
          </div>
          <Link to="/deals" className="flex items-center gap-1 text-xs font-semibold">
            Explore deals
            <ChevronRight className="size-4" />
          </Link>
        </div>
        <ProductGrid items={products.filter((p) => p.originalPrice).slice(0, 4)} />
      </section>
      <section className="border-y border-border bg-card">
        <div className="page-width py-9">
          <p className="text-center text-[11px] text-muted-foreground">
            THE BRANDS YOU LOVE. THE TECH YOU WANT.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-around gap-6 text-[22px] font-extrabold text-foreground/70">
            {["Apple", "SAMSUNG", "JBL", "SONY", "Dell", "LG", "HP"].map((brand) => (
              <Link key={brand} to="/shop" search={{ brand: brand === 'SAMSUNG' ? 'Samsung' : brand === 'SONY' ? 'Sony' : brand }}>
                {brand}
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="page-width py-12">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <span className="eyebrow text-primary">LESS SEARCHING. MORE DISCOVERING.</span>
            <h2 className="section-title mt-2">Tech shopping, with a personal touch.</h2>
            <p className="mt-4 text-sm leading-7 text-muted-foreground">
              From your next everyday essential to something a little harder to find, Finder Tech
              brings a carefully selected world of technology closer to you.
            </p>
            <Button asChild variant="link" className="mt-4 px-0">
              <Link to="/about">
                Get to know Finder Tech
                <ArrowRight />
              </Link>
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-7">
            {[
              "Transparent final pricing",
              "New & fairly used options",
              "Personalised product sourcing",
              "Updates along the way",
            ].map((title) => (
              <div key={title}>
                <Check className="mb-3 size-5 text-primary" />
                <h3 className="text-sm font-bold">{title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="border-t border-border bg-card">
        <div className="page-width py-10">
          <span className="eyebrow text-primary">THE CUSTOMER PERSPECTIVE</span>
          <h2 className="section-title mt-2">A good find is worth sharing.</h2>
          <p className="mt-3 text-xs text-muted-foreground">Illustrative testimonials — not real customer reviews.</p>
          <div className="mt-7 grid gap-7 md:grid-cols-3">
            {[
              '“A clear final price and a device that fits what I’m looking for.”',
              '“I like being able to request the exact specifications I need.”',
              '“Having someone help find my next upgrade makes the choice feel personal.”',
            ].map((quote, index) => (
              <figure key={quote} className="border-l-2 border-primary pl-5">
                <blockquote className="text-sm leading-7">{quote}</blockquote>
                <figcaption className="mt-3 text-[10px] text-muted-foreground">Demo testimonial {index + 1} · Sample content</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
      <CompareBar />
    </>
  );
}
