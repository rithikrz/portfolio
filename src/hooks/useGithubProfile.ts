import { useQuery } from '@tanstack/react-query'

export const githubUsername = import.meta.env.VITE_GITHUB_USER?.trim()

export interface GithubProfile {
  login: string
  name: string | null
  bio: string | null
  public_repos: number
  followers: number
  html_url: string
  avatar_url: string
}

export function useGithubProfile() {
  return useQuery({
    queryKey: ['github', githubUsername],
    enabled: Boolean(githubUsername),
    staleTime: 1000 * 60 * 30,
    queryFn: async (): Promise<GithubProfile> => {
      const res = await fetch(`https://api.github.com/users/${githubUsername}`)
      if (!res.ok) throw new Error('GitHub request failed')
      return res.json() as Promise<GithubProfile>
    },
  })
}
