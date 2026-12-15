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

type ReadingLevelChartProps = {
  history: MissionHistoryEntry[]
}

function ReadingLevelChart({ history }: ReadingLevelChartProps) {
  const chartData = [...history]
    .reverse()
    .map((mission, index) => ({
      adventure: index + 1,
      title: mission.missionTitle,
      readingLevel: mission.readingLevel,
      date: new Date(mission.completedAt).toLocaleDateString('en-NZ'),
    }))

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h3 className="text-xl font-bold text-slate-800">
        🌱 Reading Level Progression
      </h3>

      <p className="mt-2 text-sm text-slate-500">
        Follow reading level progression across completed adventures.
      </p>

      {chartData.length === 0 ? (
        <div className="mt-6 rounded-xl bg-slate-50 p-6 text-center text-slate-500">
          Complete an adaptive adventure to start tracking reading levels.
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
                allowDecimals={false}
                domain={[1, 'dataMax + 1']}
                tickFormatter={(value) => `Lv. ${value}`}
              />

              <Tooltip
                content={({ active, payload }) => {
                  if (!active || !payload?.length) {
                    return null
                  }

                  const mission = payload[0].payload

                  return (
                    <div className="max-w-xs rounded-xl border border-green-200 bg-white p-4 shadow-lg">
                      <p className="text-xs font-semibold uppercase tracking-wide text-green-600">
                        Adventure #{mission.adventure}
                      </p>

                      <h4 className="mt-1 font-bold text-slate-800">
                        {mission.title}
                      </h4>

                      <p className="mt-1 text-sm text-slate-500">
                        {mission.date}
                      </p>

                      <div className="my-3 border-t border-slate-200" />

                      <p className="font-bold text-green-700">
                        Reading Level: {mission.readingLevel}
                      </p>
                    </div>
                  )
                }}
              />

              <Line
                type="stepAfter"
                dataKey="readingLevel"
                stroke="#16a34a"
                strokeWidth={3}
                dot={{
                  r: 5,
                  fill: '#16a34a',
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

export default ReadingLevelChart