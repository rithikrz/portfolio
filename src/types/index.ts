export type SkillCategory = 'frontend' | 'tools' | 'others'

export interface Skill {
  id: string
  name: string
  level: number
  category: SkillCategory
}

export interface Project {
  id: string
  title: string
  description: string
  techStack: string[]
  liveUrl: string
  repoUrl: string
}

export interface ContactPayload {
  name: string
  email: string
  message: string
}

export interface ExperienceItem {
  id: string
  role: string
  company: string
  period: string
  summary: string
  highlights: string[]
}
