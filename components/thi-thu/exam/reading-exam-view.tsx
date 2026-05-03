"use client"

import { useCallback, useEffect, useMemo, useState } from "react"
import { useTranslations } from "next-intl"
import { ArrowLeft, Highlighter, StickyNote, Clock, Send } from "lucide-react"
import { Link } from "@/i18n/navigation"
import { Button } from "@/components/ui/button"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import type { ExamSectionData } from "./exam-data"
import { ExamProgressRail, type ExamPhase } from "./exam-progress-rail"

const SECTION_SECONDS = 20 * 60

type Props = {
  testTitle: string
  data: ExamSectionData
  /** `standalone`: nộp bài → màn hình kết quả. `fullTest`: nộp → chuyển phần Writing. */
  mode?: "standalone" | "fullTest"
  stepLabels?: Record<ExamPhase, string>
  onCompleteSection?: () => void
  onBack?: () => void
  onAnswersChange?: (answers: Record<number, string>) => void
}

function formatTime(totalSec: number) {
  const m = Math.floor(totalSec / 60)
  const s = totalSec % 60
  return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`
}

export function ReadingExamView({
  testTitle,
  data,
  mode = "standalone",
  stepLabels,
  onCompleteSection,
  onBack,
  onAnswersChange,
}: Props) {
  const t = useTranslations("ExamReading")
  const isFull = mode === "fullTest"
  const [remaining, setRemaining] = useState(SECTION_SECONDS)
  const [answers, setAnswers] = useState<Record<number, string>>({})
  const [activeQ, setActiveQ] = useState(data.questions[0]?.id ?? 0)
  const [highlightOn, setHighlightOn] = useState(false)
  const [noteOn, setNoteOn] = useState(false)
  const [notes, setNotes] = useState("")
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    if (submitted || remaining <= 0) return
    const id = window.setInterval(() => {
      setRemaining((r) => (r <= 1 ? 0 : r - 1))
    }, 1000)
    return () => window.clearInterval(id)
  }, [remaining, submitted])

  useEffect(() => {
    onAnswersChange?.(answers)
  }, [answers, onAnswersChange])

  const handleConfirmSubmit = useCallback(() => {
    setConfirmOpen(false)
    if (isFull && onCompleteSection) {
      onCompleteSection()
      return
    }
    setSubmitted(true)
  }, [isFull, onCompleteSection])

  const handleRetake = useCallback(() => {
    setSubmitted(false)
    setRemaining(SECTION_SECONDS)
    setAnswers({})
    setActiveQ(1)
    setNotes("")
  }, [])

  const answeredCount = useMemo(
    () => data.questions.filter((q) => answers[q.id]).length,
    [answers, data.questions],
  )

  const scrollToQuestion = useCallback((id: number) => {
    setActiveQ(id)
    document.getElementById(`q-${id}`)?.scrollIntoView({ behavior: "smooth", block: "start" })
  }, [])

  if (submitted && !isFull) {
    return (
      <div className="relative flex min-h-screen flex-col items-center justify-center bg-zinc-100 p-6 dark:bg-zinc-950">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_10%_5%,rgba(99,102,241,0.14),transparent_38%),radial-gradient(circle_at_85%_70%,rgba(6,182,212,0.14),transparent_34%)]" />
        <div className="w-full max-w-md rounded-2xl border border-white/70 bg-white/90 p-8 text-center shadow-xl shadow-primary/15 backdrop-blur-sm dark:border-white/10 dark:bg-zinc-900/85">
          <h1 className="text-xl font-bold text-zinc-900 dark:text-zinc-50">{t("submittedTitle")}</h1>
          <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">
            {t("submittedBody", {
              answered: answeredCount,
              total: data.questions.length,
            })}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Button variant="outline" type="button" onClick={handleRetake}>
              {t("takeAgain")}
            </Button>
            <Button type="button" asChild>
              <Link href="/thi-thu">{t("backToList")}</Link>
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="relative flex min-h-screen flex-col bg-zinc-100 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_10%_5%,rgba(99,102,241,0.1),transparent_38%),radial-gradient(circle_at_85%_70%,rgba(6,182,212,0.1),transparent_34%)]" />
      {/* Thanh trên — giống giao diện thi máy */}
      <header className="sticky top-0 z-40 flex flex-wrap items-center justify-between gap-3 border-b border-white/40 bg-white/70 px-4 py-3 backdrop-blur-xl dark:border-white/10 dark:bg-zinc-900/60">
        <div className="flex min-w-0 flex-1 items-center gap-3">
          {isFull && onBack ? (
            <Button variant="ghost" size="sm" type="button" className="shrink-0 gap-1.5 px-2" onClick={onBack}>
              <ArrowLeft className="h-4 w-4" />
              <span className="hidden sm:inline">{t("backSection")}</span>
            </Button>
          ) : (
            <Button variant="ghost" size="sm" className="shrink-0 gap-1.5 px-2" asChild>
              <Link href="/thi-thu">
                <ArrowLeft className="h-4 w-4" />
                <span className="hidden sm:inline">{t("back")}</span>
              </Link>
            </Button>
          )}
          <div className="min-w-0">
            <p className="truncate text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
              {t("skillReading")} · Academic
            </p>
            <p className="truncate font-semibold text-zinc-900 dark:text-zinc-50">{testTitle}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-2">
          <div
            className={cn(
              "flex items-center gap-2 rounded-lg border px-3 py-1.5 font-mono text-sm tabular-nums",
              remaining < 120
                ? "border-red-200 bg-red-50 text-red-800 dark:border-red-900 dark:bg-red-950/50 dark:text-red-200"
                : "border-zinc-200 bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800/80",
            )}
          >
            <Clock className="h-4 w-4 shrink-0 opacity-70" />
            <span>{formatTime(remaining)}</span>
          </div>

          <Button
            type="button"
            variant={highlightOn ? "default" : "outline"}
            size="sm"
            className="gap-1.5"
            onClick={() => setHighlightOn((v) => !v)}
          >
            <Highlighter className="h-4 w-4" />
            <span className="hidden sm:inline">{t("highlight")}</span>
          </Button>
          <Button
            type="button"
            variant={noteOn ? "default" : "outline"}
            size="sm"
            className="gap-1.5"
            onClick={() => setNoteOn((v) => !v)}
          >
            <StickyNote className="h-4 w-4" />
            <span className="hidden sm:inline">{t("note")}</span>
          </Button>

          <Button
            type="button"
            size="sm"
            className="gap-1.5"
            onClick={() => setConfirmOpen(true)}
          >
            <Send className="h-4 w-4" />
            {isFull ? t("submitButtonFull") : t("submit")}
          </Button>

          <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
            <DialogContent className="z-200 sm:max-w-md" showCloseButton>
              <DialogHeader>
                <DialogTitle>{isFull ? t("submitTitleFull") : t("submitTitle")}</DialogTitle>
                <DialogDescription>
                  {isFull
                    ? t("submitDescFull", {
                        answered: answeredCount,
                        total: data.questions.length,
                      })
                    : t("submitDesc", {
                        answered: answeredCount,
                        total: data.questions.length,
                      })}
                </DialogDescription>
              </DialogHeader>
              <DialogFooter className="gap-2 sm:gap-0">
                <Button type="button" variant="outline" onClick={() => setConfirmOpen(false)}>
                  {t("cancel")}
                </Button>
                <Button type="button" onClick={handleConfirmSubmit}>
                  {isFull ? t("confirmSubmitFull") : t("confirmSubmit")}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </header>

      {isFull && stepLabels ? <ExamProgressRail current="reading" labels={stepLabels} /> : null}

      {/* Hai cột: passage | câu hỏi */}
      <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
        <section
          className={cn(
            "min-h-[40vh] flex-1 overflow-y-auto border-b border-white/50 bg-white/85 lg:min-h-0 lg:max-w-[50%] lg:border-b-0 lg:border-r backdrop-blur-sm dark:border-white/10 dark:bg-zinc-900/70",
            highlightOn && "ring-2 ring-inset ring-primary/40",
          )}
        >
          <div className="mx-auto max-w-2xl px-5 py-6 lg:px-8 lg:py-8">
            <h2 className="text-lg font-bold text-zinc-900 dark:text-zinc-50">{t("passageHeading")}</h2>
            <h3 className="mt-2 text-base font-semibold text-primary">{data.passageTitle || testTitle}</h3>
            <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-zinc-800 dark:text-zinc-200">
              {data.passageParagraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            {highlightOn && (
              <p className="mt-4 rounded-md bg-amber-50 px-3 py-2 text-xs text-amber-900 dark:bg-amber-950/50 dark:text-amber-100">
                {t("highlightHint")}
              </p>
            )}
          </div>
        </section>

        <section className="flex min-h-0 flex-1 flex-col overflow-hidden bg-zinc-50/70 backdrop-blur-sm dark:bg-zinc-950/70">
          <div className="border-b border-white/50 bg-white/80 px-5 py-3 backdrop-blur-sm dark:border-white/10 dark:bg-zinc-900/70">
            <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
              {t("questionBlock", { from: 1, to: data.questions.length })}
            </p>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">{t("chooseOne")}</p>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto px-5 py-6 lg:px-8">
            <div className="mx-auto max-w-xl space-y-10">
              {data.questions.map((q, index) => (
                <div
                  key={q.id}
                  id={`q-${q.id}`}
                  className={cn(
                    "scroll-mt-24 rounded-2xl border border-white/70 bg-white/90 p-5 shadow-sm shadow-primary/10 backdrop-blur-sm dark:border-white/10 dark:bg-zinc-900/85",
                    activeQ === q.id && "ring-2 ring-primary/30",
                  )}
                >
                  <p className="mb-4 font-medium text-zinc-900 dark:text-zinc-50">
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
                          "flex items-start gap-3 rounded-lg border border-transparent px-2 py-2 transition-all duration-200 hover:bg-zinc-50 dark:hover:bg-zinc-800/50",
                          answers[q.id] === opt.key && "bg-primary/5 ring-1 ring-primary/25",
                        )}
                      >
                        <RadioGroupItem value={opt.key} id={`q${q.id}-${opt.key}`} className="mt-0.5" />
                        <Label
                          htmlFor={`q${q.id}-${opt.key}`}
                          className="cursor-pointer text-[15px] leading-snug font-normal text-zinc-800 dark:text-zinc-200"
                        >
                          <span className="font-semibold text-primary">{opt.key}.</span> {opt.text}
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                </div>
              ))}
            </div>

            {noteOn && (
              <div className="mx-auto mt-8 max-w-xl rounded-2xl border border-dashed border-zinc-300 bg-white/90 p-4 backdrop-blur-sm dark:border-zinc-600 dark:bg-zinc-900/80">
                <Label htmlFor="exam-notes" className="text-sm font-medium">
                  {t("notesLabel")}
                </Label>
                <Textarea
                  id="exam-notes"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={t("notesPlaceholder")}
                  className="mt-2 min-h-[100px] resize-y"
                />
              </div>
            )}
          </div>
        </section>
      </div>

      {/* Thanh số câu — bám đáy */}
      <footer className="sticky bottom-0 z-30 border-t border-white/40 bg-white/80 px-4 py-3 backdrop-blur-xl shadow-[0_-4px_12px_rgba(0,0,0,0.06)] dark:border-white/10 dark:bg-zinc-900/70">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-3">
          <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">{t("navigator")}</span>
          <div className="flex flex-wrap gap-1.5">
            {data.questions.map((q, index) => {
              const done = Boolean(answers[q.id])
              const active = activeQ === q.id
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => scrollToQuestion(q.id)}
                  className={cn(
                    "flex h-9 min-w-9 items-center justify-center rounded-md border text-sm font-medium transition-all duration-200 hover:-translate-y-0.5",
                    active && "marketing-cta border-transparent text-white",
                    !active && done && "border-emerald-500/50 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200",
                    !active && !done && "border-zinc-200 bg-zinc-50 text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300",
                  )}
                >
                  {index + 1}
                </button>
              )
            })}
          </div>
          <span className="ml-auto text-xs text-zinc-500 dark:text-zinc-400">
            {t("progress", { answered: answeredCount, total: data.questions.length })}
          </span>
        </div>
      </footer>
    </div>
  )
}
