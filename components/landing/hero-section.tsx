import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  BookOpen,
  Timer,
  Sparkles,
  Monitor,
  FileCheck,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { MarketingHeroAtmosphere } from "@/components/landing/marketing-hero-atmosphere";

export async function HeroSection() {
  const t = await getTranslations("Hero");

  const features = [
    { icon: BookOpen, label: t("f1") },
    { icon: Timer, label: t("f2") },
    { icon: Sparkles, label: t("f3") },
    { icon: FileCheck, label: t("f4") },
    { icon: Monitor, label: t("f5") },
    { icon: CheckCircle2, label: t("f6") },
  ];

  return (
    <section className="marketing-section relative overflow-hidden pt-10 pb-16 sm:pt-12 sm:pb-20">
      <MarketingHeroAtmosphere />
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-0">
        <div className="grid items-center gap-10 lg:grid-cols-[1.12fr_0.88fr]">
          <div className="text-center lg:text-left">
            <Badge
              variant="secondary"
              className="mb-4 border-primary/35 bg-primary/15 text-primary hover:bg-primary/15"
            >
              {t("badge")}
            </Badge>

            <h1 className="mb-6 text-5xl font-extrabold leading-[1.03] tracking-[-0.02em] text-white sm:text-6xl lg:text-7xl">
              {t("title")}{" "}
              <span className="bg-linear-to-r from-primary to-accent bg-clip-text text-transparent">
                {t("titleHighlight")}
              </span>
            </h1>

            <div className="flex flex-wrap gap-2 justify-center lg:justify-start mb-6">
              {features.map((feature, index) => (
                <Badge
                  key={index}
                  variant="outline"
                  className="border-white/15 py-1.5 px-3 text-sm bg-white/5 text-zinc-200 hover:bg-white/10 transition-colors"
                >
                  <feature.icon className="w-4 h-4 mr-1.5 text-primary" />
                  {feature.label}
                </Badge>
              ))}
            </div>

            <p className="mx-auto mb-8 max-w-xl text-[1.05rem] leading-relaxed text-zinc-300 text-pretty lg:mx-0">
              {t("description")}
            </p>

            <Button
              size="lg"
              className="group px-8 py-6 text-base font-semibold text-white hover:opacity-95"
              asChild
            >
              <Link href="/thi-thu">
                {t("cta")}
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </div>

          <div className="relative">
            <div className="relative overflow-hidden rounded-2xl border border-white/20 bg-[#1a1140]/68 shadow-2xl shadow-primary/28 backdrop-blur-md">
              <div className="bg-white/4 px-4 py-3 border-b border-white/12 flex items-center gap-2">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400" />
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                </div>
                <div className="flex-1 mx-4">
                  <div className="bg-black/25 rounded-md px-3 py-1 text-xs text-zinc-400">
                    {t("mockUrl")}
                  </div>
                </div>
              </div>

              <div className="space-y-4 p-6">
                <div className="flex items-center justify-between">
                  <Badge className="bg-primary text-primary-foreground">
                    {t("readingTest")}
                  </Badge>
                  <span className="text-sm text-zinc-400">
                    {t("timeSample")}
                  </span>
                </div>

                <div className="space-y-3">
                  <div className="h-3 w-full rounded-full bg-white/10" />
                  <div className="h-3 w-5/6 rounded-full bg-white/10" />
                  <div className="h-3 w-4/5 rounded-full bg-white/10" />
                </div>

                <div className="rounded-lg border border-primary/20 bg-primary/8 p-4">
                  <p className="text-sm font-medium mb-2 text-zinc-100">
                    {t("qBlock")}
                  </p>
                  <div className="grid grid-cols-5 gap-2">
                    {[1, 2, 3, 4, 5].map((num) => (
                      <div
                        key={num}
                        className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-medium ${
                          num <= 2
                            ? "bg-green-500 text-white"
                            : "bg-white/10 text-zinc-300"
                        }`}
                      >
                        {num}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    className="flex-1 border-white/20 bg-white/5 text-zinc-200 hover:bg-white/10"
                  >
                    {t("highlight")}
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="flex-1 border-white/20 bg-white/5 text-zinc-200 hover:bg-white/10"
                  >
                    {t("note")}
                  </Button>
                  <Button size="sm" className="flex-1 text-white">
                    {t("submit")}
                  </Button>
                </div>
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
