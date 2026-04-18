import { Sparkles, BookOpen, Zap, TrendingUp, Users, Globe, FileCheck } from "lucide-react"
import { getTranslations } from "next-intl/server"

export async function WhyChooseSection() {
  const t = await getTranslations("WhyChoose")

  const benefits = [
    {
      icon: Sparkles,
      title: t("b1t"),
      description: t("b1d"),
    },
    {
      icon: BookOpen,
      title: t("b2t"),
      description: t("b2d"),
    },
    {
      icon: Zap,
      title: t("b3t"),
      description: t("b3d"),
    },
    {
      icon: TrendingUp,
      title: t("b4t"),
      description: t("b4d"),
    },
  ]

  const stats = [
    { value: "50,000+", label: t("s1"), icon: Users },
    { value: "20+", label: t("s2"), icon: Globe },
    { value: "500,000+", label: t("s3"), icon: FileCheck },
  ]

  return (
    <section className="py-16 sm:py-20 bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-balance">{t("title")}</h2>
          <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto text-pretty">{t("subtitle")}</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="bg-primary-foreground/10 backdrop-blur rounded-xl p-6 hover:bg-primary-foreground/15 transition-colors"
            >
              <div className="w-12 h-12 rounded-xl bg-primary-foreground/20 flex items-center justify-center mb-4">
                <benefit.icon className="w-6 h-6" />
              </div>
              <h3 className="font-semibold text-lg mb-2">{benefit.title}</h3>
              <p className="text-primary-foreground/80 text-sm">{benefit.description}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-8 max-w-3xl mx-auto">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="w-14 h-14 rounded-full bg-primary-foreground/20 flex items-center justify-center mx-auto mb-3">
                <stat.icon className="w-7 h-7" />
              </div>
              <div className="text-3xl sm:text-4xl font-bold mb-1">{stat.value}</div>
              <div className="text-primary-foreground/80 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
