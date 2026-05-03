import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { BookOpen, FileCheck, TrendingUp, ArrowRight, Clock } from "lucide-react"
import { getTranslations } from "next-intl/server"

export async function TestLibrarySection() {
  const t = await getTranslations("TestLibrary")

  const testTypes = [
    {
      icon: BookOpen,
      title: t("t1"),
      description: t("d1"),
      count: t("countCambridge"),
      badge: t("b1"),
      badgeColor: "bg-blue-500 text-white",
      showMore: true,
    },
    {
      icon: FileCheck,
      title: t("t2"),
      description: t("d2"),
      count: t("countRecent"),
      badge: t("b2"),
      badgeColor: "bg-green-500 text-white",
      showMore: true,
    },
    {
      icon: TrendingUp,
      title: t("t3"),
      description: t("d3"),
      count: t("coming"),
      badge: t("b3"),
      badgeColor: "bg-accent text-accent-foreground",
      showMore: false,
    },
  ]

  return (
    <section className="marketing-section relative overflow-hidden py-18 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">{t("title")}</h2>
          <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto text-pretty">{t("subtitle")}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testTypes.map((type, index) => (
            <Card key={index} className="group relative overflow-hidden border-white/70 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/15 transition-all duration-300 dark:border-white/10">
              <div className="absolute top-4 right-4">
                <Badge className={type.badgeColor}>{type.badge}</Badge>
              </div>

              <CardHeader className="pb-2 pt-6">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <type.icon className="w-7 h-7 text-primary" />
                </div>
                <CardTitle className="text-xl pr-20">{type.title}</CardTitle>
              </CardHeader>

              <CardContent className="space-y-4">
                <p className="text-muted-foreground text-sm">{type.description}</p>

                <div className="flex items-center justify-between pt-2">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    {type.count}
                  </div>

                  {type.showMore && (
                    <Button variant="ghost" size="sm" className="group/btn text-primary hover:text-primary">
                      {t("seeMore")}
                      <ArrowRight className="ml-1 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
