import caseStudiesBackup from '../../content-backup/case-studies.restore.json'
import portfolioBackup from '../../content-backup/portfolio.restore.json'
import type { MediaView, PortfolioView, StudyView } from './types'

type RecordValue = Record<string, any>

// Pages CMS stocke un chemin (ex. "/images/photo.jpg") ; un objet { url, alt } reste accepté.
function mediaView(value: unknown): MediaView | undefined {
  if (!value) return undefined
  if (typeof value === 'string') return { url: value, alt: '' }
  const media = value as RecordValue
  return media.url ? { url: media.url, alt: media.alt ?? '' } : undefined
}

function studyView(doc: RecordValue): StudyView {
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
    coverImage: mediaView(doc.coverImage),
    processImage: mediaView(doc.processImage),
    variant: doc.visualStyle,
    status: doc.statusText ?? undefined,
    statusLabel: doc.statusLabel ?? undefined,
    users: (doc.users ?? []).map((item: RecordValue) => [item.icon, item.title, item.text]),
    screens: (doc.screens ?? []).map((item: RecordValue) => [
      item.title,
      item.text,
      item.punchline,
      mediaView(item.image),
    ]),
    results: (doc.results ?? []).map((item: RecordValue) => [
      item.icon,
      item.value,
      item.label,
    ]),
    insights: (doc.insights ?? []).map((item: RecordValue) => [
      item.icon,
      item.title,
      item.text,
    ]),
  }
}

function portfolioView(doc: RecordValue): PortfolioView {
  return {
    heroName: doc.heroName,
    heroTitle: doc.heroTitle,
    heroSubtitle: doc.heroSubtitle,
    availability: doc.availability,
    heroPortrait: mediaView(doc.heroPortrait),
    heroProduct: mediaView(doc.heroProduct),
    educationImage: mediaView(doc.educationImage),
    transitionImage: mediaView(doc.transitionImage),
    contactPortrait: mediaView(doc.contactPortrait),
    stats: (doc.stats ?? []).map((item: RecordValue) => ({
      value: item.value,
      prefix: item.prefix ?? '',
      suffix: item.suffix ?? '',
      label: item.label,
    })),
    servicesMarquee: (doc.servicesMarquee ?? []).map((item: RecordValue) => item.label),
    clientsMarquee: (doc.clientsMarquee ?? []).map((item: RecordValue) => item.label),
    aboutStatement: doc.aboutStatement,
    profile: doc.profile,
    sectors: doc.sectors ?? [],
    expertises: doc.expertises ?? [],
    timeline: (doc.timeline ?? []).map((item: RecordValue) => ({
      title: item.title,
      companyPeriod: item.companyPeriod,
      text: item.text,
      highlight: item.highlight ?? false,
    })),
    education: doc.education ?? [],
    email: doc.email,
    phone: doc.phone,
    linkedin: doc.linkedin,
  }
}

export const settings = portfolioView(portfolioBackup.data)
export const studies = caseStudiesBackup.documents.map((entry) => studyView(entry.data))
