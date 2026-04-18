/** Nội dung demo cho giao diện Reading — thay bằng API/CMS sau này */

export type ReadingOption = { key: string; text: string }

export type ReadingQuestion = {
  id: number
  prompt: string
  options: ReadingOption[]
}

export const MOCK_PASSAGE_TITLE = "The future of urban green space"

export const MOCK_PASSAGE_PARAGRAPHS: string[] = [
  "Cities around the world are rethinking how public parks and green corridors fit into long-term planning. Rather than treating vegetation as decoration, planners now measure shade, air quality, and storm-water absorption as core infrastructure outcomes.",
  "Community gardens and pocket parks have expanded fastest in neighbourhoods where residents co-design layouts and maintenance schedules. This participatory model increases usage rates and reduces vandalism compared with top-down designs that ignore local knowledge.",
  "Funding remains uneven. Some municipalities finance green projects through carbon-offset partnerships, while others rely on short-term grants that make it difficult to sustain tree cover over decades. Experts argue that lifecycle budgeting should be mandatory for any major redevelopment.",
  "Technology plays a supporting role: sensors can monitor soil moisture and guide irrigation, while citizen science apps help track biodiversity. Still, policymakers stress that data should complement—not replace—on-the-ground stewardship and equitable access for all residents.",
]

export const MOCK_READING_QUESTIONS: ReadingQuestion[] = [
  {
    id: 1,
    prompt: "What is the main idea of the second paragraph?",
    options: [
      { key: "A", text: "Pocket parks are cheaper than large parks." },
      { key: "B", text: "Co-designed green spaces tend to be used and cared for more effectively." },
      { key: "C", text: "Vandalism is the biggest problem in urban parks." },
      { key: "D", text: "Top-down planning always fails in every city." },
    ],
  },
  {
    id: 2,
    prompt: "According to the text, funding for green projects is",
    options: [
      { key: "A", text: "always provided by national governments." },
      { key: "B", text: "mainly stable across all municipalities." },
      { key: "C", text: "sometimes uncertain when grants are short-term." },
      { key: "D", text: "no longer needed because of technology." },
    ],
  },
  {
    id: 3,
    prompt: "The writer suggests that technology",
    options: [
      { key: "A", text: "should replace park rangers entirely." },
      { key: "B", text: "is irrelevant to biodiversity." },
      { key: "C", text: "can assist monitoring but must work with local stewardship." },
      { key: "D", text: "is too expensive for any city." },
    ],
  },
  {
    id: 4,
    prompt: "The word \"uneven\" in paragraph 3 is closest in meaning to",
    options: [
      { key: "A", text: "unfair" },
      { key: "B", text: "inconsistent" },
      { key: "C", text: "impossible" },
      { key: "D", text: "illegal" },
    ],
  },
  {
    id: 5,
    prompt: "Which statement would the author most likely agree with?",
    options: [
      { key: "A", text: "Carbon-offset partnerships are the only reliable funding source." },
      { key: "B", text: "Lifecycle budgeting should be required for major redevelopment." },
      { key: "C", text: "Citizen science apps are harmful to biodiversity." },
      { key: "D", text: "Shade and air quality are decorative goals." },
    ],
  },
]
