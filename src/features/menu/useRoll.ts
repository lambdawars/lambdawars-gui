import { useEffect, type RefObject } from 'react'
import { usePageActive } from '../../hooks/usePageActive'

const SPEED = 55
const FAST = 600
/** How long a click keeps it fast, and how quickly the speed changes. */
const BURST = 300
const EASE = 160
const START = 300
const REST = 1500
const calm = matchMedia('(prefers-reduced-motion: reduce)')
const scrolls = ['wheel', 'touchmove', 'keydown'] as const
const releases = ['pointerup', 'pointercancel'] as const

/** Scrolls slowly to the end, faster on a click and while held; gives way when the player scrolls and goes on once they have let go. */
export function useRoll(box: RefObject<HTMLElement | null>, on: boolean) {
  const active = usePageActive()
  useEffect(() => {
    if (!on || !active || calm.matches) return
    const el = box.current!
    let at = el.scrollTop
    let speed = SPEED
    let fastUntil = 0
    let last: number | undefined
    let frame = 0
    let timer = 0
    const roll = (now: number) => {
      const end = el.scrollHeight - el.clientHeight
      const passed = Math.min(now - (last ?? now), 50)
      speed += ((now < fastUntil ? FAST : SPEED) - speed) * (1 - Math.exp(-passed / EASE))
      at = Math.min(at + (speed * passed) / 1000, end)
      last = now
      el.scrollTop = at
      if (at < end) frame = requestAnimationFrame(roll)
    }
    const stop = () => {
      cancelAnimationFrame(frame)
      clearTimeout(timer)
    }
    const go = () => {
      stop()
      at = el.scrollTop
      last = undefined
      frame = requestAnimationFrame(roll)
    }
    const rest = () => {
      stop()
      speed = SPEED
      fastUntil = 0
      timer = setTimeout(go, REST)
    }
    const press = (e: PointerEvent) => {
      if (e.button) return
      if (e.target === el && e.offsetX >= el.clientWidth) return rest()
      fastUntil = Infinity
      go()
    }
    const release = () => {
      if (fastUntil === Infinity) fastUntil = performance.now() + BURST
    }
    const onScroll = () => Math.abs(el.scrollTop - at) > 2 && rest()
    timer = setTimeout(go, START)
    scrolls.forEach(t => el.addEventListener(t, rest, { passive: true }))
    releases.forEach(t => addEventListener(t, release))
    el.addEventListener('pointerdown', press)
    el.addEventListener('scroll', onScroll)
    return () => {
      stop()
      scrolls.forEach(t => el.removeEventListener(t, rest))
      releases.forEach(t => removeEventListener(t, release))
      el.removeEventListener('pointerdown', press)
      el.removeEventListener('scroll', onScroll)
    }
  }, [box, on, active])
}
