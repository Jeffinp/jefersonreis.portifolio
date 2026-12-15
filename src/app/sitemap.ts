import { MetadataRoute } from 'next'
import { siteConfig } from '@/lib/config/site'

// `/pt` e `/en` apenas redirecionam para `/empresa`: não entram no sitemap
// (URL que redireciona é ruído para o crawler).
const LOCALES = [
  { code: 'pt', hreflang: 'pt-BR' },
  { code: 'en', hreflang: 'en' },
] as const

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (code: string) => `${siteConfig.url}/${code}/empresa`

  const languages = {
    ...Object.fromEntries(LOCALES.map((l) => [l.hreflang, url(l.code)])),
    'x-default': url('pt'),
  }

  return LOCALES.map((l) => ({
    url: url(l.code),
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 1,
    alternates: { languages },
  }))
}
