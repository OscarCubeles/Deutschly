import a1_1Lektion1 from './levels/a1.1/source/lektion_1.json'
import a1_1Lektion2 from './levels/a1.1/source/lektion_2.json'
import a1_1Lektion3 from './levels/a1.1/source/lektion_3.json'
import a1_1Lektion4 from './levels/a1.1/source/lektion_4.json'
import a1_1Lektion5 from './levels/a1.1/source/lektion_5.json'
import a1_1Lektion6 from './levels/a1.1/source/lektion_6.json'
import a1_1Lektion7 from './levels/a1.1/source/lektion_7.json'
import a1_1Lektion8 from './levels/a1.1/source/lektion_8.json'
import a1_1Lektion9 from './levels/a1.1/source/lektion_9.json'
import a1_1Lektion10 from './levels/a1.1/source/lektion_10.json'
import a1_1Lektion11 from './levels/a1.1/source/lektion_11.json'
import a1_1Lektion12 from './levels/a1.1/source/lektion_12.json'
import lektion1 from './levels/a1.2/source/lektion_1.json'
import lektion2 from './levels/a1.2/source/lektion_2.json'
import lektion3 from './levels/a1.2/source/lektion_3.json'
import lektion4 from './levels/a1.2/source/lektion_4.json'
import lektion5 from './levels/a1.2/source/lektion_5.json'
import lektion6 from './levels/a1.2/source/lektion_6.json'
import lektion7 from './levels/a1.2/source/lektion_7.json'
import lektion8 from './levels/a1.2/source/lektion_8.json'
import lektion9 from './levels/a1.2/source/lektion_9.json'
import lektion10 from './levels/a1.2/source/lektion_10.json'
import lektion11 from './levels/a1.2/source/lektion_11.json'
import lektion12 from './levels/a1.2/source/lektion_12.json'

export interface VocabularyItem {
  article?: string | null
  word: string
  translation: string
  plural?: string | null
  part_of_speech?: 'noun' | 'verb' | 'adjective' | 'adverb' | 'phrase' | 'pronoun' | 'preposition'
  image?: string | null
}

export interface ExpressionItem {
  expression: string
  translation: string
}

export interface GrammarRule {
  title: string
  explanation: string
  [key: string]: unknown
}

export interface LectureContent {
  id: number
  title: string
  level: string | null
  vocab: VocabularyItem[]
  expressions: ExpressionItem[]
  grammar_rules: GrammarRule[]
}

export interface Topic {
  id: string
  title: string
  description: string
  icon: string
  contentSummary?: string
  lecture?: LectureContent
}

export interface GermanLevel {
  id: string
  label: string
  name: string
  description: string
  comingSoon?: boolean
  topics: Topic[]
}

const asLecture = (lecture: unknown) => lecture as LectureContent
const a1_1Lectures: LectureContent[] = [
  asLecture(a1_1Lektion1), asLecture(a1_1Lektion2), asLecture(a1_1Lektion3),
  asLecture(a1_1Lektion4), asLecture(a1_1Lektion5), asLecture(a1_1Lektion6),
  asLecture(a1_1Lektion7), asLecture(a1_1Lektion8), asLecture(a1_1Lektion9),
  asLecture(a1_1Lektion10), asLecture(a1_1Lektion11), asLecture(a1_1Lektion12),
]

const a1_2Lectures: LectureContent[] = [
  asLecture(lektion1),
  asLecture(lektion2),
  asLecture(lektion3),
  asLecture(lektion4),
  asLecture(lektion5),
  asLecture(lektion6),
  asLecture(lektion7),
  asLecture(lektion8),
  asLecture(lektion9),
  asLecture(lektion10),
  asLecture(lektion11),
  asLecture(lektion12),
]

const createLectureTopics = (lectures: LectureContent[], icons: string[]): Topic[] => lectures.map((lecture, index) => {
  const shortTitle = lecture.title
  const sectionCounts = [
    lecture.vocab.length ? `${lecture.vocab.length} words` : '',
    lecture.expressions.length ? `${lecture.expressions.length} expressions` : '',
    lecture.grammar_rules.length ? `${lecture.grammar_rules.length} grammar rules` : '',
  ].filter(Boolean)

  return {
    id: `lektion-${lecture.id}`,
    title: shortTitle,
    description: 'Study this lecture’s vocabulary, useful expressions, and grammar.',
    icon: icons[index],
    contentSummary: sectionCounts.join(' · '),
    lecture,
  }
})

const a1_1Topics = createLectureTopics(a1_1Lectures, ['✦', '◉', '♡', '⌂', '◈', '▣', '♫', '☕', '♨', '↗', '◷', '✳'])
const a1_2Topics = createLectureTopics(a1_2Lectures, ['⌖', '⌂', '◈', '✳', '♫', '☕', '☺', '↕', '🚦', '◉', '≋', '✦'])

export const levels: GermanLevel[] = [
  {
    id: 'a1-1',
    label: 'A1.1',
    name: 'First steps',
    description: 'Start with everyday words and simple phrases.',
    topics: a1_1Topics,
  },
  {
    id: 'a1-2',
    label: 'A1.2',
    name: 'Growing confidence',
    description: 'Build on the basics with useful everyday German.',
    topics: a1_2Topics,
  },
  {
    id: 'a2-1',
    label: 'A2.1',
    name: 'Everyday conversations',
    description: 'Share more about your routines, plans, and preferences.',
    comingSoon: true,
    topics: [
      { id: 'food-and-drink', title: 'Food and drink', description: 'Order, shop, and talk about what you like.', icon: '◇' },
      { id: 'daily-routines', title: 'Daily routines', description: 'Describe a typical day from morning to night.', icon: '↻' },
    ],
  },
  {
    id: 'a2-2',
    label: 'A2.2',
    name: 'Ready for more',
    description: 'Practise the German you need for new situations.',
    comingSoon: true,
    topics: [
      { id: 'travel', title: 'Travel', description: 'Make plans and find your way on a trip.', icon: '↗' },
      { id: 'health-and-appointments', title: 'Health and appointments', description: 'Describe how you feel and arrange a visit.', icon: '+' },
    ],
  },
]

export const exerciseTypes = [
  { id: 'multiple-choice', title: 'Multiple choice', description: 'Choose the answer that fits.', icon: 'A/B' },
  { id: 'true-false', title: 'True or false', description: 'Decide whether a statement is correct.', icon: 'T/F' },
  { id: 'matching', title: 'Match words and pictures', description: 'Connect a German word to its picture.', icon: '↔' },
  { id: 'fill-gaps', title: 'Fill the gaps', description: 'Complete sentences with the right words.', icon: '___', comingSoon: true },
  { id: 'word-ordering', title: 'Word ordering', description: 'Put words in the right order.', icon: '1→2', comingSoon: true },
  { id: 'reading-comprehension', title: 'Reading comprehension', description: 'Read a short text and answer questions.', icon: '▤', comingSoon: true },
  { id: 'sentence-construction', title: 'Build a sentence', description: 'Use the words to make your own sentence.', icon: 'Aa', comingSoon: true },
  { id: 'free-writing', title: 'Free writing', description: 'Write about a prompt or a picture.', icon: '✎', comingSoon: true },
  { id: 'routine-ordering', title: 'Order a routine', description: 'Arrange morning or night tasks in order.', icon: '↕', comingSoon: true },
] as const
