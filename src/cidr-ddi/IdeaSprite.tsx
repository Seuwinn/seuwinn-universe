import type { CSSProperties } from 'react'
import type { InstrumentId } from './IdeaWorkshop'

const instruments = {
  shape: [[144, 4, 411, 340], [634, 344, 902, 680]],
  context: [[578, 17, 918, 333], [1080, 356, 1420, 672]],
  workspace: [[28, 444, 493, 641], [527, 754, 992, 952]],
} as const

const atlas = `${import.meta.env.BASE_URL}assets/cidr-ddi/idea-instruments.webp`
const lightTable = `${import.meta.env.BASE_URL}assets/cidr-ddi/idea-light-table.webp`
const lightTableViews = [[22, 114, 1064, 622], [1108, 114, 2150, 622]] as const

export function IdeaSprite({ id, active = false }: { id: InstrumentId | 'paper'; active?: boolean }) {
  const state = active ? 1 : 0
  const [left, top, right, bottom] = id === 'paper'
    ? [1098, 688, 1432, 1016]
    : id === 'alignment' ? lightTableViews[state] : instruments[id][state]
  const sheet = id === 'alignment' ? { url: lightTable, width: 2172, height: 724 } : { url: atlas, width: 1536, height: 1024 }
  const width = right - left
  const height = bottom - top
  const style: CSSProperties = {
    aspectRatio: `${width} / ${height}`,
    backgroundImage: `url("${sheet.url}")`,
    backgroundSize: `${sheet.width / width * 100}% ${sheet.height / height * 100}%`,
    backgroundPosition: `${left / (sheet.width - width) * 100}% ${top / (sheet.height - height) * 100}%`,
  }

  return <span className={`idea-sprite${active ? ' idea-sprite--active' : ''}`} style={style} aria-hidden="true" />
}
