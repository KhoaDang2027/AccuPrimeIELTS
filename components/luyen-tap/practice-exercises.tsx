"use client"

import { useEffect, useState } from "react"
import { useTranslations } from "next-intl"
import {
  Clock,
  Star,
  Play,
  ChevronRight,
  Filter,
  Headphones,
  BookOpen,
  PenTool,
  Mic,
} from "lucide-react"
import { Link } from "@/i18n/navigation"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

type DifficultyKey = "easy" | "medium" | "hard"

type ExerciseSkill = "listening" | "reading" | "writing" | "speaking"

const exerciseTypes: { id: "all" | ExerciseSkill; count: number; icon?: typeof Headphones }[] =
  [
    { id: "all" as const, count: 2370 },
    { id: "listening" as const, count: 850, icon: Headphones },
    { id: "reading" as const, count: 720, icon: BookOpen },
    { id: "writing" as const, count: 320, icon: PenTool },
    { id: "speaking" as const, count: 480, icon: Mic },
  ]

const exercises = [
  {
    id: 1,
    titleKey: "ex1" as const,
    skillKey: "listening" as ExerciseSkill,
    skill: "Listening",
    skillColor: "bg-blue-500",
    type: "Part 2",
    difficultyKey: "medium" as DifficultyKey,
    durationKey: "d1" as const,
    questions: 5,
    rating: 4.8,
    attempts: 3200,
    isNew: true,
    hasAI: true,
  },
  {
    id: 2,
    titleKey: "ex2",
    skillKey: "reading",
    skill: "Reading",
    skillColor: "bg-green-500",
    type: "Passage 1",
    difficultyKey: "easy",
    durationKey: "d2",
    questions: 6,
    rating: 4.6,
    attempts: 4500,
    isNew: true,
    hasAI: false,
  },
  {
    id: 3,
    titleKey: "ex3",
    skillKey: "writing",
    skill: "Writing",
    skillColor: "bg-orange-500",
    type: "Task 2",
    difficultyKey: "hard",
    durationKey: "d3",
    questions: 1,
    rating: 4.9,
    attempts: 2100,
    isNew: false,
    hasAI: true,
  },
  {
    id: 4,
    titleKey: "ex4",
    skillKey: "speaking",
    skill: "Speaking",
    skillColor: "bg-pink-500",
    type: "Cue Card",
    difficultyKey: "medium",
    durationKey: "d4",
    questions: 4,
    rating: 4.7,
    attempts: 1800,
    isNew: false,
    hasAI: true,
  },
  {
    id: 5,
    titleKey: "ex5",
    skillKey: "listening",
    skill: "Listening",
    skillColor: "bg-blue-500",
    type: "Part 1",
    difficultyKey: "easy",
    durationKey: "d5",
    questions: 5,
    rating: 4.5,
    attempts: 5600,
    isNew: false,
    hasAI: true,
  },
  {
    id: 6,
    titleKey: "ex6",
    skillKey: "reading",
    skill: "Reading",
    skillColor: "bg-green-500",
    type: "Passage 2",
    difficultyKey: "hard",
    durationKey: "d6",
    questions: 7,
    rating: 4.4,
    attempts: 3100,
    isNew: false,
    hasAI: false,
  },
]

function getDifficultyStyle(key: DifficultyKey) {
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

type Props = {
  initialSkill?: ExerciseSkill | null
}

export function PracticeExercises({ initialSkill = null }: Props) {
  const t = useTranslations("PracticeExercises")
  const [selectedType, setSelectedType] = useState<(typeof exerciseTypes)[number]["id"]>("all")

  useEffect(() => {
    if (initialSkill && exerciseTypes.some((x) => x.id === initialSkill)) {
      setSelectedType(initialSkill)
    }
  }, [initialSkill])

  useEffect(() => {
    if (!initialSkill) return
    const el = document.getElementById("practice-exercises")
    if (!el) return
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    el.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "start" })
  }, [initialSkill])

  const filteredExercises =
    selectedType === "all"
      ? exercises
      : exercises.filter((ex) => ex.skillKey === selectedType)

  const skillName = (id: (typeof exerciseTypes)[number]["id"]) => {
    if (id === "all") return t("type_all")
    return id.charAt(0).toUpperCase() + id.slice(1)
  }

  const diffLabel = (key: DifficultyKey) => t(`diff_${key}`)

  return (
    <section id="practice-exercises" className="marketing-section scroll-mt-28 py-14 sm:py-16 sm:scroll-mt-32">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-0">
        <div className="flex flex-col gap-4 mb-8 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-bold text-foreground">{t("heading")}</h2>
            <p className="text-muted-foreground mt-1">{t("subheading")}</p>
          </div>
          <Button variant="outline">
            <Filter className="w-4 h-4 mr-2" />
            {t("filter")}
          </Button>
        </div>

        <nav className="flex flex-wrap gap-2 mb-8" aria-label={t("filterNavLabel")}>
          {exerciseTypes.map((type) => (
            <button
              key={type.id}
              type="button"
              onClick={() => setSelectedType(type.id)}
              className={cn(
                "inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors",
                selectedType === type.id
                  ? "marketing-cta text-white"
                  : "border border-white/12 bg-white/6 text-[#d6c9f5] hover:text-white",
              )}
            >
              {type.icon && <type.icon className="w-4 h-4" />}
              {skillName(type.id)}
              <span
                className={cn(
                  "text-xs px-1.5 py-0.5 rounded-full",
                  selectedType === type.id
                    ? "bg-primary-foreground/20 text-primary-foreground"
                    : "bg-muted",
                )}
              >
                {type.count}
              </span>
            </button>
          ))}
        </nav>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredExercises.map((exercise) => {
            const dKey = exercise.difficultyKey as DifficultyKey
            return (
              <div
                key={exercise.id}
                className="group rounded-xl border border-white/70 bg-card/85 p-5 shadow-sm shadow-primary/10 backdrop-blur-sm transition-shadow hover:shadow-md dark:border-white/10"
              >
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-2">
                    <span className={`${exercise.skillColor} text-white text-xs px-2 py-0.5 rounded-full`}>
                      {exercise.skill}
                    </span>
                    <span className="text-xs text-muted-foreground">{exercise.type}</span>
                  </div>
                  {exercise.isNew && (
                    <Badge variant="secondary" className="bg-accent text-accent-foreground text-xs">
                      {t("new")}
                    </Badge>
                  )}
                </div>

                <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors mb-3 line-clamp-2">
                  {t(exercise.titleKey)}
                </h3>

                <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground mb-4">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {t(exercise.durationKey)}
                  </span>
                  <span>{t("questions", { n: exercise.questions })}</span>
                  <span className={cn("text-xs px-2 py-0.5 rounded-full", getDifficultyStyle(dKey))}>
                    {diffLabel(dKey)}
                  </span>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-border">
                  <div className="flex items-center gap-3 text-sm">
                    <span className="inline-flex items-center gap-1 text-amber-500">
                      <Star className="w-4 h-4 fill-current" />
                      {exercise.rating}
                    </span>
                    <span className="text-muted-foreground">{t("attempts", { n: exercise.attempts })}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {exercise.hasAI && (
                      <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">AI</span>
                    )}
                    <Button size="sm" variant="outline" className="h-9 gap-1.5 px-3" asChild>
                      <Link href="/thi-thu">
                        <Play className="h-3.5 w-3.5" />
                        {t("doExercise")}
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {filteredExercises.length === 0 ? (
          <p className="mt-10 text-center text-sm text-muted-foreground">{t("filteredEmpty")}</p>
        ) : null}

        <div className="mt-10 text-center">
          <Button variant="outline" size="lg" asChild>
            <Link href="/thi-thu">
              {t("seeMockTests")}
              <ChevronRight className="ml-1 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
