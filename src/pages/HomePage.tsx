import type { FormEvent } from 'react'
import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAtom } from 'jotai'
import { useQuery } from '@tanstack/react-query'
import { configAtom, quizAtom, userAtom } from '../app/store/atoms'
import { getCategories } from '../features/quiz/api/quiz.service'
import type { QuizConfig } from '../features/quiz/types'

export default function HomePage() {
  const navigate = useNavigate()
  const [, setUser] = useAtom(userAtom)
  const [, setConfig] = useAtom(configAtom)
  const [, setQuiz] = useAtom(quizAtom)

  const { data: categories, isLoading, isError } = useQuery({
    queryKey: ['categories'],
    queryFn: getCategories,
  })

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [amount, setAmount] = useState(5)
  const [difficulty, setDifficulty] = useState<QuizConfig['difficulty']>()
  const [categoryId, setCategoryId] = useState<number | undefined>(undefined)

  const emailValid = useMemo(() => /.+@.+\..+/.test(email), [email])
  const formValid = name.trim().length > 1 && emailValid

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    if (!formValid) return

    const config: QuizConfig = { amount, difficulty, categoryId }
    setUser({ name: name.trim(), email: email.trim() })
    setConfig(config)
    setQuiz({ currentIndex: 0, answers: Array(amount).fill(''), startedAt: Date.now() })
    navigate('/quiz')
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-xl">
        <h1 className="text-2xl font-semibold mb-4">Quiz</h1>
        <form onSubmit={onSubmit} className="space-y-4" noValidate>
          <div>
            <label className="block text-sm mb-1" htmlFor="name">
              Nombre
            </label>
            <input
              id="name"
              className="w-full border rounded px-3 py-2"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block text-sm mb-1" htmlFor="email">
              Correo
            </label>
            <input
              id="email"
              type="email"
              className="w-full border rounded px-3 py-2"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              aria-invalid={!emailValid}
            />
            {!emailValid && email.length > 0 && (
              <p className="text-xs text-red-600 mt-1">Correo inválido</p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm mb-1" htmlFor="amount">
                Cantidad
              </label>
              <select
                id="amount"
                className="w-full border rounded px-3 py-2"
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
              >
                {[5, 10, 20].map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm mb-1" htmlFor="difficulty">
                Dificultad (opcional)
              </label>
              <select
                id="difficulty"
                className="w-full border rounded px-3 py-2"
                value={difficulty ?? ''}
                onChange={(e) =>
                  setDifficulty((e.target.value || undefined) as QuizConfig['difficulty'])
                }
              >
                <option value="">-</option>
                <option value="easy">easy</option>
                <option value="medium">medium</option>
                <option value="hard">hard</option>
              </select>
            </div>
            <div className="col-span-2">
              <label className="block text-sm mb-1" htmlFor="category">
                Categoría (opcional)
              </label>
              <select
                id="category"
                className="w-full border rounded px-3 py-2"
                value={categoryId ?? ''}
                onChange={(e) =>
                  setCategoryId(e.target.value ? Number(e.target.value) : undefined)
                }
              >
                <option value="">-</option>
                {isLoading && <option value="" disabled>Cargando...</option>}
                {isError && <option value="" disabled>Error al cargar</option>}
                {categories?.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-60"
            disabled={!formValid}
          >
            Comenzar
          </button>
        </form>
      </div>
    </div>
  )
}
