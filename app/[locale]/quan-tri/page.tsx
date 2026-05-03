import { getTranslations } from "next-intl/server";
import { Header } from "@/components/landing/header";
import { Footer } from "@/components/landing/footer";
import { setRequestLocale } from "next-intl/server";
import { marketingMainSurfaceClass } from "@/lib/marketing-main-surface";
import { AdminConsoleClient } from "@/components/portal/admin-console-client";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Pages" });
  return { title: t("adminTitle"), description: t("adminDesc") };
}

export default async function AdminPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const tPortal = await getTranslations({ locale, namespace: "Portal" });

  return (
    <main className={marketingMainSurfaceClass}>
      <Header />
      <section className="mx-auto max-w-6xl px-4 pt-14 pb-4 sm:px-6 lg:px-0">
        <h1 className="text-2xl font-bold tracking-tight text-white">{tPortal("pageAdmin")}</h1>
        <p className="mt-1 text-sm text-amber-200/90">{tPortal("admUsersWarn")}</p>
      </section>
      <div className="mx-auto max-w-6xl px-4 pb-24 sm:px-6 lg:px-0">
        <AdminConsoleClient />
      </div>
      <Footer />
    </main>
  );
}
