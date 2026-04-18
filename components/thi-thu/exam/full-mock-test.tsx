"use client"

import { useCallback, useMemo, useState } from "react"
import { useTranslations } from "next-intl"
import type { ExamPhase } from "./exam-progress-rail"
import { ExamIntroScreen } from "./exam-intro-screen"
import { ExamCompleteScreen } from "./exam-complete-screen"
import { ListeningExamView } from "./listening-exam-view"
import { ReadingExamView } from "./reading-exam-view"
import { WritingExamView } from "./writing-exam-view"
import { SpeakingExamView } from "./speaking-exam-view"

export type FullTestPhase = "intro" | "listening" | "reading" | "writing" | "speaking" | "done"

type Props = {
  testTitle: string
}

export function FullMockTest({ testTitle }: Props) {
  const t = useTranslations("ExamFull")
  const [phase, setPhase] = useState<FullTestPhase>("intro")

  const stepLabels = useMemo<Record<ExamPhase, string>>(
    () => ({
      listening: t("stepListening"),
      reading: t("stepReading"),
      writing: t("stepWriting"),
      speaking: t("stepSpeaking"),
    }),
    [t],
  )

  const restart = useCallback(() => {
    setPhase("intro")
  }, [])

  if (phase === "intro") {
    return <ExamIntroScreen testTitle={testTitle} onStart={() => setPhase("listening")} />
  }

  if (phase === "listening") {
    return (
      <ListeningExamView
        testTitle={testTitle}
        stepLabels={stepLabels}
        onContinue={() => setPhase("reading")}
        onExit={restart}
      />
    )
  }

  if (phase === "reading") {
    return (
      <ReadingExamView
        testTitle={testTitle}
        mode="fullTest"
        stepLabels={stepLabels}
        onCompleteSection={() => setPhase("writing")}
        onBack={() => setPhase("listening")}
      />
    )
  }

  if (phase === "writing") {
    return (
      <WritingExamView
        testTitle={testTitle}
        stepLabels={stepLabels}
        onContinue={() => setPhase("speaking")}
        onBack={() => setPhase("reading")}
      />
    )
  }

  if (phase === "speaking") {
    return (
      <SpeakingExamView
        testTitle={testTitle}
        stepLabels={stepLabels}
        onComplete={() => setPhase("done")}
        onBack={() => setPhase("writing")}
      />
    )
  }

  return <ExamCompleteScreen onRetake={restart} />
}
