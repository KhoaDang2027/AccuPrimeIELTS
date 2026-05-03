"use client";

import type { FormEvent } from "react";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link, useRouter } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { createBrowserApiServices } from "@/lib/api";
import { getStoredUserId, setSession } from "@/lib/auth/session";

export function LoginForm() {
  const t = useTranslations("Auth");
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const email = String(formData.get("email") ?? "").trim();
    const password = String(formData.get("password") ?? "");
    if (!email || !password) return;

    setLoading(true);
    setError(null);

    try {
      const api = createBrowserApiServices();
      const res = await api.auth.login({
        username: email,
        password,
      });
      const token = res.result?.accessToken ?? res.result?.token;
      if (!token) {
        throw new Error("missing_token");
      }
      const userId = res.result?.userId ?? res.result?.id ?? getStoredUserId();
      setSession({ token, userId });
      router.push("/thi-thu");
    } catch {
      setError(
        "Đăng nhập thất bại. Kiểm tra tài khoản hoặc API /api/auth/login.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card className="w-full max-w-md border-border/80 shadow-lg">
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl">{t("loginHeading")}</CardTitle>
        <CardDescription>{t("loginSubtitle")}</CardDescription>
      </CardHeader>
      <form onSubmit={onSubmit}>
        <CardContent className="space-y-4 pb-8">
          <div className="space-y-2">
            <Label htmlFor="login-email">{t("email")}</Label>
            <Input
              id="login-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              placeholder={t("emailPlaceholder")}
            />
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <Label htmlFor="login-password">{t("password")}</Label>
              <Link href="#" className="text-xs text-primary hover:underline">
                {t("forgotPassword")}
              </Link>
            </div>
            <Input
              id="login-password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              placeholder={t("passwordPlaceholder")}
            />
          </div>
        </CardContent>
        <CardFooter className="mt-2 flex flex-col gap-4 border-t bg-muted/20 pt-8">
          {error ? (
            <p className="w-full text-center text-sm text-red-600">{error}</p>
          ) : null}
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Đang đăng nhập..." : t("submitLogin")}
          </Button>
          <p className="text-center text-sm text-muted-foreground">
            {t("noAccount")}{" "}
            <Link
              href="/dang-ky"
              className="font-medium text-primary underline underline-offset-4"
            >
              {t("goRegister")}
            </Link>
          </p>
          <p className="text-center text-xs text-muted-foreground">
            {t("devNote")}
          </p>
        </CardFooter>
      </form>
    </Card>
  );
}
