import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Sparkles, PenTool, Mic, ArrowRight } from "lucide-react"
import { getTranslations } from "next-intl/server"

export async function AIGradingSection() {
  const t = await getTranslations("AIGrading")

  const criteria = [
    { label: t("taskAchievement"), score: 7 },
    { label: t("coherence"), score: 6 },
    { label: t("lexical"), score: 7 },
    { label: t("grammar"), score: 6 },
  ]

  return (
    <section className="py-16 sm:py-20 bg-gradient-to-br from-primary/5 via-background to-accent/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <Badge variant="secondary" className="mb-4 bg-accent/20 text-accent-foreground border-accent/30 hover:bg-accent/20">
              <Sparkles className="w-3 h-3 mr-1" />
              {t("badge")}
            </Badge>

            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance">{t("title")}</h2>

            <p className="text-muted-foreground text-lg mb-6 text-pretty">{t("body")}</p>

            <div className="bg-card border border-border rounded-xl p-4 mb-6">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-sm">ℹ️</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  <span className="font-medium text-foreground">{t("noteLabel")}</span> {t("noteBody")}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <Button className="bg-primary hover:bg-primary/90">
                <PenTool className="w-4 h-4 mr-2" />
                {t("gradeWriting")}
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
              <Button variant="outline">
                <Mic className="w-4 h-4 mr-2" />
                {t("gradeSpeaking")}
              </Button>
            </div>
          </div>

          <div className="relative">
            <div className="bg-card rounded-2xl shadow-xl border border-border overflow-hidden">
              <div className="bg-accent px-4 py-3 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-accent-foreground" />
                <span className="text-accent-foreground font-medium text-sm">{t("panelTitle")}</span>
              </div>

              <div className="p-6 space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-foreground">{t("task2")}</span>
                    <span className="text-2xl font-bold text-primary">6.5</span>
                  </div>

                  <div className="space-y-2">
                    {criteria.map((item, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <span className="text-xs text-muted-foreground w-36">{item.label}</span>
                        <div className="flex-1 bg-muted rounded-full h-2">
                          <div
                            className="bg-primary rounded-full h-2 transition-all"
                            style={{ width: `${(item.score / 9) * 100}%` }}
                          />
                        </div>
                        <span className="text-xs font-medium text-foreground w-6">{item.score}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-4 bg-primary/5 rounded-lg border border-primary/20">
                  <div className="flex items-start gap-2">
                    <Sparkles className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <div className="text-sm text-muted-foreground">
                      <span className="font-medium text-foreground">{t("aiHint")}</span> {t("feedbackBody")}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute -z-10 -bottom-4 -right-4 w-32 h-32 bg-accent/20 rounded-full blur-2xl" />
          </div>
        </div>
      </div>
    </section>
  )
}
