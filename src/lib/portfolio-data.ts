import { unstable_cache } from 'next/cache'
import { CASE_STUDIES_TAG, PORTFOLIO_TAG, caseStudyTag } from '@/lib/content-cache'
import type { Media, CaseStudy, Portfolio } from '@/payload-types'
import type { MediaView, PortfolioView, StudyView } from '@/types/portfolio'
import caseStudiesBackup from '../../content-backup/case-studies.restore.json'
import portfolioBackup from '../../content-backup/portfolio.restore.json'

const hasFigmaBackend = Boolean(
  process.env.FIGMA_EID || process.env.FIGMA_CONTENT_API_CONTENT_SYSTEM_ID,
)

async function getAvailablePayloadClient() {
  if (!hasFigmaBackend) return null
  const { getPayloadClient } = await import('@/lib/payload')
  return getPayloadClient()
}

function backupCaseStudies() {
  return caseStudiesBackup.documents.map((entry) => entry.data as unknown as CaseStudy)
}

function mediaView(value: number | string | Media | null | undefined): MediaView | undefined {
  if (!value || typeof value !== 'object' || !value.url) return undefined
  return {
    url: value.url,
    alt: value.alt,
    width: value.width ?? undefined,
    height: value.height ?? undefined,
  }
}

function studyView(doc: CaseStudy): StudyView {
  return {
    id: String(doc.order).padStart(2, '0'),
    slug: doc.slug,
    client: doc.client,
    subject: doc.subject,
    title: doc.title,
    sector: doc.sector,
    role: doc.role,
    summary: doc.summary,
    context: doc.context,
    problem: doc.problem,
    question: doc.question,
    process: doc.process,
    variant: doc.visualStyle,
    status: doc.statusText ?? undefined,
    statusLabel: doc.statusLabel ?? undefined,
    coverImage: mediaView(doc.coverImage),
    processImage: mediaView(doc.processImage),
    users: (doc.users ?? []).map((item) => [item.icon, item.title, item.text]),
    screens: (doc.screens ?? []).map((item) => [
      item.title,
      item.text,
      item.punchline,
      mediaView(item.image),
    ]),
    results: (doc.results ?? []).map((item) => [item.icon, item.value, item.label]),
    insights: (doc.insights ?? []).map((item) => [item.icon, item.title, item.text]),
  }
}

function portfolioView(doc: Portfolio): PortfolioView {
  return {
    heroName: doc.heroName || 'Nicolas Leroy',
    heroTitle: doc.heroTitle || 'LEAD UX\nDESIGNER',
    heroSubtitle: doc.heroSubtitle || 'Design stratégique • Management • Conseil',
    availability: doc.availability || '🚀 Disponible pour rejoindre votre équipe',
    heroPortrait: mediaView(doc.heroPortrait),
    heroProduct: mediaView(doc.heroProduct),
    stats: (doc.stats ?? []).map((item) => ({
      value: item.value,
      prefix: item.prefix ?? '',
      suffix: item.suffix ?? '',
      label: item.label,
    })),
    servicesMarquee: (doc.servicesMarquee ?? []).map((item) => item.label),
    clientsMarquee: (doc.clientsMarquee ?? []).map((item) => item.label),
    aboutStatement: doc.aboutStatement || 'Le design devient un vrai outil d’aide à la décision.',
    profile: doc.profile || '',
    sectors: (doc.sectors ?? []).map((item) => ({
      icon: item.icon,
      label: item.label,
    })),
    expertises: (doc.expertises ?? []).map((item) => ({
      title: item.title,
      text: item.text,
    })),
    timeline: (doc.timeline ?? []).map((item) => ({
      title: item.title,
      companyPeriod: item.companyPeriod,
      text: item.text,
      highlight: item.highlight ?? false,
    })),
    education: (doc.education ?? []).map((item) => ({
      title: item.title,
      schoolYear: item.schoolYear,
    })),
    educationImage: mediaView(doc.educationImage),
    transitionImage: mediaView(doc.transitionImage),
    email: doc.email || 'nicolasleroy111@gmail.com',
    phone: doc.phone || '06 20 36 56 73',
    linkedin: doc.linkedin || 'linkedin.com/in/nicolas-leroy-19980819/',
    contactPortrait: mediaView(doc.contactPortrait),
  }
}

export const getPortfolio = unstable_cache(
  async () => {
    const payload = await getAvailablePayloadClient()
    if (!payload) {
      return portfolioView(portfolioBackup.data as unknown as Portfolio)
    }
    const doc = await payload.findGlobal({
      slug: 'portfolio',
      depth: 1,
      draft: false,
      overrideAccess: false,
    })
    return portfolioView(doc)
  },
  ['portfolio-global-v2'],
  { tags: [PORTFOLIO_TAG] },
)

export const getCaseStudies = unstable_cache(
  async () => {
    const payload = await getAvailablePayloadClient()
    if (!payload) return backupCaseStudies().map(studyView)
    const result = await payload.find({
      collection: 'case-studies',
      depth: 1,
      draft: false,
      limit: 20,
      overrideAccess: false,
      sort: 'order',
    })
    return result.docs.map(studyView)
  },
  ['case-studies-list-v2'],
  { tags: [CASE_STUDIES_TAG] },
)

export async function getCaseStudy(slug: string) {
  return unstable_cache(
    async () => {
      const payload = await getAvailablePayloadClient()
      if (!payload) {
        const doc = backupCaseStudies().find((item) => item.slug === slug)
        return doc ? studyView(doc) : null
      }
      const result = await payload.find({
        collection: 'case-studies',
        depth: 2,
        draft: false,
        limit: 1,
        overrideAccess: false,
        where: { slug: { equals: slug } },
      })
      return result.docs[0] ? studyView(result.docs[0]) : null
    },
    ['case-study-v2', slug],
    { tags: [CASE_STUDIES_TAG, caseStudyTag(slug)] },
  )()
}
