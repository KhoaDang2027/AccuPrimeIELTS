export type CartLine = {
  productId: number;
  quantity: number;
};

const STORAGE_KEY = "accuprime-cart";

function notify() {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event("accuprime-cart"));
}

export function readCart(): CartLine[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (x): x is CartLine =>
        x &&
        typeof x === "object" &&
        typeof (x as CartLine).productId === "number" &&
        typeof (x as CartLine).quantity === "number" &&
        (x as CartLine).productId > 0 &&
        (x as CartLine).quantity >= 1,
    );
  } catch {
    return [];
  }
}

export function writeCart(lines: CartLine[]) {
  if (typeof window === "undefined") return;
  const normalized = lines
    .map((l) => ({
      productId: Number(l.productId),
      quantity: Math.max(1, Math.floor(l.quantity)),
    }))
    .filter((l) => l.productId > 0 && l.quantity >= 1);
  const merged = new Map<number, number>();
  for (const l of normalized) {
    merged.set(l.productId, (merged.get(l.productId) ?? 0) + l.quantity);
  }
  const out: CartLine[] = [...merged.entries()].map(([productId, quantity]) => ({
    productId,
    quantity,
  }));
  localStorage.setItem(STORAGE_KEY, JSON.stringify(out));
  notify();
}

/** Cộng dồn số lượng nếu sản phẩm đã có trong giỏ. */
export function addToCart(productId: number, quantity = 1) {
  const q = Math.max(1, Math.floor(quantity));
  const prev = readCart();
  const existing = prev.findIndex((l) => l.productId === productId);
  if (existing >= 0) {
    const next = [...prev];
    next[existing] = {
      productId,
      quantity: next[existing].quantity + q,
    };
    writeCart(next);
  } else {
    writeCart([...prev, { productId, quantity: q }]);
  }
}

export function removeFromCart(productId: number) {
  writeCart(readCart().filter((l) => l.productId !== productId));
}

export function updateLineQty(productId: number, quantity: number) {
  const q = Math.max(1, Math.floor(quantity));
  writeCart(readCart().map((l) => (l.productId === productId ? { ...l, quantity: q } : l)));
}

export function clearCart() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(STORAGE_KEY);
  notify();
}
