"use client"

import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { useTranslations } from "next-intl"
import type { ExamPhase } from "./exam-progress-rail"
import { Link } from "@/i18n/navigation"
import { ExamIntroScreen } from "./exam-intro-screen"
import { ExamCompleteScreen } from "./exam-complete-screen"
import { ListeningExamView } from "./listening-exam-view"
import { ReadingExamView } from "./reading-exam-view"
import { WritingExamView } from "./writing-exam-view"
import { SpeakingExamView } from "./speaking-exam-view"
import { createBrowserApiServices, type SubmitTestRequest, type Test } from "@/lib/api"
import { mapTestToExamData } from "./exam-data"
import { getStoredUserId } from "@/lib/auth/session"
import { Skeleton } from "@/components/ui/skeleton"
import { Button } from "@/components/ui/button"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty"
import { toast } from "@/hooks/use-toast"
import { ToastAction } from "@/components/ui/toast"

export type FullTestPhase = "intro" | "listening" | "reading" | "writing" | "speaking" | "done"
type QueuedAttempt = {
  id: string
  payload: SubmitTestRequest
  createdAt: number
}
const QUEUED_ATTEMPTS_KEY = "queuedExamAttempts"
const MAX_QUEUED_ATTEMPTS = 30
const QUEUE_TTL_MS = 7 * 24 * 60 * 60 * 1000

type Props = {
  testTitle: string
  testId: number
}

export function FullMockTest({ testTitle, testId }: Props) {
  const t = useTranslations("ExamFull")
  const [phase, setPhase] = useState<FullTestPhase>("intro")
  const [testData, setTestData] = useState<Test | null>(null)
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState<string | null>(null)
  const [listeningAnswers, setListeningAnswers] = useState<Record<number, string>>({})
  const [readingAnswers, setReadingAnswers] = useState<Record<number, string>>({})
  const [submittedAttempt, setSubmittedAttempt] = useState(false)
  const [isSubmittingAttempt, setIsSubmittingAttempt] = useState(false)
  const warnedMissingListeningRef = useRef(false)
  const warnedMissingReadingRef = useRef(false)
  const queueProcessingRef = useRef(false)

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
    setListeningAnswers({})
    setReadingAnswers({})
    setSubmittedAttempt(false)
    warnedMissingListeningRef.current = false
    warnedMissingReadingRef.current = false
  }, [])

  useEffect(() => {
    let cancelled = false
    const api = createBrowserApiServices()

    const load = async () => {
      try {
        setLoading(true)
        setLoadError(null)
        const res = await api.tests.getById(testId)
        if (!cancelled) {
          setTestData(res.result)
        }
      } catch {
        if (!cancelled) {
          setLoadError("Không tải được dữ liệu bài thi từ API.")
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    void load()

    return () => {
      cancelled = true
    }
  }, [testId])

  const examData = useMemo(() => (testData ? mapTestToExamData(testData) : null), [testData])

  const wait = useCallback((ms: number) => new Promise((resolve) => setTimeout(resolve, ms)), [])

  const readQueue = useCallback((): QueuedAttempt[] => {
    if (typeof window === "undefined") return []
    try {
      const raw = localStorage.getItem(QUEUED_ATTEMPTS_KEY)
      if (!raw) return []
      const parsed = JSON.parse(raw) as QueuedAttempt[]
      if (!Array.isArray(parsed)) return []
      return parsed
    } catch {
      return []
    }
  }, [])

  const writeQueue = useCallback((queue: QueuedAttempt[]) => {
    if (typeof window === "undefined") return
    localStorage.setItem(QUEUED_ATTEMPTS_KEY, JSON.stringify(queue))
  }, [])

  const cleanupQueue = useCallback(
    (queue: QueuedAttempt[]) => {
      const now = Date.now()
      const fresh = queue.filter((item) => now - item.createdAt <= QUEUE_TTL_MS)
      return fresh.slice(-MAX_QUEUED_ATTEMPTS)
    },
    [],
  )

  const enqueueAttempt = useCallback((payload: SubmitTestRequest) => {
    if (typeof window === "undefined") return
    const queue = readQueue()
    const deduped = queue.filter(
      (item) => !(item.payload.userId === payload.userId && item.payload.testId === payload.testId),
    )
    deduped.push({
      id: `${payload.testId}-${Date.now()}`,
      payload,
      createdAt: Date.now(),
    })
    writeQueue(cleanupQueue(deduped))
  }, [cleanupQueue, readQueue, writeQueue])

  const processQueuedAttempts = useCallback(async () => {
    if (typeof window === "undefined" || queueProcessingRef.current || !navigator.onLine) return
    queueProcessingRef.current = true
    try {
      const queue = cleanupQueue(readQueue())
      if (queue.length === 0) return

      const remain: QueuedAttempt[] = []
      let successCount = 0
      for (const item of queue) {
        try {
          const api = createBrowserApiServices()
          await api.attempts.submit(item.payload)
          successCount += 1
        } catch {
          remain.push(item)
        }
      }

      writeQueue(cleanupQueue(remain))
      if (successCount > 0) {
        toast({
          title: "Đã đồng bộ kết quả",
          description: `Đã gửi ${successCount} bài thi đang chờ lên hệ thống.`,
        })
      }
    } finally {
      queueProcessingRef.current = false
    }
  }, [cleanupQueue, readQueue, writeQueue])

  const submitAttempt = useCallback(async () => {
    if (submittedAttempt || isSubmittingAttempt) return

    const userId = getStoredUserId()
    if (!userId) {
      toast({
        title: "Thiếu phiên đăng nhập",
        description: "Vui lòng đăng nhập để lưu kết quả bài thi.",
      })
      return
    }

    const allAnswers = { ...listeningAnswers, ...readingAnswers }
    const payload: SubmitTestRequest = {
      userId,
      testId,
      answers: Object.entries(allAnswers).map(([questionId, answer]) => ({
        questionId: Number(questionId),
        answerData: { answer },
      })),
    }

    if (typeof navigator !== "undefined" && !navigator.onLine) {
      enqueueAttempt(payload)
      setSubmittedAttempt(true)
      toast({
        title: "Đã lưu tạm kết quả",
        description: "Bạn đang offline, hệ thống sẽ tự nộp khi có mạng.",
      })
      return
    }

    setIsSubmittingAttempt(true)
    const retryDelays = [0, 1000, 2000, 4000]
    let success = false

    for (let i = 0; i < retryDelays.length; i += 1) {
      if (retryDelays[i] > 0) {
        await wait(retryDelays[i])
      }
      try {
        const api = createBrowserApiServices()
        await api.attempts.submit(payload)
        success = true
        break
      } catch {
        // retry ở vòng kế tiếp
      }
    }

    setIsSubmittingAttempt(false)

    if (success) {
      setSubmittedAttempt(true)
      toast({
        title: "Đã nộp kết quả",
        description: "Hệ thống đã lưu kết quả bài thi của bạn.",
      })
      void processQueuedAttempts()
      return
    }

    enqueueAttempt(payload)
    setSubmittedAttempt(true)
    toast({
      title: "Đã lưu tạm kết quả",
      description: "Kết nối gián đoạn, hệ thống sẽ tự nộp lại khi có mạng.",
      action: (
        <ToastAction altText="Thu nop lai" onClick={() => void submitAttempt()}>
          Thử nộp lại
        </ToastAction>
      ),
    })
  }, [enqueueAttempt, isSubmittingAttempt, listeningAnswers, processQueuedAttempts, readingAnswers, submittedAttempt, testId, wait])

  useEffect(() => {
    void processQueuedAttempts()
    const onOnline = () => {
      void processQueuedAttempts()
    }
    window.addEventListener("online", onOnline)
    return () => {
      window.removeEventListener("online", onOnline)
    }
  }, [processQueuedAttempts])

  useEffect(() => {
    if (!examData) return

    if (phase === "listening" && examData.listening.questions.length === 0) {
      if (!warnedMissingListeningRef.current) {
        warnedMissingListeningRef.current = true
        toast({
          title: "Bỏ qua Listening",
          description: "Đề hiện không có câu hỏi Listening, hệ thống chuyển sang Reading.",
        })
      }
      if (examData.reading.questions.length > 0) {
        setPhase("reading")
      }
    }

    if (phase === "reading" && examData.reading.questions.length === 0) {
      if (!warnedMissingReadingRef.current) {
        warnedMissingReadingRef.current = true
        toast({
          title: "Bỏ qua Reading",
          description: "Đề hiện không có câu hỏi Reading, hệ thống chuyển sang Writing.",
        })
      }
      setPhase("writing")
    }
  }, [examData, phase])

  const renderEmptyState = useCallback(
    (title: string, description: string) => (
      <div className="relative min-h-screen overflow-hidden bg-zinc-100 px-4 py-10 dark:bg-zinc-950">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_10%_5%,rgba(99,102,241,0.14),transparent_38%),radial-gradient(circle_at_85%_70%,rgba(6,182,212,0.14),transparent_34%)]" />
        <div className="mx-auto flex max-w-3xl items-center justify-center pt-20">
          <Empty className="rounded-2xl border border-white/70 bg-white/90 backdrop-blur-sm dark:border-white/10 dark:bg-zinc-900/85">
            <EmptyHeader>
              <EmptyTitle>{title}</EmptyTitle>
              <EmptyDescription>{description}</EmptyDescription>
            </EmptyHeader>
            <EmptyContent className="flex-row justify-center">
              <Button asChild>
                <Link href="/thi-thu">Quay lại danh sách đề</Link>
              </Button>
            </EmptyContent>
          </Empty>
        </div>
      </div>
    ),
    [],
  )

  const renderPhase = useCallback(() => {
    if (!examData) return null

    if (phase === "intro") {
      return (
        <ExamIntroScreen
          testTitle={testTitle}
          onStart={() => {
            if (examData.listening.questions.length > 0) {
              setPhase("listening")
              return
            }
            if (examData.reading.questions.length > 0) {
              setPhase("reading")
              return
            }
            setPhase("writing")
          }}
        />
      )
    }

    if (phase === "listening") {
      return (
        <ListeningExamView
          testTitle={testTitle}
          data={examData.listening}
          stepLabels={stepLabels}
          onAnswersChange={setListeningAnswers}
          onContinue={() => setPhase("reading")}
          onExit={restart}
        />
      )
    }

    if (phase === "reading") {
      return (
        <ReadingExamView
          testTitle={testTitle}
          data={examData.reading}
          mode="fullTest"
          stepLabels={stepLabels}
          onAnswersChange={setReadingAnswers}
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
          onComplete={() => {
            void submitAttempt()
            setPhase("done")
          }}
          onBack={() => setPhase("writing")}
        />
      )
    }

    return <ExamCompleteScreen onRetake={restart} />
  }, [examData, phase, renderEmptyState, restart, stepLabels, submitAttempt, testTitle])

  if (loading) {
    return (
      <div className="relative min-h-screen overflow-hidden bg-zinc-100 px-4 py-10 dark:bg-zinc-950">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_10%_5%,rgba(99,102,241,0.14),transparent_38%),radial-gradient(circle_at_85%_70%,rgba(6,182,212,0.14),transparent_34%)]" />
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-4">
          <Skeleton className="h-14 w-full rounded-xl bg-white/70 dark:bg-zinc-900/70" />
          <div className="grid gap-4 lg:grid-cols-2">
            <Skeleton className="h-[55vh] rounded-2xl bg-white/75 dark:bg-zinc-900/70" />
            <div className="space-y-4">
              <Skeleton className="h-24 rounded-2xl bg-white/75 dark:bg-zinc-900/70" />
              <Skeleton className="h-24 rounded-2xl bg-white/75 dark:bg-zinc-900/70" />
              <Skeleton className="h-24 rounded-2xl bg-white/75 dark:bg-zinc-900/70" />
              <Skeleton className="h-24 rounded-2xl bg-white/75 dark:bg-zinc-900/70" />
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (loadError || !examData) {
    return (
      <div className="flex min-h-screen items-center justify-center p-6">
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/50 dark:text-red-200">
          {loadError ?? "Dữ liệu đề thi không hợp lệ."}
        </div>
      </div>
    )
  }

  if (examData.listening.questions.length === 0 && examData.reading.questions.length === 0) {
    return renderEmptyState("Đề thi chưa có dữ liệu", "API đã trả về đề nhưng chưa có câu hỏi cho Listening/Reading.")
  }

  return (
    <div key={phase} className="animate-in fade-in zoom-in-95 duration-300">
      {renderPhase()}
    </div>
  )
}
