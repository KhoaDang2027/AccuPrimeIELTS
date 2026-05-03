import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Headphones, BookOpen, PenTool, Mic, ArrowRight } from "lucide-react"
import { getTranslations } from "next-intl/server"

export async function SkillsSection() {
  const t = await getTranslations("Skills")

  const skills = [
    {
      icon: Headphones,
      title: t("listening"),
      description: t("listeningD"),
      color: "bg-purple-500",
    },
    {
      icon: BookOpen,
      title: t("reading"),
      description: t("readingD"),
      color: "bg-blue-500",
    },
    {
      icon: PenTool,
      title: t("writing"),
      description: t("writingD"),
      color: "bg-green-500",
    },
    {
      icon: Mic,
      title: t("speaking"),
      description: t("speakingD"),
      color: "bg-orange-500",
    },
  ]

  return (
    <section className="marketing-section relative overflow-hidden py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance">{t("title")}</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty">{t("subtitle")}</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <Card key={index} className="group hover:shadow-lg transition-all duration-300 overflow-hidden">
              <CardHeader className="pb-2">
                <div
                  className={`w-12 h-12 rounded-xl ${skill.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                >
                  <skill.icon className="w-6 h-6 text-white" />
                </div>
                <CardTitle className="text-xl">{skill.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground text-sm">{skill.description}</p>
                <Button variant="outline" size="sm" className="group/btn">
                  {t("cta")}
                  <ArrowRight className="ml-1 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
