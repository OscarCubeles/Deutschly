import { Link, Route, Routes, useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { exerciseTypes, levels } from './data/catalog'
import './App.css'

type ColorTheme = 'purple' | 'german'

function SiteHeader({ theme, onThemeChange }: { theme: ColorTheme; onThemeChange: (theme: ColorTheme) => void }) {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" to="/" aria-label="Deutschly home">
          <img src="/deutschly-logo.png" alt="" />
          <span className="brand-name">Deutschly</span>
        </Link>
        <nav className="top-nav" aria-label="Main navigation">
          <Link className="top-nav-link" to="/">Explore</Link>
          <a className="header-practice-link" href="#levels">Choose a level <span aria-hidden="true">↘</span></a>
        </nav>
        <div className="theme-switcher" role="group" aria-label="Color theme">
          <button type="button" className={theme === 'purple' ? 'theme-choice is-active' : 'theme-choice'} aria-pressed={theme === 'purple'} onClick={() => onThemeChange('purple')}>Purple</button>
          <button type="button" className={theme === 'german' ? 'theme-choice is-active' : 'theme-choice'} aria-pressed={theme === 'german'} onClick={() => onThemeChange('german')}>🇩🇪 German</button>
        </div>
        <span className="language-pill"><span aria-hidden="true">🇩🇪</span> Deutsch</span>
      </div>
    </header>
  )
}

function Breadcrumbs({
  levelId,
  topicId,
  current,
}: {
  levelId?: string
  topicId?: string
  current?: string
}) {
  const level = levels.find((item) => item.id === levelId)
  const topic = level?.topics.find((item) => item.id === topicId)

  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <Link to="/">All levels</Link>
      {level && (
        <>
          <span aria-hidden="true">/</span>
          {topic ? <Link to={`/levels/${level.id}`}>{level.label}</Link> : <span>{level.label}</span>}
        </>
      )}
      {topic && (
        <>
          <span aria-hidden="true">/</span>
          {current ? <Link to={`/levels/${level?.id}/topics/${topic.id}`}>{topic.title}</Link> : <span>{topic.title}</span>}
        </>
      )}
      {current && (
        <>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{current}</span>
        </>
      )}
    </nav>
  )
}

function HomePage() {
  return (
    <main className="explore-main">
      <section className="explore-hero" aria-labelledby="explore-heading">
        <div className="explore-hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> YOUR GERMAN GOAL STARTS HERE</p>
          <h1 id="explore-heading">Ready for your<br /><span>next German level?</span></h1>
          <p className="explore-lede">Prepare with clear objectives, useful topics, and practice built around the level you want to reach.</p>
          <a className="hero-cta" href="#levels">Find your level <span aria-hidden="true">↓</span></a>
          <div className="hero-assurance"><span aria-hidden="true">✦</span> Focused preparation from A1.1 to A2.2</div>
        </div>

        <div className="explore-hero-art" aria-hidden="true">
          <span className="hero-orbit hero-orbit-one" />
          <span className="hero-orbit hero-orbit-two" />
          <span className="hero-spark hero-spark-one">✦</span>
          <span className="hero-spark hero-spark-two">✧</span>
          <div className="certificate-card">
            <div className="certificate-mark">D<span>·</span></div>
            <p>YOUR NEXT GOAL</p>
            <strong>A1 <i>→</i> A2</strong>
            <div className="certificate-track"><span /></div>
            <small>Deutsch, Schritt für Schritt.</small>
          </div>
          <div className="floating-word floating-word-one"><strong>das Ziel</strong><span>the goal</span></div>
          <div className="floating-word floating-word-two"><strong>Ich bin bereit!</strong><span>I’m ready!</span></div>
          <span className="hero-sun">✳</span>
        </div>
      </section>

      <section className="level-select-section" id="levels" aria-labelledby="level-heading">
        <div className="level-select-heading">
          <div>
            <p className="section-kicker">PICK YOUR PREPARATION LEVEL</p>
            <h2 id="level-heading">Where do you want to go?</h2>
            <p>Choose the level you’re preparing for and start with its topics.</p>
          </div>
          <span className="level-heading-decoration" aria-hidden="true">✳</span>
        </div>
        <div className="level-card-grid">
          {levels.map((level, index) => {
            const className = `level-prep-card level-prep-card-${index + 1}${level.comingSoon ? ' level-prep-card-soon' : ''}`
            const cardContent = (
              <>
                <span className="level-card-topline"><span>PREP LEVEL 0{index + 1}</span><span className="level-card-code">{level.label}</span></span>
                {level.comingSoon && <span className="level-coming-soon-badge">Coming soon</span>}
                <span className="level-card-title">{level.name}</span>
                <span className="level-card-description">{level.description}</span>
                <span className="level-card-topics-label">{level.comingSoon ? 'IN DEVELOPMENT' : 'TOPICS TO EXPLORE'}</span>
                {!level.comingSoon && (
                  <span className="level-topic-preview">
                    {level.topics.slice(0, 2).map((topic) => (
                      <span className="level-topic-chip" key={topic.id}>{topic.title}</span>
                    ))}
                  </span>
                )}
                <span className="level-card-action">{level.comingSoon ? 'Coming soon' : `Explore ${level.label}`} {!level.comingSoon && <span aria-hidden="true">↗</span>}</span>
              </>
            )

            return level.comingSoon ? (
              <article className={className} key={level.id} aria-label={`${level.label}, coming soon`}>
                {cardContent}
              </article>
            ) : (
              <Link className={className} key={level.id} to={`/levels/${level.id}`}>
                {cardContent}
              </Link>
            )
          })}
        </div>
      </section>
    </main>
  )
}

function LevelPage() {
  const { levelId } = useParams()
  const level = levels.find((item) => item.id === levelId)

  if (!level) return <NotFoundPage />
  if (level.comingSoon) {
    return (
      <main className="page-main inner-page">
        <Breadcrumbs levelId={level.id} />
        <section className="placeholder-panel">
          <p className="eyebrow"><span className="eyebrow-line" /> {level.label}</p>
          <h1>Coming soon</h1>
          <p className="placeholder-copy">We’re still preparing this level. A1.1 and A1.2 are available to explore now.</p>
          <Link className="primary-link" to="/">Back to levels <span aria-hidden="true">→</span></Link>
        </section>
      </main>
    )
  }

  return (
    <main className="page-main inner-page">
      <Breadcrumbs levelId={level.id} />
      <section className="page-intro">
        <p className="eyebrow"><span className="eyebrow-line" /> {level.label} · {level.name.toUpperCase()}</p>
        <h1>What would you<br className="desktop-break" /> like to explore?</h1>
        <p className="intro-copy">Choose a topic to see the ways you can practise it.</p>
      </section>

      <section className="content-section" aria-labelledby="topic-heading">
        <div className="section-heading">
          <div>
            <p className="section-kicker">TOPICS</p>
            <h2 id="topic-heading">Pick a topic</h2>
          </div>
          <span className="section-aside">{level.topics.length} topics</span>
        </div>
        <div className="topic-grid">
          {level.topics.map((topic, index) => (
            <Link className="topic-card" key={topic.id} to={`/levels/${level.id}/topics/${topic.id}`}>
              <span className={`topic-icon topic-icon-${index + 1}`} aria-hidden="true">{topic.icon}</span>
              <span className="topic-card-copy">
                <span className="topic-overline">{topic.lecture ? `LEKTION ${String(topic.lecture.id).padStart(2, '0')}` : `TOPIC 0${index + 1}`}</span>
                <span className="topic-title">{topic.title}</span>
                <span className="topic-description">{topic.description}</span>
                {topic.contentSummary && <span className="topic-data-note">{topic.contentSummary}</span>}
              </span>
              <span className="card-arrow" aria-hidden="true">↗</span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  )
}

function TopicPage() {
  const { levelId, topicId } = useParams()
  const level = levels.find((item) => item.id === levelId)
  const topic = level?.topics.find((item) => item.id === topicId)

  if (!level || !topic) return <NotFoundPage />

  return (
    <main className="page-main inner-page">
      <Breadcrumbs levelId={level.id} topicId={topic.id} />
      <section className="page-intro compact-intro">
        <p className="eyebrow"><span className="eyebrow-line" /> {level.label} · {topic.lecture ? `LEKTION ${String(topic.lecture.id).padStart(2, '0')}` : 'TOPIC'}</p>
        <h1>{topic.title}</h1>
        <p className="intro-copy">{topic.description} Choose an exercise style to continue.</p>
        {topic.contentSummary && <p className="content-summary">{topic.contentSummary}</p>}
      </section>

      {topic.lecture && <LectureSections lecture={topic.lecture} />}

      <section className="content-section" aria-labelledby="exercise-heading">
        <div className="section-heading">
          <div>
            <p className="section-kicker">PRACTISE</p>
            <h2 id="exercise-heading">Choose an exercise</h2>
          </div>
          <span className="section-aside">9 exercise types</span>
        </div>
        <div className="exercise-grid">
          {exerciseTypes.map((exercise, index) => {
            const isComingSoon = 'comingSoon' in exercise && exercise.comingSoon
            return (
              <Link
                className={`exercise-card${isComingSoon ? ' exercise-card-coming-soon' : ''}`}
                key={exercise.id}
                to={`/levels/${level.id}/topics/${topic.id}/exercises/${exercise.id}`}
              >
                <span className="exercise-icon" aria-hidden="true">{exercise.icon}</span>
                {isComingSoon && <span className="coming-soon-badge">Coming soon</span>}
                <span className="exercise-index">0{index + 1}</span>
                <span className="exercise-title">{exercise.title}</span>
                <span className="exercise-description">{exercise.description}</span>
                <span className="exercise-arrow" aria-hidden="true">→</span>
              </Link>
            )
          })}
        </div>
      </section>
    </main>
  )
}

function LectureSections({ lecture }: { lecture: NonNullable<(typeof levels)[number]['topics'][number]['lecture']> }) {
  const vocabularyGroups = [
    { type: 'noun', title: 'Nouns' },
    { type: 'verb', title: 'Verbs' },
    { type: 'adjective', title: 'Adjectives' },
    { type: 'adverb', title: 'Adverbs' },
    { type: 'preposition', title: 'Prepositions' },
    { type: 'pronoun', title: 'Pronouns' },
    { type: 'phrase', title: 'Phrases and time expressions' },
  ].map((group) => ({
    ...group,
    items: lecture.vocab.filter((item) => item.part_of_speech === group.type),
  })).filter((group) => group.items.length > 0)

  return (
    <div className="lecture-sections">
      {lecture.vocab.length > 0 && (
        <section className="lecture-section" aria-labelledby="vocabulary-heading">
          <div className="section-heading">
            <div><p className="section-kicker">LECTURE CONTENT</p><h2 id="vocabulary-heading">Vocabulary</h2></div>
            <span className="section-aside">{lecture.vocab.length} words</span>
          </div>
          <div className="vocabulary-categories">
            {vocabularyGroups.map((group) => (
              <section className="vocabulary-category" key={group.type} aria-label={group.title}>
                <div className="vocabulary-category-heading">
                  <h3>{group.title}</h3>
                  <span>{group.items.length}</span>
                </div>
                <div className="vocabulary-grid">
                  {group.items.map((item, index) => {
                    const hasPictureSlot = item.part_of_speech === 'noun' || item.part_of_speech === 'verb'
                    return (
                      <article className={`vocabulary-card${hasPictureSlot ? ' vocabulary-card-with-image' : ' vocabulary-card-no-image'}`} key={`${item.word}-${index}`}>
                        <div className="vocabulary-card-main">
                          <strong>{item.article ? `${item.article} ${item.word}` : item.word}</strong>
                          <span>{item.translation}</span>
                          {item.plural !== undefined && (
                            <span className="vocabulary-plural">
                              <b>Plural:</b> {item.plural ?? 'No common plural'}
                            </span>
                          )}
                        </div>
                        {hasPictureSlot && (
                          <div className="vocabulary-image-slot" role="img" aria-label={item.image ? `Illustration of ${item.word}` : `Picture coming soon for ${item.word}`}>
                            {item.image ? (
                              <img className="vocabulary-image" src={item.image} alt="" loading="lazy" />
                            ) : (
                              <>
                                <svg viewBox="0 0 32 28" aria-hidden="true">
                                  <rect x="3" y="4" width="26" height="20" rx="3" />
                                  <circle cx="11" cy="11" r="2.2" />
                                  <path d="m6 21 7-6 4 3 4-5 5 8" />
                                </svg>
                                <span>Picture soon</span>
                              </>
                            )}
                          </div>
                        )}
                      </article>
                    )
                  })}
                </div>
              </section>
            ))}
          </div>
        </section>
      )}
      {lecture.expressions.length > 0 && (
        <section className="lecture-section" aria-labelledby="expressions-heading">
          <div className="section-heading">
            <div><p className="section-kicker">SPEAK WITH CONFIDENCE</p><h2 id="expressions-heading">Expressions</h2></div>
            <span className="section-aside">{lecture.expressions.length} phrases</span>
          </div>
          <div className="vocabulary-grid">
            {lecture.expressions.map((item, index) => (
              <article className="vocabulary-card expression-card" key={`${item.expression}-${index}`}>
                <strong>{item.expression}</strong><span>{item.translation}</span>
              </article>
            ))}
          </div>
        </section>
      )}
      {lecture.grammar_rules.length > 0 && (
        <section className="lecture-section" aria-labelledby="grammar-heading">
          <div className="section-heading">
            <div><p className="section-kicker">UNDERSTAND THE PATTERNS</p><h2 id="grammar-heading">Grammar rules</h2></div>
            <span className="section-aside">{lecture.grammar_rules.length} rules</span>
          </div>
          <div className="grammar-list">
            {lecture.grammar_rules.map((rule) => (
              <article className="grammar-card" key={rule.title}>
                <h3>{rule.title}</h3>
                <p>{rule.explanation}</p>
                <div className="grammar-details">
                  {Object.entries(rule).filter(([key]) => key !== 'title' && key !== 'explanation').map(([key, value]) => (
                    <div className="grammar-detail" key={key}>
                      <strong>{key.replaceAll('_', ' ')}</strong>
                      <DetailValue value={value} />
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}

function DetailValue({ value }: { value: unknown }): ReactNode {
  if (typeof value === 'string' || typeof value === 'number') return <span>{value}</span>
  if (Array.isArray(value)) {
    return <ul>{value.map((item, index) => <li key={index}><DetailValue value={item} /></li>)}</ul>
  }
  if (value && typeof value === 'object') {
    return <div className="grammar-detail-object">{Object.entries(value).map(([key, nestedValue]) => <div key={key}><b>{key.replaceAll('_', ' ')}:</b> <DetailValue value={nestedValue} /></div>)}</div>
  }
  return null
}

function ExercisePlaceholderPage() {
  const { levelId, topicId, exerciseType } = useParams()
  const level = levels.find((item) => item.id === levelId)
  const topic = level?.topics.find((item) => item.id === topicId)
  const exercise = exerciseTypes.find((item) => item.id === exerciseType)

  if (!level || !topic || !exercise) return <NotFoundPage />

  return (
    <main className="page-main inner-page">
      <Breadcrumbs levelId={level.id} topicId={topic.id} current={exercise.title} />
      <section className="placeholder-panel">
        <span className="placeholder-icon" aria-hidden="true">{exercise.icon}</span>
        <p className="eyebrow"><span className="eyebrow-line" /> {level.label} · {topic.title.toUpperCase()}</p>
        <h1>{exercise.title}</h1>
        <p className="placeholder-copy">This exercise is on its way. The navigation is ready; the activities will be added next.</p>
        <Link className="primary-link" to={`/levels/${level.id}/topics/${topic.id}`}>
          <span aria-hidden="true">←</span> Back to exercises
        </Link>
      </section>
    </main>
  )
}

function NotFoundPage() {
  return (
    <main className="page-main inner-page">
      <section className="placeholder-panel">
        <p className="eyebrow"><span className="eyebrow-line" /> DEUTSCHLY</p>
        <h1>That page isn’t here.</h1>
        <p className="placeholder-copy">Choose a level to find your way back.</p>
        <Link className="primary-link" to="/">Back to levels <span aria-hidden="true">→</span></Link>
      </section>
    </main>
  )
}

function App() {
  const [theme, setTheme] = useState<ColorTheme>(() => {
    if (typeof window === 'undefined') return 'purple'
    return window.localStorage.getItem('deutschly-color-theme') === 'german' ? 'german' : 'purple'
  })

  useEffect(() => {
    window.localStorage.setItem('deutschly-color-theme', theme)
  }, [theme])

  return (
    <div className="app-shell" data-theme={theme}>
      <SiteHeader theme={theme} onThemeChange={setTheme} />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/levels/:levelId" element={<LevelPage />} />
        <Route path="/levels/:levelId/topics/:topicId" element={<TopicPage />} />
        <Route path="/levels/:levelId/topics/:topicId/exercises/:exerciseType" element={<ExercisePlaceholderPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <footer className="site-footer">
        <span>Deutschly</span>
        <span>Learn a little. Learn often.</span>
      </footer>
    </div>
  )
}

export default App
