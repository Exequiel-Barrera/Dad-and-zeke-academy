import type { MissionHistoryEntry } from '../../data/missionHistory'
import AccuracyChart from './charts/AccuracyChart'
import ReadingLevelChart from './charts/ReadingLevelChart'
import SkillPerformanceChart from './charts/SkillPerformanceChart'
import LearningActivityChart from './charts/LearningActivityChart'
import DifficultyProgressionChart from './charts/DifficultyProgressionChart'

type LearningAnalyticsProps = {
  history: MissionHistoryEntry[]
}

function LearningAnalytics({ history }: LearningAnalyticsProps) {
  return (
    <section className="rounded-[2rem] border-4 border-indigo-200 bg-indigo-50 p-6 shadow-md md:p-8">
      <h2 className="text-3xl font-black text-indigo-950">
        📊 Learning Analytics
      </h2>

      <p className="mt-3 max-w-3xl text-lg text-indigo-800">
        Discover learning patterns, track progress over time,
        and identify opportunities for improvement.
      </p>

      <div className="mt-6 grid grid-cols-1 gap-6">
    <AccuracyChart history={history} />

    <ReadingLevelChart history={history} />

    <SkillPerformanceChart history={history} />

    <LearningActivityChart history={history} />

    <DifficultyProgressionChart history={history} />
</div>
    </section>
  )
}


export default LearningAnalytics