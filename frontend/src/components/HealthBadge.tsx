import { useEffect, useState } from 'react'

import { apiFetch } from '../lib/api'

type HealthResponse = {
  status: 'UP' | 'DOWN'
  service?: string
}

export function HealthBadge() {
  const [status, setStatus] = useState<'loading' | 'up' | 'down'>('loading')

  useEffect(() => {
    let cancelled = false

    ;(async () => {
      try {
        const res = await apiFetch('/api/health')
        const json = (await res.json()) as HealthResponse
        if (!cancelled) setStatus(json.status === 'UP' ? 'up' : 'down')
      } catch {
        if (!cancelled) setStatus('down')
      }
    })()

    return () => {
      cancelled = true
    }
  }, [])

  const label = status === 'loading' ? 'Backend: …' : status === 'up' ? 'Backend: UP' : 'Backend: DOWN'
  const classes =
    status === 'loading'
      ? 'bg-zinc-100 text-zinc-700'
      : status === 'up'
        ? 'bg-emerald-100 text-emerald-800'
        : 'bg-rose-100 text-rose-800'

  return (
    <span className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ${classes}`}>
      {label}
    </span>
  )
}
