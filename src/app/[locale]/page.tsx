import { permanentRedirect } from 'next/navigation'

interface HomePageProps {
  params: Promise<{ locale: string }>
}

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params

  // 308: /pt e /en nunca vão ter conteúdo próprio, então o Google deve
  // consolidar o sinal em /empresa em vez de manter a URL que redireciona.
  permanentRedirect(`/${locale}/empresa`)
}
