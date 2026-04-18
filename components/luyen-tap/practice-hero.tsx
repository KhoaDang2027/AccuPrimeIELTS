import { Sparkles, BookOpen, Headphones, PenTool, Mic } from "lucide-react"
import { getTranslations } from "next-intl/server"

export async function PracticeHero() {
  const t = await getTranslations("PracticeHero")

  const skills = [
    { icon: Headphones, name: t("skillListening"), color: "text-blue-500" },
    { icon: BookOpen, name: t("skillReading"), color: "text-green-500" },
    { icon: PenTool, name: t("skillWriting"), color: "text-orange-500" },
    { icon: Mic, name: t("skillSpeaking"), color: "text-pink-500" },
  ]

  return (
    <section className="bg-primary/5 py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-accent/20 text-accent-foreground px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4 text-accent" />
            {t("badge")}
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">{t("title")}</h1>
          <p className="text-lg text-muted-foreground mb-8 text-pretty">{t("body")}</p>

          <div className="flex justify-center gap-6 md:gap-10">
            {skills.map((skill) => (
              <div key={skill.name} className="text-center">
                <div className="w-14 h-14 md:w-16 md:h-16 bg-card rounded-xl flex items-center justify-center border border-border mb-2 mx-auto shadow-sm">
                  <skill.icon className={`w-7 h-7 md:w-8 md:h-8 ${skill.color}`} />
                </div>
                <span className="text-sm font-medium text-muted-foreground">{skill.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
