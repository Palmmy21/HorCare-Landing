import { useEffect } from 'react'

const REDUCE = '(prefers-reduced-motion: reduce)'
export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && !!window.matchMedia?.(REDUCE).matches

/**
 * One quiet reveal for `[data-reveal]` elements below the fold: they rise into
 * place once and stay. Content is fully visible without JavaScript; the hidden
 * state only applies once `html.motion-ready` is set here.
 */
export function useReveal() {
  useEffect(() => {
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) return
    const root = document.documentElement
    const items = [...document.querySelectorAll('[data-reveal]')]
    items.forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add('is-in')
    })
    root.classList.add('motion-ready')
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          // Anything already scrolled past (anchor jumps) counts as seen too.
          if (!entry.isIntersecting && entry.boundingClientRect.top > 0) return
          entry.target.classList.add('is-in')
          io.unobserve(entry.target)
        })
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    items.forEach((el) => io.observe(el))
    return () => {
      io.disconnect()
      root.classList.remove('motion-ready')
    }
  }, [])
}
