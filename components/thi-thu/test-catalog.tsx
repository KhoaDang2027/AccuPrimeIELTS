import { Clock, Users, BookOpen, Headphones, PenTool, Play } from "lucide-react"
import { getTranslations } from "next-intl/server"
import { Link } from "@/i18n/navigation"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

type DifficultyKey = "easy" | "medium" | "hard"
type CategoryKey = "cambridge" | "actual" | "forecast"

const tests = [
  {
    id: 1,
    titleKey: "mt1" as const,
    categoryKey: "cambridge" as CategoryKey,
    categoryColor: "bg-blue-500",
    duration: "2h 45m",
    questions: 80,
    participants: 12500,
    difficultyKey: "medium" as DifficultyKey,
    skills: ["Listening", "Reading"] as const,
    isNew: true,
    isFree: true,
  },
  {
    id: 2,
    titleKey: "mt2" as const,
    categoryKey: "cambridge",
    categoryColor: "bg-blue-500",
    duration: "2h 45m",
    questions: 80,
    participants: 10200,
    difficultyKey: "medium",
    skills: ["Listening", "Reading"],
    isNew: true,
    isFree: true,
  },
  {
    id: 3,
    titleKey: "mt3" as const,
    categoryKey: "actual",
    categoryColor: "bg-orange-500",
    duration: "2h 45m",
    questions: 80,
    participants: 8700,
    difficultyKey: "hard",
    skills: ["Listening", "Reading"],
    isNew: true,
    isFree: true,
  },
  {
    id: 4,
    titleKey: "mt4" as const,
    categoryKey: "cambridge",
    categoryColor: "bg-blue-500",
    duration: "2h 45m",
    questions: 80,
    participants: 25600,
    difficultyKey: "medium",
    skills: ["Listening", "Reading"],
    isNew: false,
    isFree: true,
  },
  {
    id: 5,
    titleKey: "mt5" as const,
    categoryKey: "cambridge",
    categoryColor: "bg-blue-500",
    duration: "2h 45m",
    questions: 80,
    participants: 22100,
    difficultyKey: "easy",
    skills: ["Listening", "Reading"],
    isNew: false,
    isFree: true,
  },
  {
    id: 6,
    titleKey: "mt6" as const,
    categoryKey: "actual",
    categoryColor: "bg-orange-500",
    duration: "2h 45m",
    questions: 80,
    participants: 15300,
    difficultyKey: "medium",
    skills: ["Listening", "Reading"],
    isNew: false,
    isFree: true,
  },
  {
    id: 7,
    titleKey: "mt7" as const,
    categoryKey: "forecast",
    categoryColor: "bg-green-500",
    duration: "2h 45m",
    questions: 80,
    participants: 6200,
    difficultyKey: "medium",
    skills: ["Listening", "Reading"],
    isNew: true,
    isFree: false,
  },
  {
    id: 8,
    titleKey: "mt8" as const,
    categoryKey: "cambridge",
    categoryColor: "bg-blue-500",
    duration: "2h 45m",
    questions: 80,
    participants: 45200,
    difficultyKey: "medium",
    skills: ["Listening", "Reading"],
    isNew: false,
    isFree: true,
  },
  {
    id: 9,
    titleKey: "mt9" as const,
    categoryKey: "actual",
    categoryColor: "bg-orange-500",
    duration: "2h 45m",
    questions: 80,
    participants: 18900,
    difficultyKey: "hard",
    skills: ["Listening", "Reading"],
    isNew: false,
    isFree: true,
  },
]

function getSkillIcon(skill: string) {
  switch (skill) {
    case "Listening":
      return <Headphones className="w-3.5 h-3.5" />
    case "Reading":
      return <BookOpen className="w-3.5 h-3.5" />
    case "Writing":
      return <PenTool className="w-3.5 h-3.5" />
    default:
      return null
  }
}

function getDifficultyColor(key: DifficultyKey) {
  switch (key) {
    case "easy":
      return "text-green-600 bg-green-50"
    case "medium":
      return "text-amber-600 bg-amber-50"
    case "hard":
      return "text-red-600 bg-red-50"
    default:
      return "text-muted-foreground bg-muted"
  }
}

export async function TestCatalog() {
  const t = await getTranslations("MockTestCatalog")

  const catLabel = (k: CategoryKey) => t(`cat_${k}`)
  const diffLabel = (k: DifficultyKey) => t(`diff_${k}`)

  return (
    <section className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-foreground">{t("heading")}</h2>
            <p className="text-muted-foreground mt-1">{t("subheading", { count: tests.length })}</p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tests.map((test) => (
            <div
              key={test.id}
              className="bg-card rounded-xl border border-border overflow-hidden hover:shadow-lg transition-shadow group"
            >
              <div className="p-5 pb-4">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`${test.categoryColor} text-white text-xs px-2 py-0.5 rounded-full`}>
                        {catLabel(test.categoryKey)}
                      </span>
                      {test.isNew && (
                        <Badge variant="secondary" className="bg-accent text-accent-foreground text-xs">
                          {t("new")}
                        </Badge>
                      )}
                    </div>
                    <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2">
                      {t(test.titleKey)}
                    </h3>
                  </div>
                  {test.isFree ? (
                    <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full shrink-0">
                      {t("free")}
                    </span>
                  ) : (
                    <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded-full shrink-0">
                      {t("premium")}
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {test.skills.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center gap-1 text-xs text-muted-foreground bg-muted px-2 py-1 rounded-md"
                    >
                      {getSkillIcon(skill)}
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {test.duration}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <BookOpen className="w-4 h-4" />
                    {t("questions", { n: test.questions })}
                  </span>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${getDifficultyColor(test.difficultyKey)}`}>
                    {diffLabel(test.difficultyKey)}
                  </span>
                </div>
              </div>

              <div className="px-5 py-4 bg-muted/30 border-t border-border flex items-center justify-between">
                <span className="text-sm text-muted-foreground inline-flex items-center gap-1">
                  <Users className="w-4 h-4" />
                  {t("attempts", { n: test.participants })}
                </span>
                <Button size="sm" className="gap-1.5" asChild>
                  <Link href={`/thi-thu/${test.id}`}>
                    <Play className="w-4 h-4" />
                    {t("start")}
                  </Link>
                </Button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Button variant="outline" size="lg">
            {t("seeMore")}
          </Button>
        </div>
      </div>
    </section>
  )
}
