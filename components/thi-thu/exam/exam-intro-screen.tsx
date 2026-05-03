"use client"

import { useTranslations } from "next-intl"
import { Link } from "@/i18n/navigation"
import { Button } from "@/components/ui/button"
import { ArrowLeft, CheckCircle2, Headphones, BookOpen, PenLine, Mic } from "lucide-react"

type Props = {
  testTitle: string
  onStart: () => void
}

export function ExamIntroScreen({ testTitle, onStart }: Props) {
  const t = useTranslations("ExamFull")

  const items = [
    { icon: Headphones, label: t("introListening") },
    { icon: BookOpen, label: t("introReading") },
    { icon: PenLine, label: t("introWriting") },
    { icon: Mic, label: t("introSpeaking") },
  ]

  return (
    <div className="flex min-h-screen flex-col bg-zinc-100 dark:bg-zinc-950">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_10%_5%,rgba(99,102,241,0.14),transparent_38%),radial-gradient(circle_at_85%_70%,rgba(6,182,212,0.14),transparent_34%)]" />
      <header className="border-b border-white/40 bg-white/70 px-4 py-4 backdrop-blur-xl dark:border-white/10 dark:bg-zinc-900/60">
        <div className="mx-auto flex max-w-3xl items-center gap-3">
          <Button variant="ghost" size="sm" asChild>
            <Link href="/thi-thu" className="gap-1.5">
              <ArrowLeft className="h-4 w-4" />
              {t("introBack")}
            </Link>
          </Button>
        </div>
      </header>

      <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-4 py-12">
        <div className="rounded-2xl border border-white/70 bg-white/90 p-8 shadow-xl shadow-primary/15 backdrop-blur-sm dark:border-white/10 dark:bg-zinc-900/85">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">{t("introBadge")}</p>
          <h1 className="mt-2 text-2xl font-bold text-zinc-900 dark:text-zinc-50">{testTitle}</h1>
          <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{t("introBody")}</p>

          <ul className="mt-8 space-y-3">
            {items.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex items-center gap-3 rounded-lg border border-white/70 bg-zinc-50/90 px-4 py-3 dark:border-white/10 dark:bg-zinc-800/50"
              >
                <Icon className="h-5 w-5 shrink-0 text-primary" />
                <span className="text-sm font-medium text-zinc-800 dark:text-zinc-200">{label}</span>
                <CheckCircle2 className="ml-auto h-4 w-4 text-emerald-600 opacity-70" />
              </li>
            ))}
          </ul>

          <p className="mt-6 text-xs text-zinc-500 dark:text-zinc-500">{t("introNote")}</p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button size="lg" className="flex-1" type="button" onClick={onStart}>
              {t("introStart")}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
