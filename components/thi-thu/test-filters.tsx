"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Search, Filter } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const categoryIds = ["all", "cambridge", "actual", "forecast"] as const;
const difficultyIds = ["all", "easy", "medium", "hard"] as const;

export function TestFilters() {
  const t = useTranslations("MockTestFilters");
  const [selectedCategory, setSelectedCategory] = useState<(typeof categoryIds)[number]>("all");
  const [selectedDifficulty, setSelectedDifficulty] = useState<(typeof difficultyIds)[number]>("all");

  return (
    <section className="marketing-section relative overflow-hidden py-18 sm:py-24">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_10%_12%,rgba(99,102,241,0.14),transparent_40%),radial-gradient(circle_at_88%_72%,rgba(6,182,212,0.12),transparent_36%)]" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <h2 className="text-3xl font-bold text-balance text-foreground sm:text-4xl lg:text-5xl">
            {t("sectionTitle")}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-base text-muted-foreground sm:text-lg">
            {t("sectionSubtitle")}
          </p>
        </div>

        <div className="mx-auto max-w-4xl">
          <div className="mb-7 flex flex-col gap-4 rounded-2xl border border-white/70 bg-linear-to-br from-primary/12 to-accent/10 p-4 shadow-md shadow-primary/15 backdrop-blur-sm dark:border-white/10 md:flex-row">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder={t("searchPlaceholder")}
                className="h-11 border-white/14 bg-white/6 pl-10 text-[#f3eaff] placeholder:text-[#b9a6ea]/65"
              />
            </div>
            <Button
              variant="outline"
              className="border-white/25 bg-white/8 text-[#ece6ff] hover:bg-white/12 md:w-auto md:shrink-0"
            >
              <Filter className="mr-2 h-4 w-4" />
              {t("advancedFilters")}
            </Button>
          </div>

          <div className="mb-5 flex flex-wrap gap-2">
            {categoryIds.map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => setSelectedCategory(id)}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                  selectedCategory === id
                    ? "marketing-cta text-white"
                    : "border border-white/12 bg-white/6 text-[#d6c9f5] hover:text-white",
                )}
              >
                {id === "all" && t("cat_all")}
                {id === "cambridge" && t("cat_cambridge")}
                {id === "actual" && t("cat_actual")}
                {id === "forecast" && t("cat_forecast")}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-2 py-2 text-sm text-muted-foreground">{t("difficultyLabel")}</span>
            {difficultyIds.map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => setSelectedDifficulty(id)}
                className={cn(
                  "rounded-lg px-3 py-1.5 text-sm transition-colors",
                  selectedDifficulty === id
                    ? "border border-[#dba9ff40] bg-white/10 font-medium text-white"
                    : "text-[#c1c6da] hover:text-white",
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
      </div>
    </section>
  );
}
