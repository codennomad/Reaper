import { createContext, useContext } from 'react'
import type { Profile } from './types'

export interface AppCtx {
  profile: Profile | null
  isAdmin: boolean
  reload: () => void
}

export const AppContext = createContext<AppCtx>({
  profile: null,
  isAdmin: false,
  reload: () => {},
})

export const useApp = () => useContext(AppContext)
