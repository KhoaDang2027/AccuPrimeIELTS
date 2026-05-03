import { Clock, Target, Award, Zap } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Badge } from "@/components/ui/badge";
import { MarketingHeroAtmosphere } from "@/components/landing/marketing-hero-atmosphere";

export async function MockTestHero() {
  const t = await getTranslations("MockTestHero");

  const stats = [
    { icon: Clock, value: t("value1"), label: t("stat1") },
    { icon: Target, value: t("value2"), label: t("stat2") },
    { icon: Award, value: t("value3"), label: t("stat3") },
    { icon: Zap, value: t("value4"), label: t("stat4") },
  ];

  return (
    <section className="marketing-section relative overflow-hidden pt-10 pb-16 sm:pt-12 sm:pb-20">
      <MarketingHeroAtmosphere />
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-0">
        <div className="grid items-center gap-10 lg:grid-cols-[1.12fr_0.88fr]">
          <div className="text-center lg:text-left">
            <Badge
              variant="secondary"
              className="mb-4 inline-flex items-center gap-2 border-primary/35 bg-primary/15 px-4 py-2 text-sm font-medium text-primary hover:bg-primary/15"
            >
              <Target className="h-4 w-4" />
              {t("badge")}
            </Badge>
            <h1 className="mb-6 text-5xl font-extrabold leading-[1.03] tracking-[-0.02em] text-white sm:text-6xl lg:text-7xl">
              {t("title")}
            </h1>
            <p className="mx-auto mb-8 max-w-xl text-[1.05rem] leading-relaxed text-zinc-300 text-pretty lg:mx-0">
              {t("body")}
            </p>
          </div>

          <div className="relative">
            <div className="rounded-2xl border border-white/20 bg-[#1a1140]/68 p-5 shadow-2xl shadow-primary/28 backdrop-blur-md">
              <div className="grid grid-cols-2 gap-3">
                {stats.map((stat, index) => (
                  <div
                    key={index}
                    className="rounded-xl border border-white/12 bg-white/6 p-4 text-center"
                  >
                    <stat.icon className="mx-auto mb-2 h-5 w-5 text-primary" />
                    <div className="text-xl font-bold text-white">{stat.value}</div>
                    <div className="text-xs text-[#c1c6da]">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="absolute -right-5 -top-5 h-24 w-24 rounded-full bg-primary/24 blur-2xl" />
            <div className="absolute -bottom-6 -left-6 h-32 w-32 rounded-full bg-accent/22 blur-2xl" />
          </div>
        </div>
      </div>
    </section>
  );
}
