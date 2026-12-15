import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

import type { MissionHistoryEntry } from '../../../data/missionHistory'
import type { DifficultyLevel } from '../../../data/learningProfile'

type DifficultyProgressionChartProps = {
  history: MissionHistoryEntry[]
}

const difficultyValues: Record<DifficultyLevel, number> = {
  beginner: 1,
  easy: 2,
  'easy-plus': 3,
  medium: 4,
}

const difficultyLabels: Record<number, string> = {
  1: 'Beginner',
  2: 'Easy',
  3: 'Easy Plus',
  4: 'Medium',
}

function DifficultyProgressionChart({
  history,
}: DifficultyProgressionChartProps) {
  const chartData = [...history]
    .reverse()
    .map((mission, index) => ({
      adventure: index + 1,
      title: mission.missionTitle,
      difficulty: difficultyValues[mission.difficulty],
      difficultyLabel:
        difficultyLabels[difficultyValues[mission.difficulty]],
      readingLevel: mission.readingLevel,
      accuracy: Math.round(mission.accuracy * 100),
      correctAnswers: mission.correctAnswers,
      totalQuestions: mission.totalQuestions,
      date: new Date(mission.completedAt).toLocaleDateString(
        'en-NZ',
      ),
    }))

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h3 className="text-xl font-bold text-slate-800">
        🧠 Difficulty Progression
      </h3>

      <p className="mt-2 text-sm text-slate-500">
        Discover how the adaptive learning engine adjusts
        adventure difficulty over time.
      </p>

      {chartData.length === 0 ? (
        <div className="mt-6 rounded-xl bg-slate-50 p-6 text-center text-slate-500">
          Complete an adaptive adventure to start tracking
          difficulty progression.
        </div>
      ) : (
        <>
          <div className="mt-6 h-72 w-full min-w-0">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={chartData}
                margin={{
                  top: 20,
                  right: 25,
                  left: 10,
                  bottom: 10,
                }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#e2e8f0"
                />

                <XAxis
                  dataKey="adventure"
                  tickFormatter={(value) => `#${value}`}
                />

                <YAxis
                  domain={[1, 4]}
                  ticks={[1, 2, 3, 4]}
                  allowDecimals={false}
                  width={90}
                  tick={{ fontSize: 12 }}
                  tickFormatter={(value) =>
                    difficultyLabels[value] ?? ''
                  }
                />

                <Tooltip
                  content={({ active, payload }) => {
                    if (!active || !payload?.length) {
                      return null
                    }

                    const mission = payload[0].payload

                    return (
                      <div className="max-w-xs rounded-xl border border-orange-200 bg-white p-4 shadow-lg">
                        <p className="text-xs font-semibold uppercase tracking-wide text-orange-600">
                          Adventure #{mission.adventure}
                        </p>

                        <h4 className="mt-1 font-bold text-slate-800">
                          {mission.title}
                        </h4>

                        <p className="mt-1 text-sm text-slate-500">
                          {mission.date}
                        </p>

                        <div className="my-3 border-t border-slate-200" />

                        <p className="font-bold text-orange-700">
                          Difficulty: {mission.difficultyLabel}
                        </p>

                        <p className="mt-1 text-sm text-slate-600">
                          Reading Level: {mission.readingLevel}
                        </p>

                        <p className="mt-1 text-sm text-slate-600">
                          Accuracy: {mission.accuracy}%
                        </p>

                        <p className="mt-1 text-sm text-slate-600">
                          Correct answers: {mission.correctAnswers}
                          {' / '}
                          {mission.totalQuestions}
                        </p>
                      </div>
                    )
                  }}
                />

                <Line
                  type="stepAfter"
                  dataKey="difficulty"
                  stroke="#ea580c"
                  strokeWidth={3}
                  dot={{
                    r: 5,
                    fill: '#ea580c',
                  }}
                  activeDot={{
                    r: 8,
                  }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-6 rounded-xl border border-orange-100 bg-orange-50 p-4">
            <h4 className="font-bold text-orange-900">
              💡 Understanding difficulty changes
            </h4>

            <p className="mt-2 text-sm leading-relaxed text-orange-800">
              Difficulty may increase, decrease, or remain the
              same as the Academy adapts to your child's
              learning needs. A decrease in difficulty is not
              a failure. It provides an opportunity to practise
              and strengthen important skills before moving
              forward.
            </p>
          </div>
        </>
      )}
    </section>
  )
}

export default DifficultyProgressionChart