import type { CSSProperties } from 'react'

// The atlases share a 1536 × 1024 canvas. Bounds include a little transparent edge padding.
const homeAtlas = 'universe-sprites.webp'
const chapterAtlas = 'chapter-art.webp'
const artwork = {
  explorer: [homeAtlas, 557, 428, 946, 1018],
  portrait: [chapterAtlas, 58, 30, 480, 539],
  observatory: [chapterAtlas, 511, 65, 991, 503],
  spreadsheet: [chapterAtlas, 1019, 115, 1500, 524],
  localChat: [chapterAtlas, 31, 583, 483, 965],
  geometry: [chapterAtlas, 538, 568, 973, 951],
} as const

export type ArtworkId = keyof typeof artwork

const atlasWidth = 1536
const atlasHeight = 1024
export function Artwork({ id, className = '' }: { id: ArtworkId; className?: string }) {
  const [atlas, left, top, right, bottom] = artwork[id]
  const width = right - left
  const height = bottom - top
  const style: CSSProperties = {
    aspectRatio: `${width} / ${height}`,
    backgroundImage: `url("${import.meta.env.BASE_URL}assets/${atlas}")`,
    backgroundSize: `${atlasWidth / width * 100}% ${atlasHeight / height * 100}%`,
    backgroundPosition: `${left / (atlasWidth - width) * 100}% ${top / (atlasHeight - height) * 100}%`,
  }

  return <span className={`artwork ${className}`} style={style} aria-hidden="true" />
}
