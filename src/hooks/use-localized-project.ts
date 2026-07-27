'use client'

import { useMessages } from 'next-intl'
import type { Project } from '@/types'

/**
 * Campos de projeto que podem ser traduzidos.
 * O restante (tags, technologies, imagens, URLs) é neutro ao idioma.
 */
type ProjectContentOverride = Partial<
  Pick<
    Project,
    | 'title'
    | 'description'
    | 'longDescription'
    | 'role'
    | 'challenges'
    | 'results'
  >
>

interface MessagesWithProjects {
  projectsContent?: Record<string, ProjectContentOverride>
}

/**
 * Aplica a tradução do locale ativo sobre o projeto.
 *
 * O português vive inline em `@/data/projects.ts` (fonte de verdade) e os demais
 * idiomas entram como override por slug — evita manter o mesmo texto em dois lugares.
 */
export function useLocalizedProject(project: Project): Project
export function useLocalizedProject(project: Project | null): Project | null
export function useLocalizedProject(project: Project | null): Project | null {
  const messages = useMessages() as MessagesWithProjects

  if (!project) return null

  const override = messages.projectsContent?.[project.slug]
  return override ? { ...project, ...override } : project
}
