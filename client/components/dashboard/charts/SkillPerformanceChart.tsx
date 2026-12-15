import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts'

import type { MissionHistoryEntry } from '../../../data/missionHistory'
import type { LearningSkill } from '../../../data/learningProfile'

type SkillPerformanceChartProps = {
  history: MissionHistoryEntry[]
}

const skills: { id: LearningSkill; label: string }[] = [
  {
    id: 'reading-comprehension',
    label: 'Reading Comprehension',
  },
  {
    id: 'vocabulary',
    label: 'Vocabulary',
  },
  {
    id: 'inference',
    label: 'Inference',
  },
  {
    id: 'sequencing',
    label: 'Sequencing',
  },
  {
    id: 'sentence-building',
    label: 'Sentence Building',
  },
]

function getSkillColour(accuracy: number, total: number) {
  if (total === 0) return '#cbd5e1'
  if (total < 4) return '#9333ea'
  if (accuracy >= 85) return '#16a34a'
  if (accuracy >= 70) return '#2563eb'

  return '#f59e0b'
}

function SkillPerformanceChart({
  history,
}: SkillPerformanceChartProps) {
  const chartData = skills.map((skill) => {
    const results = history
      .flatMap((mission) => mission.questionResults)
      .filter((result) => result.skill === skill.id)

    const total = results.length

    const correct = results.filter(
      (result) => result.correct,
    ).length

    const accuracy =
      total > 0 ? Math.round((correct / total) * 100) : 0

    return {
      skill: skill.label,
      total,
      correct,
      accuracy,
      colour: getSkillColour(accuracy, total),
    }
  })

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h3 className="text-xl font-bold text-slate-800">
        🎯 Skill Performance
      </h3>

      <p className="mt-2 text-sm text-slate-500">
        Identify learning strengths and skills that need
        additional practice.
      </p>

      {history.length === 0 ? (
        <div className="mt-6 rounded-xl bg-slate-50 p-6 text-center text-slate-500">
          Complete an adaptive adventure to start tracking
          skill performance.
        </div>
      ) : (
        <>
          <div className="mt-6 h-80 w-full min-w-0">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={chartData}
                layout="vertical"
                margin={{
                  top: 10,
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
                  type="number"
                  domain={[0, 100]}
                  tickFormatter={(value) => `${value}%`}
                />

                <YAxis
                  type="category"
                  dataKey="skill"
                  width={165}
                  tick={{ fontSize: 12 }}
                />

                <Tooltip
                  content={({ active, payload }) => {
                    if (!active || !payload?.length) {
                      return null
                    }

                    const skill = payload[0].payload

                    return (
                      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-lg">
                        <h4 className="font-bold text-slate-800">
                          {skill.skill}
                        </h4>

                        {skill.total === 0 ? (
                          <p className="mt-2 text-slate-500">
                            Not assessed yet
                          </p>
                        ) : (
                          <>
                            <p className="mt-2 font-bold">
                              Accuracy: {skill.accuracy}%
                            </p>

                            <p className="mt-1 text-sm text-slate-600">
                              Correct answers: {skill.correct} /{' '}
                              {skill.total}
                            </p>

                            <p className="mt-2 text-sm text-slate-500">
                              {skill.total < 4
                                ? 'Early assessment — more practice needed to assess performance reliably'
                                : 'At least 4 questions answered'}
                            </p>
                          </>
                        )}
                      </div>
                    )
                  }}
                />

                <Bar
                  dataKey="accuracy"
                  radius={[0, 8, 8, 0]}
                  barSize={28}
                >
                  {chartData.map((entry) => (
                    <Cell
                      key={entry.skill}
                      fill={entry.colour}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

         <div className="mt-4 flex flex-wrap gap-4 text-sm">
  <span className="font-semibold text-green-600">
    ● Strong performance
  </span>

  <span className="font-semibold text-blue-600">
    ● Developing well
  </span>

  <span className="font-semibold text-amber-600">
    ● Needs practice
  </span>

  <span className="font-semibold text-purple-600">
    ● Early assessment
  </span>

  <span className="font-semibold text-slate-400">
    ● Not assessed
  </span>
</div>

          <div className="mt-6 space-y-2">
            {chartData.map((skill) => (
              <div
                key={skill.skill}
                className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-slate-50 px-4 py-3 text-sm"
              >
                <span className="font-medium text-slate-700">
                  {skill.skill}
                </span>

                <span className="text-slate-500">
                  {skill.total === 0
                    ? 'Not assessed'
                    : `${skill.correct} / ${skill.total} correct (${skill.accuracy}%)`}
                </span>
              </div>
            ))}
          </div>
        </>
      )}
    </section>
  )
}

export default SkillPerformanceChart