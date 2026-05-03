import { getTranslations } from "next-intl/server";
import { Header } from "@/components/landing/header";
import { Footer } from "@/components/landing/footer";
import { setRequestLocale } from "next-intl/server";
import { marketingMainSurfaceClass } from "@/lib/marketing-main-surface";
import { ProductDetailClient } from "@/components/portal/product-detail-client";

type Props = { params: Promise<{ locale: string; id: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Pages" });
  return { title: t("productDetailTitle"), description: t("productsDesc") };
}

export default async function ProductDetailPage({ params }: Props) {
  const { locale, id } = await params;
  setRequestLocale(locale);
  const productId = Number(id);
  const tPortal = await getTranslations({ locale, namespace: "Portal" });

  return (
    <main className={marketingMainSurfaceClass}>
      <Header />
      <section className="mx-auto max-w-6xl px-4 pt-14 pb-4 sm:px-6 lg:px-0">
        <h1 className="text-2xl font-bold tracking-tight text-white">
          {tPortal("pageProduct")}
        </h1>
      </section>
      <div className="mx-auto max-w-6xl px-4 pb-24 sm:px-6 lg:px-0">
        <ProductDetailClient productId={productId} />
      </div>
      <Footer />
    </main>
  );
}
