import { useState } from 'react'


import type { MissionHistoryEntry } from '../../data/missionHistory'

type MissionHistoryProps = {
  history: MissionHistoryEntry[]
}
type HistoryFilter =
  | 'all'
  | 'strong'
  | 'needs-practice'
  | 'recent'

function getAccuracyColour(accuracy: number): string {
  if (accuracy >= 0.85) {
    return 'text-green-700'
  }

  if (accuracy >= 0.70) {
    return 'text-blue-700'
  }

  if (accuracy >= 0.50) {
    return 'text-orange-600'
  }

  return 'text-red-600'
}


function MissionHistory({ history }: MissionHistoryProps) {

  const [filter, setFilter] =
  useState<HistoryFilter>('recent')


  const filteredHistory = history.filter((mission) => {
  if (filter === 'strong') {
    return mission.accuracy >= 0.85
  }

  if (filter === 'needs-practice') {
    return mission.accuracy < 0.70
  }

  return true
})

const displayedHistory =
  filter === 'recent'
    ? filteredHistory.slice(0, 5)
    : filteredHistory

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="mb-2 text-2xl font-bold text-slate-800">
        📚 Adventure History
      </h2>

      <p className="mb-6 text-sm text-slate-500">
        Track completed adaptive adventures and learning progress.
      </p>

{/* ADVENTURE HISTORY FILTERS */}

<div className="mb-6 flex flex-wrap gap-2">
  {(
    [
      { value: 'recent', label: 'Recent Adventures' },
      { value: 'all', label: 'All Adventures' },
      { value: 'strong', label: 'Strong Performance' },
      { value: 'needs-practice', label: 'Needs Practice' },
    ] as const
  ).map((option) => (
    <button
      key={option.value}
      type="button"
      onClick={() => setFilter(option.value)}
      aria-pressed={filter === option.value}
      className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
        filter === option.value
          ? 'bg-indigo-600 text-white'
          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
      }`}
    >
      {option.label}
    </button>
  ))}
</div>

<p className="mb-4 text-sm text-slate-500">
  Showing {displayedHistory.length} of {history.length} adventures
</p>


      {displayedHistory.length === 0 ? (
  <div className="rounded-xl bg-slate-50 p-6 text-center text-slate-500">
    {history.length === 0
      ? 'No adventures recorded yet.'
      : 'No adventures match the selected filter.'}
  </div>
) : (
        <div className="space-y-4">
          {displayedHistory.map((mission) => (
            <div
              key={mission.sessionId}
              className="rounded-xl border border-slate-200 bg-slate-50 p-4"
            >
              <h3 className="text-lg font-bold text-slate-800">
                {mission.missionTitle}
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                {new Date(mission.completedAt).toLocaleString('en-NZ')}
              </p>

              <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
                <div>
                  <p className="text-sm text-slate-500">
                    Difficulty
                  </p>
                  <p className="font-semibold capitalize">
                    {mission.difficulty.replace('-', ' ')}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-slate-500">
                    Reading Level
                  </p>
                  <p className="font-semibold">
                    {mission.readingLevel}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-slate-500">
                    Accuracy
                  </p>
                  <p className={`font-bold ${getAccuracyColour(mission.accuracy)}`}>
                    {Math.round(mission.accuracy * 100)}%
                  </p>
                  <p className="text-xs text-slate-500">
                    {mission.correctAnswers} / {mission.totalQuestions} correct
                  </p>
                </div>

                <div>
                  <p className="text-sm text-slate-500">
                    Stars Earned
                  </p>
                  <p className="font-bold text-amber-600">
                    ⭐ {mission.starsEarned}
                  </p>
                </div>
<details className="col-span-full mt-5 w-full border-t border-slate-200 pt-4">
  <summary className="cursor-pointer font-semibold text-indigo-700 hover:text-indigo-900">
    View learning results
  </summary>

  <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
    {mission.questionResults.map((result, index) => (
      <div
        key={result.questionId}
        className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white p-3"
      >
        <div>
          <p className="font-semibold text-slate-800">
            Question {index + 1}
          </p>

          <p className="text-sm capitalize text-slate-500">
            {result.skill.replace(/-/g, ' ')}
          </p>
        </div>

        <span
          className={`rounded-full px-3 py-1 text-sm font-semibold ${
            result.correct
              ? 'bg-green-100 text-green-700'
              : 'bg-red-100 text-red-700'
          }`}
        >
          {result.correct ? '✓ Correct' : '✗ Incorrect'}
        </span>
      </div>
    ))}
  </div>
</details>



              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}

export default MissionHistory