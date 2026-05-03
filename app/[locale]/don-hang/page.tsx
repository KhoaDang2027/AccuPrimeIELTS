import { Suspense } from "react";
import { getTranslations } from "next-intl/server";
import { Header } from "@/components/landing/header";
import { Footer } from "@/components/landing/footer";
import { setRequestLocale } from "next-intl/server";
import { marketingMainSurfaceClass } from "@/lib/marketing-main-surface";
import { OrdersClient } from "@/components/portal/orders-client";
import { Skeleton } from "@/components/ui/skeleton";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Pages" });
  return { title: t("ordersTitle"), description: t("ordersDesc") };
}

function OrdersFallback() {
  return (
    <div className="mx-auto mt-8 max-w-3xl space-y-4">
      <Skeleton className="h-40 w-full bg-white/10" />
      <Skeleton className="h-48 w-full bg-white/10" />
    </div>
  );
}

export default async function OrdersPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const tPortal = await getTranslations({ locale, namespace: "Portal" });

  return (
    <main className={marketingMainSurfaceClass}>
      <Header />
      <section className="mx-auto max-w-6xl px-4 pt-14 pb-4 sm:px-6 lg:px-0">
        <h1 className="text-2xl font-bold tracking-tight text-white">{tPortal("pageOrders")}</h1>
        <p className="mt-1 text-sm text-[#cfc4ea]">{tPortal("subOrders")}</p>
      </section>
      <div className="mx-auto max-w-6xl px-4 pb-24 sm:px-6 lg:px-0">
        <Suspense fallback={<OrdersFallback />}>
          <OrdersClient />
        </Suspense>
      </div>
      <Footer />
    </main>
  );
}
