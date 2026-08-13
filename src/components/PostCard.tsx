import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { BarChart3, Heart, MessageCircle, Pin, Repeat2, Trash2 } from 'lucide-react'
import type { Post } from '../types'
import { api } from '../lib/api'
import { engagement } from '../lib/engagement'
import { compact, relTime } from '../lib/format'
import { useApp } from '../context'
import Avatar from './Avatar'
import PostBody from './PostBody'
import MediaGrid from './MediaGrid'

interface Props {
  post: Post
  onChange?: (p: Post | null) => void
}

export default function PostCard({ post, onChange }: Props) {
  const { profile, isAdmin } = useApp()
  const navigate = useNavigate()

  const [likes, setLikes] = useState(post.like_count)
  const [reposts, setReposts] = useState(post.repost_count)
  const [liked, setLiked] = useState(engagement.has('like', post.id))
  const [reposted, setReposted] = useState(engagement.has('repost', post.id))

  async function toggleLike(e: React.MouseEvent) {
    e.stopPropagation()
    if (liked) return
    setLiked(true)
    setLikes((n) => n + 1)
    engagement.mark('like', post.id)
    try {
      const { count } = await api.like(post.id)
      setLikes(count)
    } catch {
      setLiked(false)
      setLikes((n) => n - 1)
      engagement.unmark('like', post.id)
    }
  }

  async function toggleRepost(e: React.MouseEvent) {
    e.stopPropagation()
    if (reposted) return
    setReposted(true)
    setReposts((n) => n + 1)
    engagement.mark('repost', post.id)
    try {
      const { count } = await api.repost(post.id)
      setReposts(count)
    } catch {
      setReposted(false)
      setReposts((n) => n - 1)
      engagement.unmark('repost', post.id)
    }
  }

  async function remove(e: React.MouseEvent) {
    e.stopPropagation()
    if (!confirm('Apagar esta transmissão?')) return
    await api.remove(post.id)
    onChange?.(null)
  }

  async function togglePin(e: React.MouseEvent) {
    e.stopPropagation()
    const updated = await api.pin(post.id, !post.pinned)
    onChange?.(updated)
  }

  return (
    <article
      className="group relative cursor-pointer border-b border-line px-4 py-3 transition-colors hover:bg-paper/60"
      onClick={() => navigate(`/post/${post.id}`)}
    >
      {post.pinned && (
        <div className="mb-1 flex items-center gap-1.5 pl-[52px] text-xs text-ink-faint">
          <Pin size={12} className="text-blood" /> fixado
        </div>
      )}
      <div className="flex gap-3">
        <Avatar url={profile?.avatar_url} />
        <div className="min-w-0 flex-1">
          <header className="flex items-center gap-1.5 text-sm">
            <span className="font-semibold text-ink">{profile?.display_name ?? 'SHINIGAMI'}</span>
            <span className="truncate text-ink-faint">@{profile?.handle ?? 'HexxedBr'}</span>
            <span className="text-ink-ghost">·</span>
            <time className="text-ink-faint" dateTime={post.created_at}>
              {relTime(post.created_at)}
            </time>

            {isAdmin && (
              <span className="ml-auto flex items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                <button
                  onClick={togglePin}
                  title={post.pinned ? 'desafixar' : 'fixar'}
                  className="rounded p-1.5 text-ink-faint hover:bg-paper-2 hover:text-blood"
                >
                  <Pin size={15} />
                </button>
                <button
                  onClick={remove}
                  title="apagar"
                  className="rounded p-1.5 text-ink-faint hover:bg-paper-2 hover:text-blood"
                >
                  <Trash2 size={15} />
                </button>
              </span>
            )}
          </header>

          <div className="mt-0.5">
            <PostBody body={post.body} />
            <MediaGrid media={post.media} />
          </div>

          <footer className="mt-2.5 flex max-w-md items-center justify-between text-ink-faint">
            <button
              className="group/m flex items-center gap-1.5 text-xs transition-colors hover:text-ink"
              title="respostas"
            >
              <MessageCircle size={16} />
              {post.reply_count > 0 && compact(post.reply_count)}
            </button>
            <button
              onClick={toggleRepost}
              className={`flex items-center gap-1.5 text-xs transition-colors hover:text-blood-soft ${
                reposted ? 'text-blood-soft' : ''
              }`}
              title="repost"
            >
              <Repeat2 size={16} />
              {reposts > 0 && compact(reposts)}
            </button>
            <button
              onClick={toggleLike}
              className={`flex items-center gap-1.5 text-xs transition-colors hover:text-blood ${
                liked ? 'text-blood' : ''
              }`}
              title="curtir"
            >
              <Heart size={16} fill={liked ? 'currentColor' : 'none'} />
              {likes > 0 && compact(likes)}
            </button>
            <span className="flex items-center gap-1.5 text-xs" title="views">
              <BarChart3 size={16} />
              {compact(post.view_count)}
            </span>
          </footer>
        </div>
      </div>
    </article>
  )
}
