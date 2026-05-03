"use client"

import { useEffect, useState } from "react"
import { useTranslations } from "next-intl"
import { Link } from "@/i18n/navigation"
import { createBrowserApiServices, type Product } from "@/lib/api"
import { useCart } from "@/hooks/use-cart"
import { toast } from "@/hooks/use-toast"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Skeleton } from "@/components/ui/skeleton"

type Props = { productId: number }

export function ProductDetailClient({ productId }: Props) {
  const t = useTranslations("Portal")
  const { addToCart } = useCart()
  const [detailQty, setDetailQty] = useState(1)
  const [loading, setLoading] = useState(true)
  const [product, setProduct] = useState<Product | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      if (!Number.isFinite(productId)) {
        if (!cancelled) {
          setProduct(null)
          setError(t("productInvalid"))
          setLoading(false)
        }
        return
      }
      setLoading(true)
      try {
        const api = createBrowserApiServices()
        const p = await api.products.getById(productId)
        if (!cancelled) {
          setProduct(p)
          setError(null)
        }
      } catch {
        if (!cancelled) {
          setProduct(null)
          setError(t("productNotFound"))
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [productId, t])

  useEffect(() => {
    if (!product) return
    setDetailQty((q) => Math.min(Math.max(1, q), product.stock))
  }, [product])

  if (loading) {
    return (
      <div className="mx-auto mt-10 max-w-lg">
        <Skeleton className="h-48 w-full bg-white/10" />
      </div>
    )
  }

  if (!product || error) {
    return (
      <Card className="mx-auto mt-10 max-w-lg border-white/15 bg-[#2a2260]/40 backdrop-blur-md">
        <CardHeader>
          <CardTitle className="text-white">{error ?? t("productNotFound")}</CardTitle>
        </CardHeader>
        <CardContent>
          <Button variant="outline" className="border-white/25" asChild>
            <Link href="/san-pham">{t("backToProducts")}</Link>
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="mx-auto mt-8 max-w-xl border-white/12 bg-[#2a2260]/40 backdrop-blur-md">
      <CardHeader>
        <CardTitle className="text-xl text-white">{product.name}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-lg text-emerald-200">{t("price", { n: product.price })}</p>
        <p className="text-sm text-zinc-400">{t("stock", { n: product.stock })}</p>
        <div className="flex max-w-xs items-end gap-3">
          <div className="grid flex-1 gap-1.5">
            <Label htmlFor="pq" className="text-zinc-300">
              {t("cartQty")}
            </Label>
            <Input
              id="pq"
              type="number"
              min={1}
              max={product.stock}
              value={detailQty}
              onChange={(e) => setDetailQty(Math.max(1, Math.floor(Number(e.target.value)) || 1))}
              className="border-white/15 bg-black/25"
            />
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            className="text-white hover:opacity-95"
            onClick={() => {
              const q = Math.min(product.stock, Math.max(1, detailQty))
              addToCart(product.id, q)
              toast({ title: t("toastAddedToCart"), description: t("toastAddedHint") })
            }}
          >
            {t("addToCart")}
          </Button>
          <Button variant="secondary" className="border border-white/15" asChild>
            <Link href="/don-hang">{t("viewCart")}</Link>
          </Button>
          <Button variant="outline" className="border-white/25" asChild>
            <Link href="/san-pham">{t("backToProducts")}</Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
