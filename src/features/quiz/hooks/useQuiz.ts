import { useAtom } from 'jotai'
import { useMemo } from 'react'
import { useQuery } from '@tanstack/react-query'
import { configAtom, quizAtom } from '../../../app/store/atoms'
import { getQuestions } from '../api/quiz.service'
import type { Question } from '../types'
import { shuffleArray } from '../utils/shuffle'

function decodeHtml(input: string): string {
  const textarea = document.createElement('textarea')
  textarea.innerHTML = input
  return textarea.value
}

export function useQuizData() {
  const [config] = useAtom(configAtom)
  const query = useQuery({
    queryKey: ['questions', config],
    queryFn: () => getQuestions(config),
    enabled: !!config?.amount,
  })

  const normalized = useMemo(() => {
    if (!query.data) return [] as Array<{
      question: string
      options: string[]
      correct: string
    }>

    return query.data.map((q: Question) => {
      const decodedQuestion = decodeHtml(q.question)
      const options = shuffleArray([
        decodeHtml(q.correct_answer),
        ...q.incorrect_answers.map((o) => decodeHtml(o)),
      ])
      const correct = decodeHtml(q.correct_answer)
      return { question: decodedQuestion, options, correct }
    })
  }, [query.data])

  return { ...query, questions: normalized }
}

export function useQuizState(total: number) {
  const [quiz, setQuiz] = useAtom(quizAtom)

  function selectAnswer(answer: string) {
    setQuiz((prev) => {
      const nextAnswers = prev.answers.slice()
      nextAnswers[prev.currentIndex] = answer
      return { ...prev, answers: nextAnswers }
    })
  }

  function goNext() {
    setQuiz((prev) => ({ ...prev, currentIndex: Math.min(total - 1, prev.currentIndex + 1) }))
  }

  function goPrev() {
    setQuiz((prev) => ({ ...prev, currentIndex: Math.max(0, prev.currentIndex - 1) }))
  }

  function reset(newTotal: number) {
    setQuiz({ currentIndex: 0, answers: Array(newTotal).fill(''), startedAt: Date.now() })
  }

  return { quiz, selectAnswer, goNext, goPrev, reset }
}


