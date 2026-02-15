import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAtom } from 'jotai'
import { configAtom, resultsAtom, userAtom } from '../app/store/atoms'
import { useQuizData, useQuizState } from '../features/quiz/hooks/useQuiz'
import ProgressBar from '../features/quiz/components/ProgressBar'
import QuestionCard from '../features/quiz/components/QuestionCard'

export default function QuizPage() {
  const navigate = useNavigate()
  const [config] = useAtom(configAtom)
  const { questions, isLoading, isError } = useQuizData()

  const total = questions.length || config.amount || 0
  const { quiz, selectAnswer, goNext, goPrev, reset } = useQuizState(total)

  useEffect(() => {
    if (!config?.amount) navigate('/')
  }, [config?.amount, navigate])

  useEffect(() => {
    if (total > 0 && quiz.answers.length !== total) {
      reset(total)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [total])

  const [now, setNow] = useState(Date.now())
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])

  const elapsedMs = useMemo(() => Math.max(0, now - (quiz.startedAt || Date.now())), [now, quiz.startedAt])
  const mm = String(Math.floor(elapsedMs / 60000)).padStart(2, '0')
  const ss = String(Math.floor((elapsedMs % 60000) / 1000)).padStart(2, '0')

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [, setResults] = useAtom(resultsAtom)
  const [user] = useAtom(userAtom)

  function handleSubmit() {
    if (isSubmitting) return
    setIsSubmitting(true)

    const details = questions.map((q, i) => ({
      q: q.question,
      your: quiz.answers[i] || '',
      correct: q.correct,
    }))
    const correct = details.filter((d) => d.your === d.correct).length
    const totalQ = details.length
    const score0to100 = Math.round((correct / Math.max(1, totalQ)) * 100)
    const result = {
      score0to100,
      correct,
      total: totalQ,
      elapsedMs,
      details,
    }

    try {
      const key = 'quiz-web/results'
      const prev = JSON.parse(localStorage.getItem(key) || '[]')
      prev.push({ date: new Date().toISOString(), user, config, result })
      localStorage.setItem(key, JSON.stringify(prev))
    } catch (e) {
      // eslint-disable-next-line no-console
      console.warn('No se pudo persistir el resultado en localStorage', e)
    }

    setResults(result)
    navigate('/results')
  }

  if (isLoading) return <div className="p-6">Cargando preguntas...</div>
  if (isError) return <div className="p-6 text-red-600">Error al cargar preguntas.</div>
  if (!questions.length) return <div className="p-6">Sin preguntas disponibles.</div>

  const current = questions[quiz.currentIndex]

  return (
    <div className="max-w-3xl mx-auto p-4 space-y-4">
      <div className="flex items-center justify-between">
        <ProgressBar current={quiz.currentIndex} total={total} />
        <div className="font-mono tabular-nums ml-4">{mm}:{ss}</div>
      </div>

      <QuestionCard
        question={current.question}
        options={current.options}
        selected={quiz.answers[quiz.currentIndex]}
        onSelect={selectAnswer}
      />

      <div className="flex gap-2 justify-between pt-2">
        <button
          type="button"
          onClick={goPrev}
          disabled={quiz.currentIndex === 0}
          className="px-4 py-2 border rounded disabled:opacity-60"
        >
          Anterior
        </button>
        {quiz.currentIndex < total - 1 ? (
          <button
            type="button"
            onClick={goNext}
            className="px-4 py-2 bg-blue-600 text-white rounded"
          >
            Siguiente
          </button>
        ) : (
          <button
            type="button"
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="px-4 py-2 bg-green-600 text-white rounded disabled:opacity-60"
          >
            Enviar
          </button>
        )}
      </div>
    </div>
  )
}
