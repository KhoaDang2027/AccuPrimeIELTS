"use client"

import { cn } from "@/lib/utils"
import { Headphones, BookOpen, PenLine, Mic } from "lucide-react"

export type ExamPhase = "listening" | "reading" | "writing" | "speaking"

const STEP_ORDER: ExamPhase[] = ["listening", "reading", "writing", "speaking"]

type Labels = Record<ExamPhase, string>

type Props = {
  current: ExamPhase
  labels: Labels
}

const icons: Record<ExamPhase, typeof Headphones> = {
  listening: Headphones,
  reading: BookOpen,
  writing: PenLine,
  speaking: Mic,
}

export function ExamProgressRail({ current, labels }: Props) {
  const activeIndex = STEP_ORDER.indexOf(current)

  return (
    <div className="border-b border-white/40 bg-white/65 px-3 py-2 backdrop-blur-md dark:border-white/10 dark:bg-zinc-900/60">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-1 sm:justify-between sm:gap-2">
        {STEP_ORDER.map((step, i) => {
          const Icon = icons[step]
          const isActive = i === activeIndex
          const isDone = i < activeIndex
          return (
            <div
              key={step}
              className={cn(
                "flex min-w-0 flex-1 items-center justify-center gap-2 rounded-lg px-2 py-2 text-xs font-medium sm:flex-initial sm:px-3",
                isActive && "bg-linear-to-r from-primary to-accent text-white shadow-sm shadow-primary/30",
                isDone && !isActive && "bg-emerald-100 text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-100",
                !isDone && !isActive && "text-zinc-500 dark:text-zinc-400",
              )}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate sm:max-w-none">{labels[step]}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
