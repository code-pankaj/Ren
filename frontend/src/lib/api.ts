import { env } from './env'

const normalizeBase = (baseUrl: string) => baseUrl.replace(/\/+$/, '')

export const apiFetch = async (path: string, init?: RequestInit) => {
  const baseUrl = env.apiBaseUrl ? normalizeBase(env.apiBaseUrl) : ''
  const normalizedPath = path.startsWith('/') ? path : `/${path}`

  const response = await fetch(`${baseUrl}${normalizedPath}`, {
    ...init,
    headers: {
      'content-type': 'application/json',
      ...(init?.headers ?? {}),
    },
  })

  if (!response.ok) {
    const text = await response.text().catch(() => '')
    throw new Error(`Request failed: ${response.status} ${response.statusText}${text ? ` - ${text}` : ''}`)
  }

  return response
}
