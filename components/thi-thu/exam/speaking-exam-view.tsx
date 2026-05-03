"use client"

import { useEffect, useState } from "react"
import { useTranslations } from "next-intl"
import { ArrowLeft, Clock, Mic, SkipForward } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"
import { ExamProgressRail, type ExamPhase } from "./exam-progress-rail"

const SPEAKING_SECONDS = 15 * 60

type Props = {
  testTitle: string
  stepLabels: Record<ExamPhase, string>
  onComplete: () => void
  onBack: () => void
}

function formatTime(totalSec: number) {
  const m = Math.floor(totalSec / 60)
  const s = totalSec % 60
  return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`
}

export function SpeakingExamView({ testTitle, stepLabels, onComplete, onBack }: Props) {
  const t = useTranslations("ExamSpeaking")
  const [remaining, setRemaining] = useState(SPEAKING_SECONDS)
  const [notes, setNotes] = useState("")

  useEffect(() => {
    if (remaining <= 0) return
    const id = window.setInterval(() => {
      setRemaining((r) => (r <= 1 ? 0 : r - 1))
    }, 1000)
    return () => window.clearInterval(id)
  }, [remaining])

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

      <ExamProgressRail current="speaking" labels={stepLabels} />

      <div className="mx-auto w-full max-w-3xl flex-1 space-y-6 px-4 py-8 pb-32">
        <div className="flex items-center gap-3 rounded-2xl border border-primary/20 bg-white/85 p-4 shadow-sm shadow-primary/10 backdrop-blur-sm dark:bg-primary/10">
          <Mic className="h-10 w-10 shrink-0 text-primary" />
          <div>
            <p className="font-semibold text-zinc-900 dark:text-zinc-50">{t("demoBanner")}</p>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">{t("demoBody")}</p>
          </div>
        </div>

        <section className="rounded-2xl border border-white/70 bg-white/90 p-6 shadow-sm shadow-primary/10 backdrop-blur-sm dark:border-white/10 dark:bg-zinc-900/85">
          <h2 className="text-base font-bold text-primary">{t("part1Title")}</h2>
          <ul className="mt-4 list-inside list-decimal space-y-3 text-sm leading-relaxed text-zinc-800 dark:text-zinc-200">
            <li>{t("part1q1")}</li>
            <li>{t("part1q2")}</li>
            <li>{t("part1q3")}</li>
          </ul>
        </section>

        <section className="rounded-2xl border border-white/70 bg-white/90 p-6 shadow-sm shadow-primary/10 backdrop-blur-sm dark:border-white/10 dark:bg-zinc-900/85">
          <h2 className="text-base font-bold text-primary">{t("part2Title")}</h2>
          <p className="mt-3 text-sm font-medium text-zinc-900 dark:text-zinc-50">{t("part2Topic")}</p>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{t("part2Explain")}</p>
          <ul className="mt-3 list-inside list-disc space-y-1 text-sm text-zinc-700 dark:text-zinc-300">
            <li>{t("part2b1")}</li>
            <li>{t("part2b2")}</li>
            <li>{t("part2b3")}</li>
          </ul>
        </section>

        <section className="rounded-2xl border border-white/70 bg-white/90 p-6 shadow-sm shadow-primary/10 backdrop-blur-sm dark:border-white/10 dark:bg-zinc-900/85">
          <h2 className="text-base font-bold text-primary">{t("part3Title")}</h2>
          <ul className="mt-4 list-inside list-decimal space-y-3 text-sm leading-relaxed text-zinc-800 dark:text-zinc-200">
            <li>{t("part3q1")}</li>
            <li>{t("part3q2")}</li>
          </ul>
        </section>

        <section className="rounded-xl border border-dashed border-zinc-300 bg-zinc-50/80 p-4 dark:border-zinc-600 dark:bg-zinc-800/30">
          <p className="mb-2 text-sm font-medium text-zinc-800 dark:text-zinc-200">{t("notesLabel")}</p>
          <Textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder={t("notesPlaceholder")}
            className="min-h-[100px] resize-y bg-white dark:bg-zinc-900"
          />
        </section>
      </div>

      <footer className="sticky bottom-0 z-30 flex justify-end border-t border-white/40 bg-white/80 px-4 py-4 backdrop-blur-xl dark:border-white/10 dark:bg-zinc-900/70">
        <div className="mx-auto flex w-full max-w-3xl justify-end">
          <Button type="button" className="gap-1.5 hover:scale-[1.01]" onClick={onComplete}>
            <SkipForward className="h-4 w-4" />
            {t("finishTest")}
          </Button>
        </div>
      </footer>
    </div>
  )
}
