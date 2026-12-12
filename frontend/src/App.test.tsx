import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import App from './App'

describe('App', () => {
  it('displays "API：正常" when "/api/v1/health/db" returns 200', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(
        new Response(JSON.stringify({ status: 'ok' }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        }),
      ),
    )

    render(<App />)

    expect(
      screen.getByRole('heading', { name: 'Kikinashi' }),
    ).toBeInTheDocument()
    expect(await screen.findByText('API：正常')).toBeInTheDocument()
    expect(fetch).toHaveBeenCalledWith('/api/v1/health/db')
  })

  it('displays "API：エラー" when "/api/v1/health/db" returns 500', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(new Response(null, { status: 500 })),
    )

    render(<App />)

    expect(await screen.findByText('API：エラー')).toBeInTheDocument()
    expect(fetch).toHaveBeenCalledWith('/api/v1/health/db')
  })
})
