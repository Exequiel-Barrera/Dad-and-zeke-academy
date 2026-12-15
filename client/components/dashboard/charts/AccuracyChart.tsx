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

type AccuracyChartProps = {
  history: MissionHistoryEntry[]
}

function AccuracyChart({ history }: AccuracyChartProps) {
  const chartData = [...history]
  .reverse()
  .map((mission, index) => ({
    adventure: index + 1,
    title: mission.missionTitle,
    accuracy: Math.round(mission.accuracy * 100),
    date: new Date(mission.completedAt).toLocaleDateString('en-NZ'),
    correctAnswers: mission.correctAnswers,
    totalQuestions: mission.totalQuestions,
    readingLevel: mission.readingLevel,
    difficulty: mission.difficulty,
    starsEarned: mission.starsEarned,
  }))

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h3 className="text-xl font-bold text-slate-800">
        📈 Accuracy Over Time
      </h3>

      <p className="mt-2 text-sm text-slate-500">
        Track reading accuracy across completed adventures.
      </p>

      {chartData.length === 0 ? (
        <div className="mt-6 rounded-xl bg-slate-50 p-6 text-center text-slate-500">
          Complete an adaptive adventure to start tracking accuracy.
        </div>
      ) : (
        <div className="mt-6 h-72 w-full min-w-0">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={chartData}
              margin={{
                top: 15,
                right: 20,
                left: 0,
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
                domain={[0, 100]}
                ticks={[0, 25, 50, 75, 100]}
                tickFormatter={(value) => `${value}%`}
              />

             <Tooltip
  content={({ active, payload }) => {
    if (!active || !payload?.length) {
      return null
    }

    const mission = payload[0].payload

    return (
      <div className="max-w-xs rounded-xl border border-indigo-200 bg-white p-4 shadow-lg">
        <p className="text-xs font-semibold uppercase tracking-wide text-indigo-600">
          Adventure #{mission.adventure}
        </p>

        <h4 className="mt-1 font-bold text-slate-800">
          {mission.title}
        </h4>

        <p className="mt-1 text-sm text-slate-500">
          {mission.date}
        </p>

        <div className="my-3 border-t border-slate-200" />

        <div className="space-y-2 text-sm text-slate-700">
          <p>
            Accuracy:{' '}
            <span className="font-bold text-indigo-700">
              {mission.accuracy}%
            </span>
          </p>

          <p>
            Correct answers: {mission.correctAnswers} /{' '}
            {mission.totalQuestions}
          </p>

          <p>
            Reading level: {mission.readingLevel}
          </p>

          <p className="capitalize">
            Difficulty: {mission.difficulty.replace(/-/g, ' ')}
          </p>

          <p className="font-semibold text-amber-600">
            ⭐ {mission.starsEarned} stars earned
          </p>
        </div>
      </div>
    )
  }}
/>

              <Line
                type="linear"
                dataKey="accuracy"
                stroke="#4f46e5"
                strokeWidth={3}
                dot={{
                  r: 5,
                  fill: '#4f46e5',
                }}
                activeDot={{ r: 8 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </section>
  )
}

export default AccuracyChart