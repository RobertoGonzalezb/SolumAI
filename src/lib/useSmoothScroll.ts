import { useEffect } from 'react'
import Lenis from 'lenis'
import { registerLenis } from './scrollLock'

/** Scroll suave (Lenis) para todas las páginas; desactivado con movimiento reducido. */
export function useSmoothScroll() {
  useEffect(() => {
    // Con movimiento reducido el scroll queda 100% nativo.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const lenis = new Lenis({
      duration: 1.1,
      wheelMultiplier: 1,
      syncTouch: true,
      syncTouchLerp: 0.075,
      // Los links internos (#contacto, #caso-de-estudio…) se desplazan con la
      // misma suavidad y respetan scroll-padding-top (barra fija).
      anchors: true,
      // Los paneles con data-lenis-prevent usan su propio scroll nativo.
      prevent: (node) => node.closest('[data-lenis-prevent]') !== null,
    })
    registerLenis(lenis)

    let rafId: number
    function raf(time: number) {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      registerLenis(null)
      lenis.destroy()
    }
  }, [])
}
