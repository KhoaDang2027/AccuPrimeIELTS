import { Badge } from "@/components/ui/badge"
import { CheckCircle2, Highlighter, StickyNote, Navigation, Sparkles } from "lucide-react"
import { getTranslations } from "next-intl/server"

export async function InterfaceSection() {
  const t = await getTranslations("Interface")

  const features = [
    {
      icon: CheckCircle2,
      title: t("f1t"),
      description: t("f1d"),
    },
    {
      icon: Highlighter,
      title: t("f2t"),
      description: t("f2d"),
    },
    {
      icon: StickyNote,
      title: t("f3t"),
      description: t("f3d"),
    },
    {
      icon: Navigation,
      title: t("f4t"),
      description: t("f4d"),
    },
  ]

  return (
    <section className="marketing-section relative overflow-hidden py-18 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <Badge variant="secondary" className="mb-4 bg-primary/10 text-primary border-primary/20 hover:bg-primary/10">
              <Sparkles className="w-3 h-3 mr-1" />
              {t("badge")}
            </Badge>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">{t("title")}</h2>

            <p className="text-muted-foreground text-base sm:text-lg mb-8 text-pretty">{t("subtitle")}</p>

            <div className="space-y-4">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 rounded-2xl border border-white/70 bg-card/90 p-4 shadow-sm shadow-primary/10 backdrop-blur-sm transition-colors hover:border-primary/30 dark:border-white/10"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <feature.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">{feature.title}</h3>
                    <p className="text-muted-foreground text-sm">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="bg-card/90 rounded-2xl shadow-xl border border-white/70 overflow-hidden backdrop-blur-sm dark:border-white/10">
              <div className="bg-primary px-4 py-3 flex items-center justify-between">
                <span className="text-primary-foreground font-medium text-sm">{t("readingBar")}</span>
                <div className="flex items-center gap-4 text-primary-foreground/80 text-sm">
                  <span>{t("passage")}</span>
                  <span className="bg-primary-foreground/20 px-2 py-1 rounded">57:45</span>
                </div>
              </div>

              <div className="p-6 grid grid-cols-2 gap-4">
                <div className="space-y-3">
                  <div className="text-sm font-medium text-foreground">{t("readingPassage")}</div>
                  <div className="space-y-2">
                    <div className="h-2 bg-muted rounded-full w-full" />
                    <div className="h-2 bg-muted rounded-full w-5/6" />
                    <div className="h-2 bg-muted rounded-full w-4/5" />
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="text-sm font-medium text-foreground">{t("questionsLabel")}</div>
                  <div className="grid grid-cols-5 gap-1">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <div
                        key={n}
                        className={`h-8 rounded text-xs flex items-center justify-center ${
                          n <= 2 ? "bg-primary text-primary-foreground" : "bg-muted"
                        }`}
                      >
                        {n}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
