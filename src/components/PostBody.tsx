import { Link } from 'react-router-dom'
import { segments } from '../lib/format'

/** Renders a post body with clickable #hashtags, @mentions and links. */
export default function PostBody({ body }: { body: string }) {
  return (
    <p className="whitespace-pre-wrap break-words text-[15px] leading-relaxed text-ink">
      {segments(body).map((seg, i) => {
        if (seg.kind === 'hashtag') {
          const tag = seg.value.slice(1).toLowerCase()
          return (
            <Link
              key={i}
              to={`/tag/${tag}`}
              className="entity"
              onClick={(e) => e.stopPropagation()}
            >
              {seg.value}
            </Link>
          )
        }
        if (seg.kind === 'mention') {
          return (
            <span key={i} className="entity">
              {seg.value}
            </span>
          )
        }
        if (seg.kind === 'url') {
          return (
            <a
              key={i}
              href={seg.value}
              target="_blank"
              rel="noreferrer noopener"
              className="entity"
              onClick={(e) => e.stopPropagation()}
            >
              {seg.value.replace(/^https?:\/\//, '')}
            </a>
          )
        }
        return <span key={i}>{seg.value}</span>
      })}
    </p>
  )
}
