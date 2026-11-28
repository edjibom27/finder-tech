import { useState } from "react";
import {
  LayoutDashboard,
  Package,
  Tags,
  Search,
  FileText,
  ShoppingBag,
  Settings,
  Plus,
  Pencil,
  Trash2,
  ArrowUpRight,
  CheckCircle2,
  LockKeyhole,
  X,
  Save,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  categories,
  products,
  money,
  orderStatuses,
  depositAmounts,
  type Product,
} from "@/data/catalog";
import { Field } from "./commerce";
import { toast } from "sonner";

const tabs = [
  { name: "Overview", icon: LayoutDashboard },
  { name: "Products", icon: Package },
  { name: "Categories", icon: Tags },
  { name: "Product Requests", icon: Search },
  { name: "Quotations", icon: FileText },
  { name: "Orders", icon: ShoppingBag },
  { name: "Internal Sourcing", icon: LockKeyhole },
  { name: "Settings", icon: Settings },
];
export function AdminPage() {
  const [tab, setTab] = useState("Overview");
  const [catalog, setCatalog] = useState(products);
  const [cats, setCats] = useState<{ slug: string; name: string; subs: string[] }[]>(
    categories.map((c) => ({ slug: c.slug, name: c.name, subs: [...c.subcategories] })),
  );
  const [editing, setEditing] = useState<Product | null>(null);
  const [creating, setCreating] = useState(false);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("In Transit");
  const [requestStatus, setRequestStatus] = useState("New");
  const [percent, setPercent] = useState(50);
  const [paid, setPaid] = useState(3100);
  const [quoteStatus, setQuoteStatus] = useState("Awaiting Customer");
  const [newCat, setNewCat] = useState("");
  const [editCat, setEditCat] = useState<string | null>(null);
  const [catText, setCatText] = useState("");
  return (
    <div className="min-h-[750px] bg-background">
      <div className="page-width py-7">
        <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="eyebrow text-primary">FINDER TECH WORKSPACE</span>
            <h1 className="mt-2 text-2xl font-extrabold">
              {tab === "Overview" ? "Your business, at a glance." : tab}
            </h1>
          </div>
          <span className="rounded-md border border-border bg-card px-3 py-2 text-xs text-muted-foreground">
            Demo workspace · Changes are not saved
          </span>
        </div>
        <div className="grid gap-7 lg:grid-cols-[200px_1fr]">
          <aside>
            <nav className="flex flex-wrap gap-1 lg:flex-col">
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
            </nav>
            <p className="mt-6 hidden text-[11px] leading-6 text-muted-foreground lg:block">
              Non-sensitive interface preview. Real administration requires secure accounts and
              server-side permissions.
            </p>
          </aside>
          <section className="min-w-0">
            {tab === "Overview" ? (
              <>
                <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
                  {[
                    { label: "Demo sales", value: money(42800), note: "Illustrative total" },
                    { label: "Demo orders", value: "12", note: "4 pending orders" },
                    { label: "Product requests", value: "8", note: "3 new requests" },
                    {
                      label: "Outstanding balance",
                      value: money(13400),
                      note: "Illustrative balance",
                    },
                  ].map((item) => (
                    <div key={item.label} className="rounded-lg border border-border bg-card p-5">
                      <p className="text-xs text-muted-foreground">{item.label}</p>
                      <p className="mt-4 text-2xl font-extrabold">{item.value}</p>
                      <p className="mt-3 text-[10px] text-muted-foreground">{item.note}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-7 grid gap-7 md:grid-cols-[1.5fr_1fr]">
                  <section>
                    <h2 className="text-sm font-bold">Demo sales overview</h2>
                    <div className="mt-5 flex h-52 items-end justify-around gap-3 border-b border-border">
                      {[35, 52, 40, 75, 65, 88].map((v, i) => (
                        <div
                          key={i}
                          className="flex h-full flex-1 flex-col items-center justify-end gap-3"
                        >
                          <div
                            className={`w-full max-w-12 rounded-t-sm bg-primary ${v === 35 ? "h-[35%]" : v === 52 ? "h-[52%]" : v === 40 ? "h-[40%]" : v === 75 ? "h-[75%]" : v === 65 ? "h-[65%]" : "h-[88%]"}`}
                          />
                          <span className="text-[10px] text-muted-foreground">
                            {["Jun", "Jul", "Aug", "Sep", "Oct", "Nov"][i]}
                          </span>
                        </div>
                      ))}
                    </div>
                    <p className="mt-3 text-[10px] text-muted-foreground">
                      Sample chart — not real business performance.
                    </p>
                  </section>
                  <section>
                    <h2 className="text-sm font-bold">Demo activity</h2>
                    {[
                      "Product request received",
                      "Quotation awaiting review",
                      "Deposit recorded",
                      "Order moved to In Transit",
                    ].map((a, i) => (
                      <div key={a} className="flex gap-3 border-b border-border py-5">
                        <CheckCircle2 className="size-4 shrink-0 text-primary" />
                        <div>
                          <p className="text-xs">{a}</p>
                          <p className="mt-1 text-[10px] text-muted-foreground">
                            Demo activity {i + 1}
                          </p>
                        </div>
                      </div>
                    ))}
                  </section>
                </div>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button
                    onClick={() => {
                      setTab("Products");
                      setCreating(true);
                    }}
                  >
                    <Plus />
                    Add demo product
                  </Button>
                  <Button variant="outline" onClick={() => setTab("Product Requests")}>
                    Review requests
                    <ArrowRight />
                  </Button>
                </div>
              </>
            ) : tab === "Products" ? (
              <>
                <div className="mb-5 flex flex-wrap gap-3">
                  <input
                    aria-label="Search admin products"
                    className="field-input max-w-xs text-xs"
                    placeholder="Search products..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                  />
                  <Button
                    onClick={() => {
                      setEditing(null);
                      setCreating(true);
                    }}
                  >
                    <Plus />
                    Add product
                  </Button>
                </div>
                <div className="overflow-auto">
                  <table className="w-full min-w-[640px] text-left text-xs">
                    <thead className="bg-secondary text-muted-foreground">
                      <tr>
                        {["Product", "Category", "Price", "Availability", "Actions"].map((s) => (
                          <th key={s} className="p-4 font-medium">
                            {s}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {catalog
                        .filter((p) => p.name.toLowerCase().includes(query.toLowerCase()))
                        .map((p) => (
                          <tr key={p.id} className="border-b border-border">
                            <td className="flex items-center gap-3 p-4">
                              <img
                                src={p.image}
                                alt=""
                                width={48}
                                height={48}
                                className="size-12 rounded bg-card object-contain"
                              />
                              <span className="font-bold">{p.name}</span>
                            </td>
                            <td className="p-4">{p.category}</td>
                            <td className="p-4">{money(p.price)}</td>
                            <td className="p-4">{p.availability}</td>
                            <td className="whitespace-nowrap p-4">
                              <Button
                                variant="ghost"
                                size="icon"
                                aria-label={`Edit ${p.name}`}
                                onClick={() => {
                                  setEditing(p);
                                  setCreating(true);
                                }}
                              >
                                <Pencil />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                aria-label={`Archive ${p.name}`}
                                onClick={() => {
                                  setCatalog((c) => c.filter((x) => x.id !== p.id));
                                  toast.success("Product removed from admin preview only.");
                                }}
                              >
                                <Trash2 />
                              </Button>
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </>
            ) : tab === "Categories" ? (
              <>
                <form
                  className="mb-6 flex flex-wrap gap-3"
                  onSubmit={(e) => {
                    e.preventDefault();
                    setCats((c) => [...c, { name: newCat, slug: `demo-${Date.now()}`, subs: [] }]);
                    setNewCat("");
                  }}
                >
                  <input
                    aria-label="New category name"
                    className="field-input max-w-sm"
                    required
                    value={newCat}
                    onChange={(e) => setNewCat(e.target.value)}
                    placeholder="New category name"
                  />
                  <Button type="submit">
                    <Plus />
                    Add category
                  </Button>
                </form>
                {cats.map((c, i) => (
                  <div key={c.slug} className="border-b border-border py-5">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <h2 className="text-sm font-bold">{c.name}</h2>
                        <p className="mt-2 text-xs text-muted-foreground">
                          {c.subs.join(" · ") || "No subcategories yet"}
                        </p>
                      </div>
                      <div className="flex">
                        <Button
                          variant="ghost"
                          size="icon"
                          aria-label={`Move ${c.name} up`}
                          disabled={i === 0}
                          onClick={() =>
                            setCats((current) => {
                              const copy = [...current];
                              const prev = copy[i - 1];
                              const item = copy[i];
                              if (prev && item) {
                                copy[i - 1] = item;
                                copy[i] = prev;
                              }
                              return copy;
                            })
                          }
                        >
                          <ArrowUpRight />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          aria-label={`Edit ${c.name}`}
                          onClick={() => {
                            setEditCat(c.slug);
                            setCatText(c.name);
                          }}
                        >
                          <Pencil />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          aria-label={`Archive ${c.name}`}
                          onClick={() =>
                            setCats((current) => current.filter((x) => x.slug !== c.slug))
                          }
                        >
                          <Trash2 />
                        </Button>
                      </div>
                    </div>
                    {editCat === c.slug && (
                      <form
                        className="mt-4 grid gap-3"
                        onSubmit={(e) => {
                          e.preventDefault();
                          const form = new FormData(e.currentTarget);
                          setCats((current) =>
                            current.map((x) =>
                              x.slug === c.slug
                                ? {
                                    ...x,
                                    name: catText,
                                    subs: String(form.get("subs") ?? "")
                                      .split(",")
                                      .map((s) => s.trim())
                                      .filter(Boolean),
                                  }
                                : x,
                            ),
                          );
                          setEditCat(null);
                        }}
                      >
                        <input
                          className="field-input"
                          aria-label="Category name"
                          required
                          value={catText}
                          onChange={(e) => setCatText(e.target.value)}
                        />
                        <input
                          className="field-input"
                          aria-label="Subcategories separated by commas"
                          name="subs"
                          defaultValue={c.subs.join(", ")}
                          placeholder="Subcategories, separated by commas"
                        />
                        <Button type="submit" className="justify-self-start">
                          <Save />
                          Save preview
                        </Button>
                      </form>
                    )}
                  </div>
                ))}
              </>
            ) : tab === "Internal Sourcing" ? (
              <div className="max-w-xl py-12">
                <LockKeyhole className="size-10 text-primary" />
                <h2 className="mt-5 text-xl font-bold">Private business data stays private.</h2>
                <p className="mt-4 text-sm leading-7 text-muted-foreground">
                  Internal sourcing is not loaded into this preview. Supplier and cost management
                  will be available only after secure administrator permissions are connected and
                  enforced on the server.
                </p>
                <p className="mt-4 text-xs text-muted-foreground">
                  No supplier information, purchase costs, import costs or margins are present in
                  public application data.
                </p>
              </div>
            ) : tab === "Orders" ? (
              <div>
                <span className="eyebrow text-primary">DEMO ORDER FT-DEMO-001</span>
                <h2 className="mt-4 text-xl font-bold">PlayStation 5 Slim</h2>
                <p className="mt-3 text-sm">Final price: {money(6200)} · Nationwide delivery</p>
                <div className="mt-7 grid max-w-xl gap-5 sm:grid-cols-2">
                  <label className="form-field">
                    Order status
                    <select value={status} onChange={(e) => setStatus(e.target.value)}>
                      {orderStatuses.map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                      <option>Cancelled</option>
                    </select>
                  </label>
                  <label className="form-field">
                    Payments received (GH₵)
                    <input
                      type="number"
                      min="0"
                      max="6200"
                      value={paid}
                      onChange={(e) => setPaid(Math.min(6200, Math.max(0, Number(e.target.value))))}
                    />
                  </label>
                  <p className="text-sm">
                    Outstanding: <strong>{money(6200 - paid)}</strong>
                  </p>
                  <Button
                    onClick={() => {
                      setPaid(3100);
                      toast.success("50% demo deposit recorded in this preview.");
                    }}
                  >
                    Confirm demo deposit
                  </Button>
                  <Field label="Delivery or collection notes" />
                  <Button
                    variant="outline"
                    onClick={() => {
                      setStatus("Delivered");
                      toast.success("Demo order marked delivered.");
                    }}
                  >
                    Mark delivered
                  </Button>
                </div>
              </div>
            ) : tab === "Product Requests" ? (
              <div>
                <span className="eyebrow text-primary">DEMO REQUEST FT-R-DEMO-001</span>
                <h2 className="mt-4 text-xl font-bold">A lightweight laptop for everyday work</h2>
                <p className="mt-3 text-sm text-muted-foreground">
                  Illustrative customer request · 16GB RAM · Budget GH₵6,000
                </p>
                <label className="form-field mt-7 max-w-sm">
                  Request status
                  <select value={requestStatus} onChange={(e) => setRequestStatus(e.target.value)}>
                    {[
                      "New",
                      "Reviewing",
                      "Sourcing",
                      "Quotation Prepared",
                      "Awaiting Customer",
                      "Approved",
                      "Declined",
                      "Completed",
                    ].map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </label>
                <Button
                  className="mt-6"
                  onClick={() => {
                    setRequestStatus("Quotation Prepared");
                    setTab("Quotations");
                  }}
                >
                  Prepare demo quotation
                  <FileText />
                </Button>
              </div>
            ) : tab === "Quotations" ? (
              <div>
                <span className="eyebrow text-primary">DEMO QUOTATION FT-Q-DEMO-001</span>
                <h2 className="mt-4 text-xl font-bold">iPhone 15 Pro</h2>
                <div className="mt-6 space-y-4 text-sm">
                  <p>
                    Final price: <strong>{money(7800)}</strong>
                  </p>
                  <p>
                    Required deposit ({percent}%):{" "}
                    <strong>{money(depositAmounts(7800, percent).deposit)}</strong>
                  </p>
                  <p>
                    Remaining balance:{" "}
                    <strong>{money(depositAmounts(7800, percent).balance)}</strong>
                  </p>
                </div>
                <label className="form-field mt-6 max-w-sm">
                  Quotation status
                  <select value={quoteStatus} onChange={(e) => setQuoteStatus(e.target.value)}>
                    {["Draft", "Awaiting Customer", "Approved", "Declined"].map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </label>
                <Button
                  className="mt-6"
                  onClick={() => {
                    setQuoteStatus("Awaiting Customer");
                    toast.info("Quotation prepared in demo only. Nothing was sent to a customer.");
                  }}
                >
                  Preview send quotation
                  <ArrowRight />
                </Button>
              </div>
            ) : (
              <form
                className="grid max-w-2xl gap-5 sm:grid-cols-2"
                onSubmit={(e) => {
                  e.preventDefault();
                  toast.success("Settings updated in this preview only.");
                }}
              >
                <label className="form-field">
                  Business name
                  <input defaultValue="Finder Tech" required />
                </label>
                <label className="form-field">
                  Default deposit (%)
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={percent}
                    onChange={(e) => setPercent(Math.min(100, Math.max(0, Number(e.target.value))))}
                    required
                  />
                </label>
                <Field label="WhatsApp business number" type="tel" placeholder="Not configured" />
                <Field label="Business email" type="email" placeholder="Not configured" />
                <Field label="Phone number" type="tel" />
                <Field label="Social media URL" type="url" />
                <label className="form-field sm:col-span-2">
                  Delivery & collection information
                  <textarea placeholder="Add confirmed delivery and collection information" />
                </label>
                <label className="form-field sm:col-span-2">
                  Payment instructions
                  <textarea placeholder="Add confirmed payment instructions" />
                </label>
                <label className="form-field sm:col-span-2">
                  Terms & policies
                  <textarea placeholder="Business-approved policies" />
                </label>
                <Button type="submit" className="justify-self-start">
                  <Save />
                  Save preview settings
                </Button>
              </form>
            )}
          </section>
        </div>
      </div>
      {creating && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Edit demo product"
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/70 p-4"
        >
          <div className="max-h-[90vh] w-full max-w-2xl overflow-auto rounded-lg bg-card p-6">
            <div className="flex justify-between">
              <h2 className="text-xl font-bold">{editing ? "Edit" : "Add"} demo product</h2>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Close product editor"
                onClick={() => setCreating(false)}
              >
                <X />
              </Button>
            </div>
            <form
              className="mt-6 grid gap-4 sm:grid-cols-2"
              onSubmit={(e) => {
                e.preventDefault();
                const data = new FormData(e.currentTarget);
                const specs: Record<string, string> = {};
                String(data.get("specs") ?? "")
                  .split("\n")
                  .forEach((line) => {
                    const index = line.indexOf(":");
                    if (index > 0)
                      specs[line.slice(0, index).trim()] = line.slice(index + 1).trim();
                  });
                const item: Product = {
                  id: editing?.id ?? `demo-${Date.now()}`,
                  name: String(data.get("Name")),
                  brand: String(data.get("Brand")),
                  category: String(data.get("Category")),
                  subcategory: String(data.get("Subcategory")),
                  price: Number(data.get("Price")),
                  image: editing?.image ?? products[0]?.image ?? "",
                  spec: String(data.get("Key specification")),
                  condition: data.get("Condition") === "Fairly Used" ? "Fairly Used" : "Brand New",
                  availability: "Confirm Availability",
                  specs,
                  popularity: 0,
                  colors: [String(data.get("Colour")) || "Standard"],
                };
                setCatalog((c) =>
                  editing ? c.map((p) => (p.id === editing.id ? item : p)) : [item, ...c],
                );
                setCreating(false);
                toast.success("Demo product saved to this admin preview only.");
              }}
            >
              {["Name", "Brand", "Price", "Subcategory", "Key specification", "Colour"].map(
                (label) => (
                  <label className="form-field" key={label}>
                    {label}
                    <input
                      name={label}
                      required={label === "Name" || label === "Price"}
                      type={label === "Price" ? "number" : "text"}
                      min={label === "Price" ? "1" : undefined}
                      defaultValue={
                        label === "Name"
                          ? editing?.name
                          : label === "Brand"
                            ? editing?.brand
                            : label === "Price"
                              ? editing?.price
                              : label === "Subcategory"
                                ? editing?.subcategory
                                : label === "Key specification"
                                  ? editing?.spec
                                  : editing?.colors[0]
                      }
                    />
                  </label>
                ),
              )}
              <label className="form-field">
                Category
                <select name="Category" defaultValue={editing?.category}>
                  {cats.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </label>
              <label className="form-field">
                Condition
                <select name="Condition" defaultValue={editing?.condition}>
                  <option>Brand New</option>
                  <option>Fairly Used</option>
                </select>
              </label>
              <label className="form-field sm:col-span-2">
                Custom specifications (one Key: Value per line)
                <textarea
                  name="specs"
                  defaultValue={
                    editing
                      ? Object.entries(editing.specs)
                          .map(([k, v]) => `${k}: ${v}`)
                          .join("\n")
                      : ""
                  }
                  placeholder={"RAM: 16GB\nStorage: 512GB SSD"}
                />
              </label>
              <Button type="submit" className="sm:col-span-2">
                <Save />
                Save demo product
              </Button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
