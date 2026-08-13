/** Tracks which posts this browser already liked / reposted, to dedup anonymous
    engagement client-side (the API just increments — one bump per browser). */
function load(key: string): Set<string> {
  try {
    return new Set(JSON.parse(localStorage.getItem(key) ?? '[]'))
  } catch {
    return new Set()
  }
}

function save(key: string, set: Set<string>) {
  localStorage.setItem(key, JSON.stringify([...set]))
}

export const engagement = {
  has: (kind: 'like' | 'repost', id: string) => load(`reaper.${kind}`).has(id),
  mark: (kind: 'like' | 'repost', id: string) => {
    const set = load(`reaper.${kind}`)
    set.add(id)
    save(`reaper.${kind}`, set)
  },
  unmark: (kind: 'like' | 'repost', id: string) => {
    const set = load(`reaper.${kind}`)
    set.delete(id)
    save(`reaper.${kind}`, set)
  },
}
