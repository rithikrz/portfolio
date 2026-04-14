import { useQuery } from '@tanstack/react-query'
import { useEffect, useMemo, useRef } from 'react'
import { animate, stagger } from 'animejs'
import { motion } from 'framer-motion'
import clsx from 'clsx'
import { fetchSkills } from '../../services/api'
import type { Skill, SkillCategory } from '../../types'
import { useInViewOnce } from '../../hooks/useInViewOnce'
import { SectionTitle } from '../ui/SectionTitle'
import { Skeleton } from '../ui/Skeleton'

const labels: Record<SkillCategory, string> = {
  frontend: 'Frontend',
  tools: 'Tools',
  others: 'Others',
}

function SkillRow({ skill, active }: { skill: Skill; active: boolean }) {
  const fillRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = fillRef.current
    if (!el || !active) return
    el.style.width = '0%'
    const a = animate(el, {
      width: [`0%`, `${skill.level}%`],
      ease: 'out(3)',
      duration: 1000,
      delay: 80,
    })
    return () => void a.pause()
  }, [active, skill.level])

  return (
    <div
      className={clsx(
        'skill-card group rounded-2xl border border-transparent p-4 opacity-0 transition',
        'hover:border-indigo-500/25 hover:bg-white/50 dark:hover:bg-white/[0.04]',
      )}
    >
      <div className="mb-2 flex items-center justify-between gap-3">
        <span className="text-sm font-medium text-zinc-800 dark:text-zinc-100">{skill.name}</span>
        <span className="text-xs font-semibold tabular-nums text-indigo-500">{skill.level}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-zinc-200/80 dark:bg-white/10">
        <div
          ref={fillRef}
          className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500"
          style={{ width: active ? undefined : '0%' }}
        />
      </div>
    </div>
  )
}

function Ring({ level, active }: { level: number; active: boolean }) {
  const deg = active ? level * 3.6 : 0
  return (
    <motion.div
      initial={false}
      animate={active ? { scale: 1, opacity: 1 } : { scale: 0.92, opacity: 0.6 }}
      transition={{ type: 'spring', stiffness: 120, damping: 14 }}
      className="relative mx-auto flex h-24 w-24 items-center justify-center rounded-full border border-zinc-200/60 dark:border-white/10"
      style={{
        background: `conic-gradient(rgb(99 102 241) ${deg}deg, rgba(120,120,140,0.18) 0deg)`,
      }}
    >
      <div className="flex h-[76px] w-[76px] items-center justify-center rounded-full bg-white text-sm font-semibold text-zinc-900 dark:bg-zinc-950 dark:text-white">
        {level}
      </div>
    </motion.div>
  )
}

export default function SkillsSection() {
  const { ref, visible } = useInViewOnce<HTMLElement>()
  const { data, isPending, isError } = useQuery({ queryKey: ['skills'], queryFn: fetchSkills })

  const grouped = useMemo(() => {
    const g: Record<SkillCategory, Skill[]> = { frontend: [], tools: [], others: [] }
    for (const s of data ?? []) {
      if (s.category === 'frontend' || s.category === 'tools' || s.category === 'others') {
        g[s.category].push(s)
      }
    }
    return g
  }, [data])

  useEffect(() => {
    if (!visible || !data?.length) return
    animate('#skills-panel .skill-card', {
      opacity: [0, 1],
      translateY: [14, 0],
      delay: stagger(40, { start: 100 }),
      ease: 'out(3)',
      duration: 600,
    })
  }, [visible, data])

  return (
    <section
      ref={ref}
      id="skills"
      className="scroll-mt-28 px-4 py-24 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <SectionTitle
          eyebrow="Skills"
          title="Tooling that scales with the product"
          subtitle="Levels reflect resume-backed comfort; they load from the API when it is reachable, otherwise bundled data."
        />

        {isPending ? (
          <div className="grid gap-6 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-24 w-full" />
            ))}
          </div>
        ) : isError ? (
          <p className="text-sm text-rose-500">Could not load skills. Is the API running?</p>
        ) : (
          <div id="skills-panel" className="grid gap-10 lg:grid-cols-[2fr_1fr]">
            <div className="space-y-10">
              {(Object.keys(grouped) as SkillCategory[]).map((cat) => (
                <div key={cat}>
                  <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    {labels[cat]}
                  </h3>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {grouped[cat].map((s) => (
                      <SkillRow key={s.id} skill={s} active={visible} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="glass flex flex-col items-center justify-center gap-4 rounded-3xl p-8">
              <p className="text-center text-sm text-zinc-600 dark:text-zinc-400">Overall emphasis</p>
              <Ring level={88} active={visible} />
              <p className="text-center text-xs text-zinc-500">Composite comfort across shipped work</p>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
