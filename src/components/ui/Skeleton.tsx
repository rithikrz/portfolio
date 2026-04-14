import clsx from 'clsx'

export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      className={clsx(
        'animate-pulse rounded-lg bg-zinc-200/80 dark:bg-white/10',
        className,
      )}
    />
  )
}
