export type MediaView = {
  url: string
  alt: string
  width?: number
  height?: number
}

export type StudyView = {
  id: string
  slug: string
  client: string
  subject: string
  title: string
  sector: string
  role: string
  summary: string
  context: string
  problem: string
  question: string
  process: string
  variant: string
  status?: string
  statusLabel?: string
  coverImage?: MediaView
  processImage?: MediaView
  users: [string, string, string][]
  screens: [string, string, string, MediaView?][]
  results: [string, string, string][]
  insights?: [string, string, string][]
}

export type PortfolioView = {
  heroName: string
  heroTitle: string
  heroSubtitle: string
  availability: string
  heroPortrait?: MediaView
  heroProduct?: MediaView
  stats: { value: number; prefix: string; suffix: string; label: string }[]
  servicesMarquee: string[]
  clientsMarquee: string[]
  aboutStatement: string
  profile: string
  sectors: { icon: string; label: string }[]
  expertises: { title: string; text: string }[]
  timeline: {
    title: string
    companyPeriod: string
    text: string
    highlight: boolean
  }[]
  education: { title: string; schoolYear: string }[]
  educationImage?: MediaView
  transitionImage?: MediaView
  email: string
  phone: string
  linkedin: string
  contactPortrait?: MediaView
}
