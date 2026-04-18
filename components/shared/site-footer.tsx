import { getTranslations } from "next-intl/server"
import { Link } from "@/i18n/navigation"
import { BrandLogo } from "@/components/shared/brand-logo"

export async function SiteFooter() {
  const t = await getTranslations("Footer")

  const links = [
    { name: t("terms"), href: "/dieu-khoan" },
    { name: t("privacy"), href: "/bao-mat" },
    { name: t("contact"), href: "/lien-he" },
  ]

  return (
    <footer className="bg-foreground text-background py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="text-center md:text-left">
            <Link
              href="/"
              className="block w-fit max-w-full mx-auto md:mx-0 md:inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-background/40 focus-visible:ring-offset-2 focus-visible:ring-offset-foreground rounded-sm"
            >
              <BrandLogo variant="footer" />
            </Link>
            <p className="text-background/60 text-sm mt-3">{t("tagline")}</p>
          </div>

          <div className="text-center">
            <nav className="flex flex-wrap justify-center gap-6">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-background/80 hover:text-background transition-colors text-sm"
                >
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-background/10 text-center">
          <p className="text-background/60 text-sm">
            © {new Date().getFullYear()} {t("copyright")}
          </p>
        </div>
      </div>
    </footer>
  )
}
