import { getTranslations } from "next-intl/server"
import { Link } from "@/i18n/navigation"
import { BrandLogo } from "@/components/shared/brand-logo"

export async function Footer() {
  const t = await getTranslations("Footer")

  const links = [
    { name: t("linkProducts"), href: "/san-pham" },
    { name: t("linkOrders"), href: "/don-hang" },
    { name: t("linkHistory"), href: "/lich-su-thi" },
    { name: t("linkAccount"), href: "/tai-khoan" },
    { name: t("linkAdmin"), href: "/quan-tri" },
    { name: t("terms"), href: "#" },
    { name: t("privacy"), href: "#" },
    { name: t("contact"), href: "#" },
  ]

  return (
    <footer className="marketing-footer-surface relative overflow-hidden py-12 text-[#f3eaff]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="text-center md:text-left">
            <Link
              href="/"
              className="block w-fit max-w-full mx-auto md:mx-0 md:inline-block rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/45 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0d0824]"
            >
              <BrandLogo variant="footer" />
            </Link>
            <p className="mt-3 text-sm text-[#d6c9f5]">{t("tagline")}</p>
          </div>

          <div className="text-center">
            <nav className="flex flex-wrap justify-center gap-6">
              {links.map((link) =>
                link.href.startsWith("/") ? (
                  <Link
                    key={link.name}
                    href={link.href}
                    className="text-sm text-[#d6c9f5] transition-colors hover:text-white"
                  >
                    {link.name}
                  </Link>
                ) : (
                  <a
                    key={link.name}
                    href={link.href}
                    className="text-sm text-[#d6c9f5] transition-colors hover:text-white"
                  >
                    {link.name}
                  </a>
                ),
              )}
            </nav>
          </div>
        </div>

        <div className="mt-8 border-t border-white/[0.07] pt-8 text-center">
          <p className="text-sm text-[#b9a6ea]">
            © {new Date().getFullYear()} {t("copyright")}
          </p>
        </div>
      </div>
    </footer>
  )
}
