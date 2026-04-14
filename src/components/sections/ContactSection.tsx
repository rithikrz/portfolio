import { useMutation } from '@tanstack/react-query'
import { animate } from 'animejs'
import { useRef, useState, type FormEvent } from 'react'
import { toast } from 'sonner'
import { submitContact } from '../../services/api'
import { Button } from '../ui/Button'

type Errors = Partial<Record<'name' | 'email' | 'message', string>>

function validate(name: string, email: string, message: string): Errors {
  const e: Errors = {}
  if (name.trim().length < 2) e.name = 'Please enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = 'Enter a valid email.'
  if (message.trim().length < 10) e.message = 'Message should be at least 10 characters.'
  return e
}

export default function ContactSection() {
  const formRef = useRef<HTMLFormElement>(null)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState<Errors>({})

  const mutation = useMutation({
    mutationFn: submitContact,
    onSuccess: () => {
      toast.success('Message sent — I will get back to you soon.')
      setName('')
      setEmail('')
      setMessage('')
      setErrors({})
      const el = formRef.current
      if (el) {
        animate(el, {
          scale: [1, 1.01, 1],
          duration: 500,
          ease: 'out(3)',
        })
      }
    },
    onError: () => {
      toast.error('Something went wrong. Please try again.')
    },
  })

  const onSubmit = (ev: FormEvent) => {
    ev.preventDefault()
    const next = validate(name, email, message)
    setErrors(next)
    if (Object.keys(next).length) {
      toast.error('Please fix the highlighted fields.')
      return
    }
    mutation.mutate({ name: name.trim(), email: email.trim(), message: message.trim() })
  }

  return (
    <section id="contact" className="scroll-mt-28 px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-500">Contact</p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-zinc-900 dark:text-white sm:text-4xl">
              Let&apos;s build something crisp
            </h2>
            <p className="mt-4 text-zinc-600 dark:text-zinc-400">
              Share a bit about your timeline and goals. This form posts to the local API and stores messages in JSON
              for demo purposes.
            </p>
          </div>

          <form
            ref={formRef}
            onSubmit={onSubmit}
            className="glass space-y-5 rounded-3xl p-6 sm:p-8"
            noValidate
          >
            <div>
              <label htmlFor="name" className="text-sm font-medium text-zinc-700 dark:text-zinc-200">
                Name
              </label>
              <input
                id="name"
                name="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-zinc-200/80 bg-white/80 px-4 py-2.5 text-sm text-zinc-900 outline-none ring-indigo-500/30 placeholder:text-zinc-400 focus:ring-2 dark:border-white/10 dark:bg-zinc-950/60 dark:text-white"
                placeholder="Alex Doe"
                autoComplete="name"
              />
              {errors.name ? <p className="mt-1 text-xs text-rose-500">{errors.name}</p> : null}
            </div>
            <div>
              <label htmlFor="email" className="text-sm font-medium text-zinc-700 dark:text-zinc-200">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-zinc-200/80 bg-white/80 px-4 py-2.5 text-sm text-zinc-900 outline-none ring-indigo-500/30 placeholder:text-zinc-400 focus:ring-2 dark:border-white/10 dark:bg-zinc-950/60 dark:text-white"
                placeholder="you@company.com"
                autoComplete="email"
              />
              {errors.email ? <p className="mt-1 text-xs text-rose-500">{errors.email}</p> : null}
            </div>
            <div>
              <label htmlFor="message" className="text-sm font-medium text-zinc-700 dark:text-zinc-200">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={5}
                className="mt-1.5 w-full resize-none rounded-xl border border-zinc-200/80 bg-white/80 px-4 py-2.5 text-sm text-zinc-900 outline-none ring-indigo-500/30 placeholder:text-zinc-400 focus:ring-2 dark:border-white/10 dark:bg-zinc-950/60 dark:text-white"
                placeholder="Project context, links, and ideal start date…"
              />
              {errors.message ? <p className="mt-1 text-xs text-rose-500">{errors.message}</p> : null}
            </div>
            <Button
              type="submit"
              variant="primary"
              className="w-full sm:w-auto"
              disabled={mutation.isPending}
            >
              {mutation.isPending ? 'Sending…' : 'Send message'}
            </Button>
          </form>
        </div>
      </div>
    </section>
  )
}
