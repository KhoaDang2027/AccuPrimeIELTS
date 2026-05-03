import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { getTranslations, setRequestLocale } from "next-intl/server"
import { FullMockTest } from "@/components/thi-thu/exam/full-mock-test"
import { createApiServices } from "@/lib/api"

type Props = { params: Promise<{ locale: string; testId: string }> }

function isValidTestId(id: string) {
  const n = Number.parseInt(id, 10)
  return Number.isFinite(n) && n > 0
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, testId } = await params
  if (!isValidTestId(testId)) {
    return { title: "Not found" }
  }
  const tExam = await getTranslations({ locale, namespace: "ExamFull" })
  const api = createApiServices()

  let name = `Mock Test ${testId}`
  try {
    const detail = await api.tests.getById(Number(testId))
    name = detail.result.title || name
  } catch {
    return { title: "Not found" }
  }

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

  const api = createApiServices()
  let testTitle = `Mock Test ${testId}`
  try {
    const detail = await api.tests.getById(Number(testId))
    testTitle = detail.result.title || testTitle
  } catch {
    notFound()
  }

  return <FullMockTest testTitle={testTitle} testId={Number(testId)} />
}
