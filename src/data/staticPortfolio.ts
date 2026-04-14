import raw from './portfolio.static.json'
import type { ExperienceItem, Project, Skill } from '../types'

export interface PortfolioProfile {
  name: string
  roleTitle: string
  phone: string
  email: string
  linkedinUrl: string
  githubUrl: string
  location: string
  professionalSummary: string
  typedPhrases: string[]
  skillsPhrases: string[]
  hero: {
    eyebrow: string
    headlineSupport: string
    focusLabel: string
    focusValue: string
    stackLabel: string
    stackValue: string
    basedLabel: string
    basedValue: string
  }
  about: {
    sectionSubtitle: string
    lead: string
    bullets: string[]
    yearsHighlight: string
    yearsCaption: string
  }
  education: {
    degree: string
    school: string
    period: string
    detail: string
  }
}

export interface StaticPortfolio {
  profile: PortfolioProfile
  skills: Skill[]
  projects: Project[]
  experience: ExperienceItem[]
}

export const staticPortfolio = raw as StaticPortfolio

export const staticSkills = staticPortfolio.skills
export const staticProjects = staticPortfolio.projects
export const staticExperience = staticPortfolio.experience
export const staticProfile = staticPortfolio.profile
