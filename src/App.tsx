import { useCallback, useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import { api } from './lib/api'
import { useAuth } from './lib/auth'
import { AppContext } from './context'
import type { Profile } from './types'
import Header from './components/Header'
import Home from './pages/Home'
import ThreadPage from './pages/ThreadPage'
import HashtagPage from './pages/HashtagPage'

export default function App() {
  const token = useAuth((s) => s.token)
  const logout = useAuth((s) => s.logout)
  const [profile, setProfile] = useState<Profile | null>(null)
  const [isAdmin, setIsAdmin] = useState(false)
  const [tick, setTick] = useState(0)

  const reload = useCallback(() => setTick((t) => t + 1), [])

  useEffect(() => {
    api.profile().then(setProfile).catch(() => {})
  }, [tick])

  // Validate the stored admin token against the API.
  useEffect(() => {
    if (!token) {
      setIsAdmin(false)
      return
    }
    api
      .me()
      .then((r) => setIsAdmin(r.admin))
      .catch(() => {
        setIsAdmin(false)
        logout()
      })
  }, [token, logout])

  return (
    <AppContext.Provider value={{ profile, isAdmin, reload }}>
      <div className="scanlines grain min-h-dvh">
        <Header />
        <main className="mx-auto min-h-dvh max-w-[600px] border-x border-line">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/post/:id" element={<ThreadPage />} />
            <Route path="/tag/:tag" element={<HashtagPage />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </main>
      </div>
    </AppContext.Provider>
  )
}
