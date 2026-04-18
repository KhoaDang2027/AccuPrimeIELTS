import { Clock, Target, Award, Zap } from "lucide-react"
import { getTranslations } from "next-intl/server"

export async function MockTestHero() {
  const t = await getTranslations("MockTestHero")

  const stats = [
    { icon: Clock, value: t("value1"), label: t("stat1") },
    { icon: Target, value: t("value2"), label: t("stat2") },
    { icon: Award, value: t("value3"), label: t("stat3") },
    { icon: Zap, value: t("value4"), label: t("stat4") },
  ]

  return (
    <section className="bg-primary/5 py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Target className="w-4 h-4" />
            {t("badge")}
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">{t("title")}</h1>
          <p className="text-lg text-muted-foreground mb-8 text-pretty">{t("body")}</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-card rounded-xl p-4 text-center border border-border">
              <stat.icon className="w-6 h-6 text-primary mx-auto mb-2" />
              <div className="text-2xl font-bold text-foreground">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
