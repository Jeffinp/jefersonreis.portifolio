'use client'

import Script from 'next/script'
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
      '@type': 'Person',
      name: 'Jeferson Reis Almeida',
      url: siteUrl,
      jobTitle: tSeo('jobTitle'),
      description: t('ogDescription'),
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Camaçari',
        addressRegion: 'BA',
        addressCountry: 'BR',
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
    <Script
      id={`schema-${type}`}
      type="application/ld+json"
      strategy="afterInteractive"
    >
      {JSON.stringify(schema)}
    </Script>
  )
}
