"use client"

import { useState } from "react"
import { useTranslations } from "next-intl"
import {
  Headphones,
  BookOpen,
  PenTool,
  Mic,
  GraduationCap,
  CalendarDays,
  BookMarked,
  Lightbulb,
} from "lucide-react"
import { cn } from "@/lib/utils"

const categories = [
  { id: "all" as const, icon: BookMarked, count: 15200, color: "bg-primary/10 text-primary" },
  { id: "listening" as const, icon: Headphones, count: 3200, color: "bg-blue-50 text-blue-600" },
  { id: "reading" as const, icon: BookOpen, count: 4100, color: "bg-green-50 text-green-600" },
  { id: "writing" as const, icon: PenTool, count: 3800, color: "bg-orange-50 text-orange-600" },
  { id: "speaking" as const, icon: Mic, count: 2500, color: "bg-pink-50 text-pink-600" },
  { id: "vocabulary" as const, icon: Lightbulb, count: 1800, color: "bg-amber-50 text-amber-600" },
  { id: "grammar" as const, icon: GraduationCap, count: 1200, color: "bg-indigo-50 text-indigo-600" },
  { id: "tips" as const, icon: CalendarDays, count: 980, color: "bg-teal-50 text-teal-600" },
]

export function QACategories() {
  const t = useTranslations("QACategories")
  const [selectedCategory, setSelectedCategory] = useState<(typeof categories)[number]["id"]>("all")

  const label = (id: (typeof categories)[number]["id"]) => {
    if (id === "all") return t("all")
    return t(id)
  }

  return (
    <section className="marketing-section border-b border-[#dba9ff24] py-10 sm:py-12">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-0">
        <h2 className="text-lg font-semibold text-foreground mb-4">{t("heading")}</h2>
        <div className="flex flex-wrap gap-3">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={cn(
                "inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all",
                selectedCategory === category.id
                  ? "marketing-cta text-white shadow-md"
                  : `border border-white/12 bg-white/6 text-[#d6c9f5] hover:border-[#dba9ff3a] hover:text-white`
              )}
            >
              <category.icon className="w-4 h-4" />
              {label(category.id)}
              <span
                className={cn(
                  "text-xs px-2 py-0.5 rounded-full",
                  selectedCategory === category.id ? "bg-primary-foreground/20" : "bg-background/80"
                )}
              >
                {category.count.toLocaleString()}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
