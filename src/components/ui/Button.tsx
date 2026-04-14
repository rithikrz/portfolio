import { animate } from 'animejs'
import clsx from 'clsx'
import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { useRef } from 'react'

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'ghost' | 'outline'
  children: ReactNode
}

export function Button({ variant = 'primary', className, children, onMouseEnter, type = 'button', ...rest }: Props) {
  const ref = useRef<HTMLButtonElement>(null)

  const bump = () => {
    const el = ref.current
    if (!el) return
    animate(el, {
      scale: [1, 1.03, 1],
      duration: 420,
      ease: 'out(3)',
    })
  }

  return (
    <button
      ref={ref}
      type={type}
      onMouseEnter={(e) => {
        bump()
        onMouseEnter?.(e)
      }}
      className={clsx(
        'inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500',
        variant === 'primary' &&
          'bg-indigo-500 text-white shadow-lg shadow-indigo-500/25 hover:bg-indigo-400',
        variant === 'ghost' &&
          'bg-white/5 text-zinc-100 hover:bg-white/10 dark:bg-white/5 dark:text-zinc-100',
        variant === 'outline' &&
          'border border-zinc-300/40 bg-transparent text-zinc-900 hover:border-indigo-400/60 hover:text-indigo-700 dark:border-white/15 dark:text-zinc-100 dark:hover:border-white/30 dark:hover:text-white',
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  )
}
