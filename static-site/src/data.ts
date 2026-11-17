import caseStudiesBackup from '../../content-backup/case-studies.restore.json'
import portfolioBackup from '../../content-backup/portfolio.restore.json'
import type { PortfolioView, StudyView } from './types'

type RecordValue = Record<string, any>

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
    variant: doc.visualStyle,
    status: doc.statusText ?? undefined,
    statusLabel: doc.statusLabel ?? undefined,
    users: (doc.users ?? []).map((item: RecordValue) => [item.icon, item.title, item.text]),
    screens: (doc.screens ?? []).map((item: RecordValue) => [
      item.title,
      item.text,
      item.punchline,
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
