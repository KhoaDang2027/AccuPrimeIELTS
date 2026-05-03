"use client"

import { useCallback, useSyncExternalStore } from "react"
import {
  readCart,
  writeCart,
  addToCart as persistAddToCart,
  removeFromCart as persistRemoveFromCart,
  updateLineQty as persistUpdateQty,
  clearCart as persistClearCart,
  type CartLine,
} from "@/lib/cart/cart-session"

function subscribe(onStoreChange: () => void) {
  if (typeof window === "undefined") return () => {}
  window.addEventListener("accuprime-cart", onStoreChange)
  window.addEventListener("storage", onStoreChange)
  return () => {
    window.removeEventListener("accuprime-cart", onStoreChange)
    window.removeEventListener("storage", onStoreChange)
  }
}

function snapshot() {
  return JSON.stringify(readCart())
}

export function useCart() {
  const raw = useSyncExternalStore(subscribe, snapshot, () => "[]")
  const lines: CartLine[] = JSON.parse(raw) as CartLine[]

  const addToCart = useCallback((productId: number, quantity = 1) => {
    persistAddToCart(productId, quantity)
  }, [])

  const removeLine = useCallback((productId: number) => {
    persistRemoveFromCart(productId)
  }, [])

  const setLineQty = useCallback((productId: number, quantity: number) => {
    persistUpdateQty(productId, quantity)
  }, [])

  const replaceCart = useCallback((next: CartLine[]) => {
    writeCart(next)
  }, [])

  const clearCart = useCallback(() => {
    persistClearCart()
  }, [])

  const count = lines.reduce((s, l) => s + l.quantity, 0)

  return {
    lines,
    count,
    addToCart,
    removeLine,
    setLineQty,
    replaceCart,
    clearCart,
  }
}
