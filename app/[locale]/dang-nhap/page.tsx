import { getTranslations } from "next-intl/server"
import { setRequestLocale } from "next-intl/server"
import { SiteHeader } from "@/components/shared/site-header"
import { SiteFooter } from "@/components/shared/site-footer"
import { LoginForm } from "@/components/auth/login-form"

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: "Pages" })
  return {
    title: t("loginTitle"),
    description: t("loginDesc"),
  }
}

export default async function DangNhapPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-12">
        <LoginForm />
      </main>
      <SiteFooter />
    </div>
  )
}
