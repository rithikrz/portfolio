import { motion } from 'framer-motion'
import { staticProfile } from '../../data/staticPortfolio'
import { useInViewOnce } from '../../hooks/useInViewOnce'
import { githubUsername, useGithubProfile } from '../../hooks/useGithubProfile'
import { SectionTitle } from '../ui/SectionTitle'
import { Skeleton } from '../ui/Skeleton'

const about = staticProfile.about
const education = staticProfile.education

export default function AboutSection() {
  const { ref, visible } = useInViewOnce<HTMLElement>()
  const gh = useGithubProfile()

  return (
    <section ref={ref} id="about" className="scroll-mt-28 px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionTitle eyebrow="About" title="Clarity over noise" subtitle={about.sectionSubtitle} />

        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div
            initial={false}
            animate={visible ? { opacity: 1, y: 0 } : { opacity: 0.35, y: 16 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="glass space-y-6 rounded-3xl p-8 text-zinc-700 dark:text-zinc-300"
          >
            <p className="text-lg leading-relaxed">{about.lead}</p>
            <ul className="grid gap-3 sm:grid-cols-2">
              {about.bullets.map((s) => (
                <li
                  key={s}
                  className="flex items-center gap-2 rounded-xl border border-zinc-200/60 bg-white/40 px-3 py-2 text-sm font-medium text-zinc-800 dark:border-white/10 dark:bg-white/5 dark:text-zinc-100"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
                  {s}
                </li>
              ))}
            </ul>
          </motion.div>

          <div className="space-y-6">
            <motion.div
              initial={false}
              animate={visible ? { opacity: 1, x: 0 } : { opacity: 0.35, x: 16 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="glass rounded-3xl p-8"
            >
              <p className="text-sm font-semibold uppercase tracking-wider text-indigo-500">At a glance</p>
              <p className="mt-4 font-display text-5xl font-semibold text-zinc-900 dark:text-white">
                {about.yearsHighlight}
              </p>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">{about.yearsCaption}</p>
            </motion.div>

            <motion.div
              initial={false}
              animate={visible ? { opacity: 1, x: 0 } : { opacity: 0.35, x: 16 }}
              transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="glass rounded-3xl p-8"
            >
              <p className="text-sm font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                Education
              </p>
              <p className="mt-3 font-display text-lg font-semibold text-zinc-900 dark:text-white">{education.degree}</p>
              <p className="text-sm font-medium text-indigo-600 dark:text-indigo-300">{education.school}</p>
              <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-zinc-500">{education.period}</p>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{education.detail}</p>
            </motion.div>

            {githubUsername ? (
              <motion.div
                initial={false}
                animate={visible ? { opacity: 1, x: 0 } : { opacity: 0.35, x: 16 }}
                transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                className="glass rounded-3xl p-8"
              >
                <p className="text-sm font-semibold uppercase tracking-wider text-fuchsia-500">GitHub</p>
                {gh.isLoading ? (
                  <div className="mt-4 space-y-3">
                    <Skeleton className="h-6 w-40" />
                    <Skeleton className="h-4 w-full" />
                  </div>
                ) : gh.data ? (
                  <div className="mt-4 flex gap-4">
                    <img
                      src={gh.data.avatar_url}
                      alt=""
                      className="h-14 w-14 rounded-2xl border border-zinc-200/60 dark:border-white/10"
                      width={56}
                      height={56}
                      loading="lazy"
                    />
                    <div>
                      <a
                        href={gh.data.html_url}
                        target="_blank"
                        rel="noreferrer"
                        className="font-semibold text-zinc-900 hover:text-indigo-600 dark:text-white dark:hover:text-indigo-300"
                      >
                        @{gh.data.login}
                      </a>
                      <p className="text-sm text-zinc-600 dark:text-zinc-400">
                        {gh.data.public_repos} public repos · {gh.data.followers} followers
                      </p>
                    </div>
                  </div>
                ) : (
                  <p className="mt-4 text-sm text-zinc-500">Could not load GitHub profile.</p>
                )}
              </motion.div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  )
}
