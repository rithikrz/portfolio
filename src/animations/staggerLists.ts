import { animate, stagger } from 'animejs'

export function staggerCards(targets: string | HTMLElement[]) {
  return animate(targets, {
    opacity: [0, 1],
    translateY: [18, 0],
    scale: [0.98, 1],
    delay: stagger(65, { start: 80 }),
    ease: 'out(3)',
    duration: 650,
  })
}
