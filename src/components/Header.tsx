import { useState } from 'react'
import { Link } from 'react-router-dom'
import { KeyRound, LogOut } from 'lucide-react'
import { useAuth } from '../lib/auth'
import { useApp } from '../context'
import LoginModal from './LoginModal'

export default function Header() {
  const { isAdmin } = useApp()
  const logout = useAuth((s) => s.logout)
  const [showLogin, setShowLogin] = useState(false)

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line bg-void/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-[600px] items-center justify-between px-4 py-3">
          <Link
            to="/"
            data-text="REAPER"
            className="glitch text-glow text-xl font-bold tracking-[0.25em] text-blood"
          >
            REAPER
          </Link>
          {isAdmin ? (
            <button
              onClick={logout}
              title="sair"
              className="flex items-center gap-1.5 text-xs text-ink-faint transition-colors hover:text-blood"
            >
              <LogOut size={15} /> root
            </button>
          ) : (
            <button
              onClick={() => setShowLogin(true)}
              title="acesso admin"
              className="text-ink-ghost transition-colors hover:text-blood"
            >
              <KeyRound size={16} />
            </button>
          )}
        </div>
      </header>
      {showLogin && <LoginModal onClose={() => setShowLogin(false)} />}
    </>
  )
}
