"use client"

import { type FormEvent, useEffect, useState } from "react"
import { useTranslations } from "next-intl"
import { Link } from "@/i18n/navigation"
import { createBrowserApiServices, type UserResponse } from "@/lib/api"
import { useAccuprimeAuth } from "@/hooks/use-accuprime-auth"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Skeleton } from "@/components/ui/skeleton"
import { toast } from "@/hooks/use-toast"

export function AccountClient() {
  const t = useTranslations("Portal")
  const { userId } = useAccuprimeAuth()
  const [loadingProfile, setLoadingProfile] = useState(false)
  const [profile, setProfile] = useState<UserResponse | null>(null)
  const [pwd, setPwd] = useState("")
  const [pwd2, setPwd2] = useState("")
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      if (!userId) {
        setProfile(null)
        setLoadingProfile(false)
        return
      }
      setLoadingProfile(true)
      try {
        const api = createBrowserApiServices()
        const res = await api.users.getById(userId)
        if (!cancelled) setProfile(res.result)
      } catch {
        if (!cancelled) {
          toast({ title: t("profileLoadFailed"), variant: "destructive" })
          setProfile(null)
        }
      } finally {
        if (!cancelled) setLoadingProfile(false)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [userId, t])

  async function onPasswordSubmit(e: FormEvent) {
    e.preventDefault()
    if (!userId || !pwd) return
    if (pwd !== pwd2) {
      toast({ title: t("pwdMismatch"), variant: "destructive" })
      return
    }

    setBusy(true)
    try {
      const api = createBrowserApiServices()
      await api.users.update(userId, { password: pwd })
      setPwd("")
      setPwd2("")
      toast({ title: t("pwdUpdated") })
    } catch {
      toast({ title: t("pwdUpdateFailed"), variant: "destructive" })
    } finally {
      setBusy(false)
    }
  }

  if (!userId) {
    return (
      <Card className="mx-auto mt-10 max-w-lg border-white/15 bg-[#2a2260]/40 backdrop-blur-md">
        <CardHeader>
          <CardTitle className="text-white">{t("attemptNeedLoginTitle")}</CardTitle>
        </CardHeader>
        <CardContent>
          <Button asChild className="w-fit">
            <Link href="/dang-nhap">{t("goLogin")}</Link>
          </Button>
        </CardContent>
      </Card>
    )
  }

  if (loadingProfile) {
    return (
      <div className="mx-auto mt-8 max-w-lg">
        <Skeleton className="h-52 w-full bg-white/10" />
      </div>
    )
  }

  return (
    <div className="mx-auto mt-8 max-w-lg space-y-6">
      <Card className="border-white/12 bg-[#2a2260]/40 backdrop-blur-md">
        <CardHeader>
          <CardTitle className="text-white">{t("profileTitle")}</CardTitle>
          <CardDescription className="text-zinc-400">{t("profileDesc")}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-zinc-200">
          <p>
            <span className="text-zinc-500">{t("username")}: </span>
            {profile?.username ?? "—"}
          </p>
          <p>
            <span className="text-zinc-500">{t("role")}: </span>
            {profile?.role ?? "—"}
          </p>
          <p className="text-xs text-zinc-500">{t("userIdNote", { id: userId })}</p>
        </CardContent>
      </Card>

      <Card className="border-white/12 bg-[#2a2260]/40 backdrop-blur-md">
        <CardHeader>
          <CardTitle className="text-white">{t("pwdChangeTitle")}</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={onPasswordSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="np" className="text-zinc-200">
                {t("pwdNew")}
              </Label>
              <Input
                id="np"
                type="password"
                autoComplete="new-password"
                value={pwd}
                onChange={(e) => setPwd(e.target.value)}
                className="border-white/15 bg-black/25"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="np2" className="text-zinc-200">
                {t("pwdConfirm")}
              </Label>
              <Input
                id="np2"
                type="password"
                autoComplete="new-password"
                value={pwd2}
                onChange={(e) => setPwd2(e.target.value)}
                className="border-white/15 bg-black/25"
              />
            </div>
            <Button type="submit" disabled={busy}>
              {t("pwdSubmit")}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}

