import { useEffect, type RefObject } from 'react'
import { usePageActive } from '../../hooks/usePageActive'

const SPEED = 55
const FAST = 600
/** Shorter presses are clicks and change nothing. */
const HOLD = 120
/** Milliseconds to get up to speed or back. */
const RAMP = 250
const START = 300
const REST = 1500
const calm = matchMedia('(prefers-reduced-motion: reduce)')
const scrolls = ['wheel', 'touchmove', 'keydown'] as const
const releases = ['pointerup', 'pointercancel'] as const
const smooth = (x: number) => x * x * (3 - 2 * x)
const towards = (x: number, up: boolean, step: number) => Math.min(1, Math.max(0, x + (up ? step : -step)))

/**
 * Moves the box's only child slowly to the end, faster while held; gives way when the player scrolls and goes on once they have let go.
 * It moves the child because scrolling goes in whole pixels, which jitters at this speed; the way made becomes scrolling when it rests.
 */
export function useRoll(box: RefObject<HTMLElement | null>, on: boolean) {
  const active = usePageActive()
  useEffect(() => {
    if (!on || !active || calm.matches) return
    const el = box.current!
    const content = el.firstElementChild as HTMLElement
    let made = 0
    let room = 0
    let start = 0
    /** How far along the way to rolling and to rolling fast, 0 to 1. */
    let rolling = 0
    let rush = 0
    let held = false
    let resting = true
    let last: number | undefined
    let frame = 0
    let timer = 0
    let press = 0

    const stop = () => {
      cancelAnimationFrame(frame)
      clearTimeout(timer)
      clearTimeout(press)
      held = false
      resting = true
      if (!made) return
      content.style.transform = ''
      el.scrollTop += made
      made = 0
    }
    const roll = (now: number) => {
      const passed = Math.min(now - (last ?? now), 50)
      last = now
      rolling = towards(rolling, true, passed / RAMP)
      rush = towards(rush, held, passed / RAMP)
      made = Math.min(made + ((SPEED * smooth(rolling) + (FAST - SPEED) * smooth(rush)) * passed) / 1000, room)
      if (made === room) return stop()
      content.style.transform = `translateY(${-made}px)`
      el.toggleAttribute('data-above', start + made > 2)
      frame = requestAnimationFrame(roll)
    }
    const go = () => {
      clearTimeout(timer)
      start = el.scrollTop
      room = el.scrollHeight - el.clientHeight - start
      if (room < 1) return
      resting = false
      last = undefined
      rolling = 0
      rush = 0
      frame = requestAnimationFrame(roll)
    }
    const rest = () => {
      stop()
      timer = setTimeout(go, REST)
    }
    const onPress = (e: PointerEvent) => {
      if (e.button) return
      press = setTimeout(() => {
        held = true
        if (resting) go()
      }, HOLD)
    }
    const release = () => {
      clearTimeout(press)
      held = false
    }

    timer = setTimeout(go, START)
    /* Not passive, so that the way made is scrolling before the browser adds to it. */
    scrolls.forEach(t => el.addEventListener(t, rest, { passive: false }))
    releases.forEach(t => addEventListener(t, release))
    el.addEventListener('pointerdown', onPress)
    el.addEventListener('scroll', rest)
    addEventListener('resize', rest)
    return () => {
      stop()
      scrolls.forEach(t => el.removeEventListener(t, rest))
      releases.forEach(t => removeEventListener(t, release))
      el.removeEventListener('pointerdown', onPress)
      el.removeEventListener('scroll', rest)
      removeEventListener('resize', rest)
    }
  }, [box, on, active])
}
