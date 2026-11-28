import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import {
  ShoppingBag,
  Heart,
  ArrowRight,
  Minus,
  Plus,
  Trash2,
  CheckCircle2,
  GitCompareArrows,
  Truck,
} from "lucide-react";
import { products, money, depositAmounts } from "@/data/catalog";
import { useStore } from "./store";
import { ProductGrid } from "./products";
import { Button } from "@/components/ui/button";

export function EmptyState({
  icon,
  title,
  description,
}: {
  icon: ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="py-20 text-center">
      <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-secondary text-muted-foreground">
        {icon}
      </div>
      <h2 className="mt-5 text-2xl font-bold">{title}</h2>
      <p className="mt-3 text-sm text-muted-foreground">{description}</p>
      <Button asChild className="mt-6">
        <Link to="/shop">
          Explore Products
          <ArrowRight />
        </Link>
      </Button>
    </div>
  );
}
export function WishlistPage() {
  const { wishlist } = useStore();
  return (
    <div className="page-width py-10">
      <span className="eyebrow text-primary">SAVE YOUR NEXT GREAT FIND</span>
      <h1 className="mt-2 text-3xl font-extrabold">Your wishlist.</h1>
      <p className="mt-3 mb-8 text-sm text-muted-foreground">
        A little inspiration for your next upgrade.
      </p>
      {wishlist.length ? (
        <ProductGrid items={products.filter((p) => wishlist.includes(p.id))} />
      ) : (
        <EmptyState
          icon={<Heart />}
          title="Good finds are worth saving."
          description="Save the tech you love and keep it all in one place."
        />
      )}
    </div>
  );
}
export function CartPage() {
  const store = useStore();
  const total = store.cart.reduce(
    (sum, item) => sum + (products.find((p) => p.id === item.id)?.price ?? 0) * item.quantity,
    0,
  );
  return (
    <div className="page-width py-10">
      <span className="eyebrow text-primary">ONE STEP CLOSER TO YOUR NEXT FIND</span>
      <h1 className="mt-2 text-3xl font-extrabold">Your shopping cart.</h1>
      {!store.cart.length ? (
        <EmptyState
          icon={<ShoppingBag />}
          title="Your next find is waiting."
          description="Explore the collection and add something you love."
        />
      ) : (
        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_350px]">
          <div>
            {store.cart.map((item) => {
              const p = products.find((x) => x.id === item.id);
              if (!p) return null;
              return (
                <div
                  key={`${item.id}-${item.color}`}
                  className="flex gap-4 border-b border-border py-5"
                >
                  <Link to="/product/$id" params={{ id: p.id }} className="shrink-0">
                    <img
                      src={p.image}
                      alt={p.name}
                      className="h-24 w-24 rounded-md bg-card object-contain sm:h-32 sm:w-32"
                      width={128}
                      height={128}
                    />
                  </Link>
                  <div className="flex flex-1 flex-wrap items-center justify-between gap-4">
                    <div>
                      <span className="eyebrow text-muted-foreground">{p.brand}</span>
                      <Link to="/product/$id" params={{ id: p.id }}>
                        <h2 className="mt-1 text-sm font-bold">{p.name}</h2>
                      </Link>
                      <p className="mt-2 text-xs text-muted-foreground">
                        {item.color} · {p.condition}
                      </p>
                      <p className="mt-2 text-xs text-positive">Free Nationwide Delivery</p>
                      <div className="mt-3 flex items-center gap-1">
                        <Button
                          variant="outline"
                          size="icon"
                          aria-label={`Decrease ${p.name} quantity`}
                          onClick={() => store.quantity(item.id, item.color, item.quantity - 1)}
                        >
                          <Minus />
                        </Button>
                        <span className="w-8 text-center text-sm">{item.quantity}</span>
                        <Button
                          variant="outline"
                          size="icon"
                          aria-label={`Increase ${p.name} quantity`}
                          onClick={() => store.quantity(item.id, item.color, item.quantity + 1)}
                        >
                          <Plus />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          aria-label={`Remove ${p.name}`}
                          onClick={() => store.quantity(item.id, item.color, 0)}
                        >
                          <Trash2 />
                        </Button>
                      </div>
                    </div>
                    <strong>{money(p.price * item.quantity)}</strong>
                  </div>
                </div>
              );
            })}
            <Button asChild variant="link" className="mt-5 px-0">
              <Link to="/shop">
                Continue shopping
                <ArrowRight />
              </Link>
            </Button>
          </div>
          <aside className="self-start rounded-lg border border-border bg-card p-6">
            <h2 className="text-lg font-bold">Order summary</h2>
            <div className="mt-6 flex justify-between text-sm">
              <span>Subtotal</span>
              <span>{money(total)}</span>
            </div>
            <div className="mt-4 flex justify-between text-xs">
              <span>Delivery offer</span>
              <span className="text-positive">Free nationwide</span>
            </div>
            <div className="mt-5 flex justify-between border-t border-border pt-5 font-bold">
              <span>Total</span>
              <span>{money(total)}</span>
            </div>
            <Button asChild className="mt-6 h-11 w-full">
              <Link to="/checkout">
                Proceed to checkout
                <ArrowRight />
              </Link>
            </Button>
            <p className="mt-4 text-[11px] leading-5 text-muted-foreground">
              Demo cart. Prices, availability and the final payment process will be confirmed by
              Finder Tech.
            </p>
          </aside>
        </div>
      )}
    </div>
  );
}
export function CheckoutPage() {
  const store = useStore();
  const [done, setDone] = useState(false);
  const [method, setMethod] = useState("delivery");
  const total = store.cart.reduce(
    (s, i) => s + (products.find((p) => p.id === i.id)?.price ?? 0) * i.quantity,
    0,
  );
  const amounts = depositAmounts(total);
  if (done)
    return (
      <div className="page-width py-20 text-center">
        <CheckCircle2 className="mx-auto size-12 text-positive" />
        <h1 className="mt-5 text-3xl font-extrabold">Your checkout preview is ready.</h1>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-muted-foreground">
          No order was placed, no personal details were stored, and no payment was taken. When the
          store is connected, Finder Tech will confirm availability and payment instructions before
          you proceed.
        </p>
        <Button asChild className="mt-6">
          <Link to="/shop">
            Continue exploring
            <ArrowRight />
          </Link>
        </Button>
      </div>
    );
  if (!store.cart.length)
    return (
      <div className="page-width">
        <EmptyState
          icon={<ShoppingBag />}
          title="Add your next find first."
          description="Your cart is empty."
        />
      </div>
    );
  return (
    <div className="page-width py-10">
      <span className="eyebrow text-primary">YOUR NEXT TECH, A LITTLE CLOSER</span>
      <h1 className="mt-2 text-3xl font-extrabold">Checkout.</h1>
      <p className="mt-3 text-sm text-muted-foreground">
        Frontend preview — no orders or payments will be processed.
      </p>
      <form
        className="mt-8 grid gap-10 lg:grid-cols-[1fr_360px]"
        onSubmit={(e) => {
          e.preventDefault();
          setDone(true);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
      >
        <div>
          <h2 className="mb-5 text-lg font-bold">Your details</h2>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Full name" required />
            <Field label="Phone number" type="tel" required />
            <Field label="WhatsApp number" type="tel" required />
            <Field label="Email" type="email" required />
          </div>
          <h2 className="mt-9 mb-5 text-lg font-bold">How would you like to receive it?</h2>
          <div className="flex flex-wrap gap-3">
            <Button
              type="button"
              variant={method === "delivery" ? "default" : "outline"}
              onClick={() => setMethod("delivery")}
            >
              <Truck />
              Nationwide delivery
            </Button>
            <Button
              type="button"
              variant={method === "collection" ? "default" : "outline"}
              onClick={() => setMethod("collection")}
            >
              Collection
            </Button>
          </div>
          {method === "delivery" ? (
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <label className="form-field">
                Region
                <select required defaultValue="">
                  <option value="" disabled>
                    Select your region
                  </option>
                  {[
                    "Greater Accra",
                    "Ashanti",
                    "Central",
                    "Eastern",
                    "Western",
                    "Western North",
                    "Volta",
                    "Oti",
                    "Northern",
                    "North East",
                    "Savannah",
                    "Upper East",
                    "Upper West",
                    "Bono",
                    "Bono East",
                    "Ahafo",
                  ].map((r) => (
                    <option key={r}>{r}</option>
                  ))}
                </select>
              </label>
              <Field label="City" required />
              <Field label="Delivery address" required />
              <Field label="Landmark or directions" required />
            </div>
          ) : (
            <p className="mt-5 text-sm leading-6 text-muted-foreground">
              Collection location and timing will be agreed with Finder Tech after availability is
              confirmed.
            </p>
          )}
          <p className="mt-7 text-xs text-muted-foreground">
            Your payment instructions will be confirmed by Finder Tech. This preview does not
            collect payment.
          </p>
        </div>
        <aside className="self-start rounded-lg border border-border bg-card p-6">
          <h2 className="text-lg font-bold">Your order preview</h2>
          <div className="mt-5 space-y-4">
            {store.cart.map((i) => {
              const p = products.find((x) => x.id === i.id);
              return p ? (
                <div key={`${i.id}-${i.color}`} className="flex justify-between gap-3 text-xs">
                  <span>
                    {p.name} × {i.quantity}
                  </span>
                  <strong>{money(p.price * i.quantity)}</strong>
                </div>
              ) : null;
            })}
          </div>
          <div className="mt-5 flex justify-between border-t border-border pt-5 text-sm font-bold">
            <span>Total</span>
            <span>{money(total)}</span>
          </div>
          <div className="mt-5 space-y-3 text-xs">
            <div className="flex justify-between">
              <span>Required deposit (50%)</span>
              <strong>{money(amounts.deposit)}</strong>
            </div>
            <div className="flex justify-between">
              <span>Remaining balance</span>
              <strong>{money(amounts.balance)}</strong>
            </div>
            <span className="block text-positive">Free Nationwide Delivery</span>
          </div>
          <label className="mt-6 flex gap-2 text-xs leading-5">
            <input type="checkbox" required className="mt-1" />I understand this is a demo and
            availability and payment details require confirmation.
          </label>
          <Button type="submit" className="mt-6 h-11 w-full">
            Review checkout preview
            <ArrowRight />
          </Button>
        </aside>
      </form>
    </div>
  );
}
export function Field({
  label,
  required = false,
  type = "text",
  placeholder = "",
}: {
  label: string;
  required?: boolean;
  type?: string;
  placeholder?: string;
}) {
  return (
    <label className="form-field">
      {label}
      {required && <span className="sr-only"> (required)</span>}
      <input name={label} type={type} required={required} placeholder={placeholder} />
    </label>
  );
}
export function ComparePage() {
  const store = useStore();
  const selected = products.filter((p) => store.compare.includes(p.id));
  return (
    <div className="page-width py-10">
      <span className="eyebrow text-primary">SIDE BY SIDE</span>
      <h1 className="mt-2 text-3xl font-extrabold">Find the right fit.</h1>
      {selected.length ? (
        <div className="mt-8 overflow-auto">
          <table className="w-full min-w-[600px] border-collapse bg-card text-left text-sm">
            <thead>
              <tr>
                <th className="p-5">Compare products</th>
                {selected.map((p) => (
                  <th className="min-w-48 p-5" key={p.id}>
                    <img
                      src={p.image}
                      alt={p.name}
                      width={150}
                      height={150}
                      className="h-36 w-full object-contain"
                    />
                    <Link to="/product/$id" params={{ id: p.id }}>
                      {p.name}
                    </Link>
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label={`Remove ${p.name} from comparison`}
                      onClick={() => store.toggleCompare(p.id)}
                    >
                      <Trash2 />
                    </Button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                "Price",
                "Category",
                "Condition",
                "Availability",
                ...new Set(selected.flatMap((p) => Object.keys(p.specs))),
              ].map((k) => (
                <tr key={k} className="border-t border-border">
                  <th className="p-5 font-medium text-muted-foreground">{k}</th>
                  {selected.map((p) => (
                    <td className="p-5" key={p.id}>
                      {k === "Price"
                        ? money(p.price)
                        : k === "Category"
                          ? p.category
                          : k === "Condition"
                            ? p.condition
                            : k === "Availability"
                              ? p.availability
                              : (p.specs[k] ?? "—")}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <EmptyState
          icon={<GitCompareArrows />}
          title="Make your next choice a clear one."
          description="Select products in the catalogue to compare their specifications."
        />
      )}
    </div>
  );
}
