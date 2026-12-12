import { useState, useEffect } from 'react'

type DbState = 'checking' | 'ok' | 'error'

type HealthResponse = {
  status: string
}

function isHealthResponse(value: unknown): value is HealthResponse {
  return (
    typeof value === 'object' &&
    // `typeof null === 'object'`なのでnullチェックも必要
    value !== null &&
    'status' in value &&
    typeof value.status === 'string'
  )
}

function App() {
  const [dbState, setDbState] = useState<DbState>('checking')

  useEffect(() => {
    let ignore = false

    async function fetchHealth() {
      let isOk = false

      const response = await fetch('/api/v1/health/db')

      if (response.ok) {
        // Body.json()はPromise<any>を返すため、一旦unknownで受ける
        const body: unknown = await response.json()

        if (isHealthResponse(body) && body.status === 'ok') {
          isOk = true
        }
      }

      if (!ignore) {
        setDbState(isOk ? 'ok' : 'error')
      }
    }

    // ESLintの`no-floating-promises`ルールに従い、例外をケア
    fetchHealth().catch(() => {
      if (!ignore) {
        setDbState('error')
      }
    })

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
