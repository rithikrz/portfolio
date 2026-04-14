export function Footer() {
  return (
    <footer className="border-t border-zinc-200/60 px-4 py-10 text-center text-sm text-zinc-500 dark:border-white/10 dark:text-zinc-500">
      <p>© {new Date().getFullYear()} — Built with React, TypeScript, Tailwind, Anime.js, and Express.</p>
    </footer>
  )
}
