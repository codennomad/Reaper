import { useEffect, useState } from 'react'
import type { Post } from '../types'
import { api } from '../lib/api'
import { useApp } from '../context'
import ProfileHeader from '../components/ProfileHeader'
import Composer from '../components/Composer'
import PostCard from '../components/PostCard'

export default function Home() {
  const { profile, isAdmin } = useApp()
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api
      .posts(30)
      .then(setPosts)
      .finally(() => setLoading(false))
  }, [])

  function onPosted(p: Post) {
    setPosts((prev) => [p, ...prev])
  }

  function onChange(id: string, next: Post | null) {
    setPosts((prev) =>
      next ? prev.map((p) => (p.id === id ? next : p)) : prev.filter((p) => p.id !== id),
    )
  }

  return (
    <div className="fade-in">
      {profile && <ProfileHeader profile={profile} />}

      {isAdmin && (
        <div className="border-b border-line">
          <Composer onPosted={onPosted} />
        </div>
      )}

      {loading ? (
        <p className="px-4 py-10 text-center text-sm text-ink-faint caret">carregando transmissões</p>
      ) : posts.length === 0 ? (
        <p className="px-4 py-16 text-center text-sm text-ink-faint">
          silêncio absoluto. nenhuma transmissão ainda.
        </p>
      ) : (
        posts.map((p) => (
          <PostCard key={p.id} post={p} onChange={(next) => onChange(p.id, next)} />
        ))
      )}
    </div>
  )
}
