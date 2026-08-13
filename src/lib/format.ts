/** Relative time in a terse, terminal style: 12s / 4m / 3h / 5d / 12 mar. */
export function relTime(iso: string): string {
  const then = new Date(iso).getTime()
  const diff = Math.max(0, Date.now() - then)
  const s = Math.floor(diff / 1000)
  if (s < 60) return `${s}s`
  const m = Math.floor(s / 60)
  if (m < 60) return `${m}m`
  const h = Math.floor(m / 60)
  if (h < 24) return `${h}h`
  const d = Math.floor(h / 24)
  if (d < 7) return `${d}d`
  const date = new Date(iso)
  const months = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez']
  const y = date.getFullYear() === new Date().getFullYear() ? '' : ` ${date.getFullYear()}`
  return `${date.getDate()} ${months[date.getMonth()]}${y}`
}

/** Full timestamp for tooltips / thread view. */
export function fullTime(iso: string): string {
  return new Date(iso).toLocaleString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

/** Compact metric counts: 1234 → 1,2k. */
export function compact(n: number): string {
  if (n < 1000) return String(n)
  if (n < 1_000_000) return `${(n / 1000).toFixed(n % 1000 >= 100 ? 1 : 0).replace('.', ',')}k`
  return `${(n / 1_000_000).toFixed(1).replace('.', ',')}M`
}

export type Segment =
  | { kind: 'text'; value: string }
  | { kind: 'hashtag'; value: string }
  | { kind: 'mention'; value: string }
  | { kind: 'url'; value: string }

const TOKEN = /(#[\p{L}0-9_]+|@[\p{L}0-9_]+|https?:\/\/[^\s]+)/gu

/** Split a post body into plain text + clickable hashtag/mention/url segments. */
export function segments(body: string): Segment[] {
  const out: Segment[] = []
  let last = 0
  for (const match of body.matchAll(TOKEN)) {
    const i = match.index ?? 0
    if (i > last) out.push({ kind: 'text', value: body.slice(last, i) })
    const tok = match[0]
    if (tok.startsWith('#')) out.push({ kind: 'hashtag', value: tok })
    else if (tok.startsWith('@')) out.push({ kind: 'mention', value: tok })
    else out.push({ kind: 'url', value: tok })
    last = i + tok.length
  }
  if (last < body.length) out.push({ kind: 'text', value: body.slice(last) })
  return out
}
