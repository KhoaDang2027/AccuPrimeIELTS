import { getTranslations } from "next-intl/server";
import { setRequestLocale } from "next-intl/server";
import { Header } from "@/components/landing/header";
import { Footer } from "@/components/landing/footer";
import { PracticeHero } from "@/components/luyen-tap/practice-hero";
import { SkillsGrid } from "@/components/luyen-tap/skills-grid";
import { PracticeExercises } from "@/components/luyen-tap/practice-exercises";
import { AIFeatures } from "@/components/luyen-tap/ai-features";
import { marketingMainSurfaceClass } from "@/lib/marketing-main-surface";

type SkillFilter = "listening" | "reading" | "writing" | "speaking";

const SKILL_FILTERS: SkillFilter[] = ["listening", "reading", "writing", "speaking"];

type Props = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ skill?: string | string[] }>;
};

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Pages" });
  return {
    title: t("luyenTapTitle"),
    description: t("luyenTapDesc"),
  };
}

export default async function LuyenTapPage({ params, searchParams }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const sp = await searchParams;
  const raw = sp.skill;
  const skillCandidate = typeof raw === "string" ? raw : Array.isArray(raw) ? raw[0] : undefined;
  const initialSkill: SkillFilter | null =
    skillCandidate &&
    SKILL_FILTERS.includes(skillCandidate as SkillFilter)
      ? (skillCandidate as SkillFilter)
      : null;

  return (
    <main className={marketingMainSurfaceClass}>
      <Header />
      <PracticeHero />
      <SkillsGrid />
      <PracticeExercises initialSkill={initialSkill} />
      <AIFeatures />
      <Footer />
    </main>
  );
}
