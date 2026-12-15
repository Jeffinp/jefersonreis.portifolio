import { getMessages, getTranslations } from 'next-intl/server'
import { projects } from '@/data'
import { siteConfig } from '@/lib/config/site'
import { localizeProjects, sortProjects } from '@/lib/seo/projects-i18n'
import type { ProjectCategory } from '@/types'

interface ProjectIndexProps {
  locale: string
}

const CATEGORIES: ProjectCategory[] = ['web', 'mobile', 'system']

/**
 * Lista completa de projetos renderizada no servidor.
 *
 * O carrossel só monta no HTML os cards visíveis; sem esta lista, buscadores e
 * assistentes de IA enxergam ~5 dos projetos. É conteúdo real e visível (um
 * <details> aberto sob demanda), não texto escondido.
 */
export async function ProjectIndex({ locale }: ProjectIndexProps) {
  const t = await getTranslations({ locale, namespace: 'projects' })
  const messages = (await getMessages({ locale })) as {
    projectsContent?: Parameters<typeof localizeProjects>[1]
  }
  const all = sortProjects(localizeProjects(projects, messages.projectsContent))

  return (
    <section
      aria-labelledby="project-index-title"
      className="container-width pb-16"
    >
      <details className="border-border/60 bg-card/40 group rounded-2xl border p-5">
        <summary
          id="project-index-title"
          className="cursor-pointer text-sm font-semibold"
        >
          {t('indexTitle')} ({all.length})
        </summary>

        <div className="mt-6 grid gap-8 md:grid-cols-3">
          {CATEGORIES.map((category) => {
            const items = all.filter((p) => p.category === category)
            if (items.length === 0) return null
            return (
              <div key={category}>
                <h3 className="mb-3 text-sm font-bold uppercase">
                  {t(`categories.${category}`)} ({items.length})
                </h3>
                <ul className="space-y-3 text-sm">
                  {items.map((project) => (
                    <li key={project.id}>
                      <strong>{project.title}</strong>
                      {' — '}
                      <span className="text-muted-foreground">
                        {project.description}
                      </span>
                      {project.technologies.length > 0 && (
                        <span className="text-muted-foreground block text-xs">
                          {project.technologies.join(' · ')}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </details>
    </section>
  )
}

/** JSON-LD com todos os projetos, renderizado no servidor (presente no HTML). */
export async function ProjectsSchema({ locale }: ProjectIndexProps) {
  const messages = (await getMessages({ locale })) as {
    projectsContent?: Parameters<typeof localizeProjects>[1]
  }
  const all = sortProjects(localizeProjects(projects, messages.projectsContent))

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name:
      locale === 'en'
        ? 'Projects by Jeferson Reis'
        : 'Projetos de Jeferson Reis',
    numberOfItems: all.length,
    itemListElement: all.map((project, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': project.githubUrl ? 'SoftwareSourceCode' : 'CreativeWork',
        name: project.title,
        description: project.description,
        keywords: project.technologies.join(', '),
        author: {
          '@type': 'Person',
          name: 'Jeferson Reis Almeida',
          url: siteConfig.url,
        },
        ...((project.liveUrl ?? project.githubUrl)
          ? { url: project.liveUrl ?? project.githubUrl }
          : {}),
      },
    })),
  }

  return (
    <script
      id="schema-projects"
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(/</g, '\\u003c'),
      }}
    />
  )
}
