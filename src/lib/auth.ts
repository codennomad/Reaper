import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface AuthState {
  token: string | null
  setToken: (t: string | null) => void
  logout: () => void
}

/** Admin session token (you). Persisted so the composer survives reloads. */
export const useAuth = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      setToken: (token) => set({ token }),
      logout: () => set({ token: null }),
    }),
    { name: 'reaper.auth' },
  ),
)
