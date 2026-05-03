import { getTranslations } from "next-intl/server";
import { setRequestLocale } from "next-intl/server";
import { Header } from "@/components/landing/header";
import { Footer } from "@/components/landing/footer";
import { QAHero } from "@/components/hoi-dap/qa-hero";
import { QACategories } from "@/components/hoi-dap/qa-categories";
import { PopularQuestions } from "@/components/hoi-dap/popular-questions";
import { AskQuestion } from "@/components/hoi-dap/ask-question";
import { marketingMainSurfaceClass } from "@/lib/marketing-main-surface";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Pages" });
  return {
    title: t("hoiDapTitle"),
    description: t("hoiDapDesc"),
  };
}

export default async function HoiDapPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <main className={marketingMainSurfaceClass}>
      <Header />
      <QAHero />
      <QACategories />
      <PopularQuestions />
      <AskQuestion />
      <Footer />
    </main>
  );
}
