import { useState } from 'react'
import { useNavigate } from 'react-router'

import { usePlayer } from '../../context/PlayerContext'
import { getNextReadingMissionPlan } from '../../utils/getNextReadingMissionPlan'
import { getReadingMissionSpecification } from '../../utils/getReadingMissionSpecification'
import { generateReadingMission } from '../../utils/generateReadingMission'
import { validateReadingMission } from '../../utils/validateReadingMission'

export default function AdaptiveAdventurePortal() {
  const navigate = useNavigate()

  const {
    learningProfile,
    setGeneratedReadingMission,
  } = usePlayer()

  const [error, setError] = useState<string | null>(null)

  /*
    --------------------------------
    ENTER ADVENTURE PORTAL
    --------------------------------
  */

  function handleEnterPortal() {
    setError(null)

    try {
      // 1. Create an adaptive learning plan
      const missionPlan =
        getNextReadingMissionPlan(learningProfile)

      // 2. Create the mission specification
      const specification =
        getReadingMissionSpecification(
          missionPlan,
          learningProfile.age,
        )

      // 3. Select an adventure variation
      const missionSeed =
        learningProfile.completedReadingMissions

      // 4. Generate the personalised mission
      const mission = generateReadingMission(
        specification,
        missionSeed,
      )

      // 5. Validate the generated mission
      const validation = validateReadingMission(
        mission,
        specification,
      )

      // 6. Prevent invalid missions from starting
      if (!validation.valid) {
        console.error(
          'Adventure validation failed:',
          validation.errors,
        )

        setError(
          'Rex is still preparing your adventure. Please try again soon!',
        )

        return
      }

      // 7. Store the approved mission
      setGeneratedReadingMission(mission)

      // 8. Open the mission player
      navigate('/reading/generated')
    } catch (error) {
      console.error(
        'Adventure Portal error:',
        error,
      )

      setError(
        'Something went wrong opening the portal. Please try again!',
      )
    }
  }

  return (
    <section className="relative mt-12 overflow-hidden rounded-3xl border-4 border-purple-400 bg-gradient-to-br from-indigo-900 via-purple-800 to-indigo-950 p-8 text-center text-white shadow-xl md:p-12">
      <div className="mb-4 animate-pulse text-7xl">
        🌀
      </div>

      <div className="mb-4 inline-flex rounded-full bg-purple-500 px-5 py-2 text-sm font-bold uppercase tracking-widest">
        ✨ Personalised Adventure
      </div>

      <h2 className="text-4xl font-extrabold md:text-5xl">
        Adaptive Adventure Portal
      </h2>

      <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-purple-100 md:text-xl">
        Explorer Zeke, a mysterious portal has appeared
        in Reading Forest!
      </p>

      <p className="mx-auto mt-3 max-w-2xl text-lg text-purple-200">
        Enter the portal to discover a special adventure
        created just for you.
      </p>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <span className="rounded-full bg-white/15 px-5 py-3 font-bold">
          📚 Personalised Stories
        </span>

        <span className="rounded-full bg-white/15 px-5 py-3 font-bold">
          🧠 Learning Challenges
        </span>

        <span className="rounded-full bg-white/15 px-5 py-3 font-bold">
          ⭐ Earn Stars
        </span>
      </div>

      <button
        type="button"
        onClick={handleEnterPortal}
        className="mt-10 rounded-2xl bg-gradient-to-r from-amber-400 to-yellow-300 px-10 py-5 text-xl font-extrabold text-purple-950 shadow-lg transition duration-300 hover:scale-105 hover:shadow-2xl active:scale-95"
      >
        🌀 Enter Adventure Portal
      </button>

      {error && (
        <div
          role="alert"
          className="mx-auto mt-6 max-w-xl rounded-2xl border-2 border-amber-300 bg-white/10 p-5"
        >
          <p className="text-3xl">🦖</p>

          <p className="mt-2 font-bold text-amber-200">
            {error}
          </p>
        </div>
      )}
    </section>
  )
}