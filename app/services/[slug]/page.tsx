import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import OfferingPage from '@/components/offering-page'
import { getOfferingBySlug, getOfferingMetadata, getOfferingsByGroup } from '@/lib/offerings'

export const dynamic = 'force-dynamic'

export function generateStaticParams() {
  return getOfferingsByGroup('Digital Transformation Services').map(({ slug }) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const offering = getOfferingBySlug(slug)
  if (!offering || offering.kind !== 'service') notFound()
  return getOfferingMetadata(offering)
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const offering = getOfferingBySlug(slug)
  if (!offering || offering.kind !== 'service') notFound()
  return <OfferingPage offering={offering} />
}
