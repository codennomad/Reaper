import { useState } from 'react'
import { Terminal, X } from 'lucide-react'
import { api } from '../lib/api'
import { useAuth } from '../lib/auth'

export default function LoginModal({ onClose }: { onClose: () => void }) {
  const setToken = useAuth((s) => s.setToken)
  const [pin, setPin] = useState('')
  const [err, setErr] = useState(false)
  const [busy, setBusy] = useState(false)

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setBusy(true)
    setErr(false)
    try {
      const { token } = await api.login(pin)
      setToken(token)
      onClose()
    } catch {
      setErr(true)
      setPin('')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-void/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <form
        onSubmit={submit}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-sm rounded-lg border border-line bg-paper red-glow"
      >
        <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
          <span className="flex items-center gap-2 text-sm text-blood">
            <Terminal size={15} /> reaper@root — auth
          </span>
          <button type="button" onClick={onClose} className="text-ink-faint hover:text-ink">
            <X size={16} />
          </button>
        </div>
        <div className="p-4 font-mono text-sm">
          <p className="mb-3 text-ink-faint">
            <span className="text-blood">$</span> sudo access --identify
          </p>
          <div className="flex items-center gap-2">
            <span className="text-blood">›</span>
            <input
              autoFocus
              type="password"
              inputMode="numeric"
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              placeholder="PIN"
              className="flex-1 bg-transparent tracking-[0.3em] text-ink placeholder:tracking-normal placeholder:text-ink-ghost focus:outline-none"
            />
          </div>
          {err && <p className="mt-3 text-xs text-blood">✗ access denied — pin inválido</p>}
          <button
            type="submit"
            disabled={busy || !pin}
            className="mt-4 w-full rounded border border-blood bg-blood/10 py-2 font-semibold text-blood transition-colors hover:bg-blood hover:text-void disabled:opacity-40"
          >
            {busy ? 'verificando…' : 'entrar'}
          </button>
        </div>
      </form>
    </div>
  )
}
