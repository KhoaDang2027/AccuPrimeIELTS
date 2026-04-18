import { getTranslations } from "next-intl/server"
import { setRequestLocale } from "next-intl/server"
import { SiteHeader } from "@/components/shared/site-header"
import { SiteFooter } from "@/components/shared/site-footer"
import { PracticeHero } from "@/components/luyen-tap/practice-hero"
import { SkillsGrid } from "@/components/luyen-tap/skills-grid"
import { PracticeExercises } from "@/components/luyen-tap/practice-exercises"
import { AIFeatures } from "@/components/luyen-tap/ai-features"

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: "Pages" })
  return {
    title: t("luyenTapTitle"),
    description: t("luyenTapDesc"),
  }
}

export default async function LuyenTapPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <main className="flex-1">
        <PracticeHero />
        <SkillsGrid />
        <PracticeExercises />
        <AIFeatures />
      </main>
      <SiteFooter />
    </div>
  )
}
