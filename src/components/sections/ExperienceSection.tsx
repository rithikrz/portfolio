import { motion } from 'framer-motion'
import { experience } from '../../data/experience'
import { SectionTitle } from '../ui/SectionTitle'

export default function ExperienceSection() {
  return (
    <section id="experience" className="scroll-mt-28 px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionTitle
          eyebrow="Experience"
          title={"Where I've shipped"}
          subtitle="A concise timeline — scroll-linked motion keeps focus on the narrative."
        />

        <div className="relative">
          <div className="absolute left-[11px] top-2 bottom-2 w-px bg-gradient-to-b from-indigo-500/60 via-zinc-300 to-transparent dark:via-white/15" />
          <ul className="space-y-12">
            {experience.map((item, i) => (
              <motion.li
                key={item.id}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-12%' }}
                transition={{ duration: 0.5, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="relative pl-10"
              >
                <span className="absolute left-0 top-1.5 flex h-6 w-6 items-center justify-center rounded-full border border-indigo-500/40 bg-white dark:bg-zinc-950">
                  <span className="h-2 w-2 rounded-full bg-indigo-500" />
                </span>
                <div className="glass rounded-3xl p-6 sm:p-8">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                    <div>
                      <h3 className="font-display text-lg font-semibold text-zinc-900 dark:text-white">{item.role}</h3>
                      <p className="text-sm font-medium text-indigo-600 dark:text-indigo-300">{item.company}</p>
                    </div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">{item.period}</p>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{item.summary}</p>
                  <ul className="mt-4 space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
                    {item.highlights.map((h) => (
                      <li key={h} className="flex gap-2">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-fuchsia-500/80" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
