import axios from 'axios'
import { staticProjects, staticSkills } from '../data/staticPortfolio'
import type { ContactPayload, Project, Skill } from '../types'

const baseURL = import.meta.env.VITE_API_URL?.trim() || '/api'

export const api = axios.create({
  baseURL,
  headers: { 'Content-Type': 'application/json' },
})

async function fetchOrStatic<T>(path: string, fallback: T, parser: (value: unknown) => T): Promise<T> {
  try {
    const { data } = await api.get<unknown>(path)
    return parser(data)
  } catch {
    return fallback
  }
}

export async function fetchSkills(): Promise<Skill[]> {
  return fetchOrStatic('/skills', staticSkills, (value) => {
    if (!Array.isArray(value)) return staticSkills
    return value as Skill[]
  })
}

export async function fetchProjects(): Promise<Project[]> {
  return fetchOrStatic('/projects', staticProjects, (value) => {
    if (!Array.isArray(value)) return staticProjects
    return value as Project[]
  })
}

export async function submitContact(payload: ContactPayload): Promise<{ ok: boolean; id: string }> {
  const { data } = await api.post<{ ok: boolean; id: string }>('/contact', payload)
  return data
}

export async function adminSaveSkills(key: string, skills: Skill[]): Promise<void> {
  await api.put('/admin/skills', skills, { headers: { 'x-admin-key': key } })
}

export async function adminSaveProjects(key: string, projects: Project[]): Promise<void> {
  await api.put('/admin/projects', projects, { headers: { 'x-admin-key': key } })
}
