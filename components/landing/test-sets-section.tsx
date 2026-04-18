import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BookOpen, FileCheck, ArrowRight } from "lucide-react"
import { getTranslations } from "next-intl/server"

export async function TestSetsSection() {
  const t = await getTranslations("TestSets")

  const testSets = [
    {
      icon: BookOpen,
      title: t("cambridgeTitle"),
      description: t("cambridgeDesc"),
      color: "from-blue-500/10 to-blue-600/5",
      iconBg: "bg-blue-500/10",
      iconColor: "text-blue-600",
    },
    {
      icon: FileCheck,
      title: t("realTitle"),
      description: t("realDesc"),
      color: "from-green-500/10 to-green-600/5",
      iconBg: "bg-green-500/10",
      iconColor: "text-green-600",
    },
  ]

  return (
    <section className="py-16 sm:py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance">{t("title")}</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty">{t("subtitle")}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {testSets.map((set, index) => (
            <Card
              key={index}
              className={`overflow-hidden group hover:shadow-xl transition-all duration-300 bg-gradient-to-br ${set.color}`}
            >
              <CardHeader className="pb-2">
                <div className={`w-14 h-14 rounded-2xl ${set.iconBg} flex items-center justify-center mb-4`}>
                  <set.icon className={`w-7 h-7 ${set.iconColor}`} />
                </div>
                <CardTitle className="text-2xl">{set.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">{set.description}</p>
                <Button className="group/btn bg-primary hover:bg-primary/90">
                  {t("cta")}
                  <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
