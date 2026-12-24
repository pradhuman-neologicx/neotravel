import { notFound, redirect } from 'next/navigation'
import { getCityByLegacySlug } from '@/lib/db'

type Props = { params: Promise<{ slug: string }> }

export default async function LegacyCityRedirect({ params }: Props) {
  const { slug } = await params
  const city = getCityByLegacySlug(slug)
  if (!city) notFound()
  redirect(city.href)
}
