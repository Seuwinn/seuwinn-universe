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
          <h1>My role in the project</h1>
        </header>

        <div className="notes-spread">
          <section className="notes-contribution" id="my-role" aria-labelledby="contribution-title">
            <header className="notes-contribution-heading">
              <h2 id="contribution-title">My Contribution</h2>
              <p className="notes-credit">Co-first author</p>
            </header>
            <dl className="notes-contribution-list">
              <div>
                <dt>Finding a signal in shared drug targets</dt>
                <dd>I designed a way for the model to learn from overlapping drug targets using Jaccard similarity.</dd>
              </div>
              <div>
                <dt>From idea to implementation</dt>
                <dd>I worked across the full project, from model design and implementation to integrating the two branches in a shared workspace. I also independently reproduced seven baseline models.</dd>
              </div>
              <div>
                <dt>Putting it to the test</dt>
                <dd>I evaluated the model on standard and cold-start splits and led the interpretability experiments.</dd>
              </div>
            </dl>
          </section>

          <section className="notes-findings" id="findings" aria-labelledby="findings-title">
            <h2 id="findings-title">What We Found</h2>
            <p>On DCBD2.0, AUROC decreased as a drug pair included more drugs unseen during training. It also varied most across folds when both drugs were unseen.</p>
            <ResultsChart />
          </section>
        </div>

        <section className="notes-question" id="next" aria-labelledby="next-title">
          <h2 id="next-title">A question I would like to explore further</h2>
          <p>How can we make more reliable predictions when neither drug has appeared in the training data?</p>
        </section>

        <footer className="notes-footer">
          <a className="notes-exit" href={researchUrl}>← Back to Research</a>
        </footer>
      </main>
    </div>
  )
}
