import { ImageResponse } from 'next/og'

export const alt = 'Jeferson Reis — Full Stack Developer'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

const COPY = {
  pt: {
    role: 'Desenvolvedor Full Stack',
    line: '.NET · Rust · Next.js · React Native',
    badge: 'Desenvolvedor da CareMatch · autor do Kitsune OS',
  },
  en: {
    role: 'Full-Stack Developer',
    line: '.NET · Rust · Next.js · React Native',
    badge: 'Developer at CareMatch · author of Kitsune OS',
  },
} as const

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const copy = locale === 'en' ? COPY.en : COPY.pt

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '80px',
        color: '#f8fafc',
        background:
          'linear-gradient(135deg, #0b1020 0%, #111a3a 55%, #1d2a6b 100%)',
      }}
    >
      <div style={{ fontSize: 30, color: '#60a5fa', marginBottom: 24 }}>
        jefersonreis.dev
      </div>
      <div style={{ fontSize: 84, fontWeight: 700, lineHeight: 1.05 }}>
        Jeferson Reis
      </div>
      <div style={{ fontSize: 44, marginTop: 16, color: '#cbd5e1' }}>
        {copy.role}
      </div>
      <div style={{ fontSize: 32, marginTop: 36, color: '#94a3b8' }}>
        {copy.line}
      </div>
      <div style={{ fontSize: 28, marginTop: 12, color: '#60a5fa' }}>
        {copy.badge}
      </div>
    </div>,
    size
  )
}
