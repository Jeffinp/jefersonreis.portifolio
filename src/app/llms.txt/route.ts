import { projects } from '@/data'
import { siteConfig } from '@/lib/config/site'
import { sortProjects } from '@/lib/seo/projects-i18n'

export const dynamic = 'force-static'

/**
 * Resumo em Markdown para assistentes de IA (convenção llms.txt).
 * Google informa que o arquivo não influencia a Busca; serve a outras
 * ferramentas e custa quase nada: é gerado a partir dos mesmos dados do site.
 */
export function GET() {
  const base = siteConfig.url
  const lines = [
    '# Jeferson Reis',
    '',
    '> Desenvolvedor Full Stack com 9+ anos de experiência em .NET, Rust, Next.js e React Native. Desenvolvedor da CareMatch e autor do Kitsune, um sistema operacional x86_64 escrito do zero em Rust. Base em Camaçari, BA, trabalho remoto.',
    '',
    '## Páginas',
    '',
    `- [Portfólio (português)](${base}/pt/empresa): projetos, stack e contato`,
    `- [Portfolio (English)](${base}/en/empresa): projects, stack and contact`,
    '',
    '## Projetos',
    '',
    ...sortProjects(projects).map((p) => {
      const link = p.liveUrl ?? p.githubUrl
      const name = link ? `[${p.title}](${link})` : p.title
      return `- ${name}: ${p.description}`
    }),
    '',
    '## Contato',
    '',
    `- GitHub: ${siteConfig.social.github}`,
    `- E-mail: ${siteConfig.contactEmail}`,
    '',
  ]

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  })
}
