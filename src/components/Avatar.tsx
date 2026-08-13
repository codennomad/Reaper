import { Skull } from 'lucide-react'

export default function Avatar({
  url,
  size = 44,
}: {
  url: string | null | undefined
  size?: number
}) {
  return (
    <div
      className="flex shrink-0 items-center justify-center overflow-hidden rounded-full border border-line bg-paper-2"
      style={{ width: size, height: size }}
    >
      {url ? (
        <img src={url} alt="" className="h-full w-full object-cover" />
      ) : (
        <Skull className="text-blood" size={size * 0.5} strokeWidth={1.5} />
      )}
    </div>
  )
}
