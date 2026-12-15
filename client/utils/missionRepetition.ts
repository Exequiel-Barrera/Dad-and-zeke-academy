import type { MissionHistoryEntry } from '../data/missionHistory'

type ContentUsage = {
  timesUsed: number
  lastUsedAt: number | null
}

type RankableAdventure = {
  id: string
  title: string
}

type RankableQuestion = {
  id: string
}

/*
  --------------------------------
  GET ADVENTURE USAGE
  --------------------------------
*/

export function getAdventureUsage(
  adventureTitle: string,
  history: MissionHistoryEntry[],
): ContentUsage {
  const matchingAdventures = history.filter(
    (mission) => mission.missionTitle === adventureTitle,
  )

  const timestamps = matchingAdventures
    .map((mission) => new Date(mission.completedAt).getTime())
    .filter((timestamp) => Number.isFinite(timestamp))

  return {
    timesUsed: matchingAdventures.length,

    lastUsedAt:
      timestamps.length > 0
        ? Math.max(...timestamps)
        : null,
  }
}

/*
  --------------------------------
  GET QUESTION USAGE
  --------------------------------
*/

export function getQuestionUsage(
  questionId: string,
  history: MissionHistoryEntry[],
): ContentUsage {
  let timesUsed = 0
  let lastUsedAt: number | null = null

  for (const mission of history) {
    const matchingQuestions = mission.questionResults.filter(
      (result) => result.questionId === questionId,
    )

    if (matchingQuestions.length === 0) {
      continue
    }

    timesUsed += matchingQuestions.length

    const completedAt = new Date(
      mission.completedAt,
    ).getTime()

    if (
      Number.isFinite(completedAt) &&
      (lastUsedAt === null || completedAt > lastUsedAt)
    ) {
      lastUsedAt = completedAt
    }
  }

  return {
    timesUsed,
    lastUsedAt,
  }
}

/*
  --------------------------------
  COMPARE CONTENT USAGE
  --------------------------------
*/

function compareUsage(
  first: ContentUsage,
  second: ContentUsage,
): number {
  // Prioritise content that has never been used.

  if (first.timesUsed === 0 && second.timesUsed > 0) {
    return -1
  }

  if (second.timesUsed === 0 && first.timesUsed > 0) {
    return 1
  }

  // Prefer content that was used least recently.

  const firstUsedAt = first.lastUsedAt ?? 0
  const secondUsedAt = second.lastUsedAt ?? 0

  if (firstUsedAt !== secondUsedAt) {
    return firstUsedAt - secondUsedAt
  }

  // If recency is equal, prefer less frequently used content.

  return first.timesUsed - second.timesUsed
}

/*
  --------------------------------
  RANK ADVENTURES
  --------------------------------
*/

export function rankAdventures<T extends RankableAdventure>(
  adventures: T[],
  history: MissionHistoryEntry[],
): T[] {
  return adventures
    .map((adventure) => ({
      adventure,

      usage: getAdventureUsage(
        adventure.title,
        history,
      ),
    }))
    .sort((first, second) =>
      compareUsage(first.usage, second.usage),
    )
    .map((entry) => entry.adventure)
}

/*
  --------------------------------
  RANK QUESTIONS
  --------------------------------
*/

export function rankQuestions<T extends RankableQuestion>(
  questions: T[],
  history: MissionHistoryEntry[],
): T[] {
  return questions
    .map((question) => ({
      question,

      usage: getQuestionUsage(
        question.id,
        history,
      ),
    }))
    .sort((first, second) =>
      compareUsage(first.usage, second.usage),
    )
    .map((entry) => entry.question)
}