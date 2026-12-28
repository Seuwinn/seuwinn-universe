import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/caveat-brush/latin-400.css'
import '@fontsource/zcool-kuaile/chinese-simplified-400.css'
import '../styles.css'
import '../interactions.css'
import { LanguageToggle } from '../i18n'
import './story.css'
import { IdeaWorkshop, type InstrumentId } from './IdeaWorkshop'
import { IdeaArchitecture } from './IdeaArchitecture'
import { LightTable } from './LightTable'
import { ideaScenes, ideaSceneUrl, questionUrl, roleUrl, type IdeaScene } from './idea-links'
import { ResearchTrail } from './ResearchTrail'
import './idea-journey.css'

const query = new URLSearchParams(window.location.search)
const requestedScene = query.get('view')
const currentScene = ideaScenes.find(({ id }) => id === requestedScene) ?? ideaScenes[0]
const sceneIndex = ideaScenes.indexOf(currentScene)
const previous = ideaScenes[sceneIndex - 1]
const next = ideaScenes[sceneIndex + 1]
const technicalScenes = ideaScenes.slice(1)
const architectureSteps = [
  ['shape', 'System 1'],
  ['context', 'System 2'],
  ['alignment', 'Alignment'],
  ['workspace', 'Workspace'],
] as const
const linkedInstrument = architectureSteps.find(([id]) => id === query.get('highlight'))?.[0]

function IdeaJourney() {
  const [selected, setSelected] = useState<InstrumentId>(linkedInstrument ?? 'shape')
  const { id: scene } = currentScene
  const isWorkshop = scene === 'workshop'
  const highlight = isWorkshop || scene === 'architecture' ? selected : linkedInstrument ?? 'alignment'
  const workshopUrl = linkedInstrument ? `${ideaSceneUrl('workshop')}?highlight=${highlight}` : ideaSceneUrl('workshop')

  function sceneUrl(destination: IdeaScene) {
    return destination === 'workshop' ? workshopUrl : `${ideaSceneUrl(destination)}&highlight=${highlight}`
  }

  return (
    <div className={`story idea-journey idea-journey--${scene}`}>
      <header className="idea-journey-header">
        <div className="idea-journey-masthead">
          <a href={isWorkshop ? questionUrl : workshopUrl}>{isWorkshop ? '← The Question' : '← Workshop'}</a>
          <span>{isWorkshop ? 'CIDR-DDI · The Idea' : 'Technical Deep Dive'}</span>
          {!isWorkshop && <a href={roleUrl}>My Role →</a>}
        </div>
        <ResearchTrail current="idea" />
        {!isWorkshop && (
          <nav aria-label="Technical Deep Dive pages" className="idea-journey-tabs">
            {technicalScenes.map(({ id, label }) => (
              <a key={id} href={sceneUrl(id)} aria-current={id === scene ? 'page' : undefined}>{label}</a>
            ))}
          </nav>
        )}
      </header>
      <main className="idea-journey-content" id="content">
        {scene === 'workshop' ? <IdeaWorkshop selected={selected} onSelect={setSelected} technicalUrl={sceneUrl('pretraining')} />
          : scene === 'architecture' ? (
            <section className="idea-journey-architecture" aria-labelledby="architecture-page-title">
              <h1 id="architecture-page-title">Inside the CIDR-DDI model</h1>
              <p className="idea-architecture-intro">A closer look at the technical design of CIDR-DDI.</p>
              <div className="training-choices" role="group" aria-label="Highlight model component">
                {architectureSteps.map(([id, label]) => (
                  <button key={id} type="button" aria-pressed={selected === id} onClick={() => setSelected(id)}>{label}</button>
                ))}
              </div>
              <IdeaArchitecture selected={selected} initiallyExpanded />
            </section>
          ) : <LightTable scene={scene} />}
      </main>
      {!isWorkshop && (
        <nav className="idea-journey-footer" aria-label="Previous and next technical pages">
          <a href={sceneUrl(previous?.id ?? 'workshop')}>← {previous?.label ?? 'Workshop'}</a>
          <a href={next ? sceneUrl(next.id) : roleUrl}>{next?.label ?? 'Continue to My Role'} →</a>
        </nav>
      )}
    </div>
  )
}

document.title = `${currentScene.label} · The Idea · CIDR-DDI`
createRoot(document.getElementById('root')!).render(
  <>
    <IdeaJourney />
    <LanguageToggle />
  </>,
)
