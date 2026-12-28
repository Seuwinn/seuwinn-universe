import { useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react'
import { Artwork } from './artwork'
import { planetHref, planets, profile, type Planet, type PlanetEntry } from './planets'
import { ResearchTrail } from './cidr-ddi/ResearchTrail'
import { InterestsChapter } from './interests/InterestsChapter'

type ChapterProps = { planet: Planet }

function ResearchStoryLink() {
  return (
    <nav className="research-deep-links" aria-label="Explore CIDR-DDI in depth">
      <a className="research-story-link" href={`${planetHref('research')}cidr-ddi/`}>Read the research story <span aria-hidden="true">↗</span></a>
      <a href={`${planetHref('research')}cidr-ddi/idea/`}>How the idea took shape <span aria-hidden="true">↗</span></a>
      <a href={`${planetHref('research')}cidr-ddi/notes/`}>Technical notes <span aria-hidden="true">↗</span></a>
    </nav>
  )
}

function ChapterIntro({ planet, paragraphs = [planet.intro] }: ChapterProps & { paragraphs?: readonly string[] }) {
  return (
    <div className="chapter-intro">
      <h1>{planet.heading}</h1>
      {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
    </div>
  )
}

function EntryCopy({ entry }: { entry: PlanetEntry }) {
  return (
    <div className="entry-copy">
      {entry.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
    </div>
  )
}

function EntryFigures({ figures }: { figures: NonNullable<PlanetEntry['figures']> }) {
  return (
    <dl className="entry-figures">
      {figures.map(({ value, label }) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  )
}

function AboutJourney({ entries, showSignOff = true }: { entries: readonly PlanetEntry[]; showSignOff?: boolean }) {
  return (
    <section className="about-journey" aria-labelledby="journey-heading">
      <h2 id="journey-heading">{profile.journeyHeading}</h2>
      <ol className="education-path">
        {entries.map((entry) => (
          <li key={entry.title}>
            <h3>{entry.title}</h3>
            <EntryCopy entry={entry} />
          </li>
        ))}
      </ol>
      {showSignOff && <p className="journey-signoff">{profile.signOff}</p>}
      {showSignOff && (
        <p className="contact-line">
          Say hello: <a href="mailto:seuwinn0925@gmail.com">seuwinn0925@gmail.com</a>
          <a className="github-link" href="https://github.com/Seuwinn" target="_blank" rel="noreferrer" aria-label="Seuwinn on GitHub" title="GitHub">
            <svg viewBox="0 0 16 16" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z"/></svg>
          </a>
        </p>
      )}
    </section>
  )
}

function AboutChapter({ planet }: ChapterProps) {
  return (
    <main className="chapter-scene about-scene" tabIndex={0}>
      <ChapterIntro planet={planet} paragraphs={profile.paragraphs} />
      <div className="about-portrait" aria-hidden="true">
        <Artwork id="portrait" />
      </div>
      <AboutJourney entries={planet.entries} />
    </main>
  )
}

function ResearchChapter({ planet }: ChapterProps) {
  const [active, setActive] = useState(0)
  const study = planet.entries[active]

  return (
    <main className="chapter-scene research-scene" tabIndex={0}>
      <ChapterIntro planet={planet} />
      {study.title === 'CIDR-DDI' && <ResearchTrail current="overview" />}
      <article className="research-study" aria-labelledby="study-heading" id="study">
        <div className="study-switch" role="group" aria-label="Choose a study">
          {planet.entries.map((entry, index) => (
            <button type="button" key={entry.title} aria-pressed={index === active}
              aria-controls="study-notes" onClick={() => setActive(index)}>
              {entry.title}
            </button>
          ))}
        </div>
        <div id="study-notes">
          <h2 id="study-heading" className="study-heading" aria-live="polite">{study.title}</h2>
          <p className="entry-detail">{study.detail}</p>
          <EntryCopy entry={study} />
          {study.title === 'CIDR-DDI' && <ResearchStoryLink />}
        </div>
      </article>
      <div className="research-observatory">
        <Artwork id="observatory" />
        {study.figures && <EntryFigures figures={study.figures} />}
      </div>
    </main>
  )
}

function ProjectsChapter({ planet }: ChapterProps) {
  const [active, setActive] = useState(0)
  const project = planet.entries[active]

  return (
    <main className="chapter-scene projects-scene" tabIndex={0}>
      <ChapterIntro planet={planet} />
      <div className="project-switch" role="group" aria-label="Choose a project">
        {planet.entries.map((entry, index) => (
          <button type="button" key={entry.title} aria-pressed={index === active}
            aria-controls="project-note" onClick={() => setActive(index)}>
            {entry.shortLabel}
          </button>
        ))}
      </div>
      <div className="project-drawing" aria-hidden="true">
        <Artwork id={active === 0 ? 'spreadsheet' : 'localChat'} />
      </div>
      <article className="project-note" id="project-note" aria-labelledby="project-heading">
        <h2 id="project-heading" aria-live="polite">{project.title}</h2>
        <EntryCopy entry={project} />
      </article>
    </main>
  )
}

const layouts = {
  about: AboutChapter,
  research: ResearchChapter,
  projects: ProjectsChapter,
  interests: InterestsChapter,
}

const compactScreen = window.matchMedia('(orientation: landscape) and (max-width: 46rem) and (max-height: 32rem)')
const overviewArt = { about: 'portrait', research: 'observatory', projects: 'spreadsheet', interests: 'geometry' } as const

function subscribeToScreen(callback: () => void) {
  compactScreen.addEventListener('change', callback)
  return () => compactScreen.removeEventListener('change', callback)
}

function CompactChapter({ planet }: ChapterProps) {
  const [index, setIndex] = useState(0)
  const isAbout = planet.id === 'about'
  const panels = planet.id === 'research'
    ? planet.entries.flatMap((study) => study.paragraphs.map((paragraph, part) => ({
      ...study,
      title: part === 0 ? study.title : `${study.title} · continued`,
      detail: part === 0 ? study.detail : undefined,
      figures: part === study.paragraphs.length - 1 ? study.figures : undefined,
      paragraphs: [paragraph],
    })))
    : planet.entries
  const total = panels.length + 1
  const entry = panels[index - 1]

  return (
    <main className="chapter-scene compact-scene" tabIndex={0}>
      <div className="compact-content" aria-live="polite">
        {index === 0 ? (
          <div className={isAbout ? 'compact-profile' : 'compact-overview'}>
            <div>
              <ChapterIntro planet={planet} paragraphs={isAbout ? profile.paragraphs : undefined} />
              {planet.id === 'research' && <ResearchStoryLink />}
            </div>
            {!isAbout && <Artwork id={overviewArt[planet.id]} />}
          </div>
        ) : isAbout ? (
          <AboutJourney entries={[entry]} showSignOff={index === total - 1} />
        ) : (
          <article>
            <h1 className="compact-entry-heading">{entry.title}</h1>
            {entry.detail && <p className="entry-detail">{entry.detail}</p>}
            {entry.figures && <EntryFigures figures={entry.figures} />}
            {entry.tools && <ul className="tool-list">{entry.tools.map((tool) => <li key={tool}>{tool}</li>)}</ul>}
            <EntryCopy entry={entry} />
          </article>
        )}
      </div>
      <nav className="compact-pager" aria-label={`${planet.label} panels`}>
        <button type="button" disabled={index === 0} onClick={() => setIndex(index - 1)}>Previous</button>
        <span aria-live="polite">{index + 1} / {total}</span>
        <button type="button" disabled={index === total - 1} onClick={() => setIndex(index + 1)}>Next</button>
      </nav>
    </main>
  )
}

export function PlanetChapter({ planet }: ChapterProps) {
  const compact = useSyncExternalStore(subscribeToScreen, () => compactScreen.matches)
  const Layout = compact ? CompactChapter : layouts[planet.id]
  const frameRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const frame = frameRef.current
    const scene = frame?.querySelector('main')
    if (!frame || !scene) return

    // Measure the unscaled layout so changing the fit cannot trigger a resize loop.
    function fitScene() {
      if (!frame || !scene || !scene.offsetHeight) return
      frame.style.setProperty('--scene-scale', String(Math.min(1, frame.clientHeight / scene.offsetHeight)))
    }

    fitScene()
    const observer = new ResizeObserver(fitScene)
    observer.observe(frame)
    observer.observe(scene)
    return () => observer.disconnect()
  }, [compact])

  return (
    <div className={`chapter chapter--${planet.id}`}>
      <header className="chapter-header">
        <a className="universe-link" href={import.meta.env.BASE_URL}>
          <span aria-hidden="true">✧</span> Back to universe
        </a>
        <nav className="chapter-nav" aria-label="Planets">
          {planets.map((item) => (
            <a href={planetHref(item.id)} key={item.id} aria-current={item.id === planet.id ? 'page' : undefined}>
              {item.label}
            </a>
          ))}
        </nav>
      </header>
      <div className="chapter-frame" ref={frameRef}>
        <Layout planet={planet} />
      </div>
    </div>
  )
}
