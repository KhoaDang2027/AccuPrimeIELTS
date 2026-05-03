import { Sparkles, MessageSquare, Target, Lightbulb, FileCheck, TrendingUp, HelpCircle } from "lucide-react"
import { getTranslations } from "next-intl/server"
import { Button } from "@/components/ui/button"

const features = [
  { icon: FileCheck, titleKey: "f1t" as const, descKey: "f1d" as const },
  { icon: MessageSquare, titleKey: "f2t", descKey: "f2d" },
  { icon: Lightbulb, titleKey: "f3t", descKey: "f3d" },
  { icon: Target, titleKey: "f4t", descKey: "f4d" },
  { icon: TrendingUp, titleKey: "f5t", descKey: "f5d" },
  { icon: HelpCircle, titleKey: "f6t", descKey: "f6d" },
]

export async function AIFeatures() {
  const t = await getTranslations("PracticeAIFeatures")

  return (
    <section className="marketing-section py-14 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-0">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Sparkles className="w-4 h-4" />
            {t("badge")}
          </div>
          <h2 className="text-3xl font-bold text-foreground mb-4 text-balance">{t("title")}</h2>
          <p className="text-muted-foreground text-pretty">{t("body")}</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="rounded-xl border border-white/70 bg-card/85 p-6 shadow-sm shadow-primary/10 backdrop-blur-sm transition-colors hover:border-primary/30 dark:border-white/10"
            >
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">{t(feature.titleKey)}</h3>
              <p className="text-sm text-muted-foreground">{t(feature.descKey)}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button size="lg">
            <Sparkles className="w-5 h-5 mr-2" />
            {t("cta")}
          </Button>
        </div>
      </div>
    </section>
  )
}
