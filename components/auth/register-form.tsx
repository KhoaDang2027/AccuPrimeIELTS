"use client"

import type { FormEvent } from "react"
import { useState } from "react"
import { useTranslations } from "next-intl"
import { Link } from "@/i18n/navigation"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export function RegisterForm() {
  const t = useTranslations("Auth")
  const [agreed, setAgreed] = useState(false)

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!agreed) return
  }

  return (
    <Card className="w-full max-w-md border-border/80 shadow-lg">
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl">{t("registerHeading")}</CardTitle>
        <CardDescription>{t("registerSubtitle")}</CardDescription>
      </CardHeader>
      <form onSubmit={onSubmit}>
        <CardContent className="space-y-4 pb-8">
          <div className="space-y-2">
            <Label htmlFor="register-name">{t("displayName")}</Label>
            <Input
              id="register-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              placeholder={t("namePlaceholder")}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="register-email">{t("email")}</Label>
            <Input
              id="register-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              placeholder={t("emailPlaceholder")}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="register-password">{t("password")}</Label>
            <Input
              id="register-password"
              name="password"
              type="password"
              autoComplete="new-password"
              required
              minLength={8}
              placeholder={t("passwordPlaceholder")}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="register-password-confirm">{t("passwordConfirm")}</Label>
            <Input
              id="register-password-confirm"
              name="passwordConfirm"
              type="password"
              autoComplete="new-password"
              required
              placeholder={t("passwordPlaceholder")}
            />
          </div>
          <div className="flex items-start gap-3 pt-1">
            <Checkbox
              id="register-terms"
              checked={agreed}
              onCheckedChange={(v) => setAgreed(v === true)}
              className="mt-0.5"
            />
            <label htmlFor="register-terms" className="text-sm leading-snug text-muted-foreground">
              {t("agree")}{" "}
              <Link href="/dieu-khoan" className="font-medium text-primary underline underline-offset-4">
                {t("termsLink")}
              </Link>{" "}
              {t("and")}{" "}
              <Link href="/bao-mat" className="font-medium text-primary underline underline-offset-4">
                {t("privacyLink")}
              </Link>
              .
            </label>
          </div>
        </CardContent>
        <CardFooter className="mt-2 flex flex-col gap-4 border-t bg-muted/20 pt-8">
          <Button type="submit" className="w-full" disabled={!agreed}>
            {t("submitRegister")}
          </Button>
          <p className="text-center text-sm text-muted-foreground">
            {t("hasAccount")}{" "}
            <Link href="/dang-nhap" className="font-medium text-primary underline underline-offset-4">
              {t("goLogin")}
            </Link>
          </p>
          <p className="text-center text-xs text-muted-foreground">{t("devNote")}</p>
        </CardFooter>
      </form>
    </Card>
  )
}
