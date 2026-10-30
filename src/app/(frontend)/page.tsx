import { PortfolioHome } from '@/components/PortfolioClient'
import { getCaseStudies, getPortfolio } from '@/lib/portfolio-data'

export default async function HomePage() {
  const [settings, studies] = await Promise.all([getPortfolio(), getCaseStudies()])
  return <PortfolioHome settings={settings} studies={studies} />
}
