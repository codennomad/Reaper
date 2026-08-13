import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import type { Post, Thread } from '../types'
import { api } from '../lib/api'
import { fullTime } from '../lib/format'
import { useApp } from '../context'
import Avatar from '../components/Avatar'
import PostBody from '../components/PostBody'
import MediaGrid from '../components/MediaGrid'
import PostCard from '../components/PostCard'
import Composer from '../components/Composer'

function Metric({ label, value }: { label: string; value: number }) {
  return (
    <span className="flex items-baseline gap-1">
      <strong className="text-ink">{value.toLocaleString('pt-BR')}</strong>
      <span className="text-ink-faint">{label}</span>
    </span>
  )
}

export default function ThreadPage() {
  const { id = '' } = useParams()
  const { profile, isAdmin } = useApp()
  const [thread, setThread] = useState<Thread | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    window.scrollTo(0, 0)
    api
      .thread(id)
      .then(setThread)
      .finally(() => setLoading(false))
  }, [id])

  function onReply(p: Post) {
    setThread((t) => (t ? { ...t, replies: [...t.replies, p] } : t))
  }

  return (
    <div className="fade-in">
      <div className="sticky top-[57px] z-30 flex items-center gap-3 border-b border-line bg-void/80 px-4 py-3 backdrop-blur-md">
        <Link to="/" className="text-ink-faint hover:text-blood">
          <ArrowLeft size={18} />
        </Link>
        <h2 className="text-lg font-bold text-ink">transmissão</h2>
      </div>

      {loading || !thread ? (
        <p className="px-4 py-10 text-center text-sm text-ink-faint caret">carregando</p>
      ) : (
        <>
          {thread.ancestors.map((a) => (
            <PostCard key={a.id} post={a} />
          ))}

          {/* focused post — expanded */}
          <article className="border-b border-line px-4 py-4">
            <div className="flex items-center gap-3">
              <Avatar url={profile?.avatar_url} size={48} />
              <div>
                <p className="font-semibold text-ink">{profile?.display_name}</p>
                <p className="text-sm text-ink-faint">@{profile?.handle}</p>
              </div>
            </div>

            <div className="mt-3 text-[17px]">
              <PostBody body={thread.post.body} />
              <MediaGrid media={thread.post.media} />
            </div>

            <p className="mt-3 text-xs text-ink-faint">{fullTime(thread.post.created_at)}</p>

            <div className="mt-3 flex flex-wrap gap-4 border-y border-line py-3 text-sm">
              <Metric label="respostas" value={thread.post.reply_count} />
              <Metric label="reposts" value={thread.post.repost_count} />
              <Metric label="curtidas" value={thread.post.like_count} />
              <Metric label="views" value={thread.post.view_count} />
            </div>
          </article>

          {isAdmin && (
            <div className="border-b border-line">
              <Composer parentId={thread.post.id} onPosted={onReply} placeholder="> responder…" compact />
            </div>
          )}

          {thread.replies.map((r) => (
            <PostCard key={r.id} post={r} />
          ))}
        </>
      )}
    </div>
  )
}
