import { useEffect, useState } from 'react'
import { content, demos, links, videos } from './content'
import Contact from './components/Contact'
import MarchMap from './components/MarchMap'
import Player from './components/Player'
import Strata from './components/Strata'

const GOLD = '/play/gold-digger/index.html'
const VILLAGE = '/play/village/index.html'

function firstLanguage() {
  const asked = new URLSearchParams(window.location.search).get('lang')
  if (asked in content) return asked
  try {
    const saved = localStorage.getItem('lang')
    if (saved in content) return saved
  } catch {
    // storage can be blocked, English is fine
  }
  return 'en'
}

const Facts = ({ items }) => (
  <dl className="facts">
    {items.map(([k, v]) => (
      <div key={k}>
        <dt>{k}</dt>
        <dd>{v}</dd>
      </div>
    ))}
  </dl>
)

const About = ({ t }) => (
  <div className="game-text">
    <h2>{t.heading}</h2>
    <p className="lead">{t.body}</p>
    <Facts items={t.meta} />
    {t.points && (
      <ul className="points">
        {t.points.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
    )}
  </div>
)

export default function App({ showContact }) {
  const [lang, setLang] = useState(firstLanguage)
  const [playing, setPlaying] = useState(null)
  const t = content[lang]

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = t.dir
    document.title = t.title
    try {
      localStorage.setItem('lang', lang)
    } catch {
      // storage can be blocked
    }
  }, [lang, t])

  const player = (id) => ({ id, t: t.player, active: playing === id, onStart: setPlaying, onStop: () => setPlaying(null) })

  return (
    <>
      <a className="skip" href="#work">{t.skip}</a>
      <div className="sky">
        <header className="wrap bar">
          <span className="name">{t.name}</span>
          <nav>
            <a href="#strategy">{t.nav.work}</a>
            <a href="#reviews">{t.nav.reviews}</a>
            <a href="#start">{showContact ? t.nav.contact : t.nav.start}</a>
            <button type="button" lang={lang === 'en' ? 'ar' : 'en'} onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}>
              {t.switchTo}
            </button>
          </nav>
        </header>
        <div className="wrap intro">
          <h1>{t.hero.heading}</h1>
          <div className="intro-side">
            <p>{t.hero.body}</p>
            <p className="proof">
              <strong>{t.hero.proof}</strong> <span>{t.hero.proofSource}</span>
            </p>
          </div>
        </div>
      </div>

      <div className="horizon">
        <div className="wrap">
          {demos.goldDigger ? (
            <Player {...player('hero')} game="gold-digger" src={GOLD} poster="/media/gold-digger-play.webp" alt={t.hero.shotAlt} size={t.hero.size} landscape eager />
          ) : (
            <video className="hero-video" src={videos.goldDigger} poster="/media/gold-digger-play.webp" aria-label={t.hero.shotAlt} controls muted playsInline preload="none" />
          )}
          <p>{demos.goldDigger ? t.hero.caption : t.hero.videoCaption}</p>
        </div>
      </div>

      <main id="work">
        <section id="strategy" className="layer strategy">
          <div className="wrap game">
            <About t={t.strategy} />
            {demos.village ? (
              <>
                <div>
                  <Player {...player('village')} game="village" src={VILLAGE} poster="/media/village-wide.webp" alt={t.strategy.posterAlt} size={t.strategy.size} />
                  <div className="try">
                    <h3>{t.strategy.tryTitle}</h3>
                    <ol>
                      {t.strategy.steps.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ol>
                    <p>
                      {t.strategy.demoNote}
                      {links.strategyBuild && (
                        <> <a href={links.strategyBuild} target="_blank" rel="noreferrer">{t.strategy.play}</a></>
                      )}
                    </p>
                  </div>
                </div>
                <figure className="village">
                  {t.strategy.shots.map(([src, alt]) => (
                    <img key={src} src={src} alt={alt} loading="lazy" />
                  ))}
                  <figcaption>{t.strategy.shotsNote}</figcaption>
                </figure>
              </>
            ) : (
              <MarchMap t={t.map} dir={t.dir} />
            )}
            <div className="phase-list">
              <h3>{t.strategy.phasesTitle}</h3>
              <ol className="phases">
                {t.strategy.phases.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <Strata seed={3} className="to-gold" />
        <section id="gold" className="layer gold">
          <div className="wrap game">
            <About t={t.gold} />
            {demos.goldDigger && (
              <div>
                <h3>{t.gold.pick}</h3>
                <Player {...player('gold')} game="gold-digger" src={GOLD} poster={t.gold.poster} alt={t.gold.posterAlt} size={t.hero.size} worlds={t.gold.worlds} landscape />
                <p className="keys">{t.gold.keys}</p>
              </div>
            )}
            {demos.goldDigger && videos.goldDigger && (
              <figure className="clip">
                <video src={videos.goldDigger} poster="/media/gold-digger-worlds.webp" aria-label={t.gold.videoLabel} controls muted playsInline preload="none" />
                <figcaption>
                  <h3>{t.gold.videoTitle}</h3>
                  <p>{t.gold.videoNote}</p>
                </figcaption>
              </figure>
            )}
            {!demos.goldDigger && (
              <div className="shots">
                {t.gold.shots.map(([src, alt]) => (
                  <a key={src} href={src} target="_blank" rel="noreferrer">
                    <img src={src} alt={alt} loading="lazy" />
                  </a>
                ))}
              </div>
            )}
          </div>
        </section>

        <Strata seed={8} className="to-mining" />
        <section id="mining" className="layer mining">
          <div className="wrap game">
            <About t={t.mining} />
            <div className="shots">
              {t.mining.shots.map(([src, alt]) => (
                <a key={src} href={src} target="_blank" rel="noreferrer">
                  <img src={src} alt={alt} loading="lazy" />
                </a>
              ))}
            </div>
          </div>
        </section>

        <Strata seed={5} className="to-rock" />
        <section id="reviews" className="layer rock">
          <div className="wrap">
            <h2>{t.reviews.heading}</h2>
            <p className="lead">{t.reviews.body}</p>
            <div className="reviews">
              {t.reviews.items.map(([quote, by, on]) => (
                <figure key={quote}>
                  <blockquote>{quote}</blockquote>
                  <figcaption>
                    <strong>{by}</strong>
                    <span>{on}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
            <div className="split systems-row">
              <div>
                <h2>{t.systems.heading}</h2>
                <p className="lead">{t.systems.body}</p>
              </div>
              <dl className="systems">
                {t.systems.rows.map(([what, where]) => (
                  <div key={what}>
                    <dt>{what}</dt>
                    <dd>{where}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <Strata seed={11} className="to-lamp" />
        <section id="start" className="layer lamp">
          <div className="wrap">
            <h2>{t.start.heading}</h2>
            <div className="offers">
              {t.start.offers.map(([h, p]) => (
                <div key={h}>
                  <h3>{h}</h3>
                  <p>{p}</p>
                </div>
              ))}
            </div>
            {showContact ? <Contact t={t.contact} links={links} /> : <p className="contact-safe">{t.start.safe}</p>}
          </div>
        </section>
      </main>
      <footer>
        <p className="wrap">{t.footer}</p>
      </footer>
    </>
  )
}
