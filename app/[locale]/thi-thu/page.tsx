import { getTranslations } from "next-intl/server";
import { Header } from "@/components/landing/header";
import { Footer } from "@/components/landing/footer";
import { TestCatalog } from "@/components/thi-thu/test-catalog";
import { MockTestHero } from "@/components/thi-thu/mock-test-hero";
import { TestFilters } from "@/components/thi-thu/test-filters";
import { setRequestLocale } from "next-intl/server";
import { marketingMainSurfaceClass } from "@/lib/marketing-main-surface";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Pages" });
  return {
    title: t("thiThuTitle"),
    description: t("thiThuDesc"),
  };
}

export default async function ThiThuPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <main className={marketingMainSurfaceClass}>
      <Header />
      <MockTestHero />
      <TestFilters />
      <TestCatalog />
      <Footer />
    </main>
  );
}
