import { useMemo, useRef, useState } from 'react'
import { Link } from 'react-router'

import {
  usePlayer,
  type ReadingQuestionResult,
} from '../context/PlayerContext'

export default function GeneratedReadingMission() {
 
const {
  generatedReadingMission,
  completeGeneratedReadingMission,
} = usePlayer()

  const [currentPageIndex, setCurrentPageIndex] =
    useState(0)

 const [stage, setStage] = useState<
  'story' | 'questions' | 'complete'
>('story')

const [currentQuestionIndex, setCurrentQuestionIndex] =
  useState(0)

const [selectedAnswerIndex, setSelectedAnswerIndex] =
  useState<number | null>(null)

const [firstAttemptResults, setFirstAttemptResults] =
  useState<Record<string, boolean>>({})

const [starsEarned, setStarsEarned] = useState(0)

const hasRecordedResults = useRef(false)
  
const shuffledQuestions = useMemo(() => {
  if (!generatedReadingMission) {
    return []
  }

  return generatedReadingMission.questions.map(
    (question) => {
      const choices = question.choices.map(
        (choice, originalIndex) => ({
          text: choice,
          originalIndex,
        }),
      )

      for (let i = choices.length - 1; i > 0; i--) {
        const j = Math.floor(
          Math.random() * (i + 1),
        )

        ;[choices[i], choices[j]] = [
          choices[j],
          choices[i],
        ]
      }

      return {
        ...question,
        shuffledChoices: choices,
      }
    },
  )
}, [generatedReadingMission])
  /*
    NO MISSION SELECTED
  */

  if (!generatedReadingMission) {
    return (
      <main className="min-h-screen bg-sky-50 px-6 py-10">
        <div className="mx-auto max-w-5xl">
          <div className="rounded-3xl border-4 border-orange-300 bg-white p-8 shadow-lg">

            <div className="text-5xl">🦖</div>

            <h1 className="mt-4 text-4xl font-black text-slate-900">
              No Mission Selected
            </h1>

            <p className="mt-4 text-xl text-slate-600">
              Choose a validated reading mission
              before starting the adventure.
            </p>

            <Link
              to="/reading"
              className="mt-8 inline-block rounded-2xl bg-green-700 px-6 py-4 font-bold text-white"
            >
              ← Back to Reading Forest
            </Link>

          </div>
        </div>
      </main>
    )
  }

  /*
    CURRENT MISSION INFORMATION
  */

  const mission = generatedReadingMission

  const totalQuestions = mission.questions.length

const currentQuestion =
  shuffledQuestions[currentQuestionIndex]
  const isAnswerCorrect =
  selectedAnswerIndex ===
  currentQuestion?.correctAnswerIndex

const isLastQuestion =
  currentQuestionIndex === totalQuestions - 1

const questionProgressPercent =
  ((currentQuestionIndex + 1) / totalQuestions) * 100

  const totalPages = mission.storyPages.length

  const currentPage =
    mission.storyPages[currentPageIndex]

  const isLastPage =
    currentPageIndex === totalPages - 1

  const progressPercent =
    ((currentPageIndex + 1) / totalPages) * 100

  /*
    STORY NAVIGATION
  */

  function handleNextPage() {
    if (isLastPage) {
      setStage('questions')
      return
    }

    setCurrentPageIndex(
      (current) => current + 1,
    )
  }

  function handlePreviousPage() {
    setCurrentPageIndex(
      (current) => Math.max(0, current - 1),
    )
  }
/*
  --------------------------------
  QUESTION HANDLERS
  --------------------------------
*/

function handleAnswer(originalIndex: number) {
  if (!currentQuestion || selectedAnswerIndex !== null) {
    return
  }

  const correct =
    originalIndex ===
    currentQuestion.correctAnswerIndex

  setSelectedAnswerIndex(originalIndex)

  setFirstAttemptResults((previous) => {
    if (currentQuestion.id in previous) {
      return previous
    }

    return {
      ...previous,
      [currentQuestion.id]: correct,
    }
  })
}

function handleRetryQuestion() {
  setSelectedAnswerIndex(null)
}

function handleNextQuestion() {
  if (!isAnswerCorrect) {
    return
  }

  if (isLastQuestion) {
    if (hasRecordedResults.current) {
      return
    }

    const allQuestionsAnswered =
      mission.questions.every(
        (question) =>
          typeof firstAttemptResults[question.id] ===
          'boolean',
      )

    if (!allQuestionsAnswered) {
      console.error(
        'Cannot record mission: missing question results',
      )
      return
    }

    const results: ReadingQuestionResult[] =
      mission.questions.map((question) => ({
        skill: question.skill,
        correct:
          firstAttemptResults[question.id] === true,
      }))

 hasRecordedResults.current = true

const earnedStars =
  completeGeneratedReadingMission(results)

setStarsEarned(earnedStars)

setStage('complete')

return
  }

  setCurrentQuestionIndex(
    (current) => current + 1,
  )

  setSelectedAnswerIndex(null)
}
  /*
    QUESTIONS STAGE

    Temporary confirmation screen.
    We will build the actual questions next.
  */

  /*
  --------------------------------
  INTERACTIVE QUESTION PLAYER
  --------------------------------
*/

if (stage === 'questions' && currentQuestion) {
  return (
    <main className="min-h-screen bg-gradient-to-b from-purple-100 to-sky-100 px-4 py-10">

      <div className="mx-auto max-w-4xl">

        {/* QUESTION HEADER */}

        <header className="text-center">

          <div className="text-7xl">🧠</div>

          <p className="mt-4 font-black uppercase tracking-widest text-purple-700">
            Reading Challenge
          </p>

          <h1 className="mt-3 text-4xl font-black text-purple-950">
            Great reading, Explorer Zeke!
          </h1>

          <p className="mt-4 text-xl text-slate-700">
            Let&apos;s see what you remember
            about the adventure.
          </p>

        </header>

        {/* QUESTION PROGRESS */}

        <div className="mt-8 rounded-3xl bg-white p-5 shadow-md">

          <div className="flex justify-between font-bold text-purple-900">

            <span>🧠 Question Progress</span>

            <span>
              Question {currentQuestionIndex + 1} of {totalQuestions}
            </span>

          </div>

          <div className="mt-4 h-5 overflow-hidden rounded-full bg-purple-100">

            <div
              className="h-full rounded-full bg-purple-500 transition-all duration-500"
              style={{
                width: `${questionProgressPercent}%`,
              }}
            />

          </div>

        </div>

        {/* QUESTION CARD */}

        <section className="mt-8 rounded-[2.5rem] border-4 border-purple-300 bg-white p-8 shadow-xl md:p-12">

          <div className="text-center text-6xl">
            🦖
          </div>

          <h2 className="mt-6 text-center text-3xl font-black leading-relaxed text-slate-900">

            {currentQuestion.question}

          </h2>

          {/* ANSWER CHOICES */}

          <div className="mt-8 space-y-4">

            {currentQuestion.shuffledChoices.map(
              (choice) => {
                const isSelected =
                  selectedAnswerIndex ===
                  choice.originalIndex

                const isCorrectChoice =
                  choice.originalIndex ===
                  currentQuestion.correctAnswerIndex

                let buttonStyle =
                  'border-slate-200 bg-slate-50 text-slate-800 hover:border-purple-400 hover:bg-purple-50'

                if (isSelected) {
                  buttonStyle = isCorrectChoice
                    ? 'border-green-500 bg-green-100 text-green-900'
                    : 'border-orange-400 bg-orange-100 text-orange-900'
                }

                return (
                  <button
                    key={choice.originalIndex}
                    type="button"
                    disabled={selectedAnswerIndex !== null}
                    onClick={() =>
                      handleAnswer(
                        choice.originalIndex,
                      )
                    }
                    className={`w-full rounded-2xl border-4 p-6 text-left text-xl font-bold transition enabled:hover:scale-[1.02] disabled:cursor-default ${buttonStyle}`}
                  >
                    {choice.text}
                  </button>
                )
              },
            )}

          </div>

          {/* ANSWER FEEDBACK */}

          {selectedAnswerIndex !== null && (
            <div
              role="status"
              className={`mt-8 rounded-3xl p-6 ${
                isAnswerCorrect
                  ? 'bg-green-100 text-green-900'
                  : 'bg-orange-100 text-orange-900'
              }`}
            >

              <div className="text-4xl">
                {isAnswerCorrect ? '🎉' : '💪'}
              </div>

              <h3 className="mt-3 text-2xl font-black">

                {isAnswerCorrect
                  ? 'Amazing work, Zeke!'
                  : 'Good try, Explorer!'}

              </h3>

              <p className="mt-3 text-lg leading-relaxed">

                {isAnswerCorrect
                  ? currentQuestion.evidence.explanation
                  : 'Take your time and think about what happened in the story. You can try again!'}

              </p>

            </div>
          )}

        </section>

        {/* QUESTION NAVIGATION */}

        <div className="mt-8 flex justify-end">

          {selectedAnswerIndex !== null &&
            !isAnswerCorrect && (
              <button
                type="button"
                onClick={handleRetryQuestion}
                className="rounded-2xl bg-orange-600 px-8 py-4 text-xl font-bold text-white shadow-md transition hover:scale-105 hover:bg-orange-700"
              >
                🔄 Try Again
              </button>
            )}

          {selectedAnswerIndex !== null &&
            isAnswerCorrect && (
              <button
                type="button"
                onClick={handleNextQuestion}
                className="rounded-2xl bg-green-700 px-8 py-4 text-xl font-bold text-white shadow-md transition hover:scale-105 hover:bg-green-800"
              >

                {isLastQuestion
                  ? '🏆 Finish Adventure'
                  : 'Next Question →'}

              </button>
            )}

        </div>

      </div>

    </main>
  )
}

/*
  --------------------------------
  ADVENTURE COMPLETION
  --------------------------------
*/

if (stage === 'complete') {
  const correctFirstAttempts =
    Object.values(firstAttemptResults).filter(
      (correct) => correct,
    ).length

  const accuracy =
    Math.round(
      (correctFirstAttempts / totalQuestions) * 100,
    )

  return (
    <main className="min-h-screen bg-gradient-to-b from-yellow-100 to-green-100 px-4 py-10">

      <div className="mx-auto max-w-4xl rounded-[2.5rem] border-4 border-yellow-400 bg-white p-10 text-center shadow-xl">

        <div className="text-8xl">🏆</div>

        <h1 className="mt-6 text-5xl font-black text-green-950">
          Adventure Complete!
        </h1>

        <p className="mt-5 text-2xl font-bold text-slate-700">
          Fantastic work, Explorer Zeke!
        </p>

        <p className="mt-4 text-xl text-slate-600">
          You have completed:
        </p>

        <h2 className="mt-3 text-3xl font-black text-green-800">
          {mission.title}
        </h2>

        {/* MISSION RESULTS */}

          <div className="mt-10 grid gap-5 sm:grid-cols-3">

          <div className="rounded-3xl bg-green-100 p-6">

            <p className="text-lg font-black text-green-800">
              Questions Completed
            </p>

            <p className="mt-3 text-5xl font-black text-green-950">
              {totalQuestions}/{totalQuestions}
            </p>

          </div>

          <div className="rounded-3xl bg-purple-100 p-6">

            <p className="text-lg font-black text-purple-800">
              First Attempt Accuracy
            </p>

            <p className="mt-3 text-5xl font-black text-purple-950">
  {accuracy}%
</p>

</div>

{/* STARS EARNED */}

<div className="rounded-3xl bg-yellow-100 p-6">

  <p className="text-lg font-black text-yellow-800">
    ⭐ Stars Earned
  </p>

  <p className="mt-3 text-5xl font-black text-yellow-900">
    +{starsEarned}
  </p>

</div>

</div>

        <div className="mt-8 rounded-3xl bg-yellow-100 p-6">

          <p className="text-2xl font-black text-yellow-900">
            🌟 Every adventure makes you a better reader!
          </p>

        </div>

        <Link
          to="/reading"
          className="mt-10 inline-block rounded-2xl bg-green-700 px-8 py-4 text-xl font-bold text-white transition hover:scale-105 hover:bg-green-800"
        >
          🌳 Return to Reading Forest
        </Link>

      </div>

    </main>
  )
}
  /*
    STORY PLAYER
  */

  return (
    <main className="min-h-screen bg-gradient-to-b from-green-100 to-sky-100 px-4 py-10">

      <div className="mx-auto max-w-4xl">

        {/* MISSION HEADER */}

        <header className="text-center">

          <div className="text-7xl">🦖</div>

          <p className="mt-4 font-black uppercase tracking-widest text-green-700">
            Adaptive Reading Adventure
          </p>

          <h1 className="mt-3 text-4xl font-black text-green-950 md:text-5xl">
            {mission.title}
          </h1>

        </header>

        {/* PROGRESS */}

        <div className="mt-8 rounded-3xl bg-white p-5 shadow-md">

          <div className="flex justify-between font-bold text-green-900">
            <span>📖 Story Progress</span>

            <span>
              Page {currentPageIndex + 1} of {totalPages}
            </span>
          </div>

          <div className="mt-4 h-5 overflow-hidden rounded-full bg-green-100">

            <div
              className="h-full rounded-full bg-green-500 transition-all duration-500"
              style={{
                width: `${progressPercent}%`,
              }}
            />

          </div>

        </div>

        {/* STORY CARD */}

        <article className="mt-8 rounded-[2.5rem] border-4 border-green-300 bg-white p-8 shadow-xl md:p-12">

          <div className="text-center text-7xl">
            🌳
          </div>

          <p className="mt-6 text-center text-sm font-black uppercase tracking-widest text-green-700">
            Story Page {currentPage.pageNumber}
          </p>

          <p className="mt-6 text-2xl font-semibold leading-relaxed text-slate-800 md:text-3xl">
            {currentPage.text}
          </p>

        </article>

        {/* NAVIGATION BUTTONS */}

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">

          <button
            type="button"
            onClick={handlePreviousPage}
            disabled={currentPageIndex === 0}
            className="rounded-2xl bg-slate-700 px-8 py-4 text-xl font-bold text-white transition hover:scale-105 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:scale-100"
          >
            ← Previous
          </button>

          <button
            type="button"
            onClick={handleNextPage}
            className="rounded-2xl bg-green-700 px-8 py-4 text-xl font-bold text-white shadow-md transition hover:scale-105 hover:bg-green-800"
          >
            {isLastPage
              ? '🧠 Start Questions'
              : 'Next Page →'}
          </button>

        </div>

      </div>

    </main>
  )
}