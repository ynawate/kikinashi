import { useState, useEffect } from 'react'

type DbState = 'checking' | 'ok' | 'error'

type HealthResponse = {
  status: string
}

function App() {
  const [dbState, setDbState] = useState<DbState>('checking')

  useEffect(() => {
    let ignore = false

    async function fetchHealth() {
      let isOk = false

      try {
        const response = await fetch('/api/v1/health/db')

        if (response.ok) {
          const body: HealthResponse = await response.json()

          if (body.status === 'ok') {
            isOk = true
          }
        }
      } catch {
        // `isOk = false`のまま
      }

      if (!ignore) {
        setDbState(isOk ? 'ok' : 'error')
      }
    }

    fetchHealth()

    return () => {
      ignore = true
    }
  }, [])

  return (
    <main>
      <h1>Kikinashi</h1>
      <p>
        {dbState === 'checking' && 'API：確認中'}
        {dbState === 'ok' && 'API：正常'}
        {dbState === 'error' && 'API：エラー'}
      </p>
    </main>
  )
}

export default App
