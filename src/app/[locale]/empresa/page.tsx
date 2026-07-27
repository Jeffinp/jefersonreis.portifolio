import { getTranslations, setRequestLocale } from 'next-intl/server'
import type { Metadata } from 'next'
import { Header, Footer } from '@/components/layout'
import { SchemaOrg } from '@/components/seo'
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
    openGraph: {
      title: t('title'),
      description: t('ogDescription'),
      type: 'profile',
    },
  }
}

export default async function EmpresaPage({ params }: EmpresaPageProps) {
  const { locale } = await params
  setRequestLocale(locale)

  return (
    <>
      <SchemaOrg type="person" />
      <Header />
      <main id="main" className="min-h-screen">
        <HeroSection />
        <SkillsSection />
        <ProjectsSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
