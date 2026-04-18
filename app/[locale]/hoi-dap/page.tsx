import { getTranslations } from "next-intl/server"
import { setRequestLocale } from "next-intl/server"
import { SiteHeader } from "@/components/shared/site-header"
import { SiteFooter } from "@/components/shared/site-footer"
import { QAHero } from "@/components/hoi-dap/qa-hero"
import { QACategories } from "@/components/hoi-dap/qa-categories"
import { PopularQuestions } from "@/components/hoi-dap/popular-questions"
import { AskQuestion } from "@/components/hoi-dap/ask-question"

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: "Pages" })
  return {
    title: t("hoiDapTitle"),
    description: t("hoiDapDesc"),
  }
}

export default async function HoiDapPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <main className="flex-1">
        <QAHero />
        <QACategories />
        <PopularQuestions />
        <AskQuestion />
      </main>
      <SiteFooter />
    </div>
  )
}
