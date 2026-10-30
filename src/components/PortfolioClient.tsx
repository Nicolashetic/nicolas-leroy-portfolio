'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  useEffect,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
} from 'react'
import type { MediaView, PortfolioView, StudyView } from '@/types/portfolio'

type Study = StudyView

function useClock() {
  const [time, setTime] = useState('')
  useEffect(() => {
    const tick = () =>
      setTime(
        new Intl.DateTimeFormat('fr-FR', {
          hour: '2-digit',
          minute: '2-digit',
          timeZone: 'Europe/Paris',
        }).format(new Date()),
      )
    tick()
    const t = setInterval(tick, 30000)
    return () => clearInterval(t)
  }, [])
  return time
}
function Header() {
  const time = useClock()
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const home = (anchor: string) => (pathname === '/' ? anchor : `/${anchor}`)
  return (
    <>
      <a className="skip" href="#main">
        Aller au contenu
      </a>
      <header>
        <Link href="/" className="brand">
          Nicolas Leroy
        </Link>
        <nav>
          <a href={home('#travaux')}>Travaux</a>
          <a href={home('#a-propos')}>À propos</a>
          <a href={home('#contact')}>Contact</a>
        </nav>
        <div className="live">
          Paris · {time} · <i /> Disponible
        </div>
        <a className="talk" href={home('#contact')}>
          On se parle ? →
        </a>
        <button className="burger" aria-label="Ouvrir le menu" onClick={() => setOpen(!open)}>
          <i />
          <i />
        </button>
      </header>
      <div className={`mobile-menu ${open ? 'open' : ''}`}>
        {['Travaux', 'À propos', 'Contact'].map((x, i) => (
          <a
            key={x}
            href={home(`#${['travaux', 'a-propos', 'contact'][i]}`)}
            onClick={() => setOpen(false)}
          >
            {x}
          </a>
        ))}
        <small>Paris · {time} · Disponible</small>
      </div>
    </>
  )
}
function Pic({
  variant,
  label,
  className = '',
  image,
}: {
  variant: string
  label: string
  className?: string
  image?: MediaView
}) {
  return (
    <div
      className={`pic ${variant} ${className}`}
      role="img"
      aria-label={image?.alt || `Emplacement image : ${label}`}
    >
      {image?.url ? (
        <Image
          alt={image.alt || label}
          fill
          sizes="(max-width: 980px) 100vw, 50vw"
          src={image.url}
        />
      ) : (
        <span>{label}</span>
      )}
    </div>
  )
}
function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const n = ref.current
    if (!n) return
    const o = new IntersectionObserver(([e]) => e.isIntersecting && n.classList.add('shown'), {
      threshold: 0.1,
    })
    o.observe(n)
    return () => o.disconnect()
  }, [])
  return (
    <div ref={ref} className={`reveal ${className}`}>
      {children}
    </div>
  )
}

function ScrollFill({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const words = text.split(/\s+/)
  const [readWords, setReadWords] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setReadWords(words.length)
      return
    }

    let frame = 0
    const update = () => {
      if (!ref.current) return
      const bounds = ref.current.getBoundingClientRect()
      const start = window.innerHeight * 0.86
      const end = window.innerHeight * 0.28
      const progress = Math.max(0, Math.min(1, (start - bounds.top) / (start - end)))
      setReadWords(Math.ceil(progress * words.length))
    }
    const requestUpdate = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', requestUpdate, { passive: true })
    window.addEventListener('resize', requestUpdate)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', requestUpdate)
      window.removeEventListener('resize', requestUpdate)
    }
  }, [text, words.length])

  return (
    <span ref={ref} className="scroll-fill" aria-label={text}>
      {words.map((word, index) => (
        <span
          aria-hidden="true"
          className={`scroll-fill-word ${index < readWords ? 'is-read' : ''}`}
          key={`${word}-${index}`}
        >
          {word}{' '}
        </span>
      ))}
    </span>
  )
}

function Count({ n, s = '', prefix = '' }: { n: number; s?: string; prefix?: string }) {
  const [v, setV] = useState(0)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setV(n)
      return
    }
    const start = performance.now()
    let f = 0
    const run = (now: number) => {
      const p = Math.min((now - start) / 1200, 1)
      setV(Math.round(n * (1 - Math.pow(1 - p, 3))))
      if (p < 1) f = requestAnimationFrame(run)
    }
    f = requestAnimationFrame(run)
    return () => cancelAnimationFrame(f)
  }, [n])
  return (
    <>
      {prefix}
      {v}
      {s}
    </>
  )
}
function Marquee({ items, small = false }: { items: string[]; small?: boolean }) {
  return (
    <div className={`marquee ${small ? 'small' : ''}`}>
      <div>
        {[...items, ...items].map((x, i) => (
          <span key={i}>
            {x} <b>·</b>
          </span>
        ))}
      </div>
    </div>
  )
}

function Hero({ settings }: { settings: PortfolioView }) {
  const [y, setY] = useState(0)
  useEffect(() => {
    const f = () => setY(Math.min(scrollY, 600))
    addEventListener('scroll', f, { passive: true })
    return () => removeEventListener('scroll', f)
  }, [])
  return (
    <section className="hero">
      <div className="hero-top">
        {settings.heroName} <span>Paris, France</span>
      </div>
      <div className="title-wrap">
        <h1>
          {settings.heroTitle.split('\n').map((line, index) => (
            <span key={line}>
              {index > 0 && <br />}
              {line}
            </span>
          ))}
        </h1>
        <div className="parallax" style={{ transform: `translateY(${y * 0.06}px)` }}>
          <Pic image={settings.heroPortrait} variant="portrait" label="Portrait studio — 3:4" />
        </div>
        <div className="parallax product" style={{ transform: `translateY(${-y * 0.04}px)` }}>
          <Pic image={settings.heroProduct} variant="perfume" label="Packshot parfum — 3:4" />
        </div>
      </div>
      <div className="sticker">
        <b>SCROLL DOWN · SCROLL DOWN ·</b>
        <span>↓</span>
      </div>
      <div className="hero-bottom">
        <div>
          <p>{settings.heroSubtitle}</p>
          <small>{settings.availability}</small>
        </div>
        <div className="actions">
          <a className="button white" href="#travaux">
            Voir mes projets ↓
          </a>
          <a className="button" href="#contact">
            Me contacter
          </a>
        </div>
      </div>
      <div className="stats">
        {settings.stats.map((stat) => (
          <div key={stat.label}>
            <strong>
              <Count n={stat.value} prefix={stat.prefix} s={stat.suffix} />
            </strong>
            <span>{stat.label}</span>
          </div>
        ))}
      </div>
      <Marquee items={settings.servicesMarquee} />
      <Marquee small items={settings.clientsMarquee} />
    </section>
  )
}

function Project({ p }: { p: Study }) {
  const [cursor, setCursor] = useState({ x: 0, y: 0, visible: false })
  const moveCursor = (event: ReactMouseEvent<HTMLAnchorElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect()
    setCursor({
      x: event.clientX - bounds.left,
      y: event.clientY - bounds.top,
      visible: true,
    })
  }
  return (
    <article className="project">
      <a
        href={`/projet/${p.slug}`}
        className="visual"
        onMouseMove={moveCursor}
        onMouseLeave={() => setCursor((current) => ({ ...current, visible: false }))}
      >
        <Pic image={p.coverImage} variant={p.variant} label={`Visuel ${p.client} — 16:10`} />
        <i className={cursor.visible ? 'visible' : ''} style={{ left: cursor.x, top: cursor.y }}>
          Voir
        </i>
      </a>
      <div className="project-info">
        <b>{p.id}</b>
        <div>
          <span className="label">
            {p.sector} · {p.role}
          </span>
          <h3>
            {p.client} — {p.subject}
          </h3>
          <p>{p.summary}</p>
        </div>
        <Link href={`/projet/${p.slug}`} className="under">
          Lire l’étude de cas →
        </Link>
      </div>
    </article>
  )
}
function Timeline({ jobs }: { jobs: PortfolioView['timeline'] }) {
  const ref = useRef<HTMLDivElement>(null)
  const [progress, setProgress] = useState(0)
  useEffect(() => {
    const update = () => {
      if (!ref.current) return
      const bounds = ref.current.getBoundingClientRect()
      const value = (window.innerHeight - bounds.top) / (window.innerHeight * 0.65)
      setProgress(Math.max(0, Math.min(1, value)))
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])
  return (
    <div className="timeline" ref={ref}>
      <span className="timeline-progress" style={{ width: `${progress * 100}%` }} />
      {jobs.map((j, i) => (
        <div className={j.highlight ? 'future' : ''} key={j.title}>
          <i />
          <small>0{i + 1}</small>
          <h3>{j.title}</h3>
          <b>{j.companyPeriod}</b>
          <p>{j.text}</p>
        </div>
      ))}
    </div>
  )
}
function Contact({ settings }: { settings: PortfolioView }) {
  const phoneHref = settings.phone.replace(/\s/g, '')
  const linkedinHref = settings.linkedin.startsWith('http')
    ? settings.linkedin
    : `https://${settings.linkedin}`
  return (
    <section id="contact" className="section contact">
      <span className="label">(On se parle ?)</span>
      <h2>Contactez-moi !</h2>
      <div className="contact-grid">
        <Pic
          image={settings.contactPortrait}
          variant="portrait"
          label="Portrait fond rouge — 3:4"
        />
        <div>
          <a href={`mailto:${settings.email}`}>
            ✉ <b>{settings.email}</b>
          </a>
          <a href={`tel:${phoneHref}`}>
            📱 <b>{settings.phone}</b>
          </a>
          <a href={linkedinHref} target="_blank" rel="noreferrer">
            in <b>{settings.linkedin}</b>
          </a>
        </div>
      </div>
      <footer>
        <span>© 2026 Nicolas Leroy — Lead UX Designer · Paris</span>
        <a href="#main">Retour en haut ↑</a>
      </footer>
    </section>
  )
}

export function PortfolioHome({
  settings,
  studies,
}: {
  settings: PortfolioView
  studies: Study[]
}) {
  return (
    <>
      <Header />
      <main id="main">
        <Hero settings={settings} />
        <section id="travaux" className="section work">
          <Reveal className="intro">
            <div>
              <span className="label">(01) Travaux</span>
              <h2>Études de cas</h2>
            </div>
            <p>
              Cinq projets, cinq secteurs, un fil rouge :{' '}
              <strong>le design comme outil d’aide à la décision.</strong>
            </p>
          </Reveal>
          {studies.map((p) => (
            <Project key={p.id} p={p} />
          ))}
          {studies.length === 0 && (
            <p className="empty-state">
              Les études de cas seront visibles ici dès leur publication dans le CMS.
            </p>
          )}
        </section>
        <section id="a-propos" className="section about">
          <span className="label">(À propos)</span>
          <div>
            <h2>
              <ScrollFill text={settings.aboutStatement} />
            </h2>
          </div>
          <div className="about-grid">
            <Reveal>
              <span className="label">Profil</span>
              <p>{settings.profile}</p>
            </Reveal>
            <Reveal>
              <span className="label">Secteurs d’activité</span>
              <div className="chips">
                {settings.sectors.map((sector) => (
                  <b key={sector.label}>
                    {sector.icon} {sector.label}
                  </b>
                ))}
              </div>
            </Reveal>
          </div>
        </section>
        <section className="section">
          <div className="section-head">
            <span className="label">(04) Expertises</span>
            <h2>Ce que je fais</h2>
          </div>
          <div className="skill-list">
            {settings.expertises.map((expertise, i) => (
              <Reveal key={expertise.title}>
                <span>0{i + 1}</span>
                <h3>{expertise.title}</h3>
                <p>{expertise.text}</p>
              </Reveal>
            ))}
          </div>
        </section>
        <section className="section">
          <div className="section-head">
            <span className="label">(05) Parcours</span>
            <h2>De designer à lead.</h2>
          </div>
          <Timeline jobs={settings.timeline} />
        </section>
        <section className="section training">
          <div>
            <span className="label">(06) Formations</span>
            <h2>
              Apprendre.
              <br />
              Toujours.
            </h2>
            {settings.education.map((item) => (
              <p key={item.title}>
                <b>{item.title}</b>
                <span>{item.schoolYear}</span>
              </p>
            ))}
          </div>
          <Pic
            image={settings.educationImage}
            variant="conference"
            label="Photo de conférence — 4:5"
          />
        </section>
        <section className="transition">
          <b>DU BESOIN À</b>
          <Pic image={settings.transitionImage} variant="vr" label="Casque VR orange/cyan" />
          <b>L’AUDACE</b>
        </section>
        <Contact settings={settings} />
      </main>
    </>
  )
}

export function CaseStudyPage({ p, next }: { p: Study; next: Study }) {
  return (
    <>
      <Header />
      <main id="main" className="case">
        <section className="section case-hero">
          <b className="logo">{p.client.split(' — ')[0]}</b>
          <span className="label">
            Étude de cas {p.id} — {p.client}
          </span>
          <div className="tags">
            <b>{p.sector}</b>
            <b>{p.role}</b>
          </div>
          <h1>{p.title}</h1>
          <p>{p.summary}</p>
          <div className="meta">
            <div>
              <span>Client</span>
              <b>{p.client}</b>
            </div>
            <div>
              <span>Rôle</span>
              <b>{p.role}</b>
            </div>
            <div>
              <span>Secteur</span>
              <b>{p.sector}</b>
            </div>
          </div>
          <Pic image={p.coverImage} variant={p.variant} label={`Visuel principal ${p.client}`} />
        </section>
        <section className="section brief">
          <span className="label">(En bref)</span>
          <div>
            {[
              ['Le problème', p.problem],
              [
                'Mon rôle',
                `${p.role}. Recherche, cadrage, conception et validation. Du problème à la décision.`,
              ],
              ['La solution', p.summary],
              [
                'Le résultat',
                p.results.length
                  ? p.results.map((x) => x[1] + ' ' + x[2]).join(' · ')
                  : p.status || '',
              ],
            ].map((x, i) => (
              <Reveal key={x[0]}>
                <small>0{i + 1}</small>
                <h2>{x[0]}</h2>
                <p>{x[1]}</p>
              </Reveal>
            ))}
          </div>
        </section>
        <section className="section split">
          <div>
            <span className="label">(01) Contexte</span>
            <h2>Comprendre le terrain.</h2>
          </div>
          <p>
            <ScrollFill text={p.context} />
          </p>
        </section>
        <section className="section question">
          <span className="label">(02) Problématique</span>
          <h2>
            <ScrollFill text={p.question} />
          </h2>
        </section>
        <section className="section users">
          <span className="label">(03) Utilisateurs</span>
          <div>
            {p.users.map((x) => (
              <Reveal key={x[1]}>
                <i>{x[0]}</i>
                <h3>{x[1]}</h3>
                <p>{x[2]}</p>
              </Reveal>
            ))}
          </div>
        </section>
        <section className="section process">
          <Reveal>
            <span className="label">(04) Démarche</span>
            <h2>
              Faire avec.
              <br />
              Pas pour.
            </h2>
            <p>
              <ScrollFill text={p.process} />
            </p>
          </Reveal>
          <Pic image={p.processImage} variant={p.variant} label="Recherche terrain et atelier" />
        </section>
        {p.insights && p.insights.length > 0 && (
          <section className="section insights">
            <div className="section-head">
              <span className="label">
                {p.slug === 'groupama' ? '(05) Apprentissages' : '(05) Persona & parcours'}
              </span>
              <h2>
                {p.slug === 'groupama'
                  ? 'Ce que l’audit révèle.'
                  : 'Comprendre avant de concevoir.'}
              </h2>
            </div>
            <div className="insight-grid">
              {p.insights.map((insight, index) => (
                <Reveal key={insight[1]}>
                  <small>0{index + 1}</small>
                  <i>{insight[0]}</i>
                  <h3>{insight[1]}</h3>
                  <p>{insight[2]}</p>
                </Reveal>
              ))}
            </div>
          </section>
        )}
        <section className="section screens">
          <div className="section-head">
            <span className="label">(05) Écrans clés</span>
            <h2>Les décisions prennent forme.</h2>
          </div>
          {p.screens.map((x, i) => (
            <div className="screen" key={x[0]}>
              <Reveal>
                <small>0{i + 1}</small>
                <h3>{x[0]}</h3>
                <p>{x[1]}</p>
                <b>{x[2]}</b>
              </Reveal>
              <Pic image={x[3]} variant={p.variant} label={`Capture — ${x[0]}`} />
            </div>
          ))}
        </section>
        <section className="section results">
          <div>
            <span className="label">(06) Résultats</span>
            <h2>Mesurer ce qui change.</h2>
            <p>
              Une expérience ne vaut que par l’impact qu’elle crée.{' '}
              <strong>Pour les utilisateurs. Pour le métier.</strong>
            </p>
            {p.status && (
              <div className="project-status">
                <small className="status">{p.statusLabel}</small>
                {p.status !== p.statusLabel && <p>{p.status}</p>}
              </div>
            )}
          </div>
          <div>
            {p.results.length ? (
              p.results.map((x) => (
                <Reveal key={x[2]}>
                  <i>{x[0]}</i>
                  <b>{x[1]}</b>
                  <span>{x[2]}</span>
                </Reveal>
              ))
            ) : (
              <Reveal>
                <i>✓</i>
                <b>Validé</b>
                <span>par les utilisateurs</span>
              </Reveal>
            )}
          </div>
        </section>
        <section className="section next">
          <span className="label">(Projet suivant)</span>
          <p>{next.client}</p>
          <h2>{next.title}</h2>
          <div>
            <Link href={`/projet/${next.slug}`} className="button white">
              Voir le projet →
            </Link>
            <Link href="/#travaux" className="under">
              Tous les projets
            </Link>
          </div>
        </section>
      </main>
    </>
  )
}
