import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { toast } from "sonner";
import { products } from "@/data/catalog";

type CartItem = { id: string; quantity: number; color: string };
type Store = {
  cart: CartItem[];
  wishlist: string[];
  compare: string[];
  recent: string[];
  addCart: (id: string, color?: string) => void;
  quantity: (id: string, color: string, value: number) => void;
  toggleWish: (id: string) => void;
  toggleCompare: (id: string) => void;
  clearCart: () => void;
  viewProduct: (id: string) => void;
};
const StoreContext = createContext<Store | null>(null);
export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [ready, setReady] = useState(false);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [compare, setCompare] = useState<string[]>([]);
  const [recent, setRecent] = useState<string[]>([]);
  useEffect(() => {
    try {
      const saved: unknown = JSON.parse(localStorage.getItem("finder-cart") ?? "[]");
      if (Array.isArray(saved))
        setCart(
          saved.filter(
            (item): item is CartItem =>
              typeof item === "object" &&
              item !== null &&
              "id" in item &&
              typeof item.id === "string" &&
              products.some((p) => p.id === item.id) &&
              "quantity" in item &&
              typeof item.quantity === "number" &&
              Number.isInteger(item.quantity) &&
              item.quantity > 0 &&
              "color" in item &&
              typeof item.color === "string",
          ),
        );
    } catch {
      localStorage.removeItem("finder-cart");
    }
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready) localStorage.setItem("finder-cart", JSON.stringify(cart));
  }, [cart, ready]);
  function addCart(id: string, color = "Standard") {
    const product = products.find((p) => p.id === id);
    if (!product || product.availability === "Currently Unavailable") return;
    setCart((current) =>
      current.some((i) => i.id === id && i.color === color)
        ? current.map((i) =>
            i.id === id && i.color === color ? { ...i, quantity: i.quantity + 1 } : i,
          )
        : [...current, { id, quantity: 1, color }],
    );
    toast.success(`${product.name} added to cart`, {
      description: "Demo item — availability requires confirmation.",
    });
  }
  return (
    <StoreContext.Provider
      value={{
        cart,
        wishlist,
        compare,
        recent,
        addCart,
        quantity: (id, color, value) =>
          setCart((current) =>
            value <= 0
              ? current.filter((i) => i.id !== id || i.color !== color)
              : current.map((i) =>
                  i.id === id && i.color === color ? { ...i, quantity: value } : i,
                ),
          ),
        toggleWish: (id) =>
          setWishlist((current) =>
            current.includes(id) ? current.filter((x) => x !== id) : [...current, id],
          ),
        toggleCompare: (id) =>
          setCompare((current) => {
            if (current.includes(id)) return current.filter((x) => x !== id);
            if (current.length >= 4) {
              toast.info("Compare up to 4 products at a time.");
              return current;
            }
            return [...current, id];
          }),
        clearCart: () => setCart([]),
        viewProduct: (id) =>
          setRecent((current) => [id, ...current.filter((x) => x !== id)].slice(0, 4)),
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}
export function useStore() {
  const store = useContext(StoreContext);
  if (!store) throw new Error("StoreProvider is required");
  return store;
}
