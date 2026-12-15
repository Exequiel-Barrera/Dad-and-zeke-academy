import { useState } from 'react'

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

import type { MissionHistoryEntry } from '../../../data/missionHistory'

type LearningActivityChartProps = {
  history: MissionHistoryEntry[]
}

type ActivityPeriod = 7 | 30

function getLocalDateKey(date: Date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

function LearningActivityChart({
  history,
}: LearningActivityChartProps) {
  const [period, setPeriod] = useState<ActivityPeriod>(7)

  const today = new Date()

  const chartData = Array.from({ length: period }, (_, index) => {
    const date = new Date(today)

    date.setDate(today.getDate() - (period - 1 - index))

    const dateKey = getLocalDateKey(date)

    const dailyMissions = history.filter(
      (mission) =>
        getLocalDateKey(new Date(mission.completedAt)) === dateKey,
    )

    return {
      date: dateKey,

      label: date.toLocaleDateString('en-NZ', {
        day: 'numeric',
        month: 'short',
      }),

      fullDate: date.toLocaleDateString('en-NZ', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }),

      adventures: dailyMissions.length,
    }
  })

  const totalAdventures = chartData.reduce(
    (total, day) => total + day.adventures,
    0,
  )

  const activeDays = chartData.filter(
    (day) => day.adventures > 0,
  ).length

  const averagePerActiveDay =
    activeDays > 0
      ? (totalAdventures / activeDays).toFixed(1)
      : '0.0'

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h3 className="text-xl font-bold text-slate-800">
            📅 Learning Activity
          </h3>

          <p className="mt-2 text-sm text-slate-500">
            Track learning consistency and completed adventures
            over time.
          </p>
        </div>

        <div className="flex gap-1 rounded-xl bg-slate-100 p-1">
          <button
            type="button"
            aria-pressed={period === 7}
            onClick={() => setPeriod(7)}
            className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
              period === 7
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-200'
            }`}
          >
            Last 7 days
          </button>

          <button
            type="button"
            aria-pressed={period === 30}
            onClick={() => setPeriod(30)}
            className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
              period === 30
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-200'
            }`}
          >
            Last 30 days
          </button>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-blue-100 bg-blue-50 p-4">
          <p className="text-sm font-semibold text-blue-700">
            🚀 Adventures Completed
          </p>

          <p className="mt-2 text-3xl font-black text-blue-900">
            {totalAdventures}
          </p>

          <p className="mt-1 text-xs text-blue-600">
            During the last {period} days
          </p>
        </div>

        <div className="rounded-xl border border-green-100 bg-green-50 p-4">
          <p className="text-sm font-semibold text-green-700">
            📅 Active Learning Days
          </p>

          <p className="mt-2 text-3xl font-black text-green-900">
            {activeDays}
            <span className="text-lg font-medium">
              {' '}/ {period}
            </span>
          </p>

          <p className="mt-1 text-xs text-green-600">
            Days with completed adventures
          </p>
        </div>

        <div className="rounded-xl border border-purple-100 bg-purple-50 p-4">
          <p className="text-sm font-semibold text-purple-700">
            📊 Average per Active Day
          </p>

          <p className="mt-2 text-3xl font-black text-purple-900">
            {averagePerActiveDay}
          </p>

          <p className="mt-1 text-xs text-purple-600">
            Adventures per active learning day
          </p>
        </div>
      </div>

      <div className="mt-6 h-72 w-full min-w-0">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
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
              dataKey="label"
              tick={{ fontSize: 12 }}
              interval={period === 7 ? 0 : 4}
            />

            <YAxis
              allowDecimals={false}
              domain={[0, (dataMax: number) => Math.max(1, dataMax + 1)]}
            />

            <Tooltip
              cursor={{ fill: '#eff6ff' }}
              content={({ active, payload }) => {
                if (!active || !payload?.length) {
                  return null
                }

                const day = payload[0].payload

                return (
                  <div className="max-w-xs rounded-xl border border-blue-200 bg-white p-4 shadow-lg">
                    <h4 className="font-bold text-slate-800">
                      {day.fullDate}
                    </h4>

                    <p className="mt-2 font-semibold text-blue-700">
                      Adventures completed: {day.adventures}
                    </p>

                    {day.adventures === 0 && (
                      <p className="mt-1 text-sm text-slate-500">
                        No completed adventures recorded.
                      </p>
                    )}
                  </div>
                )
              }}
            />

            <Bar
              dataKey="adventures"
              fill="#2563eb"
              radius={[6, 6, 0, 0]}
              maxBarSize={45}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {totalAdventures === 0 && (
        <div className="mt-4 rounded-xl bg-slate-50 p-4 text-center text-sm text-slate-500">
          No completed adaptive adventures recorded during
          this period.
        </div>
      )}

      <p className="mt-4 text-xs text-slate-400">
        Activity is calculated from recorded adaptive
        adventures using local calendar dates.
      </p>
    </section>
  )
}

export default LearningActivityChart