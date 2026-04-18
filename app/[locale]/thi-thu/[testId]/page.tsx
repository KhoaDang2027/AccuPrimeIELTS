import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { getTranslations, setRequestLocale } from "next-intl/server"
import { FullMockTest } from "@/components/thi-thu/exam/full-mock-test"

type Props = { params: Promise<{ locale: string; testId: string }> }

const MT_KEYS = ["mt1", "mt2", "mt3", "mt4", "mt5", "mt6", "mt7", "mt8", "mt9"] as const

function isValidTestId(id: string) {
  const n = Number.parseInt(id, 10)
  return Number.isFinite(n) && n >= 1 && n <= 9
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, testId } = await params
  if (!isValidTestId(testId)) {
    return { title: "Not found" }
  }
  const tCat = await getTranslations({ locale, namespace: "MockTestCatalog" })
  const tExam = await getTranslations({ locale, namespace: "ExamFull" })
  const name = tCat(MT_KEYS[Number(testId) - 1])
  return {
    title: `${name} · ${tExam("metaTitle")}`,
    description: tExam("metaDescription"),
  }
}

export default async function ExamReadingPage({ params }: Props) {
  const { locale, testId } = await params
  if (!isValidTestId(testId)) {
    notFound()
  }
  setRequestLocale(locale)

  const tCat = await getTranslations({ locale, namespace: "MockTestCatalog" })
  const testTitle = tCat(MT_KEYS[Number(testId) - 1])

  return <FullMockTest testTitle={testTitle} />
}
