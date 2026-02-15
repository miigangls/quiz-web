import { RouterProvider } from 'react-router-dom'
import { Provider as JotaiProvider } from 'jotai'
import { QueryProvider } from './app/providers/QueryProvider'
import { router } from './app/router'

export default function App() {
  return (
    <JotaiProvider>
      <QueryProvider>
        <div className="min-h-screen bg-white text-gray-900">
          <RouterProvider router={router} />
        </div>
      </QueryProvider>
    </JotaiProvider>
  )
}
