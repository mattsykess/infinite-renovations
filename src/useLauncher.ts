import { useEffect, useRef, useState, type ButtonHTMLAttributes } from 'react'

type Point = { x: number; y: number }
const key = 'infinite-accessibility-position'
const clamp = (n: number, max: number) => Math.min(max, Math.max(0, n))
function bounds() {
  return {
    x: Math.max(1, document.documentElement.clientWidth - 74),
    y: Math.max(1, window.innerHeight - 74),
  }
}

function dock({ x, y }: Point): Point {
  const max = bounds()
  const horizontal = Math.min(x, 1 - x) * max.x
  const vertical = Math.min(y, 1 - y) * max.y
  return horizontal <= vertical
    ? { x: Math.round(x), y }
    : { x, y: Math.round(y) }
}

export function useLauncher() {
  const [restored, setRestored] = useState(false)
  const [position, set] = useState<Point | null>(null)
  const drag = useRef<{ id: number; start: Point; origin: Point } | null>(null)
  const moved = useRef(false)
  function save(point: Point | null) {
    set(point)
    try {
      if (point) localStorage.setItem(key, JSON.stringify(point))
      else localStorage.removeItem(key)
    } catch {
      /* Session only */
    }
  }
  useEffect(() => {
    try {
      const p = JSON.parse(localStorage.getItem(key) ?? 'null')
      if (Number.isFinite(p?.x) && Number.isFinite(p?.y))
        set(dock({ x: clamp(p.x, 1), y: clamp(p.y, 1) }))
    } catch {
      /* Use default position */
    }
    setRestored(true)
    const resize = () => set((p) => p && { ...p })
    window.addEventListener('resize', resize)
    return () => window.removeEventListener('resize', resize)
  }, [])
  function fromPixels(x: number, y: number) {
    const max = bounds()
    return { x: clamp((x - 12) / max.x, 1), y: clamp((y - 12) / max.y, 1) }
  }
  const handlers: ButtonHTMLAttributes<HTMLButtonElement> = {
    // Keep the prerendered button out of view until its saved position is known.
    hidden: !restored,
    onPointerDown(e) {
      if (!e.isPrimary || e.button !== 0) return
      moved.current = false
      const { left, top } = e.currentTarget.getBoundingClientRect()
      drag.current = {
        id: e.pointerId,
        start: { x: e.clientX, y: e.clientY },
        origin: { x: left, y: top },
      }
      e.currentTarget.setPointerCapture(e.pointerId)
    },
    onPointerMove(e) {
      const d = drag.current
      if (!d || d.id !== e.pointerId) return
      const dx = e.clientX - d.start.x,
        dy = e.clientY - d.start.y
      if (!moved.current && Math.hypot(dx, dy) < 6) return
      e.currentTarget.dataset.dragging = 'true'
      moved.current = true
      set(fromPixels(d.origin.x + dx, d.origin.y + dy))
    },
    onPointerUp(e) {
      const d = drag.current
      if (d?.id !== e.pointerId) return
      drag.current = null
      delete e.currentTarget.dataset.dragging
      if (moved.current)
        save(
          dock(
            fromPixels(
              d.origin.x + e.clientX - d.start.x,
              d.origin.y + e.clientY - d.start.y,
            ),
          ),
        )
    },
    onLostPointerCapture(e) {
      if (drag.current?.id !== e.pointerId) return
      drag.current = null
      delete e.currentTarget.dataset.dragging
      if (position) save(dock(position))
    },
    onClick(e) {
      if (moved.current && e.detail > 0) e.preventDefault()
    },
    onKeyDown(e) {
      const delta: Record<string, number[]> = {
        ArrowLeft: [-24, 0],
        ArrowRight: [24, 0],
        ArrowUp: [0, -24],
        ArrowDown: [0, 24],
      }
      const step = delta[e.key]
      if (!step) return
      e.preventDefault()
      const { left, top } = e.currentTarget.getBoundingClientRect()
      const current = position ?? fromPixels(left, top)
      const max = bounds()
      // Move along an edge, or cross to the opposite one.
      if (step[0]) {
        const x =
          current.y === 0 || current.y === 1
            ? clamp(current.x + step[0] / max.x, 1)
            : Number(step[0] > 0)
        save({ ...current, x })
      } else {
        const y =
          current.x === 0 || current.x === 1
            ? clamp(current.y + step[1]! / max.y, 1)
            : Number(step[1]! > 0)
        save({ ...current, y })
      }
    },
  }
  if (!position) return { handlers, reset: () => save(null) }
  const max = bounds()
  const left = 12 + position.x * max.x,
    top = 12 + position.y * max.y
  const above = position.y >= 0.5
  const room = above ? top - 22 : window.innerHeight - top - 72
  const side = room < 540 && Math.max(left - 12, max.x - left + 12) >= 298
  const panelStyle = {
    inset: 'auto',
    left: side
      ? position.x < 0.5
        ? left + 60
        : left - 298
      : 12 + clamp(left - 12, Math.max(0, max.x - 238)),
    top: side ? 12 : above ? 'auto' : top + 60,
    bottom: !side && above ? window.innerHeight - top + 10 : 'auto',
    maxHeight: side ? window.innerHeight - 24 : room,
  }
  return {
    handlers,
    style: { left, top, bottom: 'auto' },
    panelStyle,
    reset: () => save(null),
  }
}
