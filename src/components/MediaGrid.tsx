import type { Media } from '../types'

/** X-style media grid: 1 tall, 2 side-by-side, 3–4 mosaic. */
export default function MediaGrid({ media }: { media: Media[] }) {
  if (!media.length) return null
  const n = Math.min(media.length, 4)
  const shown = media.slice(0, 4)

  const layout =
    n === 1
      ? 'grid-cols-1'
      : n === 2
        ? 'grid-cols-2'
        : n === 3
          ? 'grid-cols-2'
          : 'grid-cols-2'

  return (
    <div
      className={`mt-3 grid ${layout} gap-0.5 overflow-hidden rounded-lg border border-line`}
      onClick={(e) => e.stopPropagation()}
    >
      {shown.map((m, i) => (
        <a
          key={m.id}
          href={m.url}
          target="_blank"
          rel="noreferrer noopener"
          className={`relative block bg-paper-2 ${n === 3 && i === 0 ? 'row-span-2' : ''}`}
        >
          <img
            src={m.url}
            alt={m.alt ?? ''}
            loading="lazy"
            className={`h-full w-full object-cover ${n === 1 ? 'max-h-[520px]' : 'aspect-square'}`}
          />
        </a>
      ))}
    </div>
  )
}
