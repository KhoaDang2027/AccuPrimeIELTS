"use client"

import { useEffect, useState } from "react"
import { useTranslations } from "next-intl"
import { Link } from "@/i18n/navigation"
import { createBrowserApiServices, type Product } from "@/lib/api"
import { useCart } from "@/hooks/use-cart"
import { toast } from "@/hooks/use-toast"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"

export function ProductsCatalogClient() {
  const t = useTranslations("Portal")
  const { addToCart } = useCart()
  const [products, setProducts] = useState<Product[] | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        const api = createBrowserApiServices()
        const list = await api.products.getAll()
        if (!cancelled) {
          setProducts(list)
          setError(null)
        }
      } catch {
        if (!cancelled) {
          setError(t("productsLoadFailed"))
          setProducts([])
        }
      }
    })()
    return () => {
      cancelled = true
    }
  }, [t])

  if (error) {
    return (
      <p className="mt-8 text-center text-sm text-rose-300" role="alert">
        {error}
      </p>
    )
  }

  if (!products) {
    return (
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-36 bg-white/10" />
        ))}
      </div>
    )
  }

  if (products.length === 0) {
    return (
      <p className="mt-10 text-center text-sm text-zinc-400">{t("productsEmpty")}</p>
    )
  }

  return (
    <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((p) => (
        <Card
          key={p.id}
          className="border-white/12 bg-[#2a2260]/35 backdrop-blur-md transition hover:border-[#dba9ff44]"
        >
          <CardHeader className="pb-2">
            <CardTitle className="text-base text-white">{p.name}</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            <p className="text-sm text-emerald-200">{t("price", { n: p.price })}</p>
            <p className="text-xs text-zinc-400">{t("stock", { n: p.stock })}</p>
            <div className="flex flex-wrap gap-2">
              <Button size="sm" variant="outline" className="border-white/25" asChild>
                <Link href={`/san-pham/${p.id}`}>{t("detail")}</Link>
              </Button>
              <Button
                size="sm"
                className="text-white hover:opacity-95"
                type="button"
                onClick={() => {
                  addToCart(p.id, 1)
                  toast({ title: t("toastAddedToCart"), description: t("toastAddedHint") })
                }}
              >
                {t("addToCart")}
              </Button>
              <Button size="sm" variant="secondary" className="border border-white/15" asChild>
                <Link href="/don-hang">{t("viewCart")}</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
