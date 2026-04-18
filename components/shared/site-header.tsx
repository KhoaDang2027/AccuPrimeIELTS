"use client"

import { useState } from "react"
import { useTranslations } from "next-intl"
import { Link } from "@/i18n/navigation"
import { usePathname } from "@/i18n/navigation"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { isNavLinkActive } from "@/lib/nav-active"
import { HeaderNavLink } from "@/components/shared/header-nav-link"
import { BrandLogo } from "@/components/shared/brand-logo"
import { LanguageSwitcher } from "@/components/language-switcher"

export function SiteHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const pathname = usePathname()
  const t = useTranslations("Common")

  const navLinks = [
    { name: t("navHome"), href: "/" },
    { name: t("navMock"), href: "/thi-thu" },
    { name: t("navPractice"), href: "/luyen-tap" },
    { name: t("navQA"), href: "/hoi-dap" },
  ]

  return (
    <header className="sticky top-0 z-50 bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80 border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4 sm:h-[4.25rem]">
          <div className="flex items-center gap-2">
            <Link href="/" className="flex min-w-0 shrink-0 items-center">
              <BrandLogo priority wordmark />
            </Link>
          </div>

          <nav className="hidden md:flex items-center gap-5">
            {navLinks.map((link) => (
              <HeaderNavLink key={link.href} href={link.href} active={isNavLinkActive(pathname, link.href)}>
                {link.name}
              </HeaderNavLink>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <LanguageSwitcher />
            <Button variant="outline" size="sm" asChild>
              <Link href="/dang-nhap">{t("auth")}</Link>
            </Button>
          </div>

          <button
            className="md:hidden p-2 text-muted-foreground hover:text-foreground"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <nav className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <HeaderNavLink
                  key={link.href}
                  href={link.href}
                  active={isNavLinkActive(pathname, link.href)}
                  onClick={() => setMobileMenuOpen(false)}
                  mobile
                >
                  {link.name}
                </HeaderNavLink>
              ))}
              <div className="px-4 pt-3">
                <LanguageSwitcher />
              </div>
              <div className="px-4 pt-4 border-t border-border mt-2">
                <Button variant="outline" size="sm" className="w-full" asChild>
                  <Link href="/dang-nhap" onClick={() => setMobileMenuOpen(false)}>
                    {t("auth")}
                  </Link>
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
