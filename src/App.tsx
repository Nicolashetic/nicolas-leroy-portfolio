import {
  useEffect,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
} from "react"

type Study = {
  id: string
  slug: string
  client: string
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
  insights?: [string, string, string][]
  users: [string, string, string][]
  screens: [string, string, string][]
  results: [string, string, string][]
}

const studies: Study[] = [
  {
    id: "01",
    slug: "compagnie-des-desserts",
    client: "La Compagnie des Desserts",
    title: "Du téléphone à une expérience de commande autonome.",
    sector: "E-commerce B2B",
    role: "UX Designer",
    variant: "desserts",
    summary:
      "Refonte du site e-commerce B2B et de l’app. Un outil pensé pour commander vite, entre deux services.",
    context:
      "Groupe agroalimentaire français fondé en 2008, La Compagnie des Desserts fournit les professionnels de la restauration. 750 collaborateurs, 117 M€ de chiffre d’affaires, plus de la moitié à l’international.",
    problem:
      "Les commandes passaient à 100 % par téléphone via les commerciaux. Un modèle coûteux, lent et impossible à passer à l’échelle.",
    question:
      "Comment transformer un canal de commande obsolète et coûteux en une expérience digitale autonome, fluide et personnalisée ?",
    process:
      "Des guérilla tests auprès de commerçants, restaurateurs, boulangers et gérants ont placé les vrais réflexes de commande au centre du produit.",
    users: [
      [
        "🍦",
        "Le restaurateur et le glacier",
        "Ils commandent entre deux services. Chaque seconde compte.",
      ],
      [
        "🥖",
        "Le boulanger et le pâtissier",
        "Des besoins récurrents, des références bien connues.",
      ],
      [
        "🏪",
        "Le gérant multi-sites",
        "Plusieurs établissements, contrats et conditions.",
      ],
    ],
    screens: [
      [
        "Home",
        "Un tableau de bord opérationnel. Commandes, alertes et raccourcis sont visibles immédiatement.",
        "L’essentiel avant le catalogue.",
      ],
      [
        "Recherche instantanée",
        "Un layer suggère références, catégories et commandes passées dès les premières lettres.",
        "Zéro friction, zéro apprentissage.",
      ],
      [
        "Le cadencier",
        "Les cinq dernières commandes deviennent un modèle de réapprovisionnement en un clic.",
        "Recommander sans recommencer.",
      ],
      [
        "Panier & checkout",
        "Produits par typologie, bundles guidés et paiement en un clic via mandat SEPA.",
        "Un tunnel court. Une décision simple.",
      ],
    ],
    results: [
      ["🛒", "+20 %", "de panier moyen"],
      ["📞", "−25 %", "d’appels commerciaux"],
      ["📉", "−30 %", "d’abandon panier"],
    ],
  },
  {
    id: "02",
    slug: "cooperl",
    client: "Cooperl",
    title: "Le suivi d’élevage passe en 3.0.",
    sector: "Outil métier",
    role: "UX Designer",
    variant: "cooperl",
    summary:
      "Un logiciel métier modernisé pour relier éleveurs, vétérinaires et support Cooperl.",
    context:
      "Premier groupe coopératif de production porcine en France, fondé en 1966, Cooperl rassemble 7 700 salariés et près de 3 000 éleveurs adhérents.",
    problem:
      "Le logiciel de gestion d’élevage était devenu obsolète. Il devait aussi anticiper la future législation sur les soins vétérinaires.",
    question:
      "Comment transformer un outil opérationnel obsolète en plateforme de suivi intelligente pour trois profils ?",
    process:
      "Immersion terrain, entretiens, arborescence par profil et ateliers de co-construction. Chaque étape a été validée en démonstration auprès des éleveurs.",
    users: [
      [
        "🧑‍🌾",
        "L’éleveur",
        "Il pilote son élevage, sur le terrain et au bureau.",
      ],
      ["🧑‍⚕️", "Le vétérinaire", "Il suit les soins et conseille à distance."],
      ["👷", "Le support Cooperl", "Il accompagne et sécurise les opérations."],
    ],
    screens: [
      [
        "Fiche animale",
        "Historique, soins et événements dans une vue claire, sur mobile et desktop.",
        "Une donnée trouvée. Une action immédiate.",
      ],
      [
        "Suivi par bandes",
        "Une vue calendrier rend les cycles visibles et les prochaines actions prévisibles.",
        "Le temps devient une information.",
      ],
      [
        "Gestion de la pharmacie",
        "Livraisons, stocks et conformité PSE réunis dans un même flux.",
        "La conformité intégrée au quotidien.",
      ],
    ],
    results: [],
    statusLabel: "En développement",
    status:
      "Les phases de recherche et de validation ont été très bien accueillies. La collaboration s’est arrêtée à cette étape pour des raisons budgétaires.",
  },
  {
    id: "03",
    slug: "chanel",
    client: "Chanel — My Schedule",
    title: "L’IA propose. Le manager décide.",
    sector: "Outil métier",
    role: "Lead UX designer",
    variant: "chanel",
    summary:
      "Deux outils pensés ensemble pour générer et consulter les plannings des boutiques.",
    context:
      "Maison de luxe française fondée en 1910, Chanel coordonne des équipes retail partout dans le monde.",
    problem:
      "Les plannings étaient construits sur Excel, imprimés puis affichés dans les vestiaires. Un travail manuel et chronophage.",
    question:
      "Comment concevoir deux outils pensés ensemble pour transformer une tâche administrative en expérience fluide ?",
    process:
      "Une même logique produit, déclinée sur desktop pour piloter et sur mobile pour consulter. Les règles métier alimentent l’IA sans retirer le dernier mot au manager.",
    users: [
      [
        "🤵‍♀️",
        "Les managers",
        "Ils construisent, ajustent et publient le planning.",
      ],
      [
        "🤵‍♂️",
        "Les vendeurs",
        "Ils consultent leurs horaires et demandent un changement.",
      ],
      [
        "✨",
        "Deux expériences",
        "Une seule source de vérité, du bureau à la boutique.",
      ],
    ],
    screens: [
      [
        "Cockpit manager",
        "Alertes, effectifs, événements, employés et équipes composent une home pour anticiper.",
        "Voir avant de planifier.",
      ],
      [
        "Daily planning",
        "Les activités et disponibilités se lisent dans un calendrier dense mais maîtrisé.",
        "Complexe dessous. Évident dessus.",
      ],
      [
        "Planning assisté",
        "L’IA génère une proposition selon les contraintes. Le manager garde le contrôle.",
        "L’IA propose. Le manager décide.",
      ],
      [
        "Application employé",
        "Home, emploi du temps et demande de shift switch tiennent dans la poche.",
        "Une information fiable, partout.",
      ],
    ],
    results: [
      ["⚡", "−90 %", "sur la génération du planning"],
      ["🌍", "5", "pays déployés"],
      ["👥", "3 000", "utilisateurs actifs"],
    ],
  },
  {
    id: "04",
    slug: "groupama",
    client: "Groupama",
    title: "Douze applications. Une seule vision.",
    sector: "Stratégie",
    role: "Lead UX designer",
    variant: "groupama",
    summary:
      "Un audit UX à l’échelle d’un écosystème pour révéler les leviers de confiance et de conversion.",
    context:
      "Groupe français d’assurance fondé en 1900, Groupama est présent dans 10 pays auprès de près de 12 millions de sociétaires et clients.",
    problem:
      "Douze applications formaient un écosystème fragmenté. Il fallait cartographier les frictions, les incohérences et les opportunités.",
    question:
      "Comment faire d’un écosystème applicatif fragmenté un levier de confiance et de fidélité ?",
    process:
      "Plus de 10 interviews internes, 4 profils cartographiés, 20 applications et 8 parcs applicatifs benchmarkés, complétés par une revue de littérature.",
    users: [
      ["🏠", "Le sociétaire", "Il protège son quotidien et veut être rassuré."],
      [
        "🚗",
        "L’assuré mobile",
        "Il agit vite, souvent dans une situation sensible.",
      ],
      [
        "🤝",
        "Le conseiller",
        "Il entretient la relation dans tous les canaux.",
      ],
    ],
    screens: [
      [
        "01 — Plus de personnalisation",
        "Services et contenus se hiérarchisent selon les contrats et moments de vie.",
        "Une app qui connaît son utilisateur.",
      ],
      [
        "02 — Plus de care",
        "Sinistre, suivi de dossier et contact conseiller deviennent des preuves d’attention.",
        "Du problème au care.",
      ],
      [
        "03 — Plus de transversalité",
        "Fusionner les douze apps et déployer une feuille de route court, moyen et long terme.",
        "Un écosystème. Une expérience.",
      ],
    ],
    results: [
      ["📉", "−60 %", "coûts de maintenance"],
      ["📈", "+20 %", "engagement utilisateur"],
      ["🧩", "12→1", "applications rationalisées"],
    ],
    insights: [
      [
        "📱",
        "Rationaliser le marché",
        "Les meilleurs écosystèmes réduisent le nombre de portes d’entrée et rendent chaque service plus lisible.",
      ],
      [
        "🛟",
        "Les incontournables",
        "Déclarer un sinistre, suivre un dossier, contacter un conseiller et trouver un professionnel.",
      ],
      [
        "❤️",
        "Du problème au care",
        "Chaque moment difficile devient une occasion concrète de rassurer et de fidéliser.",
      ],
    ],
    statusLabel: "Estimations sectorielles",
    status: "Estimations sectorielles",
  },
  {
    id: "05",
    slug: "sarenza",
    client: "Sarenza",
    title: "Le shopping mobile retrouve son rythme.",
    sector: "E-commerce",
    role: "UX Designer",
    variant: "sarenza",
    summary:
      "Une application repensée comme levier d’acquisition, de conversion et de fidélisation.",
    context:
      "Pure player français de la mode fondé en 2005, Sarenza réunit plus de 500 marques et 60 000 références dans 22 pays.",
    problem:
      "Malgré un trafic croissant, l’application mobile restait sous-exploitée et peinait à convertir.",
    question:
      "Comment transformer une application mobile sous-exploitée en levier d’acquisition et de fidélisation ?",
    process:
      "Environ 20 interviews et plus de 1 000 réponses. Audit heuristique, analytics et observation ont fait émerger trois chantiers : navigation, tunnel d’achat et page produit.",
    users: [
      [
        "👟",
        "Le pragmatique",
        "Dans l’air du temps, il cherche vite et compare.",
      ],
      [
        "👠",
        "La citadine stylée",
        "Elle explore les tendances et soigne ses choix.",
      ],
      [
        "👨‍👩‍👧",
        "La maman plurielle",
        "Elle achète pour tous, sans perdre de temps.",
      ],
    ],
    screens: [
      [
        "Nouvelle navigation",
        "Un avant/après sans ambiguïté : moins d’entrées et de meilleurs repères.",
        "Trouver avant de chercher.",
      ],
      [
        "Home verticale",
        "Une exploration inspirée des usages Reels, pensée pour le pouce et la découverte.",
        "Le catalogue prend du rythme.",
      ],
      [
        "Fiche produit immersive",
        "Images, variantes, informations et réassurance dans une narration continue.",
        "Désirer. Comprendre. Choisir.",
      ],
    ],
    results: [],
    insights: [
      [
        "👠",
        "Persona — La citadine stylée",
        "Elle explore souvent, sauvegarde ses envies et attend une expérience inspirante sans perdre le contrôle.",
      ],
      [
        "🧭",
        "User journey",
        "Inspiration → exploration → comparaison → réassurance → achat. Cinq moments, cinq décisions à faciliter.",
      ],
      [
        "🔎",
        "Recherche fondatrice",
        "Environ 20 interviews et plus de 1 000 réponses ont structuré trois personae actionnables.",
      ],
    ],
    statusLabel: "Testé avec des utilisateurs",
    status:
      "Testé avec des utilisateurs avant développement. Très bien accueilli.",
  },
]

function useClock() {
  const [time, setTime] = useState("")
  useEffect(() => {
    const tick = () =>
      setTime(
        new Intl.DateTimeFormat("fr-FR", {
          hour: "2-digit",
          minute: "2-digit",
          timeZone: "Europe/Paris",
        }).format(new Date()),
      )
    tick()
    const t = setInterval(tick, 30000)
    return () => clearInterval(t)
  }, [])
  return time
}
function go(path: string) {
  history.pushState({}, "", path)
  dispatchEvent(new PopStateEvent("popstate"))
  const hash = path.split("#")[1]
  if (hash) setTimeout(() => document.getElementById(hash)?.scrollIntoView(), 0)
  else scrollTo(0, 0)
}
function Link({
  href,
  children,
  className = "",
}: {
  href: string
  children: ReactNode
  className?: string
}) {
  return (
    <a
      href={href}
      className={className}
      onClick={(e) => {
        if (href.startsWith("/")) {
          e.preventDefault()
          go(href)
        }
      }}
    >
      {children}
    </a>
  )
}
function Header() {
  const time = useClock()
  const [open, setOpen] = useState(false)
  const home = (a: string) => (location.pathname === "/" ? a : `/${a}`)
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
          <a href={home("#travaux")}>Travaux</a>
          <a href={home("#a-propos")}>À propos</a>
          <a href={home("#contact")}>Contact</a>
        </nav>
        <div className="live">
          Paris · {time} · <i /> Disponible
        </div>
        <a className="talk" href={home("#contact")}>
          On se parle ? →
        </a>
        <button
          className="burger"
          aria-label="Ouvrir le menu"
          onClick={() => setOpen(!open)}
        >
          <i />
          <i />
        </button>
      </header>
      <div className={`mobile-menu ${open ? "open" : ""}`}>
        {["Travaux", "À propos", "Contact"].map((x, i) => (
          <a
            key={x}
            href={home(`#${["travaux", "a-propos", "contact"][i]}`)}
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
  className = "",
}: {
  variant: string
  label: string
  className?: string
}) {
  return (
    <div
      className={`pic ${variant} ${className}`}
      role="img"
      aria-label={`Emplacement image : ${label}`}
    >
      <span>{label}</span>
    </div>
  )
}
function Reveal({
  children,
  className = "",
}: {
  children: ReactNode
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const n = ref.current
    if (!n) return
    const o = new IntersectionObserver(
      ([e]) => e.isIntersecting && n.classList.add("shown"),
      { threshold: 0.1 },
    )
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
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setReadWords(words.length)
      return
    }

    let frame = 0
    const update = () => {
      if (!ref.current) return
      const bounds = ref.current.getBoundingClientRect()
      const start = window.innerHeight * 0.86
      const end = window.innerHeight * 0.28
      const progress = Math.max(
        0,
        Math.min(1, (start - bounds.top) / (start - end)),
      )
      setReadWords(Math.ceil(progress * words.length))
    }
    const requestUpdate = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener("scroll", requestUpdate, { passive: true })
    window.addEventListener("resize", requestUpdate)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", requestUpdate)
      window.removeEventListener("resize", requestUpdate)
    }
  }, [text, words.length])

  return (
    <span ref={ref} className="scroll-fill" aria-label={text}>
      {words.map((word, index) => (
        <span
          aria-hidden="true"
          className={`scroll-fill-word ${index < readWords ? "is-read" : ""}`}
          key={`${word}-${index}`}
        >
          {word}{" "}
        </span>
      ))}
    </span>
  )
}

function Count({
  n,
  s = "",
  prefix = "",
}: {
  n: number
  s?: string
  prefix?: string
}) {
  const [v, setV] = useState(0)
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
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
function Marquee({
  items,
  small = false,
}: {
  items: string[]
  small?: boolean
}) {
  return (
    <div className={`marquee ${small ? "small" : ""}`}>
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

function Hero() {
  const [y, setY] = useState(0)
  useEffect(() => {
    const f = () => setY(Math.min(scrollY, 600))
    addEventListener("scroll", f, { passive: true })
    return () => removeEventListener("scroll", f)
  }, [])
  return (
    <section className="hero">
      <div className="hero-top">
        Nicolas Leroy <span>Paris, France</span>
      </div>
      <div className="title-wrap">
        <h1>
          LEAD UX
          <br />
          DESIGNER
        </h1>
        <div
          className="parallax"
          style={{ transform: `translateY(${y * 0.06}px)` }}
        >
          <Pic variant="portrait" label="Portrait studio — 3:4" />
        </div>
        <div
          className="parallax product"
          style={{ transform: `translateY(${-y * 0.04}px)` }}
        >
          <Pic variant="perfume" label="Packshot parfum — 3:4" />
        </div>
      </div>
      <div className="sticker">
        <b>SCROLL DOWN · SCROLL DOWN ·</b>
        <span>↓</span>
      </div>
      <div className="hero-bottom">
        <div>
          <p>
            Design stratégique <i>•</i> Management <i>•</i> Conseil
          </p>
          <small>🚀 Disponible pour rejoindre votre équipe</small>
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
        <div>
          <strong>
            <Count n={7} />
          </strong>
          <span>ans d’expérience</span>
        </div>
        <div>
          <strong>
            <Count n={5} />
          </strong>
          <span>designers managés</span>
        </div>
        <div>
          <strong>
            <Count n={8} prefix="+" />
          </strong>
          <span>secteurs d’activité</span>
        </div>
        <div>
          <strong>
            <Count n={20} prefix="+" />
          </strong>
          <span>projets livrés</span>
        </div>
      </div>
      <Marquee
        items={[
          "Design stratégique",
          "Recherche utilisateur",
          "Design system",
          "Prototypage",
          "Facilitation",
          "Management",
          "Conseil",
        ]}
      />
      <Marquee
        small
        items={[
          "Chanel",
          "Groupama",
          "Cooperl",
          "La Compagnie des Desserts",
          "Sarenza",
          "Cegid",
        ]}
      />
    </section>
  )
}

function Project({ p }: { p: Study }) {
  const [cursor, setCursor] = useState({ x: 0, y: 0, visible: false })
  const subjects: Record<string, string> = {
    "compagnie-des-desserts": "Refonte du site e-commerce B2B et de l’app",
    cooperl: "Refonte d’un logiciel de gestion d’élevage",
    chanel: "My Schedule, planification boostée à l’IA",
    groupama: "Audit UX de 12 applications",
    sarenza: "Refonte de l’app mobile",
  }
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
        onClick={(event) => {
          event.preventDefault()
          go(`/projet/${p.slug}`)
        }}
        onMouseMove={moveCursor}
        onMouseLeave={() =>
          setCursor((current) => ({ ...current, visible: false }))
        }
      >
        <Pic variant={p.variant} label={`Visuel ${p.client} — 16:10`} />
        <i
          className={cursor.visible ? "visible" : ""}
          style={{ left: cursor.x, top: cursor.y }}
        >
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
            {p.client} — {subjects[p.slug]}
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
const skills = [
  [
    "Recherche & stratégie",
    "Recherche utilisateur, tests d’utilisabilité, conseil stratégique, analyse heuristique, benchmark, personas, cartographie des parcours",
  ],
  [
    "Conception",
    "Architecture de l’info, wireframing, prototypage, design d’interaction, design system, facilitation",
  ],
  [
    "Management",
    "Management d’équipe, montée en compétences, suivi de projet, méthode Agile",
  ],
  ["Outils", "Figma, Maze, Google Analytics, Hotjar, Notion, Miro"],
]
function Timeline() {
  const ref = useRef<HTMLDivElement>(null)
  const [progress, setProgress] = useState(0)
  useEffect(() => {
    const update = () => {
      if (!ref.current) return
      const bounds = ref.current.getBoundingClientRect()
      const value =
        (window.innerHeight - bounds.top) / (window.innerHeight * 0.65)
      setProgress(Math.max(0, Math.min(1, value)))
    }
    update()
    window.addEventListener("scroll", update, { passive: true })
    return () => window.removeEventListener("scroll", update)
  }, [])
  const jobs = [
    [
      "UX/UI designer",
      "Saqara · 2019–2020",
      "Charte graphique et déclinaison, nouvelles pages web, optimisation des performances, A/B testing et analyse du comportement utilisateur.",
    ],
    [
      "UX designer",
      "Sarenza.com · 2020–2022",
      "Amélioration de l’expérience, personas, tests utilisateurs, wireframes et ateliers d’idéation.",
    ],
    [
      "Lead UX designer",
      "Talan · 2022–aujourd’hui",
      "Management de 5 designers, 18+ projets grands comptes, structuration des processus, conseil stratégique, recherche utilisateur et veille.",
    ],
    [
      "🚀 UX / Product Designer",
      "« Votre équipe » · Aujourd’hui → au-delà",
      "Prêt à concevoir la suite. Avec votre équipe.",
    ],
  ]
  return (
    <div className="timeline" ref={ref}>
      <span
        className="timeline-progress"
        style={{ width: `${progress * 100}%` }}
      />
      {jobs.map((j, i) => (
        <div className={i === 3 ? "future" : ""} key={j[0]}>
          <i />
          <small>0{i + 1}</small>
          <h3>{j[0]}</h3>
          <b>{j[1]}</b>
          <p>{j[2]}</p>
        </div>
      ))}
    </div>
  )
}
function Contact() {
  return (
    <section id="contact" className="section contact">
      <span className="label">(On se parle ?)</span>
      <h2>Contactez-moi !</h2>
      <div className="contact-grid">
        <Pic variant="portrait" label="Portrait fond rouge — 3:4" />
        <div>
          <a href="mailto:nicolasleroy111@gmail.com">
            ✉ <b>nicolasleroy111@gmail.com</b>
          </a>
          <a href="tel:+33620365673">
            📱 <b>06 20 36 56 73</b>
          </a>
          <a
            href="https://linkedin.com/in/nicolas-leroy-19980819/"
            target="_blank"
            rel="noreferrer"
          >
            in <b>linkedin.com/in/nicolas-leroy-19980819/</b>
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

function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <section id="travaux" className="section work">
          <Reveal className="intro">
            <div>
              <span className="label">(01) Travaux</span>
              <h2>Études de cas</h2>
            </div>
            <p>
              Cinq projets, cinq secteurs, un fil rouge :{" "}
              <strong>le design comme outil d’aide à la décision.</strong>
            </p>
          </Reveal>
          {studies.map((p) => (
            <Project key={p.id} p={p} />
          ))}
        </section>
        <section id="a-propos" className="section about">
          <span className="label">(À propos)</span>
          <div>
            <h2>
              <ScrollFill text="Le design devient un vrai outil d’aide à la décision." />
            </h2>
          </div>
          <div className="about-grid">
            <Reveal>
              <span className="label">Profil</span>
              <p>
                UX Designer avec <strong>7 ans d’expérience</strong>, je pilote
                une équipe de 5 designers en tant que Lead UX. Je structure les
                processus design, je fais monter mon équipe en compétences et je
                conseille les directions produit, marketing et métier pour
                co-construire des{" "}
                <strong>stratégies centrées utilisateur.</strong>
              </p>
            </Reveal>
            <Reveal>
              <span className="label">Secteurs d’activité</span>
              <div className="chips">
                {[
                  "👜 Luxe",
                  "🍕 Agroalimentaire",
                  "🛡 Assurance",
                  "💰 Banque",
                  "👗 E-commerce",
                  "🚗 Automobile",
                  "👷 BTP",
                  "👴 Service public",
                  "⚙️ Industrie",
                ].map((x) => (
                  <b key={x}>{x}</b>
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
            {skills.map((x, i) => (
              <Reveal key={x[0]}>
                <span>0{i + 1}</span>
                <h3>{x[0]}</h3>
                <p>{x[1]}</p>
              </Reveal>
            ))}
          </div>
        </section>
        <section className="section">
          <div className="section-head">
            <span className="label">(05) Parcours</span>
            <h2>De designer à lead.</h2>
          </div>
          <Timeline />
        </section>
        <section className="section training">
          <div>
            <span className="label">(06) Formations</span>
            <h2>
              Apprendre.
              <br />
              Toujours.
            </h2>
            {[
              ["Formation Design Accessible", "Access 42, 2024"],
              ["Master UX Design & Marketing", "Hetic, 2022"],
              ["Bachelor Web design", "Sup’Internet, 2020"],
              ["Certification Google Analytics", "Google, 2020"],
            ].map((x) => (
              <p key={x[0]}>
                <b>{x[0]}</b>
                <span>{x[1]}</span>
              </p>
            ))}
          </div>
          <Pic variant="conference" label="Photo de conférence — 4:5" />
        </section>
        <section className="transition">
          <b>DU BESOIN À</b>
          <Pic variant="vr" label="Casque VR orange/cyan" />
          <b>L’AUDACE</b>
        </section>
        <Contact />
      </main>
    </>
  )
}

function Case({ p }: { p: Study }) {
  const next = studies[(studies.indexOf(p) + 1) % studies.length]
  return (
    <>
      <Header />
      <main id="main" className="case">
        <section className="section case-hero">
          <b className="logo">{p.client.split(" — ")[0]}</b>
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
          <Pic variant={p.variant} label={`Visuel principal ${p.client}`} />
        </section>
        <section className="section brief">
          <span className="label">(En bref)</span>
          <div>
            {[
              ["Le problème", p.problem],
              [
                "Mon rôle",
                `${p.role}. Recherche, cadrage, conception et validation. Du problème à la décision.`,
              ],
              ["La solution", p.summary],
              [
                "Le résultat",
                p.results.length
                  ? p.results.map((x) => x[1] + " " + x[2]).join(" · ")
                  : p.status || "",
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
          <Pic variant={p.variant} label="Recherche terrain et atelier" />
        </section>
        {p.insights && (
          <section className="section insights">
            <div className="section-head">
              <span className="label">
                {p.slug === "groupama"
                  ? "(05) Apprentissages"
                  : "(05) Persona & parcours"}
              </span>
              <h2>
                {p.slug === "groupama"
                  ? "Ce que l’audit révèle."
                  : "Comprendre avant de concevoir."}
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
              <Pic variant={p.variant} label={`Capture — ${x[0]}`} />
            </div>
          ))}
        </section>
        <section className="section results">
          <div>
            <span className="label">(06) Résultats</span>
            <h2>Mesurer ce qui change.</h2>
            <p>
              Une expérience ne vaut que par l’impact qu’elle crée.{" "}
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
export default function App() {
  const [path, setPath] = useState(location.pathname)
  useEffect(() => {
    const f = () => setPath(location.pathname)
    addEventListener("popstate", f)
    return () => removeEventListener("popstate", f)
  }, [])
  const p = path.startsWith("/projet/")
    ? studies.find((x) => x.slug === path.split("/").pop())
    : undefined
  return p ? <Case p={p} /> : <Home />
}
