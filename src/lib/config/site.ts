const ensureProtocol = (url?: string) => {
  if (!url) return ''
  return /^https?:\/\//i.test(url) ? url : `https://${url}`
}

const sanitizePhoneNumber = (value?: string) =>
  value ? value.replace(/\D/g, '') : ''

const rawSiteUrl =
  process.env['NEXT_PUBLIC_SITE_URL'] || 'https://jefersonreis.dev'
const normalizedSiteUrl = rawSiteUrl.replace(/\/$/, '')

const siteName =
  process.env['NEXT_PUBLIC_SITE_NAME'] ||
  'Jeferson Reis | Desenvolvedor Full-Stack'
const siteDescription =
  process.env['NEXT_PUBLIC_SITE_DESCRIPTION'] ||
  'Desenvolvedor Full Stack com 9+ anos de experiência em .NET, Rust, Next.js e React Native.'
const contactEmail =
  process.env['NEXT_PUBLIC_CONTACT_EMAIL'] ||
  'jefersonreisalmeida8356@gmail.com'

const whatsappDisplay =
  process.env['NEXT_PUBLIC_WHATSAPP_NUMBER'] || '+55 (71) 98439-3235'
const whatsappDial = sanitizePhoneNumber(whatsappDisplay) || '5571984393235'

export const siteConfig = {
  url: normalizedSiteUrl,
  rawUrl: rawSiteUrl,
  name: siteName,
  description: siteDescription,
  contactEmail,
  whatsapp: {
    display: whatsappDisplay,
    dial: whatsappDial,
    link: `https://wa.me/${whatsappDial}`,
  },
  social: {
    github: ensureProtocol(
      process.env['NEXT_PUBLIC_GITHUB_URL'] || 'https://github.com/jeffinp'
    ),
    instagram: 'https://instagram.com/jefersonreis.dev',
  },
}

export const siteHelpers = {
  ensureProtocol,
  sanitizePhoneNumber,
}
