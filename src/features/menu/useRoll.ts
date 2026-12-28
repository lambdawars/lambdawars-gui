import { useEffect, type RefObject } from 'react'
import { usePageActive } from '../../hooks/usePageActive'

const SPEED = 55
const START = 300
const REST = 1500
const calm = matchMedia('(prefers-reduced-motion: reduce)')
const touches = ['wheel', 'touchmove', 'pointerdown', 'keydown'] as const

/** Scrolls slowly to the end; gives way when the player scrolls and goes on once they have let go. */
export function useRoll(box: RefObject<HTMLElement | null>, on: boolean) {
  const active = usePageActive()
  useEffect(() => {
    if (!on || !active || calm.matches) return
    const el = box.current!
    let at = el.scrollTop
    let last: number | undefined
    let frame = 0
    let timer = 0
    const roll = (now: number) => {
      const end = el.scrollHeight - el.clientHeight
      at = Math.min(at + (SPEED * Math.min(now - (last ?? now), 50)) / 1000, end)
      last = now
      el.scrollTop = at
      if (at < end) frame = requestAnimationFrame(roll)
    }
    const wait = (ms: number) => {
      cancelAnimationFrame(frame)
      clearTimeout(timer)
      timer = setTimeout(() => {
        at = el.scrollTop
        last = undefined
        frame = requestAnimationFrame(roll)
      }, ms)
    }
    const rest = () => wait(REST)
    const onScroll = () => Math.abs(el.scrollTop - at) > 2 && rest()
    wait(START)
    touches.forEach(t => el.addEventListener(t, rest, { passive: true }))
    el.addEventListener('scroll', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      clearTimeout(timer)
      touches.forEach(t => el.removeEventListener(t, rest))
      el.removeEventListener('scroll', onScroll)
    }
  }, [box, on, active])
}
