import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type AuthUser = {
  userId: string
  email: string
  displayName: string
  token: string
}

type AuthState = {
  user: AuthUser | null
  setUser: (user: AuthUser) => void
  logout: () => void
  isAuthenticated: () => boolean
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      setUser: (user) => set({ user }),
      logout: () => set({ user: null }),
      isAuthenticated: () => get().user !== null,
    }),
    { name: 'ren-auth' }
  )
)
