import { MetadataRoute } from 'next'
import { siteConfig } from '@/lib/config/site'

// Buscadores e assistentes de IA que fazem busca/citação são bem-vindos: o site
// é um portfólio e quer ser encontrado. Nomes conforme a doc de cada empresa
// (OpenAI: OAI-SearchBot/GPTBot/ChatGPT-User; Anthropic: ClaudeBot/Claude-SearchBot/
// Claude-User; Google: Google-Extended; Perplexity: PerplexityBot).
const AI_AGENTS = [
  'OAI-SearchBot',
  'GPTBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'PerplexityBot',
  'Google-Extended',
]

export default function robots(): MetadataRoute.Robots {
  const disallow = ['/api/', '/admin/']

  return {
    rules: [
      { userAgent: '*', allow: '/', disallow },
      { userAgent: AI_AGENTS, allow: '/', disallow },
    ],
    sitemap: `${siteConfig.url}/sitemap.xml`,
    host: siteConfig.url,
  }
}
