"use client"

import { useState } from "react"
import { useTranslations } from "next-intl"
import { Link } from "@/i18n/navigation"
import { Headphones, BookOpen, PenTool, Mic, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const skills = [
  {
    id: "listening" as const,
    name: "Listening",
    icon: Headphones,
    color: "bg-blue-500",
    bgColor: "bg-blue-50",
    textColor: "text-blue-600",
    descKey: "listenDesc" as const,
    topics: ["Part 1: Conversation", "Part 2: Monologue", "Part 3: Discussion", "Part 4: Lecture"],
    totalExercises: 850,
    completed: 124,
  },
  {
    id: "reading" as const,
    name: "Reading",
    icon: BookOpen,
    color: "bg-green-500",
    bgColor: "bg-green-50",
    textColor: "text-green-600",
    descKey: "readDesc" as const,
    topics: ["Matching Information", "True/False/Not Given", "Summary Completion", "Multiple Choice"],
    totalExercises: 720,
    completed: 89,
  },
  {
    id: "writing" as const,
    name: "Writing",
    icon: PenTool,
    color: "bg-orange-500",
    bgColor: "bg-orange-50",
    textColor: "text-orange-600",
    descKey: "writeDesc" as const,
    topics: ["Task 1: Graph/Chart", "Task 1: Process/Map", "Task 2: Opinion", "Task 2: Discussion"],
    totalExercises: 320,
    completed: 45,
  },
  {
    id: "speaking" as const,
    name: "Speaking",
    icon: Mic,
    color: "bg-pink-500",
    bgColor: "bg-pink-50",
    textColor: "text-pink-600",
    descKey: "speakDesc" as const,
    topics: ["Part 1: Introduction", "Part 2: Cue Card", "Part 3: Discussion", "Pronunciation"],
    totalExercises: 480,
    completed: 67,
  },
]

export function SkillsGrid() {
  const t = useTranslations("PracticeSkills")
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null)

  return (
    <section className="marketing-section py-14 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-0">
        <div className="grid md:grid-cols-2 gap-6">
          {skills.map((skill) => (
            <div
              key={skill.id}
              className={cn(
                "group relative rounded-2xl border border-white/70 bg-card/85 p-6 shadow-sm shadow-primary/10 backdrop-blur-sm transition-all duration-300 hover:shadow-lg dark:border-white/10",
                hoveredSkill === skill.id && "border-primary/50"
              )}
              onMouseEnter={() => setHoveredSkill(skill.id)}
              onMouseLeave={() => setHoveredSkill(null)}
            >
              <div className="flex items-start gap-4 mb-4">
                <div className={cn("w-14 h-14 rounded-xl flex items-center justify-center shrink-0", skill.bgColor)}>
                  <skill.icon className={cn("w-7 h-7", skill.textColor)} />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-xl font-semibold text-foreground mb-1">{skill.name}</h3>
                  <p className="text-sm text-muted-foreground line-clamp-2">{t(skill.descKey)}</p>
                </div>
              </div>

              <div className="mb-4">
                <p className="text-sm font-medium text-foreground mb-2">{t("topicsLabel")}</p>
                <div className="flex flex-wrap gap-2">
                  {skill.topics.map((topic) => (
                    <span
                      key={topic}
                      className="text-xs bg-muted text-muted-foreground px-2.5 py-1 rounded-full"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mb-5">
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-muted-foreground">{t("progress")}</span>
                  <span className="font-medium text-foreground">
                    {t("progressCount", { done: skill.completed, total: skill.totalExercises })}
                  </span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className={cn("h-full rounded-full transition-all duration-500", skill.color)}
                    style={{ width: `${(skill.completed / skill.totalExercises) * 100}%` }}
                  />
                </div>
              </div>

              <Button className="w-full group/btn" asChild>
                <Link href={`/luyen-tap?skill=${skill.id}#practice-exercises`}>
                  {t("practiceNow")}
                  <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                </Link>
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
