"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { isNavLinkActive } from "@/lib/nav-active";
import { BrandLogo } from "@/components/shared/brand-logo";
import { LanguageSwitcher } from "@/components/language-switcher";
import { useAccuprimeAuth } from "@/hooks/use-accuprime-auth";
import { useCart } from "@/hooks/use-cart";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const t = useTranslations("Common");
  const { isLoggedIn, logout } = useAccuprimeAuth();
  const { count: cartCount } = useCart();

  const navLinks = useMemo(
    () => [
      { name: t("navHome"), href: "/" },
      { name: t("navMock"), href: "/thi-thu" },
      { name: t("navPractice"), href: "/luyen-tap" },
      { name: t("navQA"), href: "/hoi-dap" },
      { name: t("navProducts"), href: "/san-pham" },
      {
        name: cartCount > 0 ? `${t("navOrders")} (${cartCount})` : t("navOrders"),
        href: "/don-hang",
      },
      { name: t("navHistory"), href: "/lich-su-thi" },
      ...(isLoggedIn ? [{ name: t("navAdmin"), href: "/quan-tri" as const }] : []),
      ...(isLoggedIn ? [{ name: t("navAccount"), href: "/tai-khoan" as const }] : []),
    ],
    [t, isLoggedIn, cartCount],
  );

  return (
    <>
    <header className="marketing-header-surface fixed inset-x-0 top-0 z-50 isolate">
      <div className="mx-auto max-w-6xl px-4 py-4 sm:px-6 lg:px-0">
        <div className="my-1 flex h-14 items-center justify-between gap-4 rounded-2xl border border-[#dba9ff2e] bg-linear-to-br from-white/[0.1] via-[#2a2260]/42 to-[#1a1442]/36 px-3 backdrop-blur-2xl shadow-[0_8px_32px_rgba(86,60,180,0.22),inset_0_1px_0_rgba(255,255,255,0.08)] sm:h-16 sm:px-4">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex min-w-0 shrink-0 items-center">
              <BrandLogo
                wordmark
                priority
                className="scale-[0.92] origin-left sm:scale-100"
              />
            </Link>
            <span className="hidden h-8 w-px bg-white/18 md:block" />
          </div>

          <nav className="hidden md:flex max-w-[52vw] xl:max-w-none items-center gap-0.5 overflow-x-auto rounded-xl border border-[#dba9ff22] bg-[rgba(255,255,255,0.06)] px-1.5 py-1 lg:gap-1">
            {navLinks.map((link) => {
              const active = isNavLinkActive(pathname, link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={[
                    "relative whitespace-nowrap rounded-lg px-2.5 py-1.5 text-[12px] font-semibold transition-colors xl:px-3.5 xl:text-[13px]",
                    active
                      ? "bg-white/14 text-white"
                      : "text-[#d7ccf7] hover:bg-white/10 hover:text-white",
                  ].join(" ")}
                >
                  {link.name}
                  {active ? (
                    <span
                      aria-hidden
                      className="pointer-events-none absolute inset-x-2.5 bottom-1 h-[2px] rounded-full bg-linear-to-r from-[#e8ccff] via-primary to-accent shadow-[0_0_10px_rgba(208,91,230,0.35)]"
                    />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          <div className="hidden md:flex shrink-0 items-center gap-2">
            <LanguageSwitcher />
            {isLoggedIn ? (
              <Button
                type="button"
                size="sm"
                variant="outline"
                className="h-9 border-white/25 bg-transparent px-3 text-[13px] text-white hover:bg-white/10"
                onClick={logout}
              >
                {t("authLogout")}
              </Button>
            ) : (
              <Button
                size="sm"
                className="h-9 px-4 text-[13px] font-semibold text-white hover:opacity-95"
                asChild
              >
                <Link href="/dang-nhap">{t("auth")}</Link>
              </Button>
            )}
          </div>

          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            className="md:hidden text-[#d7ccf7] hover:text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </Button>
        </div>

        {mobileMenuOpen && (
          <div className="mt-2 rounded-xl border border-[#dba9ff24] bg-linear-to-b from-[#2a2260]/72 to-[#1a1440]/76 p-3 backdrop-blur-xl md:hidden">
            <nav className="flex flex-col gap-1.5">
              {navLinks.map((link) => {
                const active = isNavLinkActive(pathname, link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={[
                      "relative rounded-lg px-4 py-2.5 text-sm transition-colors",
                      active
                        ? "bg-white/14 text-white"
                        : "text-[#d7ccf7] hover:bg-white/10 hover:text-white",
                    ].join(" ")}
                  >
                    {link.name}
                    {active ? (
                      <span
                        aria-hidden
                        className="pointer-events-none absolute inset-x-4 bottom-1.5 h-[2px] rounded-full bg-linear-to-r from-[#e8ccff] via-primary to-accent shadow-[0_0_10px_rgba(208,91,230,0.35)]"
                      />
                    ) : null}
                  </Link>
                );
              })}
              <div className="px-4 pt-3 flex items-center gap-2">
                <LanguageSwitcher />
              </div>
              <div className="mt-2 border-t border-white/10 px-4 pt-3">
                {isLoggedIn ? (
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    className="w-full border-white/25 bg-transparent text-white hover:bg-white/10"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      logout();
                    }}
                  >
                    {t("authLogout")}
                  </Button>
                ) : (
                  <Button
                    size="sm"
                    className="w-full text-white hover:opacity-95"
                    asChild
                  >
                    <Link href="/dang-nhap" onClick={() => setMobileMenuOpen(false)}>
                      {t("auth")}
                    </Link>
                  </Button>
                )}
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
    {/* Chiều cao tương ứng py-4 + bar h-14 sm:h-16 + my-1 — để nội dung không chồng lên header fixed */}
    <div className="h-[96px] shrink-0 sm:h-[104px]" aria-hidden />
    </>
  );
}
