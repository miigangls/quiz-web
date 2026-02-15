import { atom } from 'jotai'
import type { QuizConfig, QuizResult, QuizState, UserInfo } from '../../features/quiz/types'

export const userAtom = atom<UserInfo | null>(null)

export const configAtom = atom<QuizConfig>({ amount: 5 })

export const quizAtom = atom<QuizState>({ currentIndex: 0, answers: [], startedAt: 0 })

export const resultsAtom = atom<QuizResult | null>(null)


