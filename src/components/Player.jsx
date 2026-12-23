import { useEffect, useRef, useState } from 'react'

// A game that runs inside the page. Nothing downloads until the visitor presses Play,
// and only one game runs at a time (App holds which one).
export default function Player({ id, game, src, poster, alt, size, worlds, landscape, active, onStart, onStop, t, eager }) {
  const box = useRef(null)
  const frame = useRef(null)
  const [ready, setReady] = useState(false)
  const [world, setWorld] = useState(1)

  useEffect(() => {
    if (!active) return
    const hear = (e) => {
      if (e.source !== frame.current?.contentWindow || e.data?.game !== game) return
      if (e.data.type === 'ready') setReady(true)
      if (e.data.world) setWorld(e.data.world)
    }
    window.addEventListener('message', hear)
    return () => window.removeEventListener('message', hear)
  }, [active, game])

  // On a phone the game takes the whole screen, so the page behind it must not scroll.
  useEffect(() => {
    if (!active) return
    document.documentElement.classList.add('playing')
    return () => document.documentElement.classList.remove('playing')
  }, [active])

  const start = (n = 1) => {
    if (active) {
      frame.current?.contentWindow.postMessage({ game, type: 'world', world: n }, '*')
      frame.current?.focus()
    } else {
      setReady(false)
      onStart(id)
      if (window.matchMedia('(max-width: 52rem), (pointer: coarse)').matches) goFull()
    }
    setWorld(n)
  }

  const goFull = async () => {
    const portrait = window.matchMedia('(orientation: portrait)').matches
    try {
      await box.current.requestFullscreen()
      if (landscape && portrait) await window.screen.orientation.lock('landscape')
    } catch {
      // No full screen (iPhone) or no way to turn it: the CSS covers the screen and turns the game instead
      if (document.fullscreenElement) await document.exitFullscreen().catch(() => {})
    }
    frame.current?.focus()
  }

  const stop = () => {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {})
    onStop()
  }

  return (
    <div className="player">
      <div ref={box} className={`stage ${active ? 'on' : ''} ${landscape ? 'landscape' : ''}`}>
        {active ? (
          <>
            <iframe ref={frame} src={worlds ? `${src}?world=${world}` : src} title={alt} allow="fullscreen; autoplay" />
            {!ready && <p className="loading" role="status">{t.loading}</p>}
            <div className="stage-bar">
              <button type="button" onClick={goFull} className="full">{t.full}</button>
              <button type="button" onClick={stop}>{t.close}</button>
            </div>
          </>
        ) : (
          <button type="button" className="play" onClick={() => start(world)}>
            <img src={poster} alt={alt} width="1280" height="720" loading={eager ? 'eager' : 'lazy'} />
            <span className="play-label">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3.5v17l14-8.5z" /></svg>
              <span>
                {t.play}
                <small>{size}</small>
              </span>
            </span>
          </button>
        )}
      </div>
      {worlds && (
        <div className="worlds" role="group" aria-label={t.pick}>
          {worlds.map((name, i) => (
            <button key={name} type="button" aria-pressed={active && world === i + 1} onClick={() => start(i + 1)}>
              {name}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
