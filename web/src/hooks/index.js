import { useEffect, useRef, useState, useCallback } from 'react'

export const prefersReduced = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* §5.1 — one entrance animation, fired on scroll into view */
export function useReveal() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target) }
      }),
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return ref
}

/* §5.4 — sticky header, three states */
export function useStickyHeader(locked) {
  const [stuck, setStuck] = useState(false)
  const [hidden, setHidden] = useState(false)
  const last = useRef(0)
  useEffect(() => {
    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        const y = window.scrollY
        setStuck(y > 60)
        setHidden(y > 500 && y > last.current && !locked)
        last.current = y
        ticking = false
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [locked])
  return { stuck, hidden }
}

/* §4.10 — count up once, in view. Value is authored, not invented. */
export function useCountUp(to) {
  const reduce = prefersReduced()
  const [n, setN] = useState(reduce ? to : 0)
  const ref = useRef(null)
  useEffect(() => {
    if (reduce) return
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => {
        if (!e.isIntersecting) return
        io.unobserve(e.target)
        const t0 = performance.now(), dur = 1600
        const tick = (t) => {
          const p = Math.min((t - t0) / dur, 1)
          setN(Math.round(to * (1 - Math.pow(1 - p, 3))))
          if (p < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
      })
    }, { threshold: 0.5 })
    io.observe(el)
    return () => io.disconnect()
  }, [to, reduce])
  return [n.toLocaleString(), ref]
}

/* §5.5 — one carousel engine, two presets */
export function useCarousel({ count, perView, autoplay = 0 }) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const trackRef = useRef(null)
  const max = Math.max(0, count - perView)
  const reduce = prefersReduced()

  const go = useCallback((i) => setIndex(Math.min(Math.max(i, 0), max)), [max])
  const next = useCallback(() => setIndex((i) => (i >= max ? 0 : i + 1)), [max])
  const prev = useCallback(() => setIndex((i) => (i <= 0 ? max : i - 1)), [max])

  useEffect(() => { if (index > max) setIndex(max) }, [max, index])

  useEffect(() => {
    if (!autoplay || reduce || paused) return
    const t = setInterval(next, autoplay)
    return () => clearInterval(t)
  }, [autoplay, reduce, paused, next])

  useEffect(() => {
    const track = trackRef.current
    if (!track || !track.children.length) return
    const apply = () => {
      const gap = parseFloat(getComputedStyle(track).gap) || 0
      const step = track.children[0].getBoundingClientRect().width + gap
      track.style.transform = `translateX(${-index * step}px)`
    }
    apply()
    window.addEventListener('resize', apply)
    return () => window.removeEventListener('resize', apply)
  }, [index, perView])

  return { index, max, go, next, prev, paused, setPaused, trackRef }
}

/* Viewport-driven slides-per-view */
export function usePerView(desktop, tablet, mobile) {
  const read = () =>
    typeof window === 'undefined' ? desktop
      : window.innerWidth <= 767 ? mobile
      : window.innerWidth <= 1024 ? tablet
      : desktop
  const [pv, setPv] = useState(read)
  useEffect(() => {
    const on = () => setPv(read())
    window.addEventListener('resize', on)
    return () => window.removeEventListener('resize', on)
  })
  return pv
}

/* §6 #1 — Esc, scrim, focus trap, restore focus */
export function useModal(open, onClose) {
  const ref = useRef(null)
  const lastFocused = useRef(null)

  useEffect(() => {
    if (open) {
      lastFocused.current = document.activeElement
      document.body.style.overflow = 'hidden'
      requestAnimationFrame(() => ref.current?.querySelector('[data-autofocus]')?.focus())
    } else {
      document.body.style.overflow = ''
      lastFocused.current?.focus?.()
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') return onClose()
      if (e.key !== 'Tab' || !ref.current) return
      const f = [...ref.current.querySelectorAll(
        'a[href],button,input,textarea,select,[tabindex]:not([tabindex="-1"])',
      )].filter((el) => el.offsetParent !== null)
      if (!f.length) return
      const first = f[0], last = f[f.length - 1]
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  return ref
}
