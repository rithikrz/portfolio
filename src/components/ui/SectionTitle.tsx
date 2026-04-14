import clsx from 'clsx'
import type { ReactNode } from 'react'

type Props = {
  eyebrow?: string
  title: string
  subtitle?: string
  className?: string
  action?: ReactNode
}

export function SectionTitle({ eyebrow, title, subtitle, className, action }: Props) {
  return (
    <div className={clsx('mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between', className)}>
      <div className="max-w-2xl space-y-3">
        {eyebrow ? (
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-400">{eyebrow}</p>
        ) : null}
        <h2 className="font-display text-3xl font-semibold tracking-tight text-zinc-900 dark:text-white sm:text-4xl">
          {title}
        </h2>
        {subtitle ? <p className="text-base text-zinc-600 dark:text-zinc-400">{subtitle}</p> : null}
      </div>
      {action}
    </div>
  )
}
