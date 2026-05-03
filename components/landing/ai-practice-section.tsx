import { Badge } from "@/components/ui/badge"
import { Lightbulb, Highlighter, Target, BookMarked, MessageCircle, Globe } from "lucide-react"
import { getTranslations } from "next-intl/server"

export async function AIPracticeSection() {
  const t = await getTranslations("AIPractice")

  const features = [
    { icon: Lightbulb, label: t("l1") },
    { icon: Highlighter, label: t("l2") },
    { icon: Target, label: t("l3") },
    { icon: BookMarked, label: t("l4") },
    { icon: MessageCircle, label: t("l5") },
    { icon: Globe, label: t("l6") },
  ]

  return (
    <section className="marketing-section relative overflow-hidden py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Badge variant="secondary" className="mb-4 bg-primary/10 text-primary border-primary/20 hover:bg-primary/10">
            {t("badge")}
          </Badge>

          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance">{t("title")}</h2>

          <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty">{t("subtitle")}</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {features.map((feature, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center p-4 rounded-xl bg-card border border-border hover:border-primary/30 transition-colors"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-3">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <span className="text-sm font-medium text-foreground">{feature.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
