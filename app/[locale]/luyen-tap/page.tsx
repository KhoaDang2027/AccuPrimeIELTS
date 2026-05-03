import { getTranslations } from "next-intl/server";
import { setRequestLocale } from "next-intl/server";
import { Header } from "@/components/landing/header";
import { Footer } from "@/components/landing/footer";
import { PracticeHero } from "@/components/luyen-tap/practice-hero";
import { SkillsGrid } from "@/components/luyen-tap/skills-grid";
import { PracticeExercises } from "@/components/luyen-tap/practice-exercises";
import { AIFeatures } from "@/components/luyen-tap/ai-features";
import { marketingMainSurfaceClass } from "@/lib/marketing-main-surface";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Pages" });
  return {
    title: t("luyenTapTitle"),
    description: t("luyenTapDesc"),
  };
}

export default async function LuyenTapPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <main className={marketingMainSurfaceClass}>
      <Header />
      <PracticeHero />
      <SkillsGrid />
      <PracticeExercises />
      <AIFeatures />
      <Footer />
    </main>
  );
}
