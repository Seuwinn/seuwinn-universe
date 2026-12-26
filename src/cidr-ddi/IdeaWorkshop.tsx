import { IdeaSprite } from './IdeaSprite'
import { roleUrl } from './idea-links'
import './idea.css'

const assets = `${import.meta.env.BASE_URL}assets/cidr-ddi/`

const instruments = [
  {
    id: 'shape',
    name: 'Microscope',
    clue: 'Molecular shape',
    title: 'Read the shape',
    note: 'I start with a drug’s shape. The model reads its atoms and bonds like a map, looking for patterns in how the molecule is put together.',
  },
  {
    id: 'context',
    name: 'Index cards',
    clue: 'Drug context',
    title: 'Read the context',
    note: 'I also look up what the drug acts on and what researchers have written about it. Those clues can tell us something the shape alone misses.',
  },
  {
    id: 'alignment',
    name: 'Light Table',
    clue: 'Matching clues',
    title: 'Align the clues',
    note: 'A drug’s shape, targets, and description each tell part of the story. We help the model read these clues separately, then connect the ones that belong to the same drug.',
  },
  {
    id: 'workspace',
    name: 'Mixer',
    clue: 'Combining clues',
    title: 'Bring it all together',
    note: 'The model learns how much to listen to each clue and blends them into one portrait of a drug. That portrait helps it predict how two drugs might interact.',
  },
] as const

export type InstrumentId = typeof instruments[number]['id']

export function IdeaWorkshop({ selected, onSelect, technicalUrl }: {
  selected: InstrumentId
  onSelect: (instrument: InstrumentId) => void
  technicalUrl: string
}) {
  const instrument = instruments.find(({ id }) => id === selected)!

  return (
    <section id="idea" className="idea-workshop" aria-labelledby="idea-title">
      <div className="idea-layout">
        <div className="idea-notes-column">
          <header className="idea-heading">
            <p className="story-note">The Idea</p>
            <h1 id="idea-title">Two ways to look</h1>
            <p>Try the instruments to see how we followed the clues.</p>
          </header>

          <div className="idea-log" id="idea-log">
            <IdeaSprite id="paper" />
            <div className="idea-log-copy" aria-live="polite" aria-atomic="true">
              <p className="idea-log-step">My lab notes <span>·</span> {instrument.name}</p>
              <h2>{instrument.title}</h2>
              <p>{instrument.note}</p>
              {selected === 'shape' && (
                <figure className="idea-specimen">
                  <img src={assets + 'frovatriptan.svg'} alt="Two-dimensional chemical structure of Frovatriptan" width="760" height="420" />
                  <figcaption>Frovatriptan</figcaption>
                </figure>
              )}
            </div>
          </div>
        </div>

        <div className="idea-workbench">
          <div className="idea-scene" role="group" aria-label="Illustrated research instruments">
            <img className="idea-backdrop" src={assets + 'idea-workshop.webp'} alt="" width="1672" height="941" fetchPriority="high" />
            <img className="idea-backdrop idea-character-pose" src={assets + 'idea-character-pose.webp'} alt="" width="1671" height="941" />
            {instruments.map(({ id, name, clue }) => (
              <button key={id} type="button" className={`idea-instrument idea-instrument--${id}`}
                aria-label={name} aria-pressed={id === selected} aria-controls="idea-log" onClick={() => onSelect(id)}>
                <span className="idea-instrument-art">
                  <IdeaSprite id={id} />
                  <IdeaSprite id={id} active />
                </span>
                <span className="idea-instrument-label" aria-hidden="true"><span>{name}</span><small>{clue}</small></span>
              </button>
            ))}
          </div>

          <nav className="idea-workshop-paths" aria-label="Continue the research story">
            <a href={technicalUrl}>Explore the technical details</a>
            <a className="idea-main-path" href={roleUrl}>Continue to My Role <span aria-hidden="true">→</span></a>
          </nav>
        </div>
      </div>
    </section>
  )
}
