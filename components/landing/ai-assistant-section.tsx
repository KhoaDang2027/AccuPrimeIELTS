import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BookOpen, Headphones, PenTool, FileText } from "lucide-react"
import { getTranslations } from "next-intl/server"

export async function AIAssistantSection() {
  const t = await getTranslations("AIAssistant")

  const assistants = [
    {
      icon: PenTool,
      title: t("a1t"),
      description: t("a1d"),
    },
    {
      icon: FileText,
      title: t("a2t"),
      description: t("a2d"),
    },
    {
      icon: BookOpen,
      title: t("a3t"),
      description: t("a3d"),
    },
    {
      icon: Headphones,
      title: t("a4t"),
      description: t("a4d"),
    },
  ]

  return (
    <section className="py-16 sm:py-20 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance">{t("title")}</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty">{t("subtitle")}</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {assistants.map((assistant, index) => (
            <Card
              key={index}
              className="group hover:shadow-lg hover:border-primary/30 transition-all duration-300 cursor-pointer"
            >
              <CardHeader className="pb-2">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <assistant.icon className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-lg group-hover:text-primary transition-colors">{assistant.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm">{assistant.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
