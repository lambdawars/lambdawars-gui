import { useEffect, type RefObject } from 'react'
import { usePageActive } from '../../hooks/usePageActive'

const SPEED = 55
const FAST = 600
/** Shorter presses are clicks and change nothing. */
const HOLD = 150
const SETTLE = 600
const FASTER = 700
const SLOWER = 900
const START = 300
const REST = 1500
const calm = matchMedia('(prefers-reduced-motion: reduce)')
const scrolls = ['wheel', 'touchmove', 'keydown'] as const
const smooth = (x: number) => x * x * (3 - 2 * x)
const towards = (x: number, up: boolean, step: number) => Math.min(1, Math.max(0, x + (up ? step : -step)))
const releases = ['pointerup', 'pointercancel'] as const

/** Scrolls slowly to the end, faster while held; gives way when the player scrolls and goes on once they have let go. */
export function useRoll(box: RefObject<HTMLElement | null>, on: boolean) {
  const active = usePageActive()
  useEffect(() => {
    if (!on || !active || calm.matches) return
    const el = box.current!
    let at = el.scrollTop
    /** How far along the way to rolling and to rolling fast, 0 to 1. */
    let rolling = 0
    let rush = 0
    let held = false
    let press = 0
    let last: number | undefined
    let frame = 0
    let timer = 0
    let resting = true
    const roll = (now: number) => {
      const end = el.scrollHeight - el.clientHeight
      const passed = Math.min(now - (last ?? now), 50)
      rolling = towards(rolling, true, passed / SETTLE)
      rush = towards(rush, held, passed / (held ? FASTER : SLOWER))
      const speed = SPEED * smooth(rolling) + (FAST - SPEED) * smooth(rush)
      at = Math.min(at + (speed * passed) / 1000, end)
      last = now
      el.scrollTop = at
      if (at < end) frame = requestAnimationFrame(roll)
    }
    const release = () => {
      clearTimeout(press)
      held = false
    }
    const stop = () => {
      cancelAnimationFrame(frame)
      clearTimeout(timer)
    }
    const go = () => {
      stop()
      at = el.scrollTop
      last = undefined
      resting = false
      rolling = 0
      rush = 0
      frame = requestAnimationFrame(roll)
    }
    const rest = () => {
      stop()
      release()
      resting = true
      timer = setTimeout(go, REST)
    }
    const onPress = (e: PointerEvent) => {
      if (e.button) return
      if (e.target === el && e.offsetX >= el.clientWidth) return rest()
      press = setTimeout(() => {
        held = true
        if (resting) go()
      }, HOLD)
    }
    const onScroll = () => Math.abs(el.scrollTop - at) > 2 && rest()
    timer = setTimeout(go, START)
    scrolls.forEach(t => el.addEventListener(t, rest, { passive: true }))
    releases.forEach(t => addEventListener(t, release))
    el.addEventListener('pointerdown', onPress)
    el.addEventListener('scroll', onScroll)
    return () => {
      stop()
      release()
      scrolls.forEach(t => el.removeEventListener(t, rest))
      releases.forEach(t => removeEventListener(t, release))
      el.removeEventListener('pointerdown', onPress)
      el.removeEventListener('scroll', onScroll)
    }
  }, [box, on, active])
}
