import type { Project } from '@/types'

interface ProjectOverride {
  title?: string
  description?: string
  longDescription?: string
}

type ProjectsContent = Record<string, ProjectOverride | undefined>

/**
 * Aplica a tradução por slug no servidor (equivalente ao `useLocalizedProject`,
 * que só funciona no cliente). Mantém o português inline como fonte da verdade.
 */
export function localizeProjects(
  projects: Project[],
  content: ProjectsContent | undefined
): Project[] {
  if (!content) return projects
  return projects.map((project) => {
    const override = content[project.slug]
    return override ? { ...project, ...override } : project
  })
}

/** Mesma ordenação do carrossel: destaques primeiro, depois por `order`. */
export function sortProjects(projects: Project[]): Project[] {
  return [...projects].sort((a, b) => {
    if (a.featured && !b.featured) return -1
    if (!a.featured && b.featured) return 1
    return (a.order || 99) - (b.order || 99)
  })
}
