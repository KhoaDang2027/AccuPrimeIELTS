import { Search, MessageCircle, Users, HelpCircle } from "lucide-react"
import { getTranslations } from "next-intl/server"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export async function QAHero() {
  const t = await getTranslations("QAHero")

  const stats = [
    { icon: MessageCircle, value: t("v1"), label: t("st1") },
    { icon: Users, value: t("v2"), label: t("st2") },
    { icon: HelpCircle, value: t("v3"), label: t("st3") },
  ]

  return (
    <section className="bg-primary/5 py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
            <MessageCircle className="w-4 h-4" />
            {t("badge")}
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">{t("title")}</h1>
          <p className="text-lg text-muted-foreground mb-8 text-pretty">{t("body")}</p>

          <div className="flex flex-col sm:flex-row gap-3 max-w-2xl mx-auto mb-8">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input placeholder={t("placeholder")} className="pl-12 h-12 text-base" />
            </div>
            <Button size="lg" className="h-12">
              {t("search")}
            </Button>
          </div>

          <div className="flex flex-wrap justify-center gap-6 md:gap-10">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="flex items-center justify-center gap-2 mb-1">
                  <stat.icon className="w-5 h-5 text-primary" />
                  <span className="text-2xl font-bold text-foreground">{stat.value}</span>
                </div>
                <span className="text-sm text-muted-foreground">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
