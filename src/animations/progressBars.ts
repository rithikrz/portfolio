import { animate } from 'animejs'

export function animateBarFill(
  el: HTMLElement,
  targetPercent: number,
  options?: { duration?: number; delay?: number },
) {
  const { duration = 1100, delay = 0 } = options ?? {}
  return animate(el, {
    width: [`0%`, `${Math.min(100, Math.max(0, targetPercent))}%`],
    ease: 'out(3)',
    duration,
    delay,
  })
}
