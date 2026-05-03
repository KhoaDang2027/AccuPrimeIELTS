"use client"

import { useCallback, useEffect, useMemo, useState } from "react"
import { useTranslations } from "next-intl"
import { ArrowLeft, Clock, SkipForward } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"
import { ExamProgressRail, type ExamPhase } from "./exam-progress-rail"

const WRITING_SECONDS = 40 * 60

type Props = {
  testTitle: string
  stepLabels: Record<ExamPhase, string>
  onContinue: () => void
  onBack: () => void
}

function formatTime(totalSec: number) {
  const m = Math.floor(totalSec / 60)
  const s = totalSec % 60
  return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`
}

function countWords(s: string) {
  return s.trim().split(/\s+/).filter(Boolean).length
}

export function WritingExamView({ testTitle, stepLabels, onContinue, onBack }: Props) {
  const t = useTranslations("ExamWriting")
  const [remaining, setRemaining] = useState(WRITING_SECONDS)
  const [task1, setTask1] = useState("")
  const [task2, setTask2] = useState("")

  useEffect(() => {
    if (remaining <= 0) return
    const id = window.setInterval(() => {
      setRemaining((r) => (r <= 1 ? 0 : r - 1))
    }, 1000)
    return () => window.clearInterval(id)
  }, [remaining])

  const w1 = useMemo(() => countWords(task1), [task1])
  const w2 = useMemo(() => countWords(task2), [task2])

  const handleNext = useCallback(() => {
    onContinue()
  }, [onContinue])

  return (
    <div className="relative flex min-h-screen flex-col bg-zinc-100 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_10%_5%,rgba(99,102,241,0.1),transparent_38%),radial-gradient(circle_at_85%_70%,rgba(6,182,212,0.1),transparent_34%)]" />
      <header className="sticky top-0 z-40 border-b border-white/40 bg-white/70 px-4 py-3 backdrop-blur-xl dark:border-white/10 dark:bg-zinc-900/60">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <Button variant="ghost" size="sm" type="button" className="gap-1.5 px-2" onClick={onBack}>
              <ArrowLeft className="h-4 w-4" />
              <span className="hidden sm:inline">{t("back")}</span>
            </Button>
            <div className="min-w-0">
              <p className="truncate text-xs font-medium uppercase tracking-wide text-zinc-500">{t("skillLabel")}</p>
              <p className="truncate font-semibold">{testTitle}</p>
            </div>
          </div>
          <div
            className={cn(
              "flex items-center gap-2 rounded-lg border px-3 py-1.5 font-mono text-sm tabular-nums",
              remaining < 300
                ? "border-red-200 bg-red-50 text-red-800 dark:border-red-900 dark:bg-red-950/50 dark:text-red-200"
                : "border-zinc-200 bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800/80",
            )}
          >
            <Clock className="h-4 w-4 opacity-70" />
            {formatTime(remaining)}
          </div>
        </div>
      </header>

      <ExamProgressRail current="writing" labels={stepLabels} />

      <div className="mx-auto w-full max-w-3xl flex-1 space-y-8 px-4 py-8 pb-32">
        <section className="rounded-2xl border border-white/70 bg-white/90 p-6 shadow-sm shadow-primary/10 backdrop-blur-sm dark:border-white/10 dark:bg-zinc-900/85">
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-lg font-bold text-primary">{t("task1Title")}</h2>
            <span className="text-xs text-zinc-500">{t("task1Hint")}</span>
          </div>
          <p className="mb-4 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">{t("task1Prompt")}</p>
          <Label htmlFor="w-task1" className="sr-only">
            Task 1
          </Label>
          <Textarea
            id="w-task1"
            value={task1}
            onChange={(e) => setTask1(e.target.value)}
            className="min-h-[180px] resize-y font-[inherit] text-[15px] leading-relaxed"
            placeholder={t("task1Placeholder")}
          />
          <p className="mt-2 text-right text-xs text-zinc-500">
            {t("wordCount", { n: w1 })}
          </p>
        </section>

        <section className="rounded-2xl border border-white/70 bg-white/90 p-6 shadow-sm shadow-primary/10 backdrop-blur-sm dark:border-white/10 dark:bg-zinc-900/85">
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-lg font-bold text-primary">{t("task2Title")}</h2>
            <span className="text-xs text-zinc-500">{t("task2Hint")}</span>
          </div>
          <p className="mb-4 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">{t("task2Prompt")}</p>
          <Label htmlFor="w-task2" className="sr-only">
            Task 2
          </Label>
          <Textarea
            id="w-task2"
            value={task2}
            onChange={(e) => setTask2(e.target.value)}
            className="min-h-[220px] resize-y font-[inherit] text-[15px] leading-relaxed"
            placeholder={t("task2Placeholder")}
          />
          <p className="mt-2 text-right text-xs text-zinc-500">
            {t("wordCount", { n: w2 })}
          </p>
        </section>
      </div>

      <footer className="sticky bottom-0 z-30 flex justify-end border-t border-white/40 bg-white/80 px-4 py-4 backdrop-blur-xl shadow-[0_-4px_12px_rgba(0,0,0,0.06)] dark:border-white/10 dark:bg-zinc-900/70">
        <div className="mx-auto flex w-full max-w-3xl justify-end">
          <Button type="button" className="gap-1.5 hover:scale-[1.01]" onClick={handleNext}>
            <SkipForward className="h-4 w-4" />
            {t("nextSpeaking")}
          </Button>
        </div>
      </footer>
    </div>
  )
}
