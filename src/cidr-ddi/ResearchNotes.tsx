import { useLayoutEffect } from 'react'
import { ideaUrl } from './idea-links'
import { ResultsChart } from './StoryFigures'
import { ResearchTrail } from './ResearchTrail'
import './research-notes.css'

const researchUrl = import.meta.env.BASE_URL + 'research/'

export function ResearchNotes() {
  const fragment = window.location.hash.slice(1)

  useLayoutEffect(() => {
    if (fragment) document.getElementById(fragment)?.scrollIntoView()
  }, [fragment])

  return (
    <div className="story research-notes">
      <header className="notes-masthead">
        <a href={ideaUrl}>← The Idea</a>
        <span>CIDR-DDI</span>
      </header>
      <ResearchTrail current="notes" />
      <main className="notes-page">
        <header className="notes-title">
          <p className="story-note">My Research Notes</p>
          <h1>My part of the story</h1>
        </header>

        <div className="notes-spread">
          <section className="notes-contribution" id="my-role" aria-labelledby="contribution-title">
            <header className="notes-contribution-heading">
              <h2 id="contribution-title">My Contribution</h2>
              <p className="notes-credit">Co-first author</p>
            </header>
            <dl className="notes-contribution-list">
              <div>
                <dt>Finding a mathematical clue</dt>
                <dd>I designed a way for the model to learn from overlapping drug targets using Jaccard similarity.</dd>
              </div>
              <div>
                <dt>Making the idea work</dt>
                <dd>I helped connect the model’s two branches to a shared workspace and independently reproduced seven baseline models.</dd>
              </div>
              <div>
                <dt>Putting it to the test</dt>
                <dd>I evaluated the model on standard and cold-start splits and led the interpretability experiments.</dd>
              </div>
            </dl>
          </section>

          <section className="notes-findings" id="findings" aria-labelledby="findings-title">
            <h2 id="findings-title">What We Found</h2>
            <p>On DCBD2.0, AUROC fell as more drugs in each pair were unfamiliar. With two unseen drugs, it also varied most across folds.</p>
            <ResultsChart />
          </section>
        </div>

        <section className="notes-question" id="next" aria-labelledby="next-title">
          <h2 id="next-title">A question I’m still curious about</h2>
          <p>What would help the model make more reliable predictions when it has never seen either drug before?</p>
        </section>

        <footer className="notes-footer">
          <a className="notes-exit" href={researchUrl}>← Back to Research</a>
        </footer>
      </main>
    </div>
  )
}
