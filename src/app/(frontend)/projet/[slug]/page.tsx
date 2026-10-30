import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { CaseStudyPage } from '@/components/PortfolioClient'
import { getCaseStudies, getCaseStudy } from '@/lib/portfolio-data'

export const dynamicParams = false

export async function generateStaticParams() {
  const studies = await getCaseStudies()
  return studies.map((study) => ({ slug: study.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const study = await getCaseStudy(slug)
  if (!study) return {}
  return {
    title: `${study.client} — ${study.subject} | Nicolas Leroy`,
    description: study.summary,
  }
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const [study, studies] = await Promise.all([getCaseStudy(slug), getCaseStudies()])
  if (!study) notFound()

  const index = studies.findIndex((item) => item.slug === study.slug)
  const next = studies[(index + 1) % studies.length]
  if (!next) notFound()

  return <CaseStudyPage next={next} p={study} />
}
