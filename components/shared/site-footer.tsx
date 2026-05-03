import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { BrandLogo } from "@/components/shared/brand-logo";

export async function SiteFooter() {
  const t = await getTranslations("Footer");

  const links = [
    { name: t("terms"), href: "/dieu-khoan" },
    { name: t("privacy"), href: "/bao-mat" },
    { name: t("contact"), href: "/lien-he" },
  ];

  return (
    <footer className="relative overflow-hidden bg-zinc-950 py-12 text-zinc-100">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_15%_0%,rgba(99,102,241,0.28),transparent_35%),radial-gradient(circle_at_85%_90%,rgba(6,182,212,0.2),transparent_35%)]" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="text-center md:text-left">
            <Link
              href="/"
              className="block w-fit max-w-full mx-auto rounded-sm md:mx-0 md:inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
            >
              <BrandLogo variant="footer" />
            </Link>
            <p className="mt-3 text-sm text-zinc-300">{t("tagline")}</p>
          </div>

          <div className="text-center">
            <nav className="flex flex-wrap justify-center gap-6">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-zinc-300 transition-colors hover:text-white"
                >
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>
        </div>

        <div className="mt-8 border-t border-white/10 pt-8 text-center">
          <p className="text-sm text-zinc-400">
            © {new Date().getFullYear()} {t("copyright")}
          </p>
        </div>
      </div>
    </footer>
  );
}
