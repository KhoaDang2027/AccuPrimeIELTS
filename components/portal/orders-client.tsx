"use client"

import { useCallback, useEffect, useMemo, useState } from "react"
import { useSearchParams } from "next/navigation"
import { useTranslations } from "next-intl"
import { usePathname, useRouter } from "@/i18n/navigation"
import { createBrowserApiServices, type Order, type Product } from "@/lib/api"
import { useCart } from "@/hooks/use-cart"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Skeleton } from "@/components/ui/skeleton"
import { toast } from "@/hooks/use-toast"
import { Trash2 } from "lucide-react"

export function OrdersClient() {
  const t = useTranslations("Portal")
  const searchParams = useSearchParams()
  const pathname = usePathname()
  const router = useRouter()
  const { lines, removeLine, setLineQty, clearCart, addToCart, replaceCart } = useCart()

  const [orders, setOrders] = useState<Order[] | null>(null)
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [customerName, setCustomerName] = useState("")

  const productById = useMemo(() => {
    const m = new Map<number, Product>()
    for (const p of products) m.set(p.id, p)
    return m
  }, [products])

  useEffect(() => {
    if (products.length === 0 || lines.length === 0) return
    let changed = false
    const next = lines.flatMap((l) => {
      const p = productById.get(l.productId)
      if (!p) return [l]
      if (p.stock < 1) {
        changed = true
        return []
      }
      const q = Math.min(Math.max(1, l.quantity), p.stock)
      if (q !== l.quantity) changed = true
      return [{ productId: l.productId, quantity: q }]
    })
    if (changed) replaceCart(next)
  }, [products, lines, productById, replaceCart])

  const refresh = useCallback(async () => {
    const api = createBrowserApiServices()
    const [olist, plist] = await Promise.all([api.orders.getAll(), api.products.getAll()])
    setOrders(olist)
    setProducts(plist)
  }, [])

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        setLoading(true)
        await refresh()
      } catch {
        if (!cancelled) {
          toast({ title: t("ordersLoadFailed"), variant: "destructive" })
          setOrders([])
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [t, refresh])

  useEffect(() => {
    const pid = searchParams.get("productId")
    if (!pid || Number.isNaN(Number(pid)) || Number(pid) <= 0) return

    const idNum = Number(pid)
    const dedupKey = `accuprime-cart-open-${idNum}-${searchParams.toString()}`
    if (sessionStorage.getItem(dedupKey)) return
    sessionStorage.setItem(dedupKey, "1")
    window.setTimeout(() => sessionStorage.removeItem(dedupKey), 1500)

    addToCart(idNum, 1)
    toast({ title: t("toastAddedToCart"), description: t("toastAddedHint") })
    router.replace(pathname ?? "/don-hang")
  }, [searchParams, addToCart, router, pathname, t])

  const cartRows = useMemo(() => {
    return lines.map((line) => {
      const p = productById.get(line.productId)
      const maxStock = p?.stock ?? 9999
      const qty = Math.min(Math.max(1, line.quantity), maxStock)
      return { line, product: p, qty, maxStock, subtotal: p ? p.price * qty : 0 }
    })
  }, [lines, productById])

  const cartTotal = useMemo(() => cartRows.reduce((s, r) => s + r.subtotal, 0), [cartRows])

  function clampAndSyncQty(productId: number, raw: number, maxStock: number) {
    const q = Math.min(Math.max(1, Math.floor(raw) || 1), maxStock)
    setLineQty(productId, q)
  }

  async function onCheckout(e: React.FormEvent) {
    e.preventDefault()
    if (!customerName.trim()) {
      toast({ title: t("orderFormInvalid"), variant: "destructive" })
      return
    }
    if (lines.length === 0) {
      toast({ title: t("cartEmptySubmit"), variant: "destructive" })
      return
    }

    const orderDetails = lines.map((l) => {
      const p = productById.get(l.productId)
      const maxStock = p?.stock ?? l.quantity
      const quantity = Math.min(Math.max(1, l.quantity), maxStock)
      return { id: l.productId, quantity }
    })
    const productIds = orderDetails.map((d) => d.id)

    setSubmitting(true)
    try {
      const api = createBrowserApiServices()
      await api.orders.add({
        customerName: customerName.trim(),
        orderDetails,
        productIds,
      })
      clearCart()
      toast({ title: t("orderCreated") })
      await refresh()
    } catch {
      toast({ title: t("orderCreateFailed"), variant: "destructive" })
    } finally {
      setSubmitting(false)
    }
  }

  if (loading || orders === null) {
    return (
      <div className="mx-auto mt-8 max-w-3xl space-y-4">
        <Skeleton className="h-40 w-full bg-white/10" />
        <Skeleton className="h-48 w-full bg-white/10" />
      </div>
    )
  }

  return (
    <div className="mx-auto mt-8 flex max-w-3xl flex-col gap-10">
      <Card className="border-white/12 bg-[#2a2260]/40 backdrop-blur-md">
        <CardHeader>
          <CardTitle className="text-white">{t("cartTitle")}</CardTitle>
          <CardDescription className="text-zinc-400">{t("cartDesc")}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {cartRows.length === 0 ? (
            <p className="text-sm text-zinc-400">{t("cartEmpty")}</p>
          ) : (
            <ul className="space-y-3">
              {cartRows.map(({ line, product, qty, maxStock, subtotal }) => (
                <li
                  key={line.productId}
                  className="flex flex-col gap-3 rounded-lg border border-white/10 bg-[#1a1440]/50 p-3 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0 flex-1">
                    <p className="font-medium text-white">
                      {product?.name ?? `${t("unknownProduct")} #${line.productId}`}
                    </p>
                    <p className="text-xs text-zinc-500">
                      {product ? t("price", { n: product.price }) : ""}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <div className="flex items-center gap-2">
                      <Label className="sr-only">{t("cartQty")}</Label>
                      <Input
                        type="number"
                        min={1}
                        max={maxStock}
                        value={qty}
                        onChange={(e) =>
                          clampAndSyncQty(line.productId, Number(e.target.value), maxStock)
                        }
                        className="w-20 border-white/15 bg-black/25"
                      />
                    </div>
                    <span className="text-sm tabular-nums text-emerald-200">
                      {t("cartLineTotal", { n: subtotal })}
                    </span>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-sm"
                      className="text-rose-300 hover:bg-rose-500/15 hover:text-rose-200"
                      aria-label={t("cartRemove")}
                      onClick={() => removeLine(line.productId)}
                    >
                      <Trash2 className="size-4" />
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
          )}
          {cartRows.length > 0 && (
            <div className="flex justify-between border-t border-white/10 pt-4 text-white">
              <span className="font-medium">{t("cartGrandTotal")}</span>
              <span className="tabular-nums text-lg text-emerald-200">{t("orderTotal", { n: cartTotal })}</span>
            </div>
          )}

          <form onSubmit={onCheckout} className="space-y-4 border-t border-white/10 pt-6">
            <div className="space-y-2">
              <Label htmlFor="customerName" className="text-zinc-200">
                {t("orderCustomer")}
              </Label>
              <Input
                id="customerName"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="border-white/15 bg-black/25"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              <Button type="submit" disabled={submitting || lines.length === 0}>
                {t("cartCheckout")}
              </Button>
              <Button type="button" variant="outline" disabled={lines.length === 0} className="border-white/25" onClick={() => clearCart()}>
                {t("cartClear")}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <section>
        <h2 className="mb-4 text-lg font-semibold text-white">{t("ordersListTitle")}</h2>
        {orders.length === 0 ? (
          <p className="text-sm text-zinc-400">{t("ordersEmpty")}</p>
        ) : (
          <div className="space-y-3">
            {orders.map((o) => (
              <Card key={o.id} className="border-white/10 bg-[#1a1440]/55 text-sm text-zinc-200">
                <CardContent className="flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <span className="font-medium text-white">#{o.id}</span>
                    <span className="text-zinc-500"> · </span>
                    <span>{o.customerName}</span>
                    <p className="text-xs text-zinc-500">{o.orderTime}</p>
                  </div>
                  <div className="text-right font-medium text-emerald-200">
                    {t("orderTotal", { n: o.totalPrice })}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
