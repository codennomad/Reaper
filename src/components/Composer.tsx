import { useRef, useState } from 'react'
import { ImagePlus, Loader2, X } from 'lucide-react'
import type { Media, Post } from '../types'
import { api } from '../lib/api'
import { useApp } from '../context'
import Avatar from './Avatar'

const MAX = 4000

interface Props {
  parentId?: string | null
  onPosted: (p: Post) => void
  placeholder?: string
  compact?: boolean
}

export default function Composer({ parentId = null, onPosted, placeholder, compact }: Props) {
  const { profile } = useApp()
  const [body, setBody] = useState('')
  const [media, setMedia] = useState<Media[]>([])
  const [busy, setBusy] = useState(false)
  const [uploading, setUploading] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)

  const remaining = MAX - body.length
  const pct = Math.min(100, (body.length / MAX) * 100)
  const over = remaining < 0
  const canPost = (body.trim().length > 0 || media.length > 0) && !over && !busy

  async function pickFiles(files: FileList | null) {
    if (!files?.length) return
    setUploading(true)
    try {
      for (const f of Array.from(files).slice(0, 4 - media.length)) {
        const m = await api.upload(f)
        setMedia((prev) => [...prev, m])
      }
    } catch {
      alert('falha no upload')
    } finally {
      setUploading(false)
      if (fileRef.current) fileRef.current.value = ''
    }
  }

  async function submit() {
    if (!canPost) return
    setBusy(true)
    try {
      const post = await api.create(
        body.trim(),
        parentId,
        media.map((m) => m.id),
      )
      setBody('')
      setMedia([])
      onPosted(post)
    } catch (e) {
      alert(e instanceof Error ? e.message : 'falha ao publicar')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className={`flex gap-3 px-4 ${compact ? 'py-2' : 'py-3'}`}>
      <Avatar url={profile?.avatar_url} />
      <div className="min-w-0 flex-1">
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          onKeyDown={(e) => {
            if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') submit()
          }}
          rows={compact ? 2 : 3}
          placeholder={placeholder ?? '> transmita algo para o vazio…'}
          className="w-full resize-none bg-transparent text-[15px] text-ink placeholder:text-ink-ghost focus:outline-none"
        />

        {media.length > 0 && (
          <div className="mb-2 grid grid-cols-4 gap-1.5">
            {media.map((m) => (
              <div key={m.id} className="group relative aspect-square overflow-hidden rounded border border-line">
                <img src={m.url} alt="" className="h-full w-full object-cover" />
                <button
                  onClick={() => setMedia((prev) => prev.filter((x) => x.id !== m.id))}
                  className="absolute right-1 top-1 rounded-full bg-void/80 p-1 text-ink hover:text-blood"
                >
                  <X size={12} />
                </button>
              </div>
            ))}
          </div>
        )}

        <div className="flex items-center justify-between border-t border-line pt-2">
          <button
            onClick={() => fileRef.current?.click()}
            disabled={media.length >= 4 || uploading}
            className="flex items-center gap-1.5 rounded p-1.5 text-blood transition-colors hover:bg-paper-2 disabled:opacity-40"
            title="anexar imagem / gif"
          >
            {uploading ? <Loader2 size={18} className="animate-spin" /> : <ImagePlus size={18} />}
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="image/png,image/jpeg,image/gif,image/webp"
            multiple
            hidden
            onChange={(e) => pickFiles(e.target.files)}
          />

          <div className="flex items-center gap-3">
            {body.length > 0 && (
              <span
                className={`text-xs tabular-nums ${over ? 'text-blood' : remaining < 200 ? 'text-ink-soft' : 'text-ink-faint'}`}
              >
                {remaining}
              </span>
            )}
            <svg width="22" height="22" viewBox="0 0 22 22" className="-rotate-90">
              <circle cx="11" cy="11" r="9" fill="none" stroke="var(--color-line)" strokeWidth="2" />
              <circle
                cx="11"
                cy="11"
                r="9"
                fill="none"
                stroke={over ? 'var(--color-blood)' : 'var(--color-blood-soft)'}
                strokeWidth="2"
                strokeDasharray={`${(pct / 100) * 56.5} 56.5`}
                strokeLinecap="round"
              />
            </svg>
            <button
              onClick={submit}
              disabled={!canPost}
              className="rounded-full border border-blood bg-blood/10 px-4 py-1.5 text-sm font-semibold text-blood transition-colors hover:bg-blood hover:text-void disabled:cursor-not-allowed disabled:border-line disabled:bg-transparent disabled:text-ink-ghost"
            >
              {busy ? '...' : parentId ? 'responder' : 'transmitir'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
