import type {
  DifficultyLevel,
  LearningSkill,
} from './learningProfile'

export type MissionHistoryQuestion = {
  questionId: string
  skill: LearningSkill
  correct: boolean
}

export type MissionHistoryEntry = {
  sessionId: string
  missionTitle: string
  completedAt: string

  readingLevel: number
  difficulty: DifficultyLevel

  totalQuestions: number
  correctAnswers: number
  accuracy: number

  starsEarned: number

  questionResults: MissionHistoryQuestion[]
}