import { Artwork } from './artwork'
import { PlanetChapter } from './PlanetChapter'
import { planetHref, planets, profile, type Planet } from './planets'
import { SkyDrawings } from './SkyDrawings'

export function App({ planet }: { planet?: Planet }) {
  if (planet) return <PlanetChapter planet={planet} />

  return (
    <div className="universe">
      <main className="home">
        <SkyDrawings />
        <div className="home-copy">
          <h1 className="title">
            <span>Seuwinn's</span>{' '}
            <span>Little Universe</span>
          </h1>
          <div className="introduction">
            <p className="greeting">{profile.heading}</p>
            <p>{profile.paragraphs[0]}</p>
          </div>
          <nav className="planet-map" aria-label="Explore the four planets">
            {planets.map((item) => (
              <a className={`planet planet--${item.id}`} href={planetHref(item.id)} key={item.id}>
                <span className="planet-marker" aria-hidden="true" />
                <span>{item.label}</span>
              </a>
            ))}
          </nav>
        </div>
        <div className="hero-art" aria-hidden="true">
          <span className="moon" />
          <Artwork id="explorer" className="explorer" />
        </div>
      </main>
    </div>
  )
}
