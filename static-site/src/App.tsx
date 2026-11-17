import { CaseStudyPage, PortfolioHome } from './Portfolio'
import { settings, studies } from './data'

export default function App() {
  const match = window.location.pathname.match(/^\/projet\/([^/]+)\/?$/)
  if (!match) return <PortfolioHome settings={settings} studies={studies} />

  const index = studies.findIndex((study) => study.slug === match[1])
  if (index < 0) {
    return (
      <main className="static-not-found">
        <h1>Projet introuvable</h1>
        <a href="/">← Retour au portfolio</a>
      </main>
    )
  }

  const next = studies[(index + 1) % studies.length]
  return <CaseStudyPage next={next} p={studies[index]} />
}
