import { useEffect, useRef } from 'react'
import { animate } from 'animejs'
import { Button } from '../ui/Button'
import { animateHeroEntrance } from '../../animations/entrance'
import { useTypingEffect } from '../../hooks/useTypingEffect'
import { staticProfile } from '../../data/staticPortfolio'

const typedPhrases = staticProfile.typedPhrases
const skillsPhrases = staticProfile.skillsPhrases
const hero = staticProfile.hero

export default function HeroSection() {
  const orbRef = useRef<HTMLDivElement>(null)
  const typed = useTypingEffect(typedPhrases, 48, 2000)
  const typedSkills = useTypingEffect(skillsPhrases, 48, 2000)

  useEffect(() => {
    const a = animateHeroEntrance('.hero-animate')
    return () => void a.pause()
  }, [])

  useEffect(() => {
    const el = orbRef.current
    if (!el) return
    const loop = animate(el, {
      translateX: [-6, 6, -6],
      translateY: [4, -4, 4],
      rotate: [0, 2, 0],
      duration: 12000,
      loop: true,
      ease: 'inOut(2)',
    })
    return () => void loop.pause()
  }, [])

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="top"
      className="relative flex min-h-[92vh] flex-col justify-center px-4 pb-24 pt-10 sm:px-6 lg:px-8"
    >
      <div
        ref={orbRef}
        className="pointer-events-none absolute right-[8%] top-[22%] h-40 w-40 rounded-full bg-linear-to-br from-indigo-500/30 to-fuchsia-500/20 blur-2xl"
      />

      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl space-y-8">
          <p className="hero-animate opacity-0 text-xs font-semibold uppercase tracking-[0.25em] text-indigo-500">
            {hero.eyebrow}
          </p>
          <h1 className="hero-animate opacity-0 font-display text-4xl font-semibold leading-[1.1] tracking-tight text-zinc-900 dark:text-white sm:text-5xl lg:text-6xl">
            <span className="inline-flex max-w-full flex-wrap items-baseline gap-x-2 gap-y-1">
              <span className="shrink-0 text-zinc-900 dark:text-white">Hi, I&apos;m</span>
              <span className="text-gradient shrink-0">Rithik Ranjan</span>
              <span className="inline-flex min-w-0 items-baseline gap-0.5 text-zinc-800 dark:text-zinc-200 sm:whitespace-nowrap">
                <span className="shrink-0 text-indigo-500">▍</span>
                {typedSkills}
              </span>
            </span>
            <span className="mt-3 block text-zinc-600 dark:text-zinc-400 sm:mt-4">
              {hero.headlineSupport}
            </span>
          </h1>
          <p className="hero-animate opacity-0 max-w-xl text-lg text-zinc-600 dark:text-zinc-400">
            {staticProfile.professionalSummary}
          </p>
          <div className="hero-animate opacity-0 flex min-h-10 items-center text-base font-medium text-zinc-800 dark:text-zinc-200">
            <span className="mr-1 text-indigo-500">▍</span>
            {typed}
          </div>
          <div className="hero-animate opacity-0 flex flex-wrap gap-3">
            <Button variant="primary" onClick={() => scrollTo('projects')}>
              View projects
            </Button>
            <Button variant="outline" onClick={() => scrollTo('contact')}>
              Contact me
            </Button>
          </div>
        </div>

        <div className="hero-animate opacity-0 relative mx-auto w-full max-w-md lg:mx-0">
          <div className="glass relative overflow-hidden rounded-3xl p-8">
            <div className="absolute inset-0 bg-linear-to-br from-indigo-500/10 via-transparent to-fuchsia-500/10" />
            <dl className="relative space-y-6 text-sm">
              <div className="flex justify-between gap-8 border-b border-zinc-200/50 pb-4 dark:border-white/10">
                <dt className="text-zinc-500 dark:text-zinc-400">{hero.focusLabel}</dt>
                <dd className="font-medium text-zinc-900 dark:text-white">{hero.focusValue}</dd>
              </div>
              <div className="flex justify-between gap-8 border-b border-zinc-200/50 pb-4 dark:border-white/10">
                <dt className="text-zinc-500 dark:text-zinc-400">{hero.stackLabel}</dt>
                <dd className="font-medium text-zinc-900 dark:text-white">{hero.stackValue}</dd>
              </div>
              <div className="flex justify-between gap-8">
                <dt className="text-zinc-500 dark:text-zinc-400">{hero.basedLabel}</dt>
                <dd className="font-medium text-zinc-900 dark:text-white">{hero.basedValue}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
