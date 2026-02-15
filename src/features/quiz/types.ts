export type Question = {
  category: string
  type: 'multiple'
  difficulty: 'easy' | 'medium' | 'hard'
  question: string
  correct_answer: string
  incorrect_answers: string[]
}

export type QuizConfig = {
  amount: number
  difficulty?: 'easy' | 'medium' | 'hard'
  categoryId?: number
}

export type UserInfo = { name: string; email: string }

export type QuizState = { currentIndex: number; answers: string[]; startedAt: number }

export type QuizResult = {
  score0to100: number
  correct: number
  total: number
  elapsedMs: number
  details: Array<{ q: string; your: string; correct: string }>
}

export type Category = { id: number; name: string }


