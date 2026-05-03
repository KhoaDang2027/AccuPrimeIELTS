import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Target, Flame, Monitor, Sparkles } from "lucide-react"
import { getTranslations } from "next-intl/server"

export async function BenefitsGridSection() {
  const t = await getTranslations("BenefitsGrid")

  const benefits = [
    {
      icon: Sparkles,
      title: t("b1t"),
      description: t("b1d"),
      color: "bg-purple-500",
    },
    {
      icon: Target,
      title: t("b2t"),
      description: t("b2d"),
      color: "bg-blue-500",
    },
    {
      icon: Flame,
      title: t("b3t"),
      description: t("b3d"),
      color: "bg-red-500",
    },
    {
      icon: Monitor,
      title: t("b4t"),
      description: t("b4d"),
      color: "bg-green-500",
    },
  ]

  return (
    <section className="marketing-section relative overflow-hidden py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance">{t("title")}</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty">{t("subtitle")}</p>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {benefits.map((benefit, index) => (
            <Card
              key={index}
              className="group border-white/70 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/15 dark:border-white/10"
            >
              <CardHeader className="pb-2">
                <div
                  className={`w-12 h-12 rounded-xl ${benefit.color} flex items-center justify-center mb-4 shadow-lg shadow-black/10 group-hover:scale-110 transition-transform`}
                >
                  <benefit.icon className="w-6 h-6 text-white" />
                </div>
                <CardTitle className="text-lg">{benefit.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm">{benefit.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
