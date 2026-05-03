import type { Question, Test } from "@/lib/api"

export type ExamOption = {
  key: string
  text: string
}

export type ExamQuestion = {
  id: number
  prompt: string
  options: ExamOption[]
}

export type ExamSectionData = {
  instructions?: string
  passageTitle?: string
  passageParagraphs: string[]
  questions: ExamQuestion[]
}

export type FullExamData = {
  listening: ExamSectionData
  reading: ExamSectionData
}

function toParagraphs(content?: string): string[] {
  if (!content) return []
  return content
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean)
}

function toOptions(metadata: Record<string, unknown> | undefined): ExamOption[] {
  if (!metadata) return []

  const candidates = [
    metadata.options,
    metadata.choices,
    metadata.answers,
    metadata.answerOptions,
  ]

  const raw = candidates.find(Array.isArray)
  if (!raw || !Array.isArray(raw)) return []

  return raw
    .map((item, idx) => {
      const fallbackKey = String.fromCharCode(65 + idx)
      if (typeof item === "string") {
        return { key: fallbackKey, text: item }
      }
      if (typeof item === "object" && item !== null) {
        const obj = item as Record<string, unknown>
        const key = typeof obj.key === "string" ? obj.key : fallbackKey
        const textValue = obj.text ?? obj.label ?? obj.value ?? obj.content
        if (typeof textValue === "string") {
          return { key, text: textValue }
        }
      }
      return { key: fallbackKey, text: String(item) }
    })
    .filter((opt) => opt.text.trim().length > 0)
}

function toExamQuestion(question: Question): ExamQuestion {
  return {
    id: question.id,
    prompt: question.content,
    options: toOptions(question.metadata),
  }
}

function isListeningType(type: string): boolean {
  return type.toUpperCase().includes("LISTEN")
}

function isReadingType(type: string): boolean {
  return type.toUpperCase().includes("READ")
}

export function mapTestToExamData(test: Test): FullExamData {
  const listeningQuestions: ExamQuestion[] = []
  const readingQuestions: ExamQuestion[] = []
  let listeningInstructions = ""
  let readingTitle = ""
  let readingParagraphs: string[] = []

  test.passages.forEach((passage, passageIndex) => {
    const titleUpper = passage.title?.toUpperCase() ?? ""
    const passageLooksListening = titleUpper.includes("LISTEN")
    const passageLooksReading = titleUpper.includes("READ")

    if (!readingTitle && !passageLooksListening) {
      readingTitle = passage.title
      readingParagraphs = toParagraphs(passage.content)
    }

    if (!listeningInstructions && passageLooksListening) {
      listeningInstructions = passage.content ?? ""
    }

    passage.questionGroups.forEach((group) => {
      const questions = group.questions.map(toExamQuestion)
      const type = group.type ?? ""

      if (isListeningType(type) || passageLooksListening) {
        listeningQuestions.push(...questions)
        if (!listeningInstructions && group.instruction) {
          listeningInstructions = group.instruction
        }
        return
      }

      if (isReadingType(type) || passageLooksReading || passageIndex === 0) {
        readingQuestions.push(...questions)
      }
    })
  })

  if (!readingTitle && test.passages[0]) {
    readingTitle = test.passages[0].title
    readingParagraphs = toParagraphs(test.passages[0].content)
  }

  return {
    listening: {
      instructions: listeningInstructions,
      passageParagraphs: [],
      questions: listeningQuestions,
    },
    reading: {
      passageTitle: readingTitle,
      passageParagraphs: readingParagraphs,
      questions: readingQuestions,
    },
  }
}
