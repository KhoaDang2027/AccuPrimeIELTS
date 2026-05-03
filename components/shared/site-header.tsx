"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { usePathname } from "@/i18n/navigation";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { isNavLinkActive } from "@/lib/nav-active";
import { BrandLogo } from "@/components/shared/brand-logo";
import { LanguageSwitcher } from "@/components/language-switcher";

export function SiteHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const t = useTranslations("Common");

  const navLinks = [
    { name: t("navHome"), href: "/" },
    { name: t("navMock"), href: "/thi-thu" },
    { name: t("navPractice"), href: "/luyen-tap" },
    { name: t("navQA"), href: "/hoi-dap" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#12092a]/60 backdrop-blur-xl supports-backdrop-filter:bg-[#12092a]/45">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4 sm:h-17">
          <div className="flex items-center gap-2">
            <Link href="/" className="flex min-w-0 shrink-0 items-center">
              <BrandLogo priority />
            </Link>
          </div>

          <nav className="hidden md:flex items-center gap-1 rounded-xl border border-white/10 bg-white/5 px-2 py-1.5 backdrop-blur-sm">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={[
                  "rounded-lg px-3 py-1.5 text-sm transition-colors",
                  isNavLinkActive(pathname, link.href)
                    ? "bg-white/12 text-white"
                    : "text-zinc-300 hover:bg-white/8 hover:text-white",
                ].join(" ")}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <LanguageSwitcher />
            <Button size="sm" className="text-white hover:opacity-95" asChild>
              <Link href="/dang-nhap">{t("auth")}</Link>
            </Button>
          </div>

          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            className="md:hidden text-zinc-300 hover:text-white"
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
          <div className="md:hidden py-4 border-t border-white/10">
            <nav className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={[
                    "rounded-lg px-4 py-2.5 text-sm",
                    isNavLinkActive(pathname, link.href)
                      ? "bg-white/12 text-white"
                      : "text-zinc-300 hover:bg-white/8 hover:text-white",
                  ].join(" ")}
                >
                  {link.name}
                </Link>
              ))}
              <div className="px-4 pt-3">
                <LanguageSwitcher />
              </div>
              <div className="mt-2 border-t border-white/10 px-4 pt-4">
                <Button
                  size="sm"
                  className="w-full text-white hover:opacity-95"
                  asChild
                >
                  <Link
                    href="/dang-nhap"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {t("auth")}
                  </Link>
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
