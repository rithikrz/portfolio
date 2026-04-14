import clsx from 'clsx'
import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useTheme } from '../../hooks/useTheme'

const links = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
]

export function Header() {
  const { theme, toggle } = useTheme()
  const { pathname } = useLocation()
  const onHome = pathname === '/'
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-2xl border border-zinc-200/70 bg-white/70 px-4 py-3 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-zinc-950/60">
        <Link to="/" className="font-display text-lg font-semibold tracking-tight text-zinc-900 dark:text-white">
          RR<span className="text-indigo-500">.</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {onHome ? (
            links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="rounded-lg px-3 py-1.5 text-sm font-medium text-zinc-600 transition hover:bg-zinc-900/5 hover:text-zinc-900 dark:text-zinc-300 dark:hover:bg-white/5 dark:hover:text-white"
              >
                {l.label}
              </a>
            ))
          ) : (
            <Link
              to="/"
              className="rounded-lg px-3 py-1.5 text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white"
            >
              Home
            </Link>
          )}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 text-zinc-800 md:hidden dark:border-white/10 dark:text-zinc-100"
            aria-expanded={open}
            aria-label="Open menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="text-lg">{open ? '×' : '≡'}</span>
          </button>
          <button
            type="button"
            onClick={toggle}
            className={clsx(
              'relative flex h-10 w-10 items-center justify-center rounded-xl border text-xs font-semibold transition',
              'border-zinc-200 bg-white text-zinc-800 hover:border-indigo-300 dark:border-white/10 dark:bg-white/5 dark:text-zinc-100',
            )}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            <motion.span
              key={theme}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="text-sm"
            >
              {theme === 'dark' ? '☾' : '☀'}
            </motion.span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="mx-auto mt-2 flex max-w-6xl flex-col gap-1 rounded-2xl border border-zinc-200/80 bg-white/95 p-3 shadow-lg backdrop-blur-xl md:hidden dark:border-white/10 dark:bg-zinc-950/95"
          >
            {onHome ? (
              links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-sm font-medium text-zinc-800 hover:bg-zinc-100 dark:text-zinc-100 dark:hover:bg-white/5"
                >
                  {l.label}
                </a>
              ))
            ) : (
              <Link
                to="/"
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-zinc-800 dark:text-zinc-100"
              >
                Home
              </Link>
            )}
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
