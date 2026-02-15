import { createBrowserRouter } from 'react-router-dom'
import HomePage from '../pages/HomePage'
import QuizPage from '../pages/QuizPage'
import ResultsPage from '../pages/ResultsPage'

export const router = createBrowserRouter([
  { path: '/', element: <HomePage /> },
  { path: '/quiz', element: <QuizPage /> },
  { path: '/results', element: <ResultsPage /> },
])


