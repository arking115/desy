import { createContext, useContext, useEffect, useRef, useState } from 'react'
import autLogo from './assets/aut_logo_small_new.png'

// ── Types ─────────────────────────────────────────────────────────────────────

type Lang = 'en' | 'ro'
type View = 'home' | 'team' | 'projects' | 'publications'

interface TeamGroup { group: string; people: string[] }
interface Project { years: string; title: string; description: string; badge?: string }
interface Publication { authors: string; title: string; venue: string; year: string; url: string }
interface Patent { authors: string; title: string; reference: string }
interface AppData {
  team: TeamGroup[]
  projects: Project[]
  publications: Publication[]
  patents: Patent[]
}

// ── Translations ──────────────────────────────────────────────────────────────

const T_EN = {
  nav: { home: 'Home', team: 'Team', projects: 'Projects', publications: 'Publications' },
  hero: {
    subtitle: 'Dependable Systems Research Group',
    description:
      'We are dedicated to advancing research in dependable, secure, and intelligent systems that bridge the gap between the physical and digital worlds.',
    facultyName: 'Faculty of Automation and Computer Science',
    department: 'Automation Department',
  },
  expertise: {
    heading: 'Areas of Expertise',
    swipe: 'Swipe to explore our research domains',
    items: [
      {
        title: 'Dependability & Security',
        description:
          'Ensuring system reliability, fault tolerance, and robust security mechanisms for critical infrastructure.',
      },
      {
        title: 'Cyber-Physical Systems (CPS)',
        description:
          'Integrating computational algorithms with physical processes for intelligent automation and control.',
      },
      {
        title: 'Intelligent Systems',
        description:
          'Developing AI-driven solutions for adaptive, autonomous decision-making in complex environments.',
      },
    ],
  },
  collaborate: {
    heading: 'Ready to Collaborate?',
    subtitle: 'Join us in advancing the future of dependable systems research and innovation.',
    exploreBtn: 'Explore Our Research',
    partnerBtn: 'Partner With Us',
  },
  offer: {
    heading: 'Industry Offer',
    subtitle: 'Services tailored to the economic environment',
    items: [
      {
        title: 'Research & Development',
        description:
          'Collaborative innovation in dependable systems, CPS, and intelligent automation technologies.',
      },
      {
        title: 'Consulting',
        description:
          'Expert guidance on system architecture, security protocols, and technology strategy.',
      },
      {
        title: 'Applied Engineering Services',
        description: 'Practical implementation of cutting-edge solutions for industrial applications.',
      },
      {
        title: 'Training',
        description:
          'Professional development programs in automation, cybersecurity, and emerging technologies.',
      },
    ],
  },
  featured: {
    heading: 'Featured Projects & Results',
    subtitle: 'Representative research initiatives',
    viewAll: 'View all',
    viewAllBtn: 'View All Projects',
  },
  roster: {
    heading: 'Team Roster',
    subtitle: 'Meet our research team',
    viewFull: 'View full team',
    viewFullBtn: 'View Full Team (+2 more groups)',
    directorRole: 'Director',
    directorBio:
      'Leading research in dependable systems and cyber-physical systems with over 25 years of academic and industrial experience.',
  },
  groupNames: {
    Professors: 'Professors',
    'Associate Professors': 'Associate Professors',
    Lecturers: 'Lecturers',
    Assistants: 'Assistants',
    'PhD Students': 'PhD Students',
  } as Record<string, string>,
  members: (n: number) => `${n} member${n !== 1 ? 's' : ''}`,
  teamView: {
    heading: 'Research Team',
    subtitle: 'Faculty of Automation and Computer Science — Automation Department',
  },
  projectsView: {
    heading: 'Research Projects',
    subtitle: 'Selected projects from the last decade',
    active: 'Active',
  },
  pubsView: {
    heading: 'Publications & Patents',
    subtitle: 'Selected research outputs',
    patents: 'Patents',
    pubs: 'Selected Publications',
  },
  footer: {
    tagline: 'Dependable Systems Research Group',
    address: 'Address',
    telephone: 'Telephone',
    email: 'Email',
  },
}

type Translations = typeof T_EN

const T: Record<Lang, Translations> = {
  en: T_EN,
  ro: {
    nav: { home: 'Acasă', team: 'Echipă', projects: 'Proiecte', publications: 'Publicații' },
    hero: {
      subtitle: 'Grupul de Cercetare Sisteme Dependabile',
      description:
        'Suntem dedicați avansării cercetării în sisteme dependabile, securizate și inteligente care reduc decalajul dintre lumea fizică și cea digitală.',
      facultyName: 'Facultatea de Automatică și Calculatoare',
      department: 'Departamentul de Automatică',
    },
    expertise: {
      heading: 'Domenii de Expertiză',
      swipe: 'Glisați pentru a explora domeniile de cercetare',
      items: [
        {
          title: 'Dependabilitate și Securitate',
          description:
            'Asigurarea fiabilității, toleranței la erori și mecanismelor robuste de securitate pentru infrastructura critică.',
        },
        {
          title: 'Sisteme Cyber-Fizice (CPS)',
          description:
            'Integrarea algoritmilor computaționali cu procesele fizice pentru automatizare și control inteligent.',
        },
        {
          title: 'Sisteme Inteligente',
          description:
            'Dezvoltarea de soluții bazate pe IA pentru luarea deciziilor adaptive și autonome în medii complexe.',
        },
      ],
    },
    collaborate: {
      heading: 'Gata să Colaborăm?',
      subtitle:
        'Alăturați-vă nouă pentru a avansa viitorul cercetării și inovației în sisteme dependabile.',
      exploreBtn: 'Explorați Cercetarea',
      partnerBtn: 'Parteneriat cu Noi',
    },
    offer: {
      heading: 'Ofertă pentru Industrie',
      subtitle: 'Servicii adaptate mediului economic',
      items: [
        {
          title: 'Cercetare și Dezvoltare',
          description:
            'Inovație colaborativă în sisteme dependabile, CPS și tehnologii de automatizare inteligentă.',
        },
        {
          title: 'Consultanță',
          description:
            'Îndrumare expertă în arhitectura sistemelor, protocoale de securitate și strategie tehnologică.',
        },
        {
          title: 'Servicii de Inginerie Aplicată',
          description: 'Implementarea practică a soluțiilor de vârf pentru aplicații industriale.',
        },
        {
          title: 'Formare Profesională',
          description:
            'Programe de dezvoltare profesională în automatică, cybersecurity și tehnologii emergente.',
        },
      ],
    },
    featured: {
      heading: 'Proiecte și Rezultate Reprezentative',
      subtitle: 'Inițiative de cercetare reprezentative',
      viewAll: 'Vezi toate',
      viewAllBtn: 'Vezi Toate Proiectele',
    },
    roster: {
      heading: 'Componența Echipei',
      subtitle: 'Cunoaște echipa noastră de cercetare',
      viewFull: 'Echipa completă',
      viewFullBtn: 'Echipa Completă (+2 grupe)',
      directorRole: 'Director',
      directorBio:
        'Conduce cercetarea în sisteme dependabile și sisteme cyber-fizice cu peste 25 de ani de experiență academică și industrială.',
    },
    groupNames: {
      Professors: 'Profesori',
      'Associate Professors': 'Conferențiari',
      Lecturers: 'Lectori',
      Assistants: 'Asistenți',
      'PhD Students': 'Doctoranzi',
    },
    members: (n: number) => `${n} ${n === 1 ? 'membru' : 'membri'}`,
    teamView: {
      heading: 'Echipa de Cercetare',
      subtitle: 'Facultatea de Automatică și Calculatoare — Departamentul de Automatică',
    },
    projectsView: {
      heading: 'Proiecte de Cercetare',
      subtitle: 'Proiecte selectate din ultimul deceniu',
      active: 'Activ',
    },
    pubsView: {
      heading: 'Publicații și Brevete',
      subtitle: 'Rezultate selectate ale cercetării',
      patents: 'Brevete',
      pubs: 'Publicații Selectate',
    },
    footer: {
      tagline: 'Grupul de Cercetare Sisteme Dependabile',
      address: 'Adresă',
      telephone: 'Telefon',
      email: 'Email',
    },
  },
}

// ── Language context ──────────────────────────────────────────────────────────

const LangContext = createContext<{
  lang: Lang
  t: Translations
  setLang: (l: Lang) => void
}>({ lang: 'en', t: T_EN, setLang: () => {} })

function useLang() {
  return useContext(LangContext)
}

function LangToggle() {
  const { lang, setLang } = useLang()
  return (
    <div className="flex items-center rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-xs font-semibold">
      {(['en', 'ro'] as Lang[]).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLang(l)}
          className={[
            'rounded-md px-2.5 py-1 uppercase transition',
            lang === l
              ? 'bg-[rgb(var(--desy-navy))] text-white shadow-sm'
              : 'text-slate-500 hover:text-slate-700',
          ].join(' ')}
        >
          {l}
        </button>
      ))}
    </div>
  )
}

// ── Icon ──────────────────────────────────────────────────────────────────────

function Icon({
  name,
  className,
}: {
  name:
    | 'menu'
    | 'close'
    | 'arrowRight'
    | 'shield'
    | 'chip'
    | 'spark'
    | 'book'
    | 'briefcase'
    | 'wrench'
    | 'cap'
    | 'calendar'
    | 'mail'
    | 'pin'
    | 'phone'
    | 'user'
    | 'externalLink'
    | 'facebook'
  className?: string
}) {
  const common = {
    className,
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    viewBox: '0 0 24 24',
    'aria-hidden': true,
  }

  switch (name) {
    case 'menu':
      return (
        <svg {...common}>
          <path d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      )
    case 'close':
      return (
        <svg {...common}>
          <path d="M18 6L6 18M6 6l12 12" />
        </svg>
      )
    case 'arrowRight':
      return (
        <svg {...common}>
          <path d="M5 12h12" />
          <path d="M13 6l6 6-6 6" />
        </svg>
      )
    case 'shield':
      return (
        <svg {...common}>
          <path d="M12 3l8 4v6c0 5-3.5 9-8 9s-8-4-8-9V7l8-4z" />
          <path d="M9 12l2 2 4-5" />
        </svg>
      )
    case 'chip':
      return (
        <svg {...common}>
          <path d="M9 9h6v6H9z" />
          <path d="M4 10h2M4 14h2M18 10h2M18 14h2M10 4v2M14 4v2M10 18v2M14 18v2" />
        </svg>
      )
    case 'spark':
      return (
        <svg {...common}>
          <path d="M12 2l1.2 4.2L17 8l-3.8 1.8L12 14l-1.2-4.2L7 8l3.8-1.8L12 2z" />
          <path d="M5 14l.8 2.7L8 18l-2.2 1.3L5 22l-.8-2.7L2 18l2.2-1.3L5 14z" />
        </svg>
      )
    case 'book':
      return (
        <svg {...common}>
          <path d="M4 19a2 2 0 0 1 2-2h12" />
          <path d="M6 3h12v18H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" />
        </svg>
      )
    case 'briefcase':
      return (
        <svg {...common}>
          <path d="M8 7V6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1" />
          <path d="M4 7h16v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7z" />
          <path d="M4 12h16" />
        </svg>
      )
    case 'wrench':
      return (
        <svg {...common}>
          <path d="M21 7a6 6 0 0 1-8.7 5.3L7 17.6a2 2 0 0 1-2.8 0l-.8-.8a2 2 0 0 1 0-2.8l5.3-5.3A6 6 0 0 1 17 3l-3 3 4 4 3-3z" />
        </svg>
      )
    case 'cap':
      return (
        <svg {...common}>
          <path d="M22 10L12 5 2 10l10 5 10-5z" />
          <path d="M6 12v5c3 2 9 2 12 0v-5" />
        </svg>
      )
    case 'calendar':
      return (
        <svg {...common}>
          <path d="M8 2v4M16 2v4" />
          <path d="M3 8h18" />
          <path d="M5 5h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z" />
        </svg>
      )
    case 'mail':
      return (
        <svg {...common}>
          <path d="M4 6h16v12H4z" />
          <path d="M4 7l8 6 8-6" />
        </svg>
      )
    case 'pin':
      return (
        <svg {...common}>
          <path d="M12 22s7-4.5 7-12a7 7 0 1 0-14 0c0 7.5 7 12 7 12z" />
          <path d="M12 10.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z" />
        </svg>
      )
    case 'phone':
      return (
        <svg {...common}>
          <path d="M22 16.9v3a2 2 0 0 1-2.2 2c-9.3-.7-16.8-8.2-17.5-17.5A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .8 3a2 2 0 0 1-.5 2.1L8 10c1.6 3.2 4.2 5.8 7.4 7.4l1.2-1.4a2 2 0 0 1 2.1-.5c1 .4 2 .7 3 .8a2 2 0 0 1 1.7 2.1z" />
        </svg>
      )
    case 'user':
      return (
        <svg {...common}>
          <path d="M20 21a8 8 0 0 0-16 0" />
          <path d="M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" />
        </svg>
      )
    case 'externalLink':
      return (
        <svg {...common}>
          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
          <polyline points="15 3 21 3 21 9" />
          <line x1="10" y1="14" x2="21" y2="3" />
        </svg>
      )
    case 'facebook':
      return (
        <svg {...common}>
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      )
  }
}

// ── Data context ──────────────────────────────────────────────────────────────

const DataContext = createContext<AppData | null>(null)
function useData() {
  return useContext(DataContext)!
}

function LoadingView() {
  return (
    <div className="flex min-h-dvh items-center justify-center">
      <div className="text-center">
        <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-[rgba(var(--desy-sky),0.4)] border-t-[rgb(var(--desy-navy))]" />
        <p className="mt-4 text-sm text-slate-500">Loading…</p>
      </div>
    </div>
  )
}

// ── Helpers ───────────────────────────────────────────────────────────────────

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n))
}

function useCenteredSnapIndex(scroller: HTMLDivElement | null, itemCount: number) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (!scroller) return

    let raf = 0

    const measure = () => {
      raf = 0
      const children = Array.from(scroller.querySelectorAll('[data-snap-item="true"]'))
      if (children.length === 0) return

      const scrollerRect = scroller.getBoundingClientRect()
      const centerX = scrollerRect.left + scrollerRect.width / 2

      let best = 0
      let bestDist = Number.POSITIVE_INFINITY

      for (let i = 0; i < children.length; i++) {
        const rect = children[i]!.getBoundingClientRect()
        const childCenter = rect.left + rect.width / 2
        const dist = Math.abs(childCenter - centerX)
        if (dist < bestDist) {
          bestDist = dist
          best = i
        }
      }

      setIndex(clamp(best, 0, itemCount - 1))
    }

    const onScroll = () => {
      if (raf) return
      raf = window.requestAnimationFrame(measure)
    }

    measure()
    scroller.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)

    return () => {
      scroller.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) window.cancelAnimationFrame(raf)
    }
  }, [scroller, itemCount])

  return { index, setIndex }
}

// ── Shared components ─────────────────────────────────────────────────────────

function TeamAccordionGroup({
  group,
  people,
  isOpen,
  onToggle,
}: {
  group: string
  people: string[]
  isOpen: boolean
  onToggle: () => void
}) {
  const { t } = useLang()
  const displayGroup = t.groupNames[group] ?? group

  return (
    <div className="card">
      <button
        type="button"
        className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left"
        onClick={onToggle}
        aria-expanded={isOpen}
      >
        <div className="flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-[rgba(var(--desy-sky),0.9)] text-[rgb(var(--desy-navy))]">
            <Icon name="user" className="h-5 w-5" />
          </span>
          <div>
            <p className="text-sm font-semibold text-slate-900">{displayGroup}</p>
            <p className="text-xs text-slate-500">{t.members(people.length)}</p>
          </div>
        </div>
        <span className="text-slate-500">{isOpen ? '–' : '+'}</span>
      </button>

      {isOpen && (
        <div className="border-t border-slate-100 px-5 pb-4 pt-3">
          <ul className="space-y-2 text-sm text-slate-700">
            {people.map((p) => (
              <li key={p} className="flex items-start gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-300" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

function ProjectCard({
  years,
  title,
  description,
  badge,
}: {
  years: string
  title: string
  description: string
  badge?: string
}) {
  const { t } = useLang()

  return (
    <article className="card p-5">
      <div className="flex items-start gap-4">
        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[rgb(var(--desy-navy))] text-white">
          <Icon name="calendar" className="h-5 w-5" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-base font-semibold text-slate-900">{title}</h3>
            {badge && (
              <span className="pill bg-[rgba(var(--desy-orange),0.14)] text-[rgb(var(--desy-orange))]">
                {t.projectsView.active}
              </span>
            )}
          </div>
          <p className="mt-0.5 text-xs font-medium text-slate-500">{years}</p>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">{description}</p>
        </div>
      </div>
    </article>
  )
}

function SiteFooter() {
  const { t } = useLang()
  return (
    <footer className="bg-[rgb(var(--desy-navy))] text-white">
      <div className="container-page py-10">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="grid h-9 w-9 place-items-center rounded-lg bg-[rgb(var(--desy-orange))] text-white">
              <span className="text-xs font-semibold tracking-wide">DS</span>
            </div>
            <div>
              <p className="text-sm font-semibold">DeSy</p>
              <p className="text-xs text-white/70">{t.footer.tagline}</p>
            </div>
          </div>

          <div className="grid gap-3 text-sm text-white/80">
            <div className="flex items-start gap-3">
              <Icon name="pin" className="mt-0.5 h-4 w-4" />
              <div>
                <p className="font-semibold text-white">{t.footer.address}</p>
                <p className="text-white/75">
                  26–28 G. Barițiu Str., 400027
                  <br />
                  Cluj-Napoca, Romania
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Icon name="phone" className="mt-0.5 h-4 w-4" />
              <div>
                <p className="font-semibold text-white">{t.footer.telephone}</p>
                <p className="text-white/75">+40 264 401427</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Icon name="mail" className="mt-0.5 h-4 w-4" />
              <div>
                <p className="font-semibold text-white">{t.footer.email}</p>
                <p className="text-white/75">Liviu.Miclea@aut.utcluj.ro</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-white/10 pt-6">
          <a
            href="https://ac.utcluj.ro/acasa.html"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs text-white/55 transition hover:text-white/90"
          >
            <Icon name="externalLink" className="h-3.5 w-3.5" />
            ac.utcluj.ro
          </a>
          <a
            href="https://www.facebook.com/ac.utcluj.ro/?locale=ro_RO"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs text-white/55 transition hover:text-white/90"
          >
            <Icon name="facebook" className="h-3.5 w-3.5" />
            Facebook
          </a>
        </div>
      </div>
    </footer>
  )
}

// ── HomeView ──────────────────────────────────────────────────────────────────

const EXPERTISE_ICONS = ['shield', 'chip', 'spark'] as const
const OFFER_ICONS = ['book', 'briefcase', 'wrench', 'cap'] as const

function HomeView({ onNavigate }: { onNavigate: (v: View) => void }) {
  const { t } = useLang()
  const { projects, team } = useData()

  const expertise = t.expertise.items.map((item, i) => ({
    ...item,
    icon: EXPERTISE_ICONS[i],
  }))

  const offers = t.offer.items.map((item, i) => ({
    ...item,
    icon: OFFER_ICONS[i],
  }))

  const expertiseRef = useRef<HTMLDivElement | null>(null)
  const { index: expertiseIndex, setIndex: setExpertiseIndex } = useCenteredSnapIndex(
    expertiseRef.current,
    expertise.length,
  )

  const [expanded, setExpanded] = useState<string | null>(null)

  const scrollExpertiseTo = (nextIndex: number) => {
    const el = expertiseRef.current
    if (!el) return
    const items = Array.from(el.querySelectorAll<HTMLElement>('[data-snap-item="true"]'))
    const item = items[nextIndex]
    if (!item) return
    const left = item.offsetLeft - (el.clientWidth - item.clientWidth) / 2
    el.scrollTo({ left, behavior: 'smooth' })
    setExpertiseIndex(nextIndex)
  }

  const featuredProjects = projects.slice(0, 3)
  const previewGroups = team.slice(0, 3)

  return (
    <main>
      {/* Hero */}
      <section className="section-pad">
        <div className="container-page">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
            <div className="space-y-4">
              <p className="text-sm font-semibold tracking-wide text-slate-700">
                {t.hero.subtitle}
              </p>
              <h1 className="text-3xl font-semibold leading-tight text-slate-900 sm:text-4xl">
                Dependable Systems (DeSy)
              </h1>
              <p className="max-w-prose text-base leading-relaxed text-slate-600">
                {t.hero.description}
              </p>
            </div>

            <div className="relative">
              <div className="absolute -inset-3 -z-10 rounded-3xl bg-gradient-to-br from-[rgba(var(--desy-sky),0.35)] via-white to-[rgba(var(--desy-orange),0.12)] blur-sm" />
              <div className="card overflow-hidden">
                <a
                  href="https://aut.utcluj.ro/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block transition-opacity hover:opacity-90"
                >
                  <div className="flex aspect-[16/10] w-full items-center justify-center bg-[rgb(var(--desy-navy))]">
                    <img
                      src={autLogo}
                      alt="Faculty of Automation and Computer Science"
                      className="h-full w-full object-contain p-6"
                    />
                  </div>
                </a>
                <div className="p-4">
                  <p className="text-sm font-semibold text-slate-900">{t.hero.facultyName}</p>
                  <p className="text-xs text-slate-500">{t.hero.department}</p>
                  <div className="mt-3 flex gap-2">
                    <a
                      href="https://ac.utcluj.ro/acasa.html"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[rgba(var(--desy-sky),0.9)] px-3 py-1.5 text-xs font-medium text-[rgb(var(--desy-navy))] transition hover:bg-[rgba(var(--desy-sky),1)]"
                    >
                      <Icon name="externalLink" className="h-3.5 w-3.5" />
                      Website
                    </a>
                    <a
                      href="https://www.facebook.com/ac.utcluj.ro/?locale=ro_RO"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#1877f2]/10 px-3 py-1.5 text-xs font-medium text-[#1877f2] transition hover:bg-[#1877f2]/20"
                    >
                      <Icon name="facebook" className="h-3.5 w-3.5" />
                      Facebook
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Areas of Expertise */}
      <section className="section-pad bg-[rgba(var(--desy-sky),0.7)]">
        <div className="container-page">
          <div className="mb-5">
            <h2 className="text-xl font-semibold text-slate-900">{t.expertise.heading}</h2>
            <p className="text-sm text-slate-600">{t.expertise.swipe}</p>
          </div>

          <div
            ref={expertiseRef}
            className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 [scroll-snap-type:x_mandatory]"
          >
            {expertise.map((x) => (
              <article
                key={x.title}
                data-snap-item="true"
                className="card w-[82%] shrink-0 snap-center bg-white/95 p-5 sm:w-[360px]"
              >
                <div className="mb-4 grid h-10 w-10 place-items-center rounded-xl bg-[rgb(var(--desy-orange))] text-white">
                  <Icon name={x.icon!} className="h-5 w-5" />
                </div>
                <h3 className="text-base font-semibold text-slate-900">{x.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{x.description}</p>
              </article>
            ))}
          </div>

          <div className="flex items-center justify-center gap-2">
            {expertise.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => scrollExpertiseTo(i)}
                aria-label={`Go to expertise ${i + 1}`}
                className={[
                  'h-2.5 w-2.5 rounded-full transition',
                  i === expertiseIndex ? 'bg-[rgb(var(--desy-orange))]' : 'bg-slate-300',
                ].join(' ')}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Ready to collaborate */}
      <section className="section-pad bg-[rgb(var(--desy-navy))]">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-semibold text-white">{t.collaborate.heading}</h2>
            <p className="mt-2 text-sm text-white/80">{t.collaborate.subtitle}</p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => onNavigate('projects')}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[rgb(var(--desy-orange))] px-5 py-3 text-sm font-semibold text-white shadow-sm hover:brightness-95"
              >
                {t.collaborate.exploreBtn} <Icon name="arrowRight" className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('team')}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/5 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
              >
                <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-white/10">
                  <Icon name="mail" className="h-4 w-4" />
                </span>
                {t.collaborate.partnerBtn}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Industry Offer */}
      <section className="section-pad">
        <div className="container-page">
          <div className="mx-auto max-w-xl text-center">
            <h2 className="text-2xl font-semibold text-slate-900">{t.offer.heading}</h2>
            <p className="mt-2 text-sm text-slate-600">{t.offer.subtitle}</p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {offers.map((o) => (
              <article key={o.title} className="card flex gap-4 p-5 hover:shadow-md">
                <div className="mt-1 grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[rgba(var(--desy-sky),0.9)] text-[rgb(var(--desy-navy))]">
                  <Icon name={o.icon!} className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-slate-900">{o.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">{o.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="section-pad bg-[rgba(var(--desy-sky),0.7)]">
        <div className="container-page">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-2xl font-semibold text-slate-900">{t.featured.heading}</h2>
              <p className="mt-1 text-sm text-slate-600">{t.featured.subtitle}</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[rgb(var(--desy-navy))] hover:underline"
            >
              {t.featured.viewAll} {projects.length}{' '}
              <Icon name="arrowRight" className="h-4 w-4" />
            </button>
          </div>

          <div className="grid gap-4">
            {featuredProjects.map((p) => (
              <ProjectCard key={p.title} {...p} />
            ))}
          </div>

          <div className="mt-6 text-center">
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50"
            >
              {t.featured.viewAllBtn} <Icon name="arrowRight" className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Team Roster */}
      <section className="section-pad">
        <div className="container-page">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-2xl font-semibold text-slate-900">{t.roster.heading}</h2>
              <p className="mt-1 text-sm text-slate-600">{t.roster.subtitle}</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('team')}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[rgb(var(--desy-navy))] hover:underline"
            >
              {t.roster.viewFull} <Icon name="arrowRight" className="h-4 w-4" />
            </button>
          </div>

          <div className="grid gap-4">
            <article className="card overflow-hidden bg-[rgb(var(--desy-navy))] text-white">
              <div className="p-6 sm:p-7">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <span className="pill bg-white/10 text-white/90">{t.roster.directorRole}</span>
                    <h3 className="mt-3 text-lg font-semibold">Prof. Eng. Liviu Miclea, PhD</h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/80">
                      {t.roster.directorBio}
                    </p>
                    <div className="mt-4 flex items-center gap-2 text-sm text-white/85">
                      <Icon name="mail" className="h-4 w-4" />
                      <span className="truncate">Liviu.Miclea@aut.utcluj.ro</span>
                    </div>
                  </div>
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[rgb(var(--desy-orange))] text-white">
                    <Icon name="user" className="h-6 w-6" />
                  </div>
                </div>
              </div>
            </article>

            {previewGroups.map((g) => (
              <TeamAccordionGroup
                key={g.group}
                group={g.group}
                people={g.people}
                isOpen={expanded === g.group}
                onToggle={() => setExpanded((cur) => (cur === g.group ? null : g.group))}
              />
            ))}

            <button
              type="button"
              onClick={() => onNavigate('team')}
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-dashed border-slate-300 py-4 text-sm font-medium text-slate-500 hover:border-slate-400 hover:text-slate-700"
            >
              {t.roster.viewFullBtn} <Icon name="arrowRight" className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  )
}

// ── TeamView ──────────────────────────────────────────────────────────────────

function TeamView({ onNavigate: _onNavigate }: { onNavigate: (v: View) => void }) {
  const { t } = useLang()
  const { team } = useData()
  const [expanded, setExpanded] = useState<string | null>(null)

  return (
    <main>
      <section className="section-pad">
        <div className="container-page">
          <div className="mx-auto mb-8 max-w-xl text-center">
            <h2 className="text-2xl font-semibold text-slate-900">{t.teamView.heading}</h2>
            <p className="mt-2 text-sm text-slate-600">{t.teamView.subtitle}</p>
          </div>

          <div className="grid gap-4">
            <article className="card overflow-hidden bg-[rgb(var(--desy-navy))] text-white">
              <div className="p-6 sm:p-7">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <span className="pill bg-white/10 text-white/90">{t.roster.directorRole}</span>
                    <h3 className="mt-3 text-lg font-semibold">Prof. Eng. Liviu Miclea, PhD</h3>
                    <div className="mt-4 flex items-center gap-2 text-sm text-white/85">
                      <Icon name="mail" className="h-4 w-4" />
                      <span>Liviu.Miclea@aut.utcluj.ro</span>
                    </div>
                  </div>
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[rgb(var(--desy-orange))] text-white">
                    <Icon name="user" className="h-6 w-6" />
                  </div>
                </div>
              </div>
            </article>

            {team.map((g) => (
              <TeamAccordionGroup
                key={g.group}
                group={g.group}
                people={g.people}
                isOpen={expanded === g.group}
                onToggle={() => setExpanded((cur) => (cur === g.group ? null : g.group))}
              />
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  )
}

// ── ProjectsView ──────────────────────────────────────────────────────────────

function ProjectsView({ onNavigate: _onNavigate }: { onNavigate: (v: View) => void }) {
  const { t } = useLang()
  const { projects } = useData()
  return (
    <main>
      <section className="section-pad">
        <div className="container-page">
          <div className="mx-auto mb-8 max-w-xl text-center">
            <h2 className="text-2xl font-semibold text-slate-900">{t.projectsView.heading}</h2>
            <p className="mt-2 text-sm text-slate-600">{t.projectsView.subtitle}</p>
          </div>

          <div className="grid gap-4">
            {projects.map((p) => (
              <ProjectCard key={p.title} {...p} />
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  )
}

// ── PublicationsView ──────────────────────────────────────────────────────────

function PublicationsView({ onNavigate: _onNavigate }: { onNavigate: (v: View) => void }) {
  const { t } = useLang()
  const { publications, patents } = useData()
  return (
    <main>
      <section className="section-pad">
        <div className="container-page space-y-10">
          <div className="mx-auto max-w-xl text-center">
            <h2 className="text-2xl font-semibold text-slate-900">{t.pubsView.heading}</h2>
            <p className="mt-2 text-sm text-slate-600">{t.pubsView.subtitle}</p>
          </div>

          <div>
            <h3 className="mb-4 flex items-center gap-2 text-base font-semibold text-slate-900">
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-[rgb(var(--desy-navy))] text-white">
                <Icon name="shield" className="h-4 w-4" />
              </span>
              {t.pubsView.patents}
            </h3>
            <div className="grid gap-3">
              {patents.map((pt) => (
                <article key={pt.reference} className="card p-5">
                  <p className="text-sm font-semibold text-slate-900">{pt.title}</p>
                  <p className="mt-1 text-xs text-slate-500">{pt.authors}</p>
                  <span className="mt-3 inline-block pill bg-[rgba(var(--desy-sky),0.9)] text-[rgb(var(--desy-navy))]">
                    {pt.reference}
                  </span>
                </article>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-4 flex items-center gap-2 text-base font-semibold text-slate-900">
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-[rgb(var(--desy-navy))] text-white">
                <Icon name="book" className="h-4 w-4" />
              </span>
              {t.pubsView.pubs}
            </h3>
            <div className="grid gap-3">
              {publications.map((pub, i) => (
                <article key={i} className="card p-5">
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-[rgba(var(--desy-sky),0.9)] text-[rgb(var(--desy-navy))] text-xs font-bold">
                      {i + 1}
                    </span>
                    <div>
                      <a
                        href={pub.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-start gap-1.5 text-sm font-semibold text-[rgb(var(--desy-navy))] underline decoration-[rgb(var(--desy-navy))/40] underline-offset-2 hover:decoration-[rgb(var(--desy-navy))]"
                      >
                        <span>{pub.title}</span>
                        <Icon name="externalLink" className="mt-0.5 h-3.5 w-3.5 shrink-0 opacity-50 transition group-hover:opacity-100" />
                      </a>
                      <p className="mt-1 text-xs text-slate-500">{pub.authors}</p>
                      <div className="mt-2 flex items-center gap-2">
                        <span className="pill bg-[rgba(var(--desy-orange),0.12)] text-[rgb(var(--desy-orange))]">
                          {pub.venue}
                        </span>
                        <span className="text-xs text-slate-400">{pub.year}</span>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  )
}

// ── App ───────────────────────────────────────────────────────────────────────

export default function App() {
  const [currentView, setCurrentView] = useState<View>('home')
  const [menuOpen, setMenuOpen] = useState(false)
  const [lang, setLang] = useState<Lang>('en')
  const [appData, setAppData] = useState<AppData | null>(null)
  const t = T[lang]

  useEffect(() => {
    Promise.all([
      fetch('/api/team').then((r) => r.json()),
      fetch('/api/projects').then((r) => r.json()),
      fetch('/api/publications').then((r) => r.json()),
      fetch('/api/patents').then((r) => r.json()),
    ])
      .then(([team, projects, publications, patents]) => {
        setAppData({ team, projects, publications, patents })
      })
      .catch((err) => console.error('Failed to load data:', err))
  }, [])

  const navigate = (view: View) => {
    setCurrentView(view)
    setMenuOpen(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const nav = [
    { label: t.nav.home, view: 'home' as View },
    { label: t.nav.team, view: 'team' as View },
    { label: t.nav.projects, view: 'projects' as View },
    { label: t.nav.publications, view: 'publications' as View },
  ]

  if (!appData) return <LoadingView />

  return (
    <DataContext.Provider value={appData}>
    <LangContext.Provider value={{ lang, t, setLang }}>
      <div className="min-h-dvh bg-white">
        <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur">
          {/* Top bar */}
          <div className="container-page flex h-14 items-center justify-between">
            <button
              type="button"
              onClick={() => navigate('home')}
              className="flex items-center gap-2 rounded-lg px-1 py-1 hover:bg-slate-50"
              aria-label="Go to home"
            >
              <div className="grid h-8 w-8 place-items-center rounded-lg bg-[rgb(var(--desy-orange))] text-white">
                <span className="text-xs font-semibold tracking-wide">DS</span>
              </div>
              <span className="text-sm font-semibold text-slate-900">DeSy</span>
            </button>

            {/* Desktop: nav + lang toggle */}
            <div className="hidden items-center gap-3 sm:flex">
              <nav className="flex items-center gap-1">
                {nav.map(({ label, view }) => (
                  <button
                    key={view}
                    type="button"
                    onClick={() => navigate(view)}
                    className={[
                      'rounded-lg px-3 py-1.5 text-sm font-medium transition',
                      currentView === view
                        ? 'bg-[rgb(var(--desy-navy))] text-white'
                        : 'text-slate-600 hover:bg-slate-100',
                    ].join(' ')}
                  >
                    {label}
                  </button>
                ))}
              </nav>
              <LangToggle />
            </div>

            {/* Mobile: lang toggle + hamburger */}
            <div className="flex items-center gap-2 sm:hidden">
              <LangToggle />
              <button
                type="button"
                onClick={() => setMenuOpen((o) => !o)}
                aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={menuOpen}
                className="inline-flex items-center rounded-lg p-2 text-slate-700 hover:bg-slate-100"
              >
                <Icon name={menuOpen ? 'close' : 'menu'} className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Mobile dropdown */}
          {menuOpen && (
            <div className="border-t border-slate-100 sm:hidden">
              <nav className="container-page flex flex-col gap-1 py-3">
                {nav.map(({ label, view }) => (
                  <button
                    key={view}
                    type="button"
                    onClick={() => navigate(view)}
                    className={[
                      'rounded-xl px-4 py-3 text-left text-sm font-medium transition',
                      currentView === view
                        ? 'bg-[rgba(var(--desy-sky),0.7)] font-semibold text-[rgb(var(--desy-navy))]'
                        : 'text-slate-700 hover:bg-slate-50',
                    ].join(' ')}
                  >
                    {label}
                  </button>
                ))}
              </nav>
            </div>
          )}
        </header>

        {currentView === 'home' && <HomeView onNavigate={navigate} />}
        {currentView === 'team' && <TeamView onNavigate={navigate} />}
        {currentView === 'projects' && <ProjectsView onNavigate={navigate} />}
        {currentView === 'publications' && <PublicationsView onNavigate={navigate} />}
      </div>
    </LangContext.Provider>
    </DataContext.Provider>
  )
}
