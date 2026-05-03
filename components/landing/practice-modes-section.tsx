import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Brain, Timer, ArrowRight, Sparkles, Clock } from "lucide-react"
import { getTranslations } from "next-intl/server"

export async function PracticeModesSection() {
  const t = await getTranslations("PracticeModes")

  const modes = [
    {
      icon: Brain,
      title: t("m1Title"),
      badge: t("m1Badge"),
      badgeColor: "bg-primary text-primary-foreground",
      features: [t("m1f1"), t("m1f2"), t("m1f3"), t("m1f4")],
      description: t("m1Desc"),
      cta: t("m1Cta"),
      gradient: "from-primary/10 to-primary/5",
    },
    {
      icon: Timer,
      title: t("m2Title"),
      badge: t("m2Badge"),
      badgeColor: "bg-accent text-accent-foreground",
      features: [t("m2f1"), t("m2f2"), t("m2f3"), t("m2f4")],
      description: t("m2Desc"),
      cta: t("m2Cta"),
      gradient: "from-accent/10 to-accent/5",
    },
  ]

  return (
    <section className="marketing-section relative overflow-hidden py-18 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-14 text-center">
          <h2 className="text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl mb-4 text-balance">{t("title")}</h2>
          <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto text-pretty">{t("subtitle")}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {modes.map((mode, index) => (
            <Card
              key={index}
              className={`overflow-hidden border-white/70 bg-linear-to-br ${mode.gradient} transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/15 dark:border-white/10`}
            >
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-14 h-14 rounded-2xl bg-card flex items-center justify-center shadow-sm">
                    <mode.icon className="w-7 h-7 text-primary" />
                  </div>
                  <Badge className={mode.badgeColor}>{mode.badge}</Badge>
                </div>
                <CardTitle className="text-xl">{mode.title}</CardTitle>
              </CardHeader>

              <CardContent className="space-y-4">
                <ul className="space-y-2">
                  {mode.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                        {index === 0 ? (
                          <Sparkles className="w-3 h-3 text-primary" />
                        ) : (
                          <Clock className="w-3 h-3 text-accent" />
                        )}
                      </div>
                      {feature}
                    </li>
                  ))}
                </ul>

                <p className="border-l-2 border-primary/30 pl-3 text-sm text-muted-foreground italic">{mode.description}</p>

                <Button
                  className={
                    index === 0
                      ? "w-full"
                      : "w-full bg-accent hover:bg-accent/90 text-accent-foreground"
                  }
                >
                  {mode.cta}
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
