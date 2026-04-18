import { getTranslations } from "next-intl/server"
import { SiteHeader } from "@/components/shared/site-header"
import { SiteFooter } from "@/components/shared/site-footer"
import { TestCatalog } from "@/components/thi-thu/test-catalog"
import { MockTestHero } from "@/components/thi-thu/mock-test-hero"
import { TestFilters } from "@/components/thi-thu/test-filters"
import { setRequestLocale } from "next-intl/server"

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: "Pages" })
  return {
    title: t("thiThuTitle"),
    description: t("thiThuDesc"),
  }
}

export default async function ThiThuPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <main className="flex-1">
        <MockTestHero />
        <TestFilters />
        <TestCatalog />
      </main>
      <SiteFooter />
    </div>
  )
}
