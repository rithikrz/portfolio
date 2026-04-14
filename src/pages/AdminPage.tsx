import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useEffect, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { toast } from 'sonner'
import { adminSaveProjects, adminSaveSkills, fetchProjects, fetchSkills } from '../services/api'
import type { Project, Skill } from '../types'
import { Button } from '../components/ui/Button'

export default function AdminPage() {
  const qc = useQueryClient()
  const [adminKey, setAdminKey] = useState(() => window.sessionStorage.getItem('admin-key') ?? '')
  const [skillsText, setSkillsText] = useState('')
  const [projectsText, setProjectsText] = useState('')

  const skillsQuery = useQuery({
    queryKey: ['skills'],
    queryFn: fetchSkills,
  })

  const projectsQuery = useQuery({
    queryKey: ['projects'],
    queryFn: fetchProjects,
  })

  useEffect(() => {
    if (!skillsQuery.data) return
    const id = window.setTimeout(() => {
      setSkillsText(JSON.stringify(skillsQuery.data, null, 2))
    }, 0)
    return () => window.clearTimeout(id)
  }, [skillsQuery.data])

  useEffect(() => {
    if (!projectsQuery.data) return
    const id = window.setTimeout(() => {
      setProjectsText(JSON.stringify(projectsQuery.data, null, 2))
    }, 0)
    return () => window.clearTimeout(id)
  }, [projectsQuery.data])

  const saveSkills = useMutation({
    mutationFn: async () => {
      const parsed = JSON.parse(skillsText) as Skill[]
      await adminSaveSkills(adminKey, parsed)
    },
    onSuccess: async () => {
      window.sessionStorage.setItem('admin-key', adminKey)
      toast.success('Skills updated')
      await qc.invalidateQueries({ queryKey: ['skills'] })
    },
    onError: () => toast.error('Could not save skills — check JSON and admin key.'),
  })

  const saveProjects = useMutation({
    mutationFn: async () => {
      const parsed = JSON.parse(projectsText) as Project[]
      await adminSaveProjects(adminKey, parsed)
    },
    onSuccess: async () => {
      window.sessionStorage.setItem('admin-key', adminKey)
      toast.success('Projects updated')
      await qc.invalidateQueries({ queryKey: ['projects'] })
    },
    onError: () => toast.error('Could not save projects — check JSON and admin key.'),
  })

  return (
    <>
      <Helmet>
        <title>Admin | Portfolio</title>
        <meta name="robots" content="noindex,nofollow" />
      </Helmet>

      <div className="mx-auto max-w-4xl px-4 py-28 sm:px-6">
        <h1 className="font-display text-3xl font-semibold text-zinc-900 dark:text-white">Admin</h1>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
          Updates write to <code className="rounded bg-zinc-200/80 px-1 py-0.5 text-xs dark:bg-white/10">server/data/db.json</code>.
          Set <code className="rounded bg-zinc-200/80 px-1 py-0.5 text-xs dark:bg-white/10">ADMIN_KEY</code> on the API
          (default <code className="rounded bg-zinc-200/80 px-1 py-0.5 text-xs dark:bg-white/10">dev-admin-change-me</code>).
        </p>

        <label className="mt-8 block text-sm font-medium text-zinc-700 dark:text-zinc-200">
          Admin key
          <input
            value={adminKey}
            onChange={(e) => setAdminKey(e.target.value)}
            type="password"
            className="mt-1.5 w-full rounded-xl border border-zinc-200/80 bg-white/80 px-4 py-2.5 text-sm dark:border-white/10 dark:bg-zinc-950/60"
            placeholder="x-admin-key"
            autoComplete="off"
          />
        </label>

        <div className="mt-10 space-y-4">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-white">Skills JSON</h2>
            <Button type="button" variant="primary" disabled={saveSkills.isPending} onClick={() => saveSkills.mutate()}>
              Save skills
            </Button>
          </div>
          <textarea
            value={skillsText}
            onChange={(e) => setSkillsText(e.target.value)}
            className="h-72 w-full rounded-2xl border border-zinc-200/80 bg-zinc-950/5 p-4 font-mono text-xs text-zinc-900 dark:border-white/10 dark:bg-black/40 dark:text-zinc-100"
            spellCheck={false}
          />
          {skillsQuery.isLoading ? <p className="text-xs text-zinc-500">Loading…</p> : null}
        </div>

        <div className="mt-12 space-y-4">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-white">Projects JSON</h2>
            <Button
              type="button"
              variant="primary"
              disabled={saveProjects.isPending}
              onClick={() => saveProjects.mutate()}
            >
              Save projects
            </Button>
          </div>
          <textarea
            value={projectsText}
            onChange={(e) => setProjectsText(e.target.value)}
            className="h-96 w-full rounded-2xl border border-zinc-200/80 bg-zinc-950/5 p-4 font-mono text-xs text-zinc-900 dark:border-white/10 dark:bg-black/40 dark:text-zinc-100"
            spellCheck={false}
          />
          {projectsQuery.isLoading ? <p className="text-xs text-zinc-500">Loading…</p> : null}
        </div>
      </div>
    </>
  )
}
