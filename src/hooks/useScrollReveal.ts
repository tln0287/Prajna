import { useEffect, useRef, useState } from 'react'

/** Returns a ref + isVisible flag – triggers once when element enters viewport. */
export function useScrollReveal(threshold = 0.12, rootMargin = '0px 0px -50px 0px') {
  const ref = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setIsVisible(true); obs.unobserve(el) } },
      { threshold, rootMargin }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [threshold, rootMargin])

  return { ref, isVisible }
}

/** Animates a numeric counter from 0 → target when the host element scrolls into view. */
export function useCounter(target: number, duration = 1800, suffix = '') {
  const ref = useRef<HTMLDivElement>(null)
  const [display, setDisplay] = useState('0' + suffix)
  const [active, setActive] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setActive(true); obs.unobserve(el) } },
      { threshold: 0.4 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    if (!active) return
    let start: number | null = null
    const step = (ts: number) => {
      if (!start) start = ts
      const p = Math.min((ts - start) / duration, 1)
      const eased = 1 - Math.pow(1 - p, 3) // cubic ease-out
      setDisplay(Math.floor(eased * target) + suffix)
      if (p < 1) requestAnimationFrame(step)
      else setDisplay(target + suffix)
    }
    requestAnimationFrame(step)
  }, [active, target, duration, suffix])

  return { ref, display }
}
