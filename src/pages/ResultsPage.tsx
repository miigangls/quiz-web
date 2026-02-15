import { useAtom } from 'jotai'
import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { configAtom, quizAtom, resultsAtom, userAtom } from '../app/store/atoms'

function formatMs(ms: number) {
  const mm = String(Math.floor(ms / 60000)).padStart(2, '0')
  const ss = String(Math.floor((ms % 60000) / 1000)).padStart(2, '0')
  return `${mm}:${ss}`
}

export default function ResultsPage() {
  const navigate = useNavigate()
  const [result] = useAtom(resultsAtom)
  const [config] = useAtom(configAtom)
  const [user] = useAtom(userAtom)
  const [, setQuiz] = useAtom(quizAtom)

  const title = useMemo(() => `Puntaje: ${result?.score0to100 ?? 0}`, [result])

  if (!result) return <div className="p-6">No hay resultados. Inicia un nuevo quiz.</div>

  function retry() {
    setQuiz({ currentIndex: 0, answers: Array(config.amount).fill(''), startedAt: Date.now() })
    navigate('/quiz')
  }

  function newQuiz() {
    navigate('/')
  }

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">{title}</h1>
          <p className="text-sm text-gray-600">
            {user?.name} ({user?.email})
          </p>
        </div>
        <div className="text-right">
          <div>
            Aciertos: {result.correct}/{result.total}
          </div>
          <div>Tiempo: {formatMs(result.elapsedMs)}</div>
        </div>
      </div>

      <div className="overflow-auto border rounded">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="text-left p-2">Pregunta</th>
              <th className="text-left p-2">Tu respuesta</th>
              <th className="text-left p-2">Correcta</th>
            </tr>
          </thead>
          <tbody>
            {result.details.map((d, idx) => {
              const ok = d.your === d.correct
              return (
                <tr key={idx} className={ok ? '' : 'bg-red-50'}>
                  <td className="p-2" dangerouslySetInnerHTML={{ __html: d.q }} />
                  <td className="p-2">{d.your || <em>—</em>}</td>
                  <td className="p-2">{d.correct}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      <div className="flex gap-2">
        <button onClick={retry} className="px-4 py-2 bg-blue-600 text-white rounded">
          Reintentar
        </button>
        <button onClick={newQuiz} className="px-4 py-2 border rounded">
          Nuevo quiz
        </button>
      </div>
    </div>
  )
}


