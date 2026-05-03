import { Search, MessageCircle, Users, HelpCircle } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export async function QAHero() {
  const t = await getTranslations("QAHero");

  const stats = [
    { icon: MessageCircle, value: t("v1"), label: t("st1") },
    { icon: Users, value: t("v2"), label: t("st2") },
    { icon: HelpCircle, value: t("v3"), label: t("st3") },
  ];

  return (
    <section className="marketing-section relative overflow-hidden pt-10 pb-16 sm:pt-12 sm:pb-20">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_12%_4%,rgba(176,94,255,0.14),transparent_38%),radial-gradient(circle_at_86%_18%,rgba(86,172,255,0.12),transparent_34%)]" />
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-0">
        <div className="grid items-center gap-10 lg:grid-cols-[1.12fr_0.88fr]">
          <div className="text-center lg:text-left">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/12 px-4 py-2 text-sm font-medium text-primary">
              <MessageCircle className="h-4 w-4" />
              {t("badge")}
            </div>
            <h1 className="mb-6 text-5xl font-extrabold leading-[1.03] tracking-[-0.02em] text-white sm:text-6xl lg:text-7xl">
              {t("title")}
            </h1>
            <p className="mx-auto mb-8 max-w-2xl text-base leading-relaxed text-[#d6c9f5] lg:mx-0 lg:text-lg">
              {t("body")}
            </p>

            <div className="mx-auto mb-8 flex max-w-2xl flex-col gap-3 lg:mx-0 sm:flex-row">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder={t("placeholder")}
                  className="h-12 pl-12 text-base"
                />
              </div>
              <Button size="lg" className="h-12">
                {t("search")}
              </Button>
            </div>
          </div>

          <div className="rounded-2xl border border-white/20 bg-[#1a1140]/68 p-5 shadow-2xl shadow-primary/20 backdrop-blur-md">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="rounded-xl border border-white/12 bg-white/6 p-4 text-center"
                >
                  <stat.icon className="mx-auto mb-2 h-5 w-5 text-primary" />
                  <div className="text-2xl font-bold text-white">
                    {stat.value}
                  </div>
                  <span className="text-xs text-[#c1c6da]">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
