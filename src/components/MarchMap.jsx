import { useCallback, useEffect, useRef, useState } from 'react'

const T = 40
const COLS = 72
const ROWS = 48
const W = COLS * T
const H = ROWS * T

function seeded(seed) {
  let a = seed
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const riverX = (y) => W * 0.62 + Math.sin(y / 210) * 130 + Math.sin(y / 70) * 22

function makeWorld() {
  const rnd = seeded(27)
  const patches = Array.from({ length: COLS * ROWS }, () => rnd())
  const objects = []
  const start = { x: W * 0.55, y: H * 0.5 }
  const place = (type, count, gap) => {
    let tries = 0
    let made = 0
    while (made < count && tries++ < 6000) {
      const x = 40 + rnd() * (W - 80)
      const y = 40 + rnd() * (H - 80)
      if (Math.abs(x - riverX(y)) < 62) continue
      if (Math.hypot(x - start.x, y - start.y) < 70) continue
      if (objects.some((o) => Math.hypot(o.x - x, o.y - y) < gap)) continue
      objects.push({ type, x, y, s: 0.85 + rnd() * 0.35, done: false })
      made++
    }
  }
  place('camp', 34, 120)
  place('gold', 26, 90)
  place('wood', 26, 90)
  place('tree', 214, 34)
  objects.sort((a, b) => a.y - b.y)
  return { patches, objects, army: { ...start, goal: null, step: 0 }, cam: { ...start } }
}

const poly = (c, pts, fill) => {
  c.fillStyle = fill
  c.beginPath()
  pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)))
  c.closePath()
  c.fill()
}

const draw = {
  tree(c) {
    poly(c, [[-3, 0], [3, 0], [4, -15], [2, -30], [-1, -30], [0, -15]], '#7d5530')
    for (const [turn, colour] of [[-2.9, '#4c6b1f'], [-0.25, '#4c6b1f'], [-2.35, '#5f8427'], [-0.8, '#5f8427'], [-1.57, '#6f972f']]) {
      c.save()
      c.translate(0.5, -30)
      c.rotate(turn)
      c.fillStyle = colour
      c.beginPath()
      c.moveTo(0, -2)
      c.quadraticCurveTo(12, -8, 21, 3)
      c.quadraticCurveTo(10, 2, 0, 3)
      c.fill()
      c.restore()
    }
    c.fillStyle = '#b5652a'
    c.beginPath()
    c.arc(-2, -27, 2.4, 0, 7)
    c.arc(3, -26, 2.4, 0, 7)
    c.fill()
  },
  camp(c) {
    poly(c, [[-20, 0], [4, 0], [-8, -24]], '#a83a2a')
    poly(c, [[-8, 0], [4, 0], [-8, -24]], '#7d2519')
    poly(c, [[2, 2], [22, 2], [12, -17]], '#c04a35')
    c.fillStyle = '#4a2a18'
    c.fillRect(-9, -36, 2, 14)
    poly(c, [[-7, -36], [6, -32], [-7, -27]], '#2a130d')
  },
  gold(c) {
    poly(c, [[-18, 0], [18, 0], [10, -16], [-6, -20]], '#7c7469')
    poly(c, [[-8, -4], [0, -13], [7, -4]], '#f6b92b')
    poly(c, [[5, -2], [11, -9], [15, -2]], '#ffd766')
  },
  wood(c) {
    for (const [x, y] of [[-10, -5], [4, -5], [-3, -14]]) {
      c.fillStyle = '#8a5a30'
      c.fillRect(x - 8, y - 5, 20, 9)
      c.fillStyle = '#e0b27a'
      c.beginPath()
      c.ellipse(x - 8, y - 0.5, 3, 4.5, 0, 0, 7)
      c.fill()
    }
  },
}

function drawArmy(c, a, moving) {
  const spots = [[-14, 4], [0, 8], [14, 4], [-8, -6], [8, -6]]
  spots.forEach(([x, y], i) => {
    const bob = moving ? Math.abs(Math.sin(a.step / 7 + i)) * 3 : 0
    c.fillStyle = 'rgba(70,40,10,.35)'
    c.beginPath()
    c.ellipse(x, y + 7, 6, 2.5, 0, 0, 7)
    c.fill()
    c.fillStyle = '#1f4e8c'
    c.fillRect(x - 4, y - 5 - bob, 8, 11)
    c.fillStyle = '#f2c79b'
    c.beginPath()
    c.arc(x, y - 9 - bob, 4, 0, 7)
    c.fill()
  })
  c.fillStyle = '#3a2413'
  c.fillRect(-1, -42, 2.5, 34)
  poly(c, [[1, -42], [22, -36], [1, -29]], '#f6b92b')
}

export default function MarchMap({ t, dir }) {
  const canvas = useRef(null)
  const world = useRef(null)
  const frame = useRef(0)
  const [status, setStatus] = useState({ key: 'idle', drawn: 0, total: 0 })
  if (!world.current) world.current = makeWorld()

  const paint = useCallback(() => {
    const el = canvas.current
    if (!el) return 0
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const w = el.clientWidth
    const h = el.clientHeight
    if (el.width !== Math.round(w * dpr) || el.height !== Math.round(h * dpr)) {
      el.width = Math.round(w * dpr)
      el.height = Math.round(h * dpr)
    }
    const { patches, objects, army, cam } = world.current
    const vx = Math.max(0, Math.min(W - w, cam.x - w / 2))
    const vy = Math.max(0, Math.min(H - h, cam.y - h / 2))
    const c = el.getContext('2d')
    c.setTransform(dpr, 0, 0, dpr, 0, 0)
    c.fillStyle = '#dfb873'
    c.fillRect(0, 0, w, h)
    for (let r = Math.floor(vy / T); r <= Math.min(ROWS - 1, (vy + h) / T); r++) {
      for (let q = Math.floor(vx / T); q <= Math.min(COLS - 1, (vx + w) / T); q++) {
        const p = patches[r * COLS + q]
        if (p < 0.24) {
          c.fillStyle = p < 0.1 ? '#d5ab63' : '#e6c385'
          c.fillRect(Math.floor(q * T - vx), Math.floor(r * T - vy), T, T)
        }
      }
    }
    c.lineJoin = 'round'
    for (const [width, colour] of [[104, '#a9b155'], [66, '#8b6a3a'], [54, '#3f8fa8'], [22, '#5aa9bd']]) {
      c.strokeStyle = colour
      c.lineWidth = width
      c.beginPath()
      for (let y = Math.max(-40, vy - 40); y <= vy + h + 40; y += 14) c.lineTo(riverX(y) - vx, y - vy)
      c.stroke()
    }
    if (army.goal) {
      c.strokeStyle = '#2a130d'
      c.lineWidth = 3
      c.setLineDash([4, 9])
      c.beginPath()
      c.moveTo(army.x - vx, army.y - vy)
      c.lineTo(army.goal.x - vx, army.goal.y - vy)
      c.stroke()
      c.setLineDash([])
      c.beginPath()
      c.ellipse(army.goal.x - vx, army.goal.y - vy, 28, 12, 0, 0, 7)
      c.stroke()
    }
    let drawn = 0
    let armyDone = false
    const put = (x, y, s, fn) => {
      c.save()
      c.translate(x - vx, y - vy)
      c.scale(s, s)
      fn()
      c.restore()
    }
    const putArmy = () => {
      armyDone = true
      put(army.x, army.y, 1, () => drawArmy(c, army, !!army.goal))
    }
    for (const o of objects) {
      if (o.done) continue
      if (o.x < vx - 30 || o.x > vx + w + 30 || o.y < vy - 10 || o.y > vy + h + 44) continue
      if (!armyDone && o.y > army.y) putArmy()
      drawn++
      put(o.x, o.y, o.s, () => draw[o.type](c))
    }
    if (!armyDone) putArmy()
    world.current.view = { vx, vy, w, h }
    return drawn
  }, [])

  const count = () => world.current.objects.filter((o) => !o.done).length

  const run = useCallback(() => {
    cancelAnimationFrame(frame.current)
    let last = performance.now()
    let lastReport = 0
    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      const { army, cam } = world.current
      let arrived = null
      if (army.goal) {
        const dx = army.goal.x - army.x
        const dy = army.goal.y - army.y
        const d = Math.hypot(dx, dy)
        const move = 130 * dt
        army.step += dt * 60
        if (d <= move + 6) {
          arrived = army.goal
          arrived.done = true
          army.goal = null
        } else {
          army.x += (dx / d) * move
          army.y += (dy / d) * move
        }
      }
      const k = 1 - Math.pow(0.02, dt)
      cam.x += (army.x - cam.x) * k
      cam.y += (army.y - cam.y) * k
      const drawn = paint()
      if (arrived) setStatus({ key: arrived.type, drawn, total: count() })
      else if (army.goal && now - lastReport > 300) {
        lastReport = now
        setStatus({ key: 'marching', drawn, total: count() })
      }
      if (army.goal || Math.hypot(army.x - cam.x, army.y - cam.y) > 0.5) frame.current = requestAnimationFrame(tick)
    }
    frame.current = requestAnimationFrame(tick)
  }, [paint])

  useEffect(() => {
    const refresh = () => {
      const drawn = paint()
      setStatus((s) => ({ ...s, drawn, total: count() }))
    }
    refresh()
    const ro = new ResizeObserver(refresh)
    ro.observe(canvas.current)
    return () => {
      ro.disconnect()
      cancelAnimationFrame(frame.current)
    }
  }, [paint])

  const go = (target) => {
    if (!target) return
    world.current.army.goal = target
    run()
  }

  const nearest = (x, y, max) => {
    let best = null
    let bd = max
    for (const o of world.current.objects) {
      if (o.done || o.type === 'tree') continue
      const d = Math.hypot(o.x - x, o.y - 10 - y)
      if (d < bd) {
        bd = d
        best = o
      }
    }
    return best
  }

  const onPointer = (e) => {
    const r = canvas.current.getBoundingClientRect()
    const { vx, vy } = world.current.view
    go(nearest(e.clientX - r.left + vx, e.clientY - r.top + vy, 60))
  }

  return (
    <div className="march">
      <div className="march-text">
        <h3>{t.heading}</h3>
        <p>{t.body}</p>
        <button type="button" className="button" onClick={() => go(nearest(world.current.army.x, world.current.army.y, Infinity))}>
          {t.button}
        </button>
        <p className="march-status" dir={dir}>
          <span aria-live="polite">{t[status.key]}</span> <span>{t.drawn(status.drawn, status.total)}</span>
        </p>
      </div>
      <canvas ref={canvas} onClick={onPointer} role="img" aria-label={t.canvasLabel} />
      <p className="march-note">{t.note}</p>
    </div>
  )
}
