"use client"

import { useTranslations } from "next-intl"
import { Link } from "@/i18n/navigation"
import { Button } from "@/components/ui/button"
import { CheckCircle2, Headphones, BookOpen, PenLine, Mic } from "lucide-react"

type Props = {
  onRetake: () => void
}

export function ExamCompleteScreen({ onRetake }: Props) {
  const t = useTranslations("ExamFull")

  const steps = [
    { icon: Headphones, label: t("stepListening") },
    { icon: BookOpen, label: t("stepReading") },
    { icon: PenLine, label: t("stepWriting") },
    { icon: Mic, label: t("stepSpeaking") },
  ]

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center bg-zinc-100 p-6 dark:bg-zinc-950">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_10%_5%,rgba(99,102,241,0.14),transparent_38%),radial-gradient(circle_at_85%_70%,rgba(6,182,212,0.14),transparent_34%)]" />
      <div className="w-full max-w-md rounded-2xl border border-white/70 bg-white/90 p-8 text-center shadow-xl shadow-primary/15 backdrop-blur-sm dark:border-white/10 dark:bg-zinc-900/85">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-950/50">
          <CheckCircle2 className="h-8 w-8 text-emerald-600 dark:text-emerald-400" />
        </div>
        <h1 className="text-xl font-bold text-zinc-900 dark:text-zinc-50">{t("doneTitle")}</h1>
        <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">{t("doneBody")}</p>

        <ul className="mt-6 space-y-2 text-left text-sm text-zinc-700 dark:text-zinc-300">
          {steps.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-2 rounded-md border border-white/60 bg-zinc-50/90 px-3 py-2 dark:border-white/10 dark:bg-zinc-800/50">
              <Icon className="h-4 w-4 text-primary" />
              <span>{label}</span>
              <CheckCircle2 className="ml-auto h-4 w-4 text-emerald-600" />
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-col gap-3">
          <Button variant="outline" type="button" onClick={onRetake}>
            {t("doneRetake")}
          </Button>
          <Button variant="outline" type="button" asChild>
            <Link href="/lich-su-thi">{t("doneHistory")}</Link>
          </Button>
          <Button type="button" asChild>
            <Link href="/thi-thu">{t("doneBackList")}</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
