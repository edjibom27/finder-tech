import { describe, expect, it } from "vitest";
import {
  categories,
  depositAmounts,
  filterProducts,
  orderStatuses,
  products,
} from "@/data/catalog";

describe("Finder Tech business rules", () => {
  it("requires a 50% default deposit only on an approved quotation total", () => {
    expect(depositAmounts(4500)).toEqual({ deposit: 2250, balance: 2250 });
  });
  it("allows administrators to configure the deposit percentage", () => {
    expect(depositAmounts(4500, 30)).toEqual({ deposit: 1350, balance: 3150 });
  });
  it("keeps public products free of internal sourcing and cost data", () => {
    const allowed = [
      "id",
      "name",
      "brand",
      "category",
      "subcategory",
      "price",
      "originalPrice",
      "image",
      "spec",
      "condition",
      "availability",
      "specs",
      "featured",
      "popularity",
      "colors",
    ];
    expect(products.flatMap((p) => Object.keys(p).filter((k) => !allowed.includes(k)))).toEqual([]);
  });
  it("supports all eight initial electronics categories", () => {
    expect(categories.map((c) => c.slug)).toEqual([
      "smartphones",
      "audio",
      "computers",
      "gaming",
      "tv",
      "security",
      "office",
      "accessories",
    ]);
  });
  it("keeps speaker specifications independent of phone storage fields", () => {
    expect(products.find((p) => p.id === "jbl-charge-5")?.specs).toEqual({
      Output: "40W",
      "Battery life": "20 hours",
      Connectivity: "Bluetooth 5.1",
      Waterproof: "IP67",
      Colour: "Black",
    });
  });
  it("does not label demo products as verified stock", () => {
    expect(
      products.filter(
        (p) => p.availability === "Available" || p.availability === "Limited Availability",
      ),
    ).toEqual([]);
  });
  it("tracks the nine requested order stages in sequence", () => {
    expect(orderStatuses).toEqual([
      "Order Received",
      "Awaiting Deposit",
      "Deposit Confirmed",
      "Processing",
      "Product Secured",
      "In Transit",
      "Arrived in Ghana",
      "Ready for Delivery/Collection",
      "Delivered",
    ]);
  });
});
describe("Catalogue discovery", () => {
  it("filters audio products by brand, condition and GH₵ price range", () => {
    expect(
      filterProducts(products, {
        category: "audio",
        brand: "JBL",
        condition: "Brand New",
        min: 1000,
        max: 1500,
      }).map((p) => p.id),
    ).toEqual(["jbl-flip-6"]);
  });
  it("sorts the prices from low to high", () => {
    const prices = filterProducts(products, { category: "audio", sort: "price-low" }).map(
      (p) => p.price,
    );
    expect(prices).toEqual([1250, 1650, 3200]);
  });
  it("searches product names and specifications", () => {
    expect(filterProducts(products, { query: "MacBook" }).map((p) => p.id)).toEqual([
      "macbook-air-m2",
    ]);
  });
});
