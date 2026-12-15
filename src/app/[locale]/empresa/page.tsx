import { getTranslations, setRequestLocale } from 'next-intl/server'
import type { Metadata } from 'next'
import { Header, Footer } from '@/components/layout'
import { siteConfig } from '@/lib/config/site'
import { SchemaOrg, ProjectIndex, ProjectsSchema } from '@/components/seo'
import { HeroSection } from './_components/hero-section'
import { SkillsSection } from './_components/skills-section'
import { ProjectsSection } from './_components/projects-section'
import { TestimonialsSection } from './_components/testimonials-section'
import { ContactSection } from './_components/contact-section'

interface EmpresaPageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({
  params,
}: EmpresaPageProps): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'meta' })

  return {
    // absolute: o título já é completo, não deve receber o template do root layout
    title: { absolute: t('title') },
    description: t('description'),
    keywords: t('keywords')
      .split(',')
      .map((keyword) => keyword.trim()),
    alternates: {
      canonical: `/${locale}/empresa`,
      languages: {
        'pt-BR': '/pt/empresa',
        en: '/en/empresa',
        'x-default': '/pt/empresa',
      },
    },
    openGraph: {
      title: t('title'),
      description: t('ogDescription'),
      type: 'profile',
      url: `/${locale}/empresa`,
      siteName: siteConfig.name,
      locale: locale === 'en' ? 'en_US' : 'pt_BR',
      alternateLocale: locale === 'en' ? ['pt_BR'] : ['en_US'],
    },
    twitter: {
      card: 'summary_large_image',
      title: t('title'),
      description: t('ogDescription'),
    },
  }
}

export default async function EmpresaPage({ params }: EmpresaPageProps) {
  const { locale } = await params
  setRequestLocale(locale)

  return (
    <>
      <SchemaOrg type="person" />
      <ProjectsSchema locale={locale} />
      <Header />
      <main id="main" className="min-h-screen">
        <HeroSection />
        <SkillsSection />
        <ProjectsSection />
        <ProjectIndex locale={locale} />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
