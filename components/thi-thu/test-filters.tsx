"use client"

import { useState } from "react"
import { useTranslations } from "next-intl"
import { Search, Filter } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const categoryIds = ["all", "cambridge", "actual", "forecast"] as const
const difficultyIds = ["all", "easy", "medium", "hard"] as const

export function TestFilters() {
  const t = useTranslations("MockTestFilters")
  const [selectedCategory, setSelectedCategory] = useState<(typeof categoryIds)[number]>("all")
  const [selectedDifficulty, setSelectedDifficulty] = useState<(typeof difficultyIds)[number]>("all")

  return (
    <section className="py-8 border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input placeholder={t("searchPlaceholder")} className="pl-10" />
          </div>
          <Button variant="outline" className="md:w-auto">
            <Filter className="w-4 h-4 mr-2" />
            {t("advancedFilters")}
          </Button>
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          {categoryIds.map((id) => (
            <button
              key={id}
              onClick={() => setSelectedCategory(id)}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium transition-colors",
                selectedCategory === id
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:text-foreground"
              )}
            >
              {id === "all" && t("cat_all")}
              {id === "cambridge" && t("cat_cambridge")}
              {id === "actual" && t("cat_actual")}
              {id === "forecast" && t("cat_forecast")}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-2">
          <span className="text-sm text-muted-foreground py-2 mr-2">{t("difficultyLabel")}</span>
          {difficultyIds.map((id) => (
            <button
              key={id}
              onClick={() => setSelectedDifficulty(id)}
              className={cn(
                "px-3 py-1.5 rounded-lg text-sm transition-colors",
                selectedDifficulty === id
                  ? "bg-secondary text-foreground font-medium"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {id === "all" && t("diff_all")}
              {id === "easy" && t("diff_easy")}
              {id === "medium" && t("diff_medium")}
              {id === "hard" && t("diff_hard")}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
