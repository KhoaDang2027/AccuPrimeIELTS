import { getTranslations } from "next-intl/server";
import { setRequestLocale } from "next-intl/server";
import { Header } from "@/components/landing/header";
import { Footer } from "@/components/landing/footer";
import { LoginForm } from "@/components/auth/login-form";
import { marketingMainSurfaceClass } from "@/lib/marketing-main-surface";
import { cn } from "@/lib/utils";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Pages" });
  return {
    title: t("loginTitle"),
    description: t("loginDesc"),
  };
}

export default async function DangNhapPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <main className={cn(marketingMainSurfaceClass, "flex flex-col")}>
      <Header />
      <section className="marketing-section relative flex flex-1 flex-col items-center justify-center overflow-hidden px-4 py-16">
        <div className="relative z-0 w-full max-w-md">
          <LoginForm />
        </div>
      </section>
      <Footer />
    </main>
  );
}
