export interface Media {
  id: string
  post_id: string | null
  url: string
  mime: string
  width: number | null
  height: number | null
  alt: string | null
  created_at: string
}

export interface Post {
  id: string
  parent_id: string | null
  body: string
  pinned: boolean
  view_count: number
  like_count: number
  repost_count: number
  reply_count: number
  created_at: string
  media: Media[]
  hashtags: string[]
}

export interface Thread {
  ancestors: Post[]
  post: Post
  replies: Post[]
}

export interface Profile {
  id: number
  handle: string
  display_name: string
  bio: string
  avatar_url: string | null
  banner_url: string | null
  location: string | null
  birth: string | null
  joined_at: string
}
