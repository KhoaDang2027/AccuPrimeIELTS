/** Demo Listening — câu hỏi mẫu (không có file audio thật) */

export type ListeningQuestion = {
  id: number
  prompt: string
  options: { key: string; text: string }[]
}

export const MOCK_LISTENING_INSTRUCTIONS =
  "You will hear a number of different recordings and you will have to answer questions on what you hear. There will be time for you to read the instructions and questions, and to check your answers. The recording will be played once only."

export const MOCK_LISTENING_QUESTIONS: ListeningQuestion[] = [
  {
    id: 1,
    prompt: "What is the main purpose of the talk?",
    options: [
      { key: "A", text: "To advertise a new product" },
      { key: "B", text: "To explain a research finding" },
      { key: "C", text: "To complain about a service" },
      { key: "D", text: "To introduce a guest speaker" },
    ],
  },
  {
    id: 2,
    prompt: "According to the speaker, what changed in the last decade?",
    options: [
      { key: "A", text: "The cost of materials" },
      { key: "B", text: "The size of the team" },
      { key: "C", text: "The location of the lab" },
      { key: "D", text: "The funding model" },
    ],
  },
  {
    id: 3,
    prompt: "What does the speaker recommend listeners do next?",
    options: [
      { key: "A", text: "Register online" },
      { key: "B", text: "Read the full report" },
      { key: "C", text: "Contact the department" },
      { key: "D", text: "Attend a workshop" },
    ],
  },
  {
    id: 4,
    prompt: "The event will take place in",
    options: [
      { key: "A", text: "the main hall" },
      { key: "B", text: "Building C" },
      { key: "C", text: "the library" },
      { key: "D", text: "the courtyard" },
    ],
  },
]
