import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Hash } from 'lucide-react'
import type { Post } from '../types'
import { api } from '../lib/api'
import PostCard from '../components/PostCard'

export default function HashtagPage() {
  const { tag = '' } = useParams()
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    api
      .byHashtag(tag)
      .then(setPosts)
      .finally(() => setLoading(false))
  }, [tag])

  return (
    <div className="fade-in">
      <div className="sticky top-[57px] z-30 flex items-center gap-3 border-b border-line bg-void/80 px-4 py-3 backdrop-blur-md">
        <Link to="/" className="text-ink-faint hover:text-blood">
          <ArrowLeft size={18} />
        </Link>
        <h2 className="flex items-center gap-1 text-lg font-bold text-ink">
          <Hash size={18} className="text-blood" />
          {tag}
        </h2>
      </div>

      {loading ? (
        <p className="px-4 py-10 text-center text-sm text-ink-faint caret">buscando</p>
      ) : posts.length === 0 ? (
        <p className="px-4 py-16 text-center text-sm text-ink-faint">nada com #{tag}.</p>
      ) : (
        posts.map((p) => <PostCard key={p.id} post={p} />)
      )}
    </div>
  )
}
