import { Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  Heart,
  ShoppingBag,
  Truck,
  ZoomIn,
  X,
  Minus,
  Plus,
  ArrowRight,
  GitCompareArrows,
} from "lucide-react";
import { products, money } from "@/data/catalog";
import { Button } from "@/components/ui/button";
import { useStore } from "./store";
import { ProductGrid } from "./products";
import { SupportButton } from "./shell";

export function DetailPage({ id }: { id: string }) {
  const p = products.find((product) => product.id === id);
  const store = useStore();
  const navigate = useNavigate();
  const [color, setColor] = useState(p?.colors[0] ?? "Standard");
  const [qty, setQty] = useState(1);
  const [zoom, setZoom] = useState(false);
  const [tab, setTab] = useState("Specifications");
  useEffect(() => {
    store.viewProduct(id);
  }, [id]);
  if (!p)
    return (
      <div className="page-width py-20 text-center">
        <h1 className="text-2xl font-bold">Product not found</h1>
        <Button asChild className="mt-5">
          <Link to="/shop">Explore products</Link>
        </Button>
      </div>
    );
  const add = () => {
    for (let i = 0; i < qty; i++) store.addCart(p.id, color);
  };
  return (
    <div className="page-width py-8">
      <div className="mb-8 flex gap-2 text-xs text-muted-foreground">
        <Link to="/">Home</Link>/<Link to="/shop">Shop</Link>/<span>{p.name}</span>
      </div>
      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <div className="relative overflow-hidden rounded-lg bg-card">
            <img
              src={p.image}
              alt={p.name}
              width={384}
              height={512}
              className="h-[420px] w-full object-contain"
            />
            <Button
              variant="outline"
              size="icon"
              className="absolute bottom-4 right-4"
              aria-label="Zoom product image"
              onClick={() => setZoom(true)}
            >
              <ZoomIn />
            </Button>
          </div>
          <p className="mt-3 text-[10px] text-muted-foreground">
            Illustrative image. Actual product photographs are confirmed before purchase.
          </p>
        </div>
        <div>
          <span className="eyebrow text-primary">{p.brand}</span>
          <h1 className="mt-3 text-3xl font-extrabold">{p.name}</h1>
          <p className="mt-3 text-sm text-muted-foreground">{p.spec}</p>
          <div className="mt-5 flex gap-3">
            <span className="rounded bg-positive-surface px-2 py-1 text-xs text-positive">
              {p.condition}
            </span>
            <span className="rounded bg-secondary px-2 py-1 text-xs text-muted-foreground">
              {p.availability}
            </span>
          </div>
          <div className="mt-6 flex items-baseline gap-4">
            <strong className="text-3xl font-extrabold">{money(p.price)}</strong>
            {p.originalPrice && (
              <span className="text-muted-foreground line-through">{money(p.originalPrice)}</span>
            )}
          </div>
          <p className="mt-3 flex items-center gap-2 text-sm text-positive">
            <Truck className="size-4" />
            Free Nationwide Delivery
          </p>
          <p className="mt-3 text-xs leading-6 text-muted-foreground">
            Demo price and unverified inventory. Finder Tech will confirm the final offer and
            delivery information before you proceed.
          </p>
          <label className="form-field mt-6 max-w-xs">
            Colour
            <select value={color} onChange={(e) => setColor(e.target.value)}>
              {p.colors.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
          <div className="mt-6 flex gap-3">
            <div className="flex items-center rounded-md border border-border bg-card">
              <Button
                variant="ghost"
                size="icon"
                aria-label="Decrease quantity"
                disabled={qty <= 1}
                onClick={() => setQty(qty - 1)}
              >
                <Minus />
              </Button>
              <span className="w-7 text-center text-sm">{qty}</span>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Increase quantity"
                onClick={() => setQty(qty + 1)}
              >
                <Plus />
              </Button>
            </div>
            <Button
              className="h-11 flex-1"
              disabled={p.availability === "Currently Unavailable"}
              onClick={add}
            >
              <ShoppingBag />
              Add to Cart
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="h-11 w-11"
              aria-label="Add to wishlist"
              aria-pressed={store.wishlist.includes(id)}
              onClick={() => store.toggleWish(id)}
            >
              <Heart className={store.wishlist.includes(id) ? "fill-primary text-primary" : ""} />
            </Button>
          </div>
          <Button
            variant="dark"
            className="mt-3 h-11 w-full"
            disabled={p.availability === "Currently Unavailable"}
            onClick={() => {
              add();
              navigate({ to: "/checkout" });
            }}
          >
            Buy Now
            <ArrowRight />
          </Button>
          <div className="mt-4 flex flex-wrap gap-3">
            <SupportButton label="Ask on WhatsApp" />
            <Button
              variant="outline"
              aria-pressed={store.compare.includes(id)}
              onClick={() => store.toggleCompare(id)}
            >
              <GitCompareArrows />
              Compare
            </Button>
          </div>
        </div>
      </div>
      <section className="mt-12">
        <div className="flex gap-5 border-b border-border">
          {["Specifications", "Description", "Delivery"].map((t) => (
            <Button
              key={t}
              variant="ghost"
              className={`rounded-none pb-4 ${tab === t ? "border-b-2 border-primary text-primary" : ""}`}
              onClick={() => setTab(t)}
            >
              {t}
            </Button>
          ))}
        </div>
        {tab === "Specifications" ? (
          <dl className="mt-6 grid gap-x-12 md:grid-cols-2">
            {Object.entries(p.specs).map(([k, v]) => (
              <div
                className="flex justify-between gap-4 border-b border-border py-4 text-sm"
                key={k}
              >
                <dt className="text-muted-foreground">{k}</dt>
                <dd className="font-semibold">{v}</dd>
              </div>
            ))}
          </dl>
        ) : (
          <p className="max-w-3xl py-7 text-sm leading-7 text-muted-foreground">
            {tab === "Description"
              ? `${p.name} is part of the Finder Tech demo collection. Specifications, condition and included accessories will be verified against the actual device before a final offer is made.`
              : "Nationwide delivery within Ghana, or collection from an agreed location. Delivery period and applicable offer are confirmed by Finder Tech. No unverified delivery timeline is promised."}
          </p>
        )}
      </section>
      <section className="py-10">
        <h2 className="section-title mb-6">More you might love.</h2>
        <ProductGrid
          items={products.filter((x) => x.category === p.category && x.id !== id).slice(0, 4)}
        />
      </section>
      {store.recent.length > 1 && (
        <section className="pb-10">
          <h2 className="section-title mb-6">Recently viewed</h2>
          <ProductGrid items={products.filter((x) => store.recent.includes(x.id) && x.id !== id)} />
        </section>
      )}
      {zoom && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Product image zoom"
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/80 p-6"
          onClick={() => setZoom(false)}
        >
          <div className="relative h-[80vh] w-full max-w-3xl rounded-lg bg-card">
            <img src={p.image} alt={p.name} className="h-full w-full object-contain" />
            <Button
              variant="outline"
              size="icon"
              className="absolute right-4 top-4"
              aria-label="Close image zoom"
              onClick={() => setZoom(false)}
            >
              <X />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
