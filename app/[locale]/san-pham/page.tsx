import { getTranslations } from "next-intl/server";
import { Header } from "@/components/landing/header";
import { Footer } from "@/components/landing/footer";
import { setRequestLocale } from "next-intl/server";
import { marketingMainSurfaceClass } from "@/lib/marketing-main-surface";
import { ProductsCatalogClient } from "@/components/portal/products-catalog-client";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Pages" });
  return { title: t("productsTitle"), description: t("productsDesc") };
}

export default async function ProductsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const tPortal = await getTranslations({ locale, namespace: "Portal" });

  return (
    <main className={marketingMainSurfaceClass}>
      <Header />
      <section className="mx-auto max-w-6xl px-4 pt-14 pb-4 sm:px-6 lg:px-0">
        <h1 className="text-2xl font-bold tracking-tight text-white">
          {tPortal("pageProducts")}
        </h1>
        <p className="mt-1 text-sm text-[#cfc4ea]">{tPortal("subProducts")}</p>
      </section>
      <div className="mx-auto max-w-6xl px-4 pb-24 sm:px-6 lg:px-0">
        <ProductsCatalogClient />
      </div>
      <Footer />
    </main>
  );
}
