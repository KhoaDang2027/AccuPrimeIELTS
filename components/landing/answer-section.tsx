import { CheckCircle2, Lightbulb, Highlighter } from "lucide-react"
import { getTranslations } from "next-intl/server"

export async function AnswerSection() {
  const t = await getTranslations("Answer")

  const features = [
    {
      icon: CheckCircle2,
      title: t("f1t"),
      description: t("f1d"),
    },
    {
      icon: Lightbulb,
      title: t("f2t"),
      description: t("f2d"),
    },
    {
      icon: Highlighter,
      title: t("f3t"),
      description: t("f3d"),
    },
  ]

  return (
    <section className="marketing-section relative overflow-hidden py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <div className="bg-card rounded-2xl shadow-xl border border-border overflow-hidden">
              <div className="bg-green-500 px-4 py-3">
                <span className="text-white font-medium text-sm">{t("resultTitle")}</span>
              </div>

              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">{t("yourScore")}</span>
                  <span className="text-3xl font-bold text-green-500">7.5</span>
                </div>

                <div className="w-full bg-muted rounded-full h-2">
                  <div className="bg-green-500 rounded-full h-2" style={{ width: "75%" }} />
                </div>

                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
                  <div className="text-center p-3 bg-green-50 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">32</div>
                    <div className="text-sm text-muted-foreground">{t("correct")}</div>
                  </div>
                  <div className="text-center p-3 bg-red-50 rounded-lg">
                    <div className="text-2xl font-bold text-red-500">8</div>
                    <div className="text-sm text-muted-foreground">{t("wrong")}</div>
                  </div>
                </div>

                <div className="p-4 bg-primary/5 rounded-lg border border-primary/20">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircle2 className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <div className="font-medium text-sm text-foreground">{t("sampleQ")}</div>
                      <p className="text-xs text-muted-foreground mt-1">{t("sampleExpl")}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance">{t("title")}</h2>

            <p className="text-muted-foreground text-lg mb-8 text-pretty">{t("subtitle")}</p>

            <div className="space-y-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center shrink-0">
                    <feature.icon className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">{feature.title}</h3>
                    <p className="text-muted-foreground text-sm">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
