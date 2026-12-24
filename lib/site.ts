export const SITE = {
  name: 'India Travel',
  tagline: 'Journeys, personally made',
  url: 'https://indiakarni.com',
  email: 'indiakarni@indiakarni.com',
  phone: '+91 98290 11557',
  whatsapp: 'https://wa.me/919829011557',
  location: 'Jaipur, Rajasthan, India',
  founded: 2005,
  description:
    'Private, tailor-made India journeys designed in Jaipur by local travel experts. Explore zones, states, and cities across North, West, South, and East India at your own pace.',
} as const

export const SOCIAL_LINKS = [
  {
    id: 'instagram',
    label: 'Instagram',
    href: 'https://www.instagram.com/indiakarni',
  },
  {
    id: 'facebook',
    label: 'Facebook',
    href: 'https://www.facebook.com/indiakarni',
  },
  {
    id: 'youtube',
    label: 'YouTube',
    href: 'https://www.youtube.com/@indiakarni',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/company/indiakarni',
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    href: SITE.whatsapp,
  },
] as const

export const LEGAL_LINKS = [
  { href: '/privacy-policy', label: 'Privacy Policy' },
  { href: '/terms-and-conditions', label: 'Terms & Conditions' },
  { href: '/cancellation-policy', label: 'Cancellation & Refund' },
  { href: '/cookie-policy', label: 'Cookie Policy' },
] as const

export const NAV_LINKS = [
  { href: '/destinations', label: 'Destinations' },
  { href: '/packages', label: 'Packages' },
  { href: '/car-rental', label: 'Car Rental' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
] as const

export function canonicalUrl(path = '/') {
  const normalized = path.startsWith('/') ? path : `/${path}`
  return `${SITE.url}${normalized === '/' ? '' : normalized}`
}
