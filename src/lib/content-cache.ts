import { revalidateTag } from 'next/cache'

export const PORTFOLIO_TAG = 'portfolio'
export const CASE_STUDIES_TAG = 'case-studies'

export function caseStudyTag(slug: string) {
  return `case-study:${slug}`
}

export function refreshPortfolio() {
  revalidateTag(PORTFOLIO_TAG, 'max')
}

export function refreshCaseStudies(...slugs: Array<string | null | undefined>) {
  revalidateTag(CASE_STUDIES_TAG, 'max')

  for (const slug of new Set(slugs.filter(Boolean))) {
    revalidateTag(caseStudyTag(slug as string), 'max')
  }
}

export function refreshAllPublicContent() {
  refreshPortfolio()
  refreshCaseStudies()
}
