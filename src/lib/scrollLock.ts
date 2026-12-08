import type Lenis from 'lenis'

// Un solo lugar para pausar el scroll suave mientras un panel está abierto.
let lenis: Lenis | null = null

export function registerLenis(instance: Lenis | null) {
  lenis = instance
}

export function lockScroll() {
  lenis?.stop()
  document.documentElement.classList.add('scroll-locked')
}

export function unlockScroll() {
  document.documentElement.classList.remove('scroll-locked')
  lenis?.start()
}
