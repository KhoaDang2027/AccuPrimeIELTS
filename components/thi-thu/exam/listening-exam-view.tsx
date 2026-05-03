"use client"

import { useCallback, useEffect, useMemo, useState } from "react"
import { useTranslations } from "next-intl"
import { ArrowLeft, Clock, Headphones, SkipForward } from "lucide-react"
import { Button } from "@/components/ui/button"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"
import { ExamProgressRail, type ExamPhase } from "./exam-progress-rail"
import type { ExamSectionData } from "./exam-data"

const LISTENING_SECONDS = 10 * 60

type Props = {
  testTitle: string
  data: ExamSectionData
  stepLabels: Record<ExamPhase, string>
  onContinue: () => void
  onExit: () => void
  onAnswersChange?: (answers: Record<number, string>) => void
}

function formatTime(totalSec: number) {
  const m = Math.floor(totalSec / 60)
  const s = totalSec % 60
  return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`
}

export function ListeningExamView({ testTitle, data, stepLabels, onContinue, onExit, onAnswersChange }: Props) {
  const t = useTranslations("ExamListening")
  const [remaining, setRemaining] = useState(LISTENING_SECONDS)
  const [answers, setAnswers] = useState<Record<number, string>>({})
  const [activeQ, setActiveQ] = useState(data.questions[0]?.id ?? 0)

  useEffect(() => {
    if (remaining <= 0) return
    const id = window.setInterval(() => {
      setRemaining((r) => (r <= 1 ? 0 : r - 1))
    }, 1000)
    return () => window.clearInterval(id)
  }, [remaining])

  useEffect(() => {
    onAnswersChange?.(answers)
  }, [answers, onAnswersChange])

  const answeredCount = useMemo(
    () => data.questions.filter((q) => answers[q.id]).length,
    [answers, data.questions],
  )

  const scrollToQuestion = useCallback((id: number) => {
    setActiveQ(id)
    document.getElementById(`lq-${id}`)?.scrollIntoView({ behavior: "smooth", block: "start" })
  }, [])

  return (
    <div className="relative flex min-h-screen flex-col bg-zinc-100 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_10%_5%,rgba(99,102,241,0.1),transparent_38%),radial-gradient(circle_at_85%_70%,rgba(6,182,212,0.1),transparent_34%)]" />
      <header className="sticky top-0 z-40 border-b border-white/40 bg-white/70 px-4 py-3 backdrop-blur-xl dark:border-white/10 dark:bg-zinc-900/60">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <Button variant="ghost" size="sm" type="button" className="gap-1.5 px-2" onClick={onExit}>
              <ArrowLeft className="h-4 w-4" />
              <span className="hidden sm:inline">{t("back")}</span>
            </Button>
            <div className="min-w-0">
              <p className="truncate text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                {t("skillLabel")}
              </p>
              <p className="truncate font-semibold">{testTitle}</p>
            </div>
          </div>
          <div
            className={cn(
              "flex items-center gap-2 rounded-lg border px-3 py-1.5 font-mono text-sm tabular-nums",
              remaining < 120
                ? "border-red-200 bg-red-50 text-red-800 dark:border-red-900 dark:bg-red-950/50 dark:text-red-200"
                : "border-zinc-200 bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800/80",
            )}
          >
            <Clock className="h-4 w-4 opacity-70" />
            {formatTime(remaining)}
          </div>
        </div>
      </header>

      <ExamProgressRail current="listening" labels={stepLabels} />

      <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col gap-6 px-4 py-6">
        <div className="rounded-2xl border border-white/70 bg-white/90 p-6 shadow-sm shadow-primary/10 backdrop-blur-sm dark:border-white/10 dark:bg-zinc-900/85">
          <p className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
            {data.instructions || t("audioHint")}
          </p>
          <div className="mt-6 flex flex-col items-center justify-center rounded-lg border border-dashed border-zinc-300 bg-zinc-50 py-10 dark:border-zinc-600 dark:bg-zinc-800/50">
            <Headphones className="mb-3 h-12 w-12 text-primary opacity-80" />
            <p className="text-center text-sm font-medium text-zinc-700 dark:text-zinc-300">{t("audioPlaceholder")}</p>
            <p className="mt-1 max-w-md text-center text-xs text-zinc-500">{t("audioHint")}</p>
          </div>
        </div>

        <div className="space-y-8 pb-28">
          {data.questions.map((q, index) => (
            <div
              key={q.id}
              id={`lq-${q.id}`}
              className={cn(
                "scroll-mt-28 rounded-2xl border border-white/70 bg-white/90 p-5 shadow-sm shadow-primary/10 backdrop-blur-sm dark:border-white/10 dark:bg-zinc-900/85",
                activeQ === q.id && "ring-2 ring-primary/30",
              )}
            >
              <p className="mb-4 font-medium">
                {index + 1}. {q.prompt}
              </p>
              <RadioGroup
                value={answers[q.id] ?? ""}
                onValueChange={(v) => setAnswers((prev) => ({ ...prev, [q.id]: v }))}
                className="gap-3"
              >
                {q.options.map((opt) => (
                  <div
                    key={opt.key}
                    className={cn(
                      "flex items-start gap-3 rounded-lg px-2 py-2 transition-all duration-200 hover:bg-zinc-50 dark:hover:bg-zinc-800/50",
                      answers[q.id] === opt.key && "bg-primary/5 ring-1 ring-primary/25",
                    )}
                  >
                    <RadioGroupItem value={opt.key} id={`lq${q.id}-${opt.key}`} className="mt-0.5" />
                    <Label htmlFor={`lq${q.id}-${opt.key}`} className="cursor-pointer text-[15px] leading-snug font-normal">
                      <span className="font-semibold text-primary">{opt.key}.</span> {opt.text}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </div>
          ))}
        </div>
      </div>

      <footer className="sticky bottom-0 z-30 border-t border-white/40 bg-white/80 px-4 py-3 backdrop-blur-xl shadow-[0_-4px_12px_rgba(0,0,0,0.06)] dark:border-white/10 dark:bg-zinc-900/70">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center gap-3">
          <span className="text-xs font-medium text-zinc-500">{t("navigator")}</span>
          <div className="flex flex-wrap gap-1.5">
            {data.questions.map((q, index) => (
              <button
                key={q.id}
                type="button"
                onClick={() => scrollToQuestion(q.id)}
                className={cn(
                  "flex h-9 min-w-9 items-center justify-center rounded-md border text-sm font-medium transition-all duration-200 hover:-translate-y-0.5",
                  activeQ === q.id && "marketing-cta border-transparent text-white",
                  activeQ !== q.id && answers[q.id] && "border-emerald-500/50 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200",
                  activeQ !== q.id && !answers[q.id] && "border-zinc-200 bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800",
                )}
              >
                {index + 1}
              </button>
            ))}
          </div>
          <span className="ml-auto text-xs text-zinc-500">
            {t("progress", { answered: answeredCount, total: data.questions.length })}
          </span>
          <Button type="button" className="ml-auto gap-1.5 sm:ml-0 hover:scale-[1.01]" onClick={onContinue}>
            <SkipForward className="h-4 w-4" />
            {t("nextReading")}
          </Button>
        </div>
      </footer>
    </div>
  )
}
