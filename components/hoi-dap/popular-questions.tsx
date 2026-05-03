"use client"

import {
  MessageSquare,
  ThumbsUp,
  Eye,
  Clock,
  CheckCircle2,
  ChevronRight,
  Flame,
  Sparkles,
} from "lucide-react"
import { useTranslations } from "next-intl"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

type CatKey = "cat_reading" | "cat_grammar" | "cat_writing" | "cat_speaking" | "cat_vocabulary"

const questions: {
  id: number
  titleKey: `t${1 | 2 | 3 | 4 | 5 | 6}`
  excerptKey: `e${1 | 2 | 3 | 4 | 5 | 6}`
  timeKey: `time${1 | 2 | 3 | 4 | 5 | 6}`
  catKey: CatKey
  categoryColor: string
  author: string
  avatar: string
  views: number
  likes: number
  answers: number
  isHot: boolean
  isSolved: boolean
  hasAIAnswer: boolean
}[] = [
  {
    id: 1,
    titleKey: "t1",
    excerptKey: "e1",
    timeKey: "time1",
    catKey: "cat_reading",
    categoryColor: "bg-green-500",
    author: "Minh Anh",
    avatar: "MA",
    views: 1250,
    likes: 89,
    answers: 12,
    isHot: true,
    isSolved: true,
    hasAIAnswer: true,
  },
  {
    id: 2,
    titleKey: "t2",
    excerptKey: "e2",
    timeKey: "time2",
    catKey: "cat_grammar",
    categoryColor: "bg-indigo-500",
    author: "Hoàng Long",
    avatar: "HL",
    views: 890,
    likes: 56,
    answers: 8,
    isHot: true,
    isSolved: true,
    hasAIAnswer: true,
  },
  {
    id: 3,
    titleKey: "t3",
    excerptKey: "e3",
    timeKey: "time3",
    catKey: "cat_reading",
    categoryColor: "bg-green-500",
    author: "Thu Hà",
    avatar: "TH",
    views: 2100,
    likes: 124,
    answers: 15,
    isHot: false,
    isSolved: true,
    hasAIAnswer: true,
  },
  {
    id: 4,
    titleKey: "t4",
    excerptKey: "e4",
    timeKey: "time4",
    catKey: "cat_writing",
    categoryColor: "bg-orange-500",
    author: "Đức Anh",
    avatar: "DA",
    views: 1560,
    likes: 78,
    answers: 11,
    isHot: false,
    isSolved: true,
    hasAIAnswer: false,
  },
  {
    id: 5,
    titleKey: "t5",
    excerptKey: "e5",
    timeKey: "time5",
    catKey: "cat_speaking",
    categoryColor: "bg-pink-500",
    author: "Linh Chi",
    avatar: "LC",
    views: 980,
    likes: 67,
    answers: 9,
    isHot: false,
    isSolved: false,
    hasAIAnswer: true,
  },
  {
    id: 6,
    titleKey: "t6",
    excerptKey: "e6",
    timeKey: "time6",
    catKey: "cat_vocabulary",
    categoryColor: "bg-amber-500",
    author: "Quang Minh",
    avatar: "QM",
    views: 750,
    likes: 45,
    answers: 7,
    isHot: false,
    isSolved: true,
    hasAIAnswer: true,
  },
]

export function PopularQuestions() {
  const t = useTranslations("QAPopular")

  return (
    <section className="marketing-section py-14 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-0">
        <div className="mb-10 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-foreground">{t("heading")}</h2>
            <p className="text-muted-foreground mt-1">{t("subheading")}</p>
          </div>
          <Button variant="outline">
            {t("btnNew")}
            <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </div>

        <div className="space-y-4">
          {questions.map((question) => (
            <div
              key={question.id}
              className="group cursor-pointer rounded-xl border border-white/70 bg-card/85 p-5 shadow-sm shadow-primary/10 backdrop-blur-sm transition-colors hover:border-primary/30 dark:border-white/10"
            >
              <div className="flex gap-4">
                <div className="hidden sm:block shrink-0">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-sm font-medium text-primary">
                    {question.avatar}
                  </div>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className={`${question.categoryColor} text-white text-xs px-2 py-0.5 rounded-full`}>
                      {t(question.catKey)}
                    </span>
                    {question.isHot && (
                      <Badge variant="secondary" className="bg-red-50 text-red-600 text-xs">
                        <Flame className="w-3 h-3 mr-1" />
                        {t("hot")}
                      </Badge>
                    )}
                    {question.isSolved && (
                      <Badge variant="secondary" className="bg-green-50 text-green-600 text-xs">
                        <CheckCircle2 className="w-3 h-3 mr-1" />
                        {t("solved")}
                      </Badge>
                    )}
                    {question.hasAIAnswer && (
                      <Badge variant="secondary" className="bg-primary/10 text-primary text-xs">
                        <Sparkles className="w-3 h-3 mr-1" />
                        {t("aiAnswered")}
                      </Badge>
                    )}
                  </div>

                  <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors mb-2 line-clamp-2">
                    {t(question.titleKey)}
                  </h3>

                  <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{t(question.excerptKey)}</p>

                  <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {t(question.timeKey)}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Eye className="w-4 h-4" />
                      {question.views.toLocaleString()}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <ThumbsUp className="w-4 h-4" />
                      {question.likes}
                    </span>
                    <span className="inline-flex items-center gap-1 text-primary font-medium">
                      <MessageSquare className="w-4 h-4" />
                      {t("answers", { n: question.answers })}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button variant="outline" size="lg">
            {t("seeMore")}
          </Button>
        </div>
      </div>
    </section>
  )
}
