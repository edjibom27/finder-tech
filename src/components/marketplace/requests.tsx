import { Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Upload,
  Search,
  Check,
  Clock,
  Package,
  MessageCircle,
} from "lucide-react";
import { categories, orderStatuses, money, depositAmounts, products } from "@/data/catalog";
import { Button } from "@/components/ui/button";
import { Field } from "./commerce";
import { SupportButton } from "./shell";

export function RequestPage() {
  const [done, setDone] = useState(false);
  const [files, setFiles] = useState<File[]>([]);
  const [error, setError] = useState("");
  return (
    <div className="page-width py-10">
      <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="lg:sticky lg:top-10 lg:self-start">
          <span className="eyebrow flex items-center gap-2 text-primary">
            <Search className="size-4" />
            PERSONALLY FOUND. JUST FOR YOU.
          </span>
          <h1 className="mt-5 text-4xl font-extrabold leading-tight">
            You Find It.
            <br />
            We’ll Help You Get It<span className="text-primary">.</span>
          </h1>
          <p className="mt-5 max-w-md text-sm leading-7 text-muted-foreground">
            Looking for something you can’t find in our store? Send us the details and our team will
            help source it for you. A model, a picture, or just an idea — it’s a great place to
            start.
          </p>
          <div className="mt-9 space-y-6">
            {[
              "Tell us what you’re looking for",
              "We check availability and product details",
              "Receive and review your final quotation",
              "Approve before making a deposit",
            ].map((s, i) => (
              <div key={s} className="flex items-center gap-3">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                  0{i + 1}
                </span>
                <p className="text-xs font-semibold">{s}</p>
              </div>
            ))}
          </div>
          <div className="mt-9 border-t border-border pt-5">
            <p className="mb-3 text-xs text-muted-foreground">
              No deposit is required to submit your request.
            </p>
            <SupportButton />
          </div>
        </div>
        <div>
          {done ? (
            <div className="rounded-lg border border-border bg-card p-10">
              <CheckCircle2 className="size-10 text-positive" />
              <h2 className="mt-5 text-2xl font-bold">Your request preview is ready.</h2>
              <p className="mt-4 text-sm leading-7 text-muted-foreground">
                This is a demo confirmation. Your request and images have not been sent or stored.
                When requests are connected, Finder Tech will check availability and prepare a
                quotation for your approval. No deposit is requested now.
              </p>
              <Button
                className="mt-6"
                onClick={() => {
                  setDone(false);
                  setFiles([]);
                }}
              >
                Create another preview
                <ArrowRight />
              </Button>
            </div>
          ) : (
            <form
              className="rounded-lg border border-border bg-card p-6 sm:p-8"
              onSubmit={(e) => {
                e.preventDefault();
                if (!error) setDone(true);
              }}
            >
              <h2 className="text-xl font-bold">What can we help you find?</h2>
              <p className="mt-2 text-xs text-muted-foreground">
                Request preview · Fields marked * are required.
              </p>
              <div className="mt-7 grid gap-5 sm:grid-cols-2">
                <Field label="Full name *" required />
                <Field label="WhatsApp number *" type="tel" required />
                <Field label="Email address (optional)" type="email" />
                <label className="form-field">
                  Product category *
                  <select required defaultValue="">
                    <option value="" disabled>
                      Choose a category
                    </option>
                    {categories.map((c) => (
                      <option key={c.slug}>{c.name}</option>
                    ))}
                    <option>Not sure / Other</option>
                  </select>
                </label>
                <Field label="Brand (if known)" />
                <Field
                  label="Product name or idea *"
                  required
                  placeholder="Exact model or a description"
                />
                <Field label="Storage / RAM (if applicable)" />
                <Field label="Preferred colour" />
                <label className="form-field">
                  Condition preference
                  <select>
                    <option>Either</option>
                    <option>Brand New</option>
                    <option>Fairly Used</option>
                  </select>
                </label>
                <label className="form-field">
                  Budget (GH₵) *
                  <input
                    type="number"
                    min="1"
                    required
                    name="budget"
                    placeholder="Your target budget"
                  />
                </label>
              </div>
              <label className="form-field mt-5">
                Desired specifications
                <textarea placeholder="What matters most to you?" />
              </label>
              <label className="form-field mt-5">
                Product link (optional)
                <input type="url" placeholder="https://" />
              </label>
              <label className="form-field mt-5">
                Product pictures or screenshots
                <span className="flex cursor-pointer flex-col items-center gap-2 rounded-md border border-dashed border-border bg-background p-6 font-normal">
                  <Upload className="size-5 text-primary" />
                  <span className="text-xs">
                    Choose images · JPG, PNG or WebP · Up to 5, 5MB each
                  </span>
                  <input
                    aria-label="Upload product images"
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    multiple
                    className="text-xs"
                    onChange={(e) => {
                      const chosen = Array.from(e.target.files ?? []);
                      if (
                        chosen.length > 5 ||
                        chosen.some(
                          (f) =>
                            f.size > 5 * 1024 * 1024 ||
                            !["image/jpeg", "image/png", "image/webp"].includes(f.type),
                        )
                      ) {
                        setError("Choose up to 5 JPG, PNG or WebP images under 5MB each.");
                        setFiles([]);
                      } else {
                        setError("");
                        setFiles(chosen);
                      }
                    }}
                  />
                </span>
              </label>
              {error && (
                <p role="alert" className="mt-2 text-xs text-destructive">
                  {error}
                </p>
              )}
              {files.length > 0 && (
                <ul className="mt-3 text-xs text-muted-foreground">
                  {files.map((f, i) => (
                    <li key={`${f.name}-${i}`} className="mt-1 flex items-center gap-2">
                      <Check className="size-3 text-positive" />
                      {f.name}
                    </li>
                  ))}
                </ul>
              )}
              <label className="form-field mt-5">
                Additional instructions
                <textarea placeholder="Anything else we should know?" />
              </label>
              <Button type="submit" className="mt-6 h-11 w-full" disabled={Boolean(error)}>
                Preview product request
                <ArrowRight />
              </Button>
              <p className="mt-3 text-center text-[10px] text-muted-foreground">
                No payment. No commitment. No data sent in this preview.
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
export function TrackingPage() {
  const [ref, setRef] = useState("");
  const [phone, setPhone] = useState("");
  const [result, setResult] = useState(false);
  const [error, setError] = useState("");
  return (
    <div className="page-width py-12">
      <div className="mx-auto max-w-2xl text-center">
        <span className="eyebrow text-primary">EVERY STEP, A LITTLE CLOSER</span>
        <h1 className="mt-3 text-3xl font-extrabold">Track your next great find.</h1>
        <p className="mt-4 text-sm text-muted-foreground">
          Enter your order reference and the phone number used for your order.
        </p>
      </div>
      <form
        className="mx-auto mt-8 grid max-w-2xl gap-4 rounded-lg border border-border bg-card p-6 sm:grid-cols-2"
        onSubmit={(e) => {
          e.preventDefault();
          if (ref === "FT-DEMO-001" && phone.replace(/\s/g, "") === "0000000000") {
            setResult(true);
            setError("");
          } else {
            setResult(false);
            setError(
              "No demo order matches those details. Real order tracking is not connected yet.",
            );
          }
        }}
      >
        <label className="form-field">
          Order reference
          <input
            required
            value={ref}
            onChange={(e) => setRef(e.target.value)}
            placeholder="FT-..."
          />
        </label>
        <label className="form-field">
          Phone number
          <input type="tel" required value={phone} onChange={(e) => setPhone(e.target.value)} />
        </label>
        <Button className="sm:col-span-2" type="submit">
          <Search />
          Track Order
        </Button>
        {error && (
          <p role="alert" className="text-xs text-destructive sm:col-span-2">
            {error}
          </p>
        )}
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-muted-foreground sm:col-span-2">
          <span>Try a sample order. Not real customer data.</span>
          <Button
            type="button"
            variant="link"
            size="sm"
            onClick={() => {
              setRef("FT-DEMO-001");
              setPhone("0000000000");
              setResult(true);
              setError("");
            }}
          >
            View demo order
            <ArrowRight />
          </Button>
        </div>
      </form>
      {result && (
        <div className="mx-auto mt-9 max-w-3xl">
          <div className="flex flex-wrap justify-between gap-5">
            <div>
              <span className="eyebrow text-primary">DEMO ORDER</span>
              <h2 className="mt-2 text-xl font-bold">FT-DEMO-001</h2>
              <p className="mt-2 text-xs text-muted-foreground">
                PlayStation 5 Slim × 1 · Nationwide delivery
              </p>
            </div>
            <div className="text-sm">
              <p>
                Total: <strong>{money(6200)}</strong>
              </p>
              <p className="mt-2">
                Deposit paid: <strong>{money(3100)}</strong>
              </p>
              <p className="mt-2">
                Outstanding: <strong>{money(3100)}</strong>
              </p>
            </div>
          </div>
          <div className="mt-8 border-t border-border pt-7">
            <h3 className="mb-6 text-sm font-bold">Current status: In Transit</h3>
            <ol className="grid gap-5 sm:grid-cols-3">
              {orderStatuses.map((s, i) => (
                <li key={s} className={`flex gap-3 ${i > 5 ? "text-muted-foreground" : ""}`}>
                  <span
                    className={`flex size-7 shrink-0 items-center justify-center rounded-full ${i < 5 ? "bg-positive-surface text-positive" : i === 5 ? "bg-primary text-primary-foreground" : "bg-secondary"}`}
                  >
                    {i < 5 ? (
                      <Check className="size-4" />
                    ) : i === 5 ? (
                      <Package className="size-4" />
                    ) : (
                      <Clock className="size-3" />
                    )}
                  </span>
                  <span className="pt-1 text-xs">{s}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="mt-8">
            <SupportButton label="Order support" />
          </div>
        </div>
      )}
    </div>
  );
}
export function QuotationPage() {
  const [decision, setDecision] = useState("");
  const p = products[0];
  if (!p) return null;
  const amounts = depositAmounts(p.price);
  return (
    <div className="page-width py-10">
      <span className="eyebrow text-primary">DEMO QUOTATION · NOT A REAL OFFER</span>
      <h1 className="mt-3 text-3xl font-extrabold">Your next find, ready to review.</h1>
      <div className="mt-8 grid gap-8 md:grid-cols-2">
        <div className="rounded-lg bg-card p-6">
          <img
            src={p.image}
            alt={p.name}
            width={384}
            height={512}
            className="h-64 w-full object-contain"
          />
          <h2 className="mt-5 text-2xl font-bold">{p.name}</h2>
          <p className="mt-3 text-sm text-muted-foreground">
            {p.spec} · {p.condition}
          </p>
          <dl className="mt-4 text-xs">
            {Object.entries(p.specs).map(([k, v]) => (
              <div className="flex justify-between border-b border-border py-3" key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <span className="text-xs text-muted-foreground">Quotation reference: FT-Q-DEMO-001</span>
          <div className="mt-5 space-y-4 text-sm">
            <div className="flex justify-between">
              <span>Final selling price</span>
              <strong>{money(p.price)}</strong>
            </div>
            <div className="flex justify-between">
              <span>Required deposit (50%)</span>
              <strong>{money(amounts.deposit)}</strong>
            </div>
            <div className="flex justify-between">
              <span>Remaining balance</span>
              <strong>{money(amounts.balance)}</strong>
            </div>
            <p className="text-positive">Free Nationwide Delivery</p>
            <p className="text-muted-foreground">Delivery period: to be confirmed</p>
            <p className="text-muted-foreground">
              Expiry: this sample quotation has no valid expiry.
            </p>
          </div>
          <p className="mt-6 text-xs leading-6 text-muted-foreground">
            Review all specifications and the final offer before approval. A deposit is only
            requested after quotation approval. This illustrative quotation cannot be used to place
            an order.
          </p>
          {decision ? (
            <div role="status" className="mt-6 rounded-md bg-secondary p-5 text-sm">
              <CheckCircle2 className="mb-3 size-5 text-positive" />
              Demo decision: {decision}. No decision or payment has been sent.
              <Button variant="link" className="mt-2 block px-0" onClick={() => setDecision("")}>
                Review again
              </Button>
            </div>
          ) : (
            <div className="mt-6 flex flex-wrap gap-3">
              <Button onClick={() => setDecision("Approved")}>
                Approve preview
                <Check />
              </Button>
              <Button variant="outline" onClick={() => setDecision("Declined")}>
                Decline preview
              </Button>
            </div>
          )}
          <div className="mt-5">
            <SupportButton label="Ask a question" />
          </div>
          <Button asChild variant="link" className="mt-5 px-0">
            <Link to="/account">
              Back to account
              <ArrowRight />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
