import { useQuery } from '@tanstack/react-query'
import { useEffect, useMemo, useState } from 'react'
import { animate } from 'animejs'
import clsx from 'clsx'
import { motion } from 'framer-motion'
import { staggerCards } from '../../animations/staggerLists'
import { useInViewOnce } from '../../hooks/useInViewOnce'
import { fetchProjects } from '../../services/api'
import { SectionTitle } from '../ui/SectionTitle'
import { Skeleton } from '../ui/Skeleton'

export default function ProjectsSection() {
  const { ref, visible } = useInViewOnce<HTMLElement>()
  const [filter, setFilter] = useState<string>('all')
  const { data, isPending, isError } = useQuery({ queryKey: ['projects'], queryFn: fetchProjects })

  const techOptions = useMemo(() => {
    const set = new Set<string>()
    for (const p of data ?? []) {
      for (const t of p.techStack) set.add(t)
    }
    return ['all', ...[...set].sort((a, b) => a.localeCompare(b))]
  }, [data])

  const filtered = useMemo(() => {
    if (!data) return []
    if (filter === 'all') return data
    return data.filter((p) => p.techStack.some((t) => t.toLowerCase() === filter.toLowerCase()))
  }, [data, filter])

  useEffect(() => {
    if (!visible || !filtered.length) return
    const id = window.requestAnimationFrame(() => {
      staggerCards('.project-card')
    })
    return () => window.cancelAnimationFrame(id)
  }, [visible, filtered, filter])

  return (
    <section ref={ref} id="projects" className="scroll-mt-28 px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionTitle
          eyebrow="Projects"
          title="Selected work"
          subtitle="Highlights from recent work — served from the API when available, otherwise bundled resume projects."
          action={
            <div className="flex flex-wrap gap-2">
              {techOptions.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setFilter(t)}
                  onMouseEnter={(e) => {
                    animate(e.currentTarget, {
                      scale: [1, 1.04, 1],
                      duration: 360,
                      ease: 'out(3)',
                    })
                  }}
                  className={clsx(
                    'rounded-full border px-3 py-1.5 text-xs font-semibold transition',
                    filter === t
                      ? 'border-indigo-500/50 bg-indigo-500/15 text-indigo-700 dark:text-indigo-200'
                      : 'border-zinc-200/80 text-zinc-600 hover:border-indigo-300 dark:border-white/10 dark:text-zinc-300 dark:hover:border-white/25',
                  )}
                >
                  {t === 'all' ? 'All' : t}
                </button>
              ))}
            </div>
          }
        />

        {isPending ? (
          <div className="grid gap-6 md:grid-cols-2">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-64 w-full rounded-3xl" />
            ))}
          </div>
        ) : isError ? (
          <p className="text-sm text-rose-500">Could not load projects.</p>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {filtered.map((p) => (
              <motion.article
                layout
                key={p.id}
                className="project-card group glass relative overflow-hidden rounded-3xl p-6 opacity-0"
                whileHover={{ y: -4 }}
                transition={{ type: 'spring', stiffness: 260, damping: 22 }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-transparent opacity-0 transition group-hover:opacity-100" />
                <div className="relative space-y-4">
                  <h3 className="font-display text-xl font-semibold text-zinc-900 dark:text-white">{p.title}</h3>
                  <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{p.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {p.techStack.map((t) => (
                      <span
                        key={t}
                        className="rounded-lg bg-zinc-900/5 px-2 py-0.5 text-xs font-medium text-zinc-700 dark:bg-white/10 dark:text-zinc-200"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-3 pt-2 text-sm font-semibold">
                    <a
                      href={p.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-indigo-600 hover:underline dark:text-indigo-300"
                    >
                      Live
                    </a>
                    <a
                      href={p.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200"
                    >
                      GitHub
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
