import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Search, SlidersHorizontal, X, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { categories, products, filterProducts } from "@/data/catalog";
import { ProductGrid, CompareBar } from "./products";

export type ShopSearch = { q?: string; brand?: string };
export function ShopPage({
  category = "",
  deals = false,
  search = {},
}: {
  category?: string;
  deals?: boolean;
  search?: ShopSearch;
}) {
  const [query, setQuery] = useState(search.q ?? "");
  const [cat, setCat] = useState(category);
  const [brand, setBrand] = useState(search.brand ?? "");
  const [condition, setCondition] = useState("");
  const [min, setMin] = useState("");
  const [max, setMax] = useState("");
  const [sort, setSort] = useState("popular");
  const [sub, setSub] = useState("");
  const [availability, setAvailability] = useState("");
  const [spec, setSpec] = useState("");
  const [limit, setLimit] = useState(12);
  const [mobile, setMobile] = useState(false);
  const currentCategory = categories.find((c) => c.slug === cat);
  const filtered = filterProducts(deals ? products.filter((p) => p.originalPrice) : products, {
    query,
    category: cat,
    brand,
    condition,
    min: Number(min) || 0,
    max: max ? Number(max) : Infinity,
    sort,
    subcategory: sub,
    availability,
    specification: spec,
  });
  const specValues = [
    ...new Set(products.filter((p) => p.category === cat).flatMap((p) => Object.values(p.specs))),
  ];
  const reset = () => {
    setQuery("");
    setCat(category);
    setBrand("");
    setCondition("");
    setMin("");
    setMax("");
    setSub("");
    setAvailability("");
    setSpec("");
  };
  return (
    <div className="page-width py-8">
      <div className="mb-5 flex items-center gap-2 text-[11px] text-muted-foreground">
        <Link to="/">Home</Link>
        <span>/</span>
        <span>{deals ? "Deals" : (currentCategory?.name ?? "Shop")}</span>
      </div>
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div>
          <span className="eyebrow text-primary">YOUR NEXT GREAT FIND</span>
          <h1 className="mt-2 text-3xl font-extrabold">
            {deals ? "Deals worth discovering." : (currentCategory?.name ?? "Explore all tech.")}
          </h1>
          <p className="mt-3 text-sm text-muted-foreground">
            Curated devices. Transparent prices. Delivered across Ghana.
          </p>
        </div>
        <span className="rounded bg-secondary px-3 py-2 text-[10px] text-muted-foreground">
          Demo catalogue · Availability unverified
        </span>
      </div>
      <div className="mt-8 flex items-center gap-3">
        <div className="flex flex-1 items-center gap-3 rounded-md border border-border bg-card px-4">
          <Search className="size-4 text-muted-foreground" />
          <input
            aria-label="Search catalogue"
            className="h-11 w-full bg-transparent text-sm outline-none"
            placeholder="What are you looking for?"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <Button variant="outline" className="h-11 lg:hidden" onClick={() => setMobile(!mobile)}>
          <SlidersHorizontal />
          Filters
        </Button>
      </div>
      <div className="mt-7 grid gap-8 lg:grid-cols-[210px_1fr]">
        <aside className={`${mobile ? "block" : "hidden"} lg:block`}>
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-sm font-bold">Filters</h2>
            <Button variant="link" size="sm" onClick={reset}>
              Reset
            </Button>
          </div>
          <div className="grid gap-5">
            <label className="form-field">
              Category
              <select
                aria-label="Category filter"
                value={cat}
                onChange={(e) => {
                  setCat(e.target.value);
                  setSub("");
                  setSpec("");
                }}
              >
                <option value="">All categories</option>
                {categories.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.name}
                  </option>
                ))}
              </select>
            </label>
            {currentCategory && (
              <label className="form-field">
                Subcategory
                <select value={sub} onChange={(e) => setSub(e.target.value)}>
                  <option value="">All subcategories</option>
                  {currentCategory.subcategories.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </label>
            )}
            <label className="form-field">
              Brand
              <select
                aria-label="Brand filter"
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
              >
                <option value="">All brands</option>
                {[...new Set(products.map((p) => p.brand))].sort().map((b) => (
                  <option key={b}>{b}</option>
                ))}
              </select>
            </label>
            <fieldset>
              <legend className="mb-3 text-[13px] font-semibold">Price range (GH₵)</legend>
              <div className="flex gap-2">
                <input
                  className="field-input min-w-0 text-xs"
                  aria-label="Minimum price"
                  type="number"
                  min="0"
                  placeholder="Min"
                  value={min}
                  onChange={(e) => setMin(e.target.value)}
                />
                <input
                  className="field-input min-w-0 text-xs"
                  aria-label="Maximum price"
                  type="number"
                  min="0"
                  placeholder="Max"
                  value={max}
                  onChange={(e) => setMax(e.target.value)}
                />
              </div>
            </fieldset>
            <label className="form-field">
              Condition
              <select value={condition} onChange={(e) => setCondition(e.target.value)}>
                <option value="">All conditions</option>
                <option>Brand New</option>
                <option>Fairly Used</option>
              </select>
            </label>
            <label className="form-field">
              Availability
              <select value={availability} onChange={(e) => setAvailability(e.target.value)}>
                <option value="">All statuses</option>
                {[
                  "Available",
                  "Limited Availability",
                  "Confirm Availability",
                  "Currently Unavailable",
                ].map((a) => (
                  <option key={a}>{a}</option>
                ))}
              </select>
            </label>
            {cat && (
              <label className="form-field">
                Specifications
                <select value={spec} onChange={(e) => setSpec(e.target.value)}>
                  <option value="">All specifications</option>
                  {specValues.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </label>
            )}
          </div>
          <div className="mt-8 border-t border-border pt-5">
            <h3 className="text-sm font-bold">Looking for something else?</h3>
            <p className="mt-2 text-xs leading-5 text-muted-foreground">
              Tell us what’s on your list.
            </p>
            <Button asChild variant="link" className="mt-2 px-0 text-xs">
              <Link to="/find-a-product">
                Request a product
                <ArrowRight />
              </Link>
            </Button>
          </div>
        </aside>
        <section>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-muted-foreground">{filtered.length} products</span>
            <label className="flex items-center gap-2 text-xs">
              Sort by
              <select
                aria-label="Sort products"
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="rounded-md border border-border bg-card px-3 py-2"
              >
                <option value="popular">Popularity</option>
                <option value="newest">Newest</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </label>
          </div>
          {filtered.length ? (
            <>
              <ProductGrid items={filtered.slice(0, limit)} />
              {filtered.length > limit && (
                <div className="mt-8 text-center">
                  <Button variant="outline" onClick={() => setLimit(limit + 12)}>
                    Load more products
                    <ArrowRight />
                  </Button>
                </div>
              )}
            </>
          ) : (
            <div className="py-24 text-center">
              <Search className="mx-auto size-8 text-muted-foreground" />
              <h2 className="mt-4 text-xl font-bold">No finds just yet.</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Try another search or adjust your filters.
              </p>
              <Button variant="outline" className="mt-5" onClick={reset}>
                <X />
                Clear filters
              </Button>
            </div>
          )}
        </section>
      </div>
      <CompareBar />
    </div>
  );
}
export function CategoriesPage() {
  return (
    <div className="page-width py-10">
      <span className="eyebrow text-primary">A WORLD OF TECHNOLOGY</span>
      <h1 className="mt-2 text-3xl font-extrabold">Find your kind of tech.</h1>
      <p className="mt-3 text-sm text-muted-foreground">
        From everyday essentials to your next big upgrade.
      </p>
      <div className="mt-9 grid grid-cols-2 gap-5 lg:grid-cols-4">
        {categories.map((c) => (
          <article key={c.slug} className="overflow-hidden rounded-lg border border-border bg-card">
            <Link to="/category/$slug" params={{ slug: c.slug }}>
              <img
                src={c.image}
                alt={c.name}
                className="h-44 w-full object-contain"
                width={384}
                height={512}
                loading="lazy"
              />
              <h2 className="px-5 text-lg font-bold">{c.name}</h2>
            </Link>
            <div className="flex flex-wrap gap-2 p-5 text-[11px] text-muted-foreground">
              {c.subcategories.map((s) => (
                <span key={s}>{s}</span>
              ))}
            </div>
            <Button asChild variant="link" className="mb-3 ml-2">
              <Link to="/category/$slug" params={{ slug: c.slug }}>
                Explore category
                <ArrowRight />
              </Link>
            </Button>
          </article>
        ))}
      </div>
    </div>
  );
}
