import { useAuth } from './auth'
import type { Media, Post, Profile, Thread } from '../types'

const BASE = '/api'

function authHeaders(): Record<string, string> {
  const token = useAuth.getState().token
  return token ? { Authorization: `Bearer ${token}` } : {}
}

async function req<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...authHeaders(),
      ...(init?.headers ?? {}),
    },
  })
  if (res.status === 401) {
    useAuth.getState().logout()
    throw new Error('unauthorized')
  }
  if (!res.ok) {
    const msg = await res.json().catch(() => ({ error: res.statusText }))
    throw new Error(msg.error ?? 'request failed')
  }
  if (res.status === 204) return undefined as T
  return res.json()
}

export const api = {
  // ── reads ──
  profile: () => req<Profile>('/profile'),
  posts: (limit = 20, offset = 0) => req<Post[]>(`/posts?limit=${limit}&offset=${offset}`),
  post: (id: string) => req<Post>(`/posts/${id}`),
  thread: (id: string) => req<Thread>(`/posts/${id}/thread`),
  byHashtag: (tag: string, limit = 40) =>
    req<Post[]>(`/hashtags/${encodeURIComponent(tag)}/posts?limit=${limit}`),

  // ── engagement (anonymous) ──
  like: (id: string) => req<{ count: number }>(`/posts/${id}/like`, { method: 'POST' }),
  repost: (id: string) => req<{ count: number }>(`/posts/${id}/repost`, { method: 'POST' }),
  view: (id: string) => req<{ count: number }>(`/posts/${id}/view`, { method: 'POST' }),

  // ── admin ──
  login: (pin: string) =>
    req<{ token: string }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ pin }),
    }),
  me: () => req<{ admin: boolean }>('/auth/me'),
  create: (body: string, parent_id: string | null, media_ids: string[]) =>
    req<Post>('/posts', {
      method: 'POST',
      body: JSON.stringify({ body, parent_id, media_ids }),
    }),
  remove: (id: string) => req<{ count: number }>(`/posts/${id}`, { method: 'DELETE' }),
  pin: (id: string, pinned: boolean) =>
    req<Post>(`/posts/${id}/pin`, { method: 'POST', body: JSON.stringify({ pinned }) }),
  updateProfile: (patch: Partial<Profile>) =>
    req<Profile>('/profile', { method: 'PUT', body: JSON.stringify(patch) }),

  // multipart upload — no JSON content-type
  upload: async (file: File, alt?: string): Promise<Media> => {
    const fd = new FormData()
    fd.append('file', file)
    if (alt) fd.append('alt', alt)
    const res = await fetch(`${BASE}/media`, {
      method: 'POST',
      headers: { ...authHeaders() },
      body: fd,
    })
    if (!res.ok) throw new Error('upload failed')
    return res.json()
  },
}
