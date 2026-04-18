import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  BookOpen,
  Timer,
  Sparkles,
  Monitor,
  FileCheck,
  CheckCircle2,
  ArrowRight,
} from "lucide-react"
import { getTranslations } from "next-intl/server"
import { Link } from "@/i18n/navigation"

export async function HeroSection() {
  const t = await getTranslations("Hero")

  const features = [
    { icon: BookOpen, label: t("f1") },
    { icon: Timer, label: t("f2") },
    { icon: Sparkles, label: t("f3") },
    { icon: FileCheck, label: t("f4") },
    { icon: Monitor, label: t("f5") },
    { icon: CheckCircle2, label: t("f6") },
  ]

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-primary/10 py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <Badge variant="secondary" className="mb-4 bg-primary/10 text-primary border-primary/20 hover:bg-primary/10">
              {t("badge")}
            </Badge>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance">
              {t("title")}{" "}
              <span className="text-primary">{t("titleHighlight")}</span>
            </h1>

            <div className="flex flex-wrap gap-2 justify-center lg:justify-start mb-6">
              {features.map((feature, index) => (
                <Badge
                  key={index}
                  variant="outline"
                  className="py-1.5 px-3 text-sm bg-card hover:bg-muted transition-colors"
                >
                  <feature.icon className="w-4 h-4 mr-1.5 text-primary" />
                  {feature.label}
                </Badge>
              ))}
            </div>

            <p className="text-muted-foreground text-lg mb-8 max-w-xl mx-auto lg:mx-0 text-pretty">
              {t("description")}
            </p>

            <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-8 py-6 text-lg group" asChild>
              <Link href="/thi-thu">
                {t("cta")}
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </div>

          <div className="relative">
            <div className="relative bg-card rounded-2xl shadow-2xl border border-border overflow-hidden">
              <div className="bg-muted/50 px-4 py-3 border-b border-border flex items-center gap-2">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400" />
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                </div>
                <div className="flex-1 mx-4">
                  <div className="bg-background rounded-md px-3 py-1 text-xs text-muted-foreground">
                    {t("mockUrl")}
                  </div>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <Badge className="bg-primary text-primary-foreground">{t("readingTest")}</Badge>
                  <span className="text-sm text-muted-foreground">{t("timeSample")}</span>
                </div>

                <div className="space-y-3">
                  <div className="h-3 bg-muted rounded-full w-full" />
                  <div className="h-3 bg-muted rounded-full w-5/6" />
                  <div className="h-3 bg-muted rounded-full w-4/5" />
                </div>

                <div className="bg-primary/5 rounded-lg p-4 border border-primary/20">
                  <p className="text-sm font-medium mb-2 text-foreground">{t("qBlock")}</p>
                  <div className="grid grid-cols-5 gap-2">
                    {[1, 2, 3, 4, 5].map((num) => (
                      <div
                        key={num}
                        className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-medium ${
                          num <= 2 ? "bg-green-500 text-white" : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {num}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button size="sm" variant="outline" className="flex-1">
                    {t("highlight")}
                  </Button>
                  <Button size="sm" variant="outline" className="flex-1">
                    {t("note")}
                  </Button>
                  <Button size="sm" className="flex-1 bg-primary">
                    {t("submit")}
                  </Button>
                </div>
              </div>
            </div>

            <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/20 rounded-full blur-2xl" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-accent/20 rounded-full blur-2xl" />
          </div>
        </div>
      </div>
    </section>
  )
}
