import { useLayoutEffect } from 'react'
import { QuestionFiles } from './QuestionFiles'
import { ResearchTrail } from './ResearchTrail'
import { ideaUrl, notesUrl } from './idea-links'

const researchUrl = import.meta.env.BASE_URL + 'research/'
const notesSections = new Set(['my-role', 'findings', 'next'])

export function ResearchStory() {
  useLayoutEffect(() => {
    function openLinkedSection() {
      const target = window.location.hash.slice(1)
      if (target === 'idea') {
        window.location.replace(ideaUrl)
      } else if (notesSections.has(target)) {
        window.location.replace(notesUrl + (target === 'my-role' ? '' : '#' + target))
      } else if (target === 'question' || target === 'start') {
        document.getElementById(target)?.scrollIntoView()
      }
    }

    openLinkedSection()
    window.addEventListener('hashchange', openLinkedSection)
    return () => window.removeEventListener('hashchange', openLinkedSection)
  }, [])

  return (
    <main className="story" id="start">
      <header className="story-cover">
        <img className="story-cover-scene" src={`${import.meta.env.BASE_URL}assets/cidr-ddi/research-cover.webp`}
          alt="Shiyun holds a magnifying glass over two molecular sketches at her research desk." width="1672" height="941" fetchPriority="high" />
        <div className="story-masthead">
          <a href={researchUrl}>← Back to Research</a>
        </div>
        <ResearchTrail current="question" />
        <div className="story-cover-layout">
          <div className="story-cover-copy">
            <p className="story-kicker">CIDR-DDI <span> / </span> Co-first Author</p>
            <h1>A Tale of Two Molecules</h1>
            <p>What can a model learn beyond molecular structure alone?</p>
            <a className="story-start" href="#question">Start with two molecules <span aria-hidden="true">↓</span></a>
          </div>
        </div>
      </header>

      <div className="story-paper">
        <QuestionFiles />
      </div>
    </main>
  )
}
