import { useRef, useState } from 'react'
import { CalendarDays, MapPin, Pencil, Check, X } from 'lucide-react'
import type { Profile } from '../types'
import { api } from '../lib/api'
import { fullTime } from '../lib/format'
import { useApp } from '../context'
import Avatar from './Avatar'

export default function ProfileHeader({ profile }: { profile: Profile }) {
  const { isAdmin, reload } = useApp()
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState<Partial<Profile>>({})
  const avatarRef = useRef<HTMLInputElement>(null)
  const bannerRef = useRef<HTMLInputElement>(null)

  const v = <K extends keyof Profile>(k: K): Profile[K] =>
    (form[k] ?? profile[k]) as Profile[K]

  async function uploadInto(kind: 'avatar_url' | 'banner_url', file: File | undefined) {
    if (!file) return
    const m = await api.upload(file)
    setForm((f) => ({ ...f, [kind]: m.url }))
  }

  async function save() {
    await api.updateProfile(form)
    setForm({})
    setEditing(false)
    reload()
  }

  return (
    <section className="border-b border-line">
      {/* banner */}
      <div className="relative h-40 bg-paper-2">
        {v('banner_url') && (
          <img src={v('banner_url') as string} alt="" className="h-full w-full object-cover" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-void/70 to-transparent" />
        {editing && (
          <button
            onClick={() => bannerRef.current?.click()}
            className="absolute right-3 top-3 rounded border border-line bg-void/70 px-2 py-1 text-xs text-ink hover:text-blood"
          >
            trocar banner
          </button>
        )}
      </div>

      <div className="px-4 pb-4">
        <div className="-mt-9 flex items-end justify-between">
          <div className="relative rounded-full ring-4 ring-void">
            <Avatar url={v('avatar_url')} size={76} />
            {editing && (
              <button
                onClick={() => avatarRef.current?.click()}
                className="absolute inset-0 flex items-center justify-center rounded-full bg-void/60 text-xs text-ink hover:text-blood"
              >
                trocar
              </button>
            )}
          </div>

          {isAdmin &&
            (editing ? (
              <div className="flex gap-2">
                <button
                  onClick={save}
                  className="flex items-center gap-1 rounded-full border border-blood bg-blood/10 px-3 py-1 text-xs font-semibold text-blood hover:bg-blood hover:text-void"
                >
                  <Check size={13} /> salvar
                </button>
                <button
                  onClick={() => {
                    setForm({})
                    setEditing(false)
                  }}
                  className="rounded-full border border-line px-2 py-1 text-ink-faint hover:text-ink"
                >
                  <X size={13} />
                </button>
              </div>
            ) : (
              <button
                onClick={() => setEditing(true)}
                className="flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-xs text-ink-soft transition-colors hover:border-blood hover:text-blood"
              >
                <Pencil size={13} /> editar perfil
              </button>
            ))}
        </div>

        {/* identity */}
        <div className="mt-3">
          {editing ? (
            <input
              value={v('display_name')}
              onChange={(e) => setForm((f) => ({ ...f, display_name: e.target.value }))}
              className="w-full bg-transparent text-xl font-bold text-ink focus:outline-none"
            />
          ) : (
            <h1 className="text-glow text-xl font-bold tracking-wide text-ink">
              {profile.display_name}
            </h1>
          )}
          <p className="text-sm text-ink-faint">@{profile.handle}</p>
        </div>

        {/* bio */}
        {editing ? (
          <textarea
            value={v('bio')}
            onChange={(e) => setForm((f) => ({ ...f, bio: e.target.value }))}
            rows={3}
            className="mt-3 w-full resize-none rounded border border-line bg-paper-2 p-2 text-sm text-ink focus:border-blood focus:outline-none"
          />
        ) : (
          profile.bio && (
            <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-ink-soft">
              {profile.bio}
            </p>
          )
        )}

        {/* meta */}
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-ink-faint">
          {editing ? (
            <input
              value={(v('location') as string) ?? ''}
              onChange={(e) => setForm((f) => ({ ...f, location: e.target.value }))}
              placeholder="localização"
              className="bg-transparent focus:outline-none"
            />
          ) : (
            profile.location && (
              <span className="flex items-center gap-1">
                <MapPin size={13} /> {profile.location}
              </span>
            )
          )}
          <span className="flex items-center gap-1">
            <CalendarDays size={13} /> entrou em {fullTime(profile.joined_at).split(' ')[0]}
          </span>
        </div>
      </div>

      <input
        ref={avatarRef}
        type="file"
        accept="image/*"
        hidden
        onChange={(e) => uploadInto('avatar_url', e.target.files?.[0])}
      />
      <input
        ref={bannerRef}
        type="file"
        accept="image/*"
        hidden
        onChange={(e) => uploadInto('banner_url', e.target.files?.[0])}
      />
    </section>
  )
}
