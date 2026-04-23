import { env } from './env'
import { useAuthStore } from '../state/authStore'

const normalizeBase = (baseUrl: string) => baseUrl.replace(/\/+$/, '')

/**
 * Authenticated fetch wrapper for Ren API.
 * Automatically attaches JWT Bearer token and content-type headers.
 */
export const apiFetch = async (path: string, init?: RequestInit) => {
  const baseUrl = env.apiBaseUrl ? normalizeBase(env.apiBaseUrl) : ''
  const normalizedPath = path.startsWith('/') ? path : `/${path}`
  const token = useAuthStore.getState().user?.token

  const headers: Record<string, string> = {
    'content-type': 'application/json',
    ...(init?.headers as Record<string, string> ?? {}),
  }

  if (token) {
    headers['Authorization'] = `Bearer ${token}`
  }

  const response = await fetch(`${baseUrl}${normalizedPath}`, {
    ...init,
    headers,
  })

  if (response.status === 401) {
    useAuthStore.getState().logout()
  }

  if (!response.ok) {
    const text = await response.text().catch(() => '')
    throw new Error(`Request failed: ${response.status} ${response.statusText}${text ? ` - ${text}` : ''}`)
  }

  return response
}

// ─── Auth API ───
export const authApi = {
  register: async (data: { displayName: string; email: string; password: string }) => {
    const res = await apiFetch('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify(data),
    })
    return res.json()
  },

  login: async (data: { email: string; password: string }) => {
    const res = await apiFetch('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify(data),
    })
    return res.json()
  },
}

// ─── Workflow API ───
export const workflowApi = {
  list: async () => {
    const res = await apiFetch('/api/workflows')
    return res.json()
  },

  get: async (id: string) => {
    const res = await apiFetch(`/api/workflows/${id}`)
    return res.json()
  },

  create: async (data: { name: string; description?: string; nodes?: unknown[]; edges?: unknown[] }) => {
    const res = await apiFetch('/api/workflows', {
      method: 'POST',
      body: JSON.stringify(data),
    })
    return res.json()
  },

  update: async (id: string, data: { name: string; description?: string; nodes?: unknown[]; edges?: unknown[] }) => {
    const res = await apiFetch(`/api/workflows/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    })
    return res.json()
  },

  delete: async (id: string) => {
    await apiFetch(`/api/workflows/${id}`, { method: 'DELETE' })
  },

  duplicate: async (id: string) => {
    const res = await apiFetch(`/api/workflows/${id}/duplicate`, { method: 'POST' })
    return res.json()
  },

  execute: async (id: string) => {
    const res = await apiFetch(`/api/workflows/${id}/execute`, { method: 'POST' })
    return res.json()
  },

  executionHistory: async (id: string) => {
    const res = await apiFetch(`/api/workflows/${id}/execute`)
    return res.json()
  },
}
