import { axios } from '../../../lib/axios'
import type { Question, Category, QuizConfig } from '../types'

export type CategoryResponse = { trivia_categories: Array<{ id: number; name: string }> }

export async function getCategories(): Promise<Category[]> {
  const res = await axios.get<CategoryResponse>('/api_category.php')
  return res.data.trivia_categories
}

export type QuestionsResponse = {
  response_code: number
  results: Question[]
}

export async function getQuestions(config: QuizConfig): Promise<Question[]> {
  const params: Record<string, string | number> = {
    amount: Math.min(50, Math.max(1, config.amount)),
    type: 'multiple',
  }
  if (config.difficulty) params.difficulty = config.difficulty
  if (config.categoryId) params.category = config.categoryId

  const res = await axios.get<QuestionsResponse>('/api.php', { params })
  return res.data.results
}


