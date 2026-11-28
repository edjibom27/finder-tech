import { Link } from "@tanstack/react-router";
import { ArrowRight, Heart, GitCompareArrows, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { money, type Product } from "@/data/catalog";
import { useStore } from "./store";

export function ProductCard({ product }: { product: Product }) {
  const { wishlist, toggleWish, compare, toggleCompare } = useStore();
  return (
    <article className="product-card group relative">
      <div className="relative bg-card px-4 pt-4">
        <span
          className={`absolute left-3 top-3 z-10 rounded px-2 py-1 text-[9px] font-semibold ${product.condition === "Brand New" ? "bg-positive-surface text-positive" : "bg-secondary text-muted-foreground"}`}
        >
          {product.condition}
        </span>
        <Button
          variant="ghost"
          size="icon"
          className="absolute right-2 top-2 z-10 rounded-full"
          title="Save to wishlist"
          aria-label={`Save ${product.name} to wishlist`}
          aria-pressed={wishlist.includes(product.id)}
          onClick={() => toggleWish(product.id)}
        >
          <Heart
            className={
              wishlist.includes(product.id) ? "fill-primary text-primary" : "text-muted-foreground"
            }
          />
        </Button>
        <Link to="/product/$id" params={{ id: product.id }}>
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            width={384}
            height={512}
            className="product-image"
          />
        </Link>
      </div>
      <div className="px-4 pb-4">
        <span className="eyebrow text-muted-foreground">{product.brand}</span>
        <Link to="/product/$id" params={{ id: product.id }}>
          <h3 className="mt-1 text-sm font-bold sm:text-[15px]">{product.name}</h3>
        </Link>
        <p className="mt-1.5 truncate text-[11px] text-muted-foreground">{product.spec}</p>
        <div className="mt-4 flex flex-wrap items-baseline gap-2">
          <strong className="text-[18px] font-extrabold">{money(product.price)}</strong>
          {product.originalPrice && (
            <span className="text-[11px] text-muted-foreground line-through">
              {money(product.originalPrice)}
            </span>
          )}
        </div>
        <p className="mt-2 flex items-center gap-1.5 text-[10px] text-positive">
          <Truck className="size-3" />
          Free Nationwide Delivery
        </p>
        <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
          <span className="text-[9px] text-muted-foreground">
            {product.availability === "Currently Unavailable"
              ? "Currently unavailable"
              : "Confirm availability"}
          </span>
          <Button
            asChild
            variant="ghost"
            size="icon"
            className="size-7"
            title={`View ${product.name}`}
          >
            <Link to="/product/$id" params={{ id: product.id }} aria-label={`View ${product.name}`}>
              <ArrowRight />
            </Link>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="size-7"
            title="Compare product"
            aria-label={`Compare ${product.name}`}
            aria-pressed={compare.includes(product.id)}
            onClick={() => toggleCompare(product.id)}
          >
            <GitCompareArrows
              className={compare.includes(product.id) ? "text-primary" : "text-muted-foreground"}
            />
          </Button>
        </div>
      </div>
    </article>
  );
}
export function ProductGrid({ items }: { items: Product[] }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
      {items.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
export function CompareBar() {
  const { compare } = useStore();
  return compare.length ? (
    <div className="fixed bottom-5 left-1/2 z-40 flex -translate-x-1/2 items-center gap-4 rounded-lg border border-border bg-card px-4 py-3 shadow-lg">
      <span className="text-xs">{compare.length} selected</span>
      <Button asChild size="sm">
        <Link to="/compare">
          Compare
          <GitCompareArrows />
        </Link>
      </Button>
    </div>
  ) : null;
}
