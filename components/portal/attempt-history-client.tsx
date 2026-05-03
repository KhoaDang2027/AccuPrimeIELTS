"use client"

import { useEffect, useState } from "react"
import { useTranslations } from "next-intl"
import { Link } from "@/i18n/navigation"
import { createBrowserApiServices, type TestAttempt } from "@/lib/api"
import { getStoredUserId } from "@/lib/auth/session"
import { useAccuprimeAuth } from "@/hooks/use-accuprime-auth"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"

export function AttemptHistoryClient() {
  const t = useTranslations("Portal")
  const { userId } = useAccuprimeAuth()
  const [items, setItems] = useState<TestAttempt[] | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    async function load() {
      const uid = userId ?? getStoredUserId()
      if (!uid) {
        if (!cancelled) setItems([])
        return
      }
      try {
        const api = createBrowserApiServices()
        const data = await api.attempts.getHistory(uid)
        if (!cancelled) {
          setItems(Array.isArray(data) ? data : [])
          setError(null)
        }
      } catch {
        if (!cancelled) {
          setError(t("attemptLoadFailed"))
          setItems([])
        }
      }
    }
    void load()
    return () => {
      cancelled = true
    }
  }, [t, userId])

  if (!userId) {
    return (
      <Card className="mx-auto mt-10 max-w-lg border-white/15 bg-[#2a2260]/40 backdrop-blur-md">
        <CardHeader>
          <CardTitle className="text-lg text-white">{t("attemptNeedLoginTitle")}</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          <p className="text-sm text-zinc-300">{t("attemptNeedLoginBody")}</p>
          <Button asChild className="w-fit">
            <Link href="/dang-nhap">{t("goLogin")}</Link>
          </Button>
        </CardContent>
      </Card>
    )
  }

  if (error) {
    return (
      <p className="mt-8 text-center text-sm text-rose-300" role="alert">
        {error}
      </p>
    )
  }

  if (items === null) {
    return (
      <div className="mx-auto mt-10 max-w-3xl space-y-3">
        <Skeleton className="h-12 w-full bg-white/10" />
        <Skeleton className="h-12 w-full bg-white/10" />
        <Skeleton className="h-12 w-full bg-white/10" />
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <p className="mt-10 text-center text-sm text-zinc-400">{t("attemptEmpty")}</p>
    )
  }

  return (
    <div className="mx-auto mt-8 max-w-3xl space-y-3">
      {items.map((a) => (
        <Card
          key={a.id}
          className="border-white/12 bg-[#2a2260]/35 text-zinc-100 backdrop-blur-md"
        >
          <CardContent className="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-medium text-white">{a.test?.title ?? `Test #${a.test?.id ?? "?"}`}</p>
              <p className="text-xs text-zinc-400">
                {a.endTime ?? a.startTime}
                {a.status ? ` · ${a.status}` : ""}
              </p>
            </div>
            <div className="text-right text-sm">
              <span className="text-emerald-300">Band {a.bandScore}</span>
              <span className="text-zinc-500"> · </span>
              <span className="text-zinc-300">{t("rawScore", { n: a.rawScore })}</span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
