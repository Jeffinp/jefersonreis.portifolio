import { useLocale, useTranslations } from 'next-intl'
import { siteConfig } from '@/lib/config/site'

interface SchemaOrgProps {
  type?: 'person' | 'website' | 'service' | 'faq'
}

export function SchemaOrg({ type = 'person' }: SchemaOrgProps) {
  const t = useTranslations('meta')
  const tSeo = useTranslations('seo')
  const locale = useLocale()
  const siteUrl = siteConfig.url

  const schemas = {
    person: {
      '@context': 'https://schema.org',
      '@type': 'ProfilePage',
      '@id': `${siteUrl}/${locale}/empresa#profile`,
      url: `${siteUrl}/${locale}/empresa`,
      inLanguage: locale,
      name: t('title'),
      description: t('description'),
      mainEntity: {
        '@type': 'Person',
        '@id': `${siteUrl}/#jeferson-reis`,
        name: 'Jeferson Reis Almeida',
        alternateName: 'Jeferson Reis',
        url: siteUrl,
        image: `${siteUrl}/assets/images/me/profile-v2.png`,
        jobTitle: tSeo('jobTitle'),
        description: t('ogDescription'),
        email: siteConfig.contactEmail,
        knowsAbout: [
          '.NET',
          'C#',
          'Rust',
          'Next.js',
          'React',
          'React Native',
          'TypeScript',
          'PostgreSQL',
          'WebAssembly',
        ],
        sameAs: [
          siteConfig.social.github,
          siteConfig.social.instagram,
          'https://github.com/Jeffinp/Kitsune',
        ],
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Camaçari',
          addressRegion: 'BA',
          addressCountry: 'BR',
        },
      },
    },
    website: {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: t('title'),
      description: t('ogDescription'),
      inLanguage: locale,
      url: siteUrl,
    },
    service: {
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      name: `${t('title')} — ${tSeo('serviceName')}`,
      description: t('ogDescription'),
      inLanguage: locale,
      url: siteUrl,
    },
    faq: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
    },
  }

  const schema = schemas[type]

  return (
    <script
      id={`schema-${type}`}
      type="application/ld+json"
      // Escapa "<" para que o conteúdo nunca feche a tag <script>
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(/</g, '\u003c'),
      }}
    />
  )
}
