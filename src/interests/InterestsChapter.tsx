import { useEffect, useRef, useState, type CSSProperties } from 'react'
import type { Planet } from '../planets'
import './interests.css'

type HobbyImage = {
  src: string
  alt: string
  // Original width / height, used to size gallery columns so paired
  // photos share one height without cropping or distortion.
  aspect: number
}

type HobbyIconName = 'photography' | 'calligraphy' | 'travelling' | 'reading' | 'piano' | 'music'

type HobbyVisual = {
  label: string
  tint: string
  x: number
  y: number
  labelShift: string
  delay: string
  icon: HobbyIconName
  images: readonly HobbyImage[]
}

const asset = (name: string) => `${import.meta.env.BASE_URL}assets/interests/${name}`

// The moons themselves show only an icon; the original photos appear,
// uncropped and at their original aspect ratio, inside the detail card.
const visuals: Record<string, HobbyVisual> = {
  photography: {
    label: 'Photography',
    tint: '#7fb0c9',
    x: 17,
    y: 20,
    labelShift: '-50%',
    delay: '-0.6s',
    icon: 'photography',
    images: [
      { src: asset('photograph2.jpg'), alt: 'Ferries and a skyline of towers across a harbour', aspect: 3984 / 2656 },
      { src: asset('photograph.jpg'), alt: 'A steep city street framed by tree branches, ending at the sea', aspect: 1280 / 1920 },
    ],
  },
  calligraphy: {
    label: 'Calligraphy',
    tint: '#e8dcc0',
    x: 83,
    y: 18,
    labelShift: '-50%',
    delay: '-1.8s',
    icon: 'calligraphy',
    images: [
      { src: asset('calligraphy.jpg'), alt: 'Calligraphy practice sheets spread on a table with brushes and ink', aspect: 1706 / 1280 },
      { src: asset('calligraphy2.jpg'), alt: 'Three framed calligraphy scrolls above a guzheng', aspect: 1 },
    ],
  },
  travelling: {
    label: 'Travel',
    tint: '#e0a37e',
    x: 93,
    y: 56,
    labelShift: '-78%',
    delay: '-3s',
    icon: 'travelling',
    images: [
      { src: asset('travelling.jpg'), alt: 'Shiyun in a cable car, with the sea and coastline behind her', aspect: 4096 / 2730 },
      { src: asset('travelling2.jpg'), alt: 'Shiyun walking past a wall of theatre posters', aspect: 3080 / 5504 },
    ],
  },
  reading: {
    label: 'Reading',
    tint: '#9fbf8f',
    x: 71,
    y: 85,
    labelShift: '-50%',
    delay: '-2.3s',
    icon: 'reading',
    images: [
      {
        src: asset('reading.jpg'),
        alt: 'Shiyun reading a green copy of Fried Green Tomatoes in a bookshop café, an iced coffee on the table',
        aspect: 1313 / 1783,
      },
    ],
  },
  piano: {
    label: 'Piano',
    tint: '#d9c2ff',
    x: 29,
    y: 86,
    labelShift: '-50%',
    delay: '-1.1s',
    icon: 'piano',
    images: [],
  },
  music: {
    label: 'Music',
    tint: '#e8cca0',
    x: 7,
    y: 56,
    labelShift: '-22%',
    delay: '-3.7s',
    icon: 'music',
    images: [],
  },
}

function HobbyIcon({ icon }: { icon: HobbyIconName }) {
  switch (icon) {
    case 'photography':
      return (
        <svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">
          <rect x="7" y="20" width="50" height="34" rx="5" />
          <path d="M22 20l4.5-7h11L42 20" />
          <circle cx="32" cy="37" r="10" />
          <circle cx="32" cy="37" r="4" />
          <path d="M49 27h.1" />
        </svg>
      )
    case 'calligraphy':
      return (
        <svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">
          <path d="M44 6l14 14-24 24-9 3 3-9z" />
          <path d="M38 12l14 14" />
          <path d="M25 47c-4 4-8 7-15 8 3-6 6-10 11-13" />
          <path d="M10 58h34" />
        </svg>
      )
    case 'travelling':
      return (
        <svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">
          <circle cx="32" cy="32" r="24" />
          <path d="M41 23l-5.5 12.5L23 41l5.5-12.5z" />
          <circle cx="32" cy="32" r="1.6" />
        </svg>
      )
    case 'reading':
      return (
        <svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">
          <path d="M32 16c-5-4.5-12-6-20-5v38c8-1 15 .5 20 5 5-4.5 12-6 20-5V11c-8-1-15 .5-20 5z" />
          <path d="M32 16v38" />
          <path d="M18 20c3-.3 6 .2 8.5 1.5M18 28c3-.3 6 .2 8.5 1.5M37.5 21.5c2.5-1.3 5.5-1.8 8.5-1.5M37.5 29.5c2.5-1.3 5.5-1.8 8.5-1.5" />
        </svg>
      )
    case 'piano':
      return (
        <svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">
          <rect x="8" y="18" width="48" height="30" rx="3" />
          <path d="M18 18v30M28 18v30M38 18v30M48 18v30" />
          <path className="icon-fill" d="M15 18h6v17h-6zM25 18h6v17h-6zM35 18h6v17h-6zM45 18h6v17h-6z" />
        </svg>
      )
    case 'music':
      return (
        <svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">
          <path d="M24 46V16l24-5v29" />
          <circle cx="17" cy="46" r="7" />
          <circle cx="41" cy="40" r="7" />
          <path d="M24 24l24-5" />
        </svg>
      )
  }
}

export function InterestsChapter({ planet }: { planet: Planet }) {
  const slugs = planet.entries.map((entry) => entry.slug ?? '')
  const initial = slugs.includes(window.location.hash.slice(1))
    ? slugs.indexOf(window.location.hash.slice(1))
    : 0
  const [active, setActive] = useState(initial)
  const detailRef = useRef<HTMLElement>(null)
  const entry = planet.entries[active]
  const visual = visuals[entry.slug ?? ''] ?? visuals.photography

  useEffect(() => {
    const onHashChange = () => {
      const index = slugs.indexOf(window.location.hash.slice(1))
      if (index >= 0) setActive(index)
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
    // slugs are fixed for this page
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const select = (index: number, scrollToDetail = false) => {
    setActive(index)
    const slug = planet.entries[index].slug
    if (slug) window.history.replaceState(null, '', `#${slug}`)
    if (scrollToDetail && window.innerWidth <= 864) {
      requestAnimationFrame(() => {
        detailRef.current?.scrollIntoView({
          behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
          block: 'start',
        })
      })
    }
  }

  return (
    <main className="chapter-scene interests-scene" tabIndex={0}>
      <div className="chapter-intro interests-intro">
        <h1>{planet.heading}</h1>
        <p>{planet.intro}</p>
      </div>

      <div className="hobby-orbit" role="group" aria-label="Choose a hobby to explore">
        <span className="orbit-ring orbit-ring--outer" aria-hidden="true" />
        <span className="orbit-ring orbit-ring--inner" aria-hidden="true" />
        <div className="orbit-planet" aria-hidden="true">
          <span className="orbit-planet-name">Seuwinn</span>
          <span className="orbit-planet-star">✦</span>
        </div>
        {planet.entries.map((item, index) => {
          const moon = visuals[item.slug ?? '']
          if (!moon) return null
          const style = {
            '--x': `${moon.x}%`,
            '--y': `${moon.y}%`,
            '--tint': moon.tint,
            '--label-shift': moon.labelShift,
            '--delay': moon.delay,
          } as CSSProperties
          return (
            <button
              type="button"
              key={item.title}
              className={`hobby-moon${index === active ? ' is-active' : ''}`}
              style={style}
              aria-pressed={index === active}
              aria-controls="hobby-detail"
              onClick={() => select(index, true)}
            >
              <span className="hobby-moon-disc">
                <HobbyIcon icon={moon.icon} />
              </span>
              <span className="hobby-moon-label">{moon.label}</span>
            </button>
          )
        })}
      </div>

      <article
        className="hobby-detail"
        id="hobby-detail"
        ref={detailRef}
        aria-labelledby="hobby-heading"
        aria-live="polite"
      >
        {visual.images.length > 0 ? (
          <div
            className={`hobby-gallery hobby-gallery--${visual.images.length > 1 ? 'pair' : 'single'}`}
            style={
              visual.images.length > 1
                ? ({ '--gallery-columns': visual.images.map((image) => `${image.aspect}fr`).join(' ') } as CSSProperties)
                : undefined
            }
          >
            {visual.images.map((image) => (
              <figure key={image.src}>
                <img src={image.src} alt={image.alt} />
              </figure>
            ))}
          </div>
        ) : (
          <div className="hobby-gallery hobby-gallery--empty" aria-hidden="true">
            <HobbyIcon icon={visual.icon} />
          </div>
        )}
        <h2 id="hobby-heading">{entry.title}</h2>
        {entry.detail && <p className="entry-detail">{entry.detail}</p>}
        <div className="entry-copy">
          {entry.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <nav className="hobby-pager" aria-label="More hobbies">
          <button type="button" onClick={() => select((active + planet.entries.length - 1) % planet.entries.length)}>
            ← Previous planet
          </button>
          <span aria-hidden="true">✦</span>
          <button type="button" onClick={() => select((active + 1) % planet.entries.length)}>
            Next planet →
          </button>
        </nav>
      </article>

      <p className="interests-footnote">And of course, math is still part of this universe.</p>
    </main>
  )
}
