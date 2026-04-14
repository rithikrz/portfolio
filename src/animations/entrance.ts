import { animate, stagger } from 'animejs'

export function animateHeroEntrance(selector = '.hero-animate') {
  return animate(selector, {
    opacity: [0, 1],
    translateY: [28, 0],
    delay: stagger(90, { start: 120 }),
    ease: 'out(3)',
    duration: 880,
  })
}

export function fadeSlideIn(
  targets: string | NodeListOf<Element> | Element[],
  options?: { delay?: number; staggerMs?: number },
) {
  const { delay = 0, staggerMs = 70 } = options ?? {}
  return animate(targets, {
    opacity: [0, 1],
    translateY: [20, 0],
    delay: stagger(staggerMs, { start: delay }),
    ease: 'out(3)',
    duration: 720,
  })
}
