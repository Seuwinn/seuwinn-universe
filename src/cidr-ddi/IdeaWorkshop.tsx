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
    note: 'We start with a drug’s molecular structure. The model represents atoms as nodes and chemical bonds as edges, then learns patterns in how the molecule is put together.',
  },
  {
    id: 'context',
    name: 'Index cards',
    clue: 'Drug context',
    title: 'Read the context',
    note: 'We also look at the drug’s targets and its biomedical descriptions. These sources provide information that the molecular structure alone cannot capture.',
  },
  {
    id: 'alignment',
    name: 'Light Table',
    clue: 'Matching clues',
    title: 'Align the clues',
    note: 'A drug’s structure, targets, and description each provide a different kind of information. We first let the model learn from each source separately, then bring together the representations that belong to the same drug.',
  },
  {
    id: 'workspace',
    name: 'Mixer',
    clue: 'Combining clues',
    title: 'Bring it all together',
    note: 'During training, the model learns how much weight to give each source of information and combines them into a representation of the drug. It then uses the representations of two drugs to predict how they may interact.',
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
            <p>Try the interactive tools to see how we used different clues to build the model.</p>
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
