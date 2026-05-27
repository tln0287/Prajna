import { Link, useLocation } from 'react-router-dom'
import { useState, useRef, useEffect } from 'react'
import {
  ChevronDown, ChevronLeft, ChevronRight, Download, Menu, X,
  ArrowRight, Users, Briefcase, TrendingUp, Award,
  BookOpen, Star, Zap,
  type LucideIcon,
} from 'lucide-react'
import Footer from '../components/Footer'
import PrajnaLogo from '../components/PrajnaLogo'
import { useScrollReveal, useCounter } from '../hooks/useScrollReveal'
import brImg1 from '../brochers/IMG-20260522-WA0003 (1).jpg'
import brImg2 from '../brochers/IMG-20260522-WA0004.jpg'
import brImg3 from '../brochers/IMG-20260522-WA0005.jpg'
import brImg4 from '../brochers/IMG-20260522-WA0006.jpg'
import brImg5 from '../brochers/IMG-20260522-WA0007.jpg'
import brImg6 from '../brochers/IMG-20260522-WA0008.jpg'

const BG_VIDEO = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260511_230229_7c9bc431-46cf-489a-948d-e8144d8eb5d4.mp4'

const navLinks = [
  { label: 'Home',     path: '/', active: true },
  { label: 'About Us', path: '/about'   },
  { label: 'Services', path: '/services', dropdown: true },
  { label: 'FAQs',     path: '/faqs'    },
  { label: 'Contact',  path: '/contact' },
]

const serviceItems = [
  { label: 'Training & Internships', path: '/services/training-internships' },
  { label: 'Placement Support',      path: '/services/placement-support'    },
]

/* ─── Stat counter card ─── */
function StatCard({ value, label, suffix, icon: Icon, delay }: {
  value: number; label: string; suffix?: string
  icon: LucideIcon; delay: string
}) {
  const { ref, display } = useCounter(value, 2000, suffix ?? '')
  return (
    <div ref={ref as React.RefObject<HTMLDivElement>}
      className={`card rounded-2xl p-6 text-center group animate-fade-in-up ${delay}`}>
      <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-violet-100 to-indigo-100 flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform duration-300">
        <Icon size={20} className="text-violet-600" />
      </div>
      <div className="text-3xl font-bold text-gray-900 mb-1">{display}</div>
      <div className="text-sm text-gray-500">{label}</div>
    </div>
  )
}

const services = [
  { title: 'Training & Internships', desc: 'Industry-aligned training programs and real-world internship opportunities to build job-ready skills.', path: '/services/training-internships', icon: BookOpen,  color: 'text-violet-600', ring: 'ring-violet-100', bg: 'bg-violet-50' },
  { title: 'Placement Support',      desc: 'End-to-end placement assistance connecting students with 500+ leading employers nationwide.',            path: '/services/placement-support',    icon: Briefcase, color: 'text-emerald-600', ring: 'ring-emerald-100', bg: 'bg-emerald-50' },
]

const whyUs = [
  { icon: Users, title: 'Expert Mentors',    desc: 'Industry veterans with 10+ years guiding every program.',  color: 'text-violet-600', bg: 'bg-violet-50' },
  { icon: Zap,   title: 'Flexible Learning', desc: 'Online, offline, or hybrid — fits any schedule.',          color: 'text-blue-600',   bg: 'bg-blue-50'   },
  { icon: Star,  title: 'Proven Results',    desc: '95 % placement rate and 5 000+ careers transformed.',      color: 'text-amber-600',  bg: 'bg-amber-50'  },
]

const internshipPrograms = [
  {
    year: '2nd Year', type: 'Short Term Internship', weeks: '8 Weeks',
    gradient: 'from-violet-500 to-indigo-600',
    badgeBg: 'bg-violet-100', badgeText: 'text-violet-700',
    rows: [
      { branch: 'CSE',   course: 'Agentic AI Framework'               },
      { branch: 'ECE',   course: 'Real Time Operating Systems (RTOS)' },
      { branch: 'EEE',   course: 'EV Technology'                      },
      { branch: 'CIVIL', course: 'Revit'                              },
    ],
  },
  {
    year: '3rd Year', type: 'Long Term Internship', weeks: '16 Weeks',
    gradient: 'from-emerald-500 to-teal-600',
    badgeBg: 'bg-emerald-100', badgeText: 'text-emerald-700',
    rows: [
      { branch: 'CSE',   course: 'Full Stack Python & Agentic Framework' },
      { branch: 'ECE',   course: 'Full Stack Python & Agentic Framework' },
      { branch: 'EEE',   course: 'Full Stack Python & Agentic Framework' },
      { branch: 'CIVIL', course: 'Primavera & MS Project'                },
    ],
  },
]

const brochures = [
  { src: brImg3, title: 'Agentic AI Frameworks',        sub: 'CSE · 8 Weeks'        },
  { src: brImg6, title: 'RTOS',                         sub: 'ECE · 8 Weeks'        },
  { src: brImg2, title: 'EV Technology',                sub: 'EEE · 8 Weeks'        },
  { src: brImg1, title: 'REVIT',                        sub: 'Civil · 8 Weeks'      },
  { src: brImg5, title: 'Full Stack Python & Agentic',  sub: 'All Branches · 16 Wks' },
  { src: brImg4, title: 'Primavera & MS Project',       sub: 'Civil · Long Term'    },
]

export default function Home() {
  const [menuOpen,       setMenuOpen]       = useState(false)
  const [dropdownOpen,   setDropdownOpen]   = useState(false)
  const [mobileServOpen, setMobileServOpen] = useState(false)
  const [scrolled,       setScrolled]       = useState(false)
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const location    = useLocation()

  /* scroll detection – transparent at top, opaque once past hero fold */
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 80)
    h()
    window.addEventListener('scroll', h, { passive: true })
    return () => window.removeEventListener('scroll', h)
  }, [])

  /* close everything on route change */
  useEffect(() => {
    setMenuOpen(false)
    setDropdownOpen(false)
    setMobileServOpen(false)
  }, [location])

  /* close desktop dropdown on outside click */
  useEffect(() => {
    if (!dropdownOpen) return
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [dropdownOpen])

  /* lightbox keyboard navigation */
  useEffect(() => {
    if (lightboxIdx === null) return
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape')      setLightboxIdx(null)
      if (e.key === 'ArrowRight')  setLightboxIdx(i => i !== null ? (i + 1) % brochures.length : null)
      if (e.key === 'ArrowLeft')   setLightboxIdx(i => i !== null ? (i - 1 + brochures.length) % brochures.length : null)
    }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [lightboxIdx])

  /* ── Nav style variants: dark (at top / hero) ↔ light (scrolled) ── */
  const isDark        = !scrolled
  const navBg         = isDark ? '' : 'bg-white/96 backdrop-blur-xl border-b border-gray-100 shadow-sm'
  const pillBg        = isDark ? 'liquid-glass' : 'bg-gray-100/80'
  const linkCls       = isDark ? 'text-white/80 hover:text-white' : 'text-gray-600 hover:text-gray-900'
  const linkActiveCls = isDark ? 'bg-white/15 text-white' : 'bg-violet-50 text-violet-700'
  const ctaSolid      = isDark ? 'bg-white text-black hover:bg-white/90' : 'bg-violet-600 text-white hover:bg-violet-700'
  const mobileBtn     = isDark ? 'liquid-glass text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
  const mobilePanelCls = isDark ? 'liquid-glass' : 'bg-white border border-gray-100 shadow-xl'
  const mobileLink    = isDark ? 'text-white/75 hover:text-white hover:bg-white/10' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
  const mobileLinkAct = isDark ? 'bg-white/15 text-white' : 'bg-violet-50 text-violet-700'
  const mobileDivider = isDark ? 'border-white/10' : 'border-gray-100'
  const dropdownBg    = isDark ? 'bg-black/70 backdrop-blur-xl border border-white/10' : 'bg-white border border-gray-100 shadow-2xl'
  const dropdownLink  = isDark ? 'text-white/80 hover:text-white hover:bg-white/10' : 'text-gray-600 hover:text-violet-700 hover:bg-violet-50'

  const statsRef    = useScrollReveal()
  const servRef     = useScrollReveal()
  const internRef   = useScrollReveal()
  const brochureRef = useScrollReveal()
  const whyRef      = useScrollReveal()
  const ctaRef      = useScrollReveal()

  return (
    <div className="bg-white text-gray-900 min-h-screen">

      {/* ══ STICKY / MORPHING NAV ══ */}
      <nav className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-5 sm:px-8 py-3 transition-all duration-300 animate-fade-in-down ${navBg}`}>

        {/* Logo */}
        <Link to="/" className="flex items-center flex-shrink-0 group">
          <PrajnaLogo h="h-9 sm:h-11" variant="color"
            className="group-hover:scale-105 transition-transform duration-200" />
        </Link>

        {/* Desktop nav pill – outer plain-relative wrapper lets the dropdown escape liquid-glass overflow:hidden */}
        <div ref={dropdownRef} className="hidden md:flex relative">
          <div className={`flex ${pillBg} items-center gap-0.5 rounded-xl px-2 py-1.5 transition-all duration-300`}>
            {navLinks.map((link) =>
              link.dropdown ? (
                <button key={link.label}
                  onClick={() => setDropdownOpen((o) => !o)}
                  className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${linkCls}`}
                >
                  {link.label}
                  <ChevronDown size={13} className={`transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`} />
                </button>
              ) : (
                <Link key={link.label} to={link.path}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${link.active ? linkActiveCls : linkCls}`}>
                  {link.label}
                </Link>
              )
            )}
          </div>

          {/* Dropdown panel – sibling of pill, never clipped by its overflow:hidden */}
          {dropdownOpen && (
            <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-56 z-50">
              <div className={`${dropdownBg} rounded-2xl p-1.5 animate-slide-down shadow-2xl`}>
                {serviceItems.map((item) => (
                  <Link key={item.label} to={item.path}
                    onClick={() => setDropdownOpen(false)}
                    className={`flex items-center px-3 py-2.5 rounded-xl text-sm transition-colors ${dropdownLink}`}>
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Desktop CTAs */}
        <div className="hidden md:flex items-center gap-2.5">
          <Link to="/contact"
            className={`text-sm font-medium px-4 py-2 rounded-full transition-all duration-200 shadow-sm ${ctaSolid}`}>
            Get in Touch
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          className={`md:hidden p-2 rounded-lg transition-colors ${mobileBtn}`}
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>

        {/* Mobile menu – top-full positions below nav regardless of nav height */}
        {menuOpen && (
          <div className={`absolute top-full left-4 right-4 mt-1 z-50 md:hidden ${mobilePanelCls} rounded-2xl p-3 flex flex-col gap-0.5 animate-slide-down`}>
            {navLinks.map((link) => (
              <div key={link.label}>
                {link.dropdown ? (
                  <>
                    <button
                      className={`flex items-center justify-between w-full px-4 py-3 rounded-xl text-sm font-medium transition-colors ${mobileLink}`}
                      onClick={() => setMobileServOpen((o) => !o)}
                    >
                      <span>{link.label}</span>
                      <ChevronDown size={13} className={`transition-transform ${mobileServOpen ? 'rotate-180' : ''}`} />
                    </button>
                    {mobileServOpen && (
                      <div className="pl-3 flex flex-col gap-0.5 mb-1">
                        {serviceItems.map((item) => (
                          <Link key={item.label} to={item.path}
                            onClick={() => { setMenuOpen(false); setMobileServOpen(false) }}
                            className={`block px-4 py-2.5 rounded-xl text-sm transition-colors ${dropdownLink}`}>
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <Link to={link.path} onClick={() => setMenuOpen(false)}
                    className={`block px-4 py-3 rounded-xl text-sm font-medium transition-colors ${link.active ? mobileLinkAct : mobileLink}`}>
                    {link.label}
                  </Link>
                )}
              </div>
            ))}
            <div className={`flex gap-2 mt-1 pt-3 border-t ${mobileDivider}`}>
              <Link to="/contact" onClick={() => setMenuOpen(false)}
                className={`flex-1 text-sm font-medium px-4 py-2.5 rounded-full text-center transition-colors ${ctaSolid}`}>
                Get in Touch
              </Link>
            </div>
          </div>
        )}
      </nav>

      {/* ══ HERO ══ */}
      <div className="relative w-full h-screen overflow-hidden">
        <video className="absolute inset-0 w-full h-full object-cover" autoPlay muted loop playsInline src={BG_VIDEO} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/25 z-10" />

        {/* Floating orbs on video */}
        <div className="absolute top-1/4 left-1/4 w-72 h-72 orb bg-violet-600/20 animate-blob z-[11]" />
        <div className="absolute bottom-1/3 right-1/4 w-56 h-56 orb bg-indigo-500/15 animate-blob delay-400 z-[11]" />

        {/* ── HERO CONTENT ── */}
        <div className="absolute bottom-0 left-0 z-20 px-6 sm:px-12 pb-10 sm:pb-16 max-w-2xl">
          <div className="inline-flex items-center gap-2 liquid-glass px-3 py-1.5 rounded-full text-xs text-white/70 mb-5 animate-fade-in-left delay-200">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping-slow absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            Now accepting applications for 2025–26 batch
          </div>

          <h1 className="text-white text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight tracking-tight mb-4 animate-fade-in-up delay-300">
            Empowering Careers,<br />
            <span className="text-shimmer">Transforming Futures</span>
          </h1>

          <p className="text-white/60 text-sm leading-relaxed mb-7 max-w-md animate-fade-in-up delay-400">
            From skill development and internships to CRT training and job placements — Prajna Resources Pvt LTD bridges the gap between talent and opportunity with industry-aligned programs.
          </p>

          <div className="flex flex-wrap items-center gap-3 animate-fade-in-up delay-500">
            <Link to="/services" className="bg-white text-black text-sm sm:text-base font-semibold px-6 sm:px-7 py-3 rounded-full hover:bg-white/90 transition-all hover:shadow-lg hover:-translate-y-0.5">
              Explore Services
            </Link>
            <Link to="/about" className="liquid-glass text-white text-sm sm:text-base font-medium px-6 sm:px-7 py-3 rounded-full hover:bg-white/5 transition-colors">
              Discover How
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 right-8 z-20 hidden sm:flex flex-col items-center gap-2 text-white/30 animate-fade-in-right delay-700">
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-white/40 to-transparent animate-float" />
        </div>
      </div>

      {/* ══ STATS ══ */}
      <section className="py-20 px-6 sm:px-8 lg:px-12 bg-gradient-to-b from-white to-slate-50">
        <div
          ref={statsRef.ref}
          className="max-w-5xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {statsRef.isVisible && (
            <>
              <StatCard value={5000} suffix="+" label="Students Trained"  icon={Users}      delay="delay-0"   />
              <StatCard value={300}  suffix="+" label="Industry Partners" icon={Briefcase}  delay="delay-150" />
              <StatCard value={95}   suffix="%" label="Placement Rate"    icon={TrendingUp} delay="delay-300" />
              <StatCard value={50}   suffix="+" label="MOUs Signed"       icon={Award}      delay="delay-400" />
            </>
          )}
        </div>
      </section>

      {/* ══ SERVICES ══ */}
      <section className="py-20 px-6 sm:px-8 lg:px-12 bg-slate-50">
        <div ref={servRef.ref} className="max-w-7xl mx-auto">
          <div className={`text-center mb-14 transition-all duration-700 ${servRef.isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
            <span className="inline-block text-xs font-semibold text-violet-600 bg-violet-50 px-3 py-1 rounded-full mb-3 uppercase tracking-widest">What We Offer</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
            <p className="text-gray-500 max-w-xl mx-auto text-sm leading-relaxed">
              Comprehensive career development solutions designed to connect talent with opportunity at every stage of your journey.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {services.map((s, i) => {
              const Icon = s.icon
              const delays = ['delay-0','delay-100','delay-200','delay-300','delay-400','delay-500']
              return (
                <Link key={s.title} to={s.path}
                  className={`group card rounded-2xl p-7 flex flex-col transition-all duration-300 ${servRef.isVisible ? `animate-fade-in-up ${delays[i]}` : 'opacity-0'}`}>
                  <div className={`w-12 h-12 ${s.bg} ring-1 ${s.ring} rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300`}>
                    <Icon size={22} className={s.color} />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2 text-lg">{s.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed flex-1 mb-5">{s.desc}</p>
                  <div className={`flex items-center gap-1.5 text-sm font-semibold ${s.color} group-hover:gap-3 transition-all`}>
                    Learn more <ArrowRight size={14} />
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* ══ INTERNSHIP PROGRAMS ══ */}
      <section className="py-20 px-6 sm:px-8 lg:px-12 bg-white">
        <div ref={internRef.ref} className="max-w-5xl mx-auto">
          <div className={`text-center mb-12 ${internRef.isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
            <span className="inline-block text-xs font-semibold text-violet-600 bg-violet-50 px-3 py-1 rounded-full mb-3 uppercase tracking-widest">Academic Programs</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Internship Programs</h2>
            <p className="text-gray-500 text-sm max-w-xl mx-auto leading-relaxed">
              Structured internship pathways for engineering students — from short-term exposure to full-scale industry immersion.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-6">
            {internshipPrograms.map((prog, pi) => {
              const cardAnim  = pi === 0 ? 'animate-fade-in-left' : 'animate-fade-in-right'
              const cardDelay = pi === 0 ? 'delay-0' : 'delay-150'
              const rowDelays = ['delay-200', 'delay-300', 'delay-400', 'delay-500']
              return (
                <div key={prog.year}
                  className={`rounded-2xl border border-gray-100 bg-white shadow-sm overflow-hidden ${internRef.isVisible ? `${cardAnim} ${cardDelay}` : 'opacity-0'}`}>
                  {/* Animated gradient header */}
                  <div className={`bg-gradient-to-r ${prog.gradient} animate-gradient px-6 py-4 flex items-center justify-between`}>
                    <div>
                      <h3 className="text-white font-bold text-base">{prog.year}</h3>
                      <p className="text-white/75 text-xs mt-0.5">{prog.type}</p>
                    </div>
                    <span className={`bg-white/20 border border-white/30 text-white text-xs font-semibold px-3 py-1 rounded-full ${internRef.isVisible ? 'animate-scale-in delay-300' : 'opacity-0'}`}>
                      {prog.weeks}
                    </span>
                  </div>
                  {/* Column headers */}
                  <div className={`grid grid-cols-[72px_1fr] px-5 py-2.5 bg-gray-50 border-b border-gray-100 text-[11px] font-semibold text-gray-400 uppercase tracking-wider ${internRef.isVisible ? 'animate-fade-in-down delay-100' : 'opacity-0'}`}>
                    <span>Branch</span>
                    <span>Course Title</span>
                  </div>
                  {/* Rows — cascade in one by one */}
                  {prog.rows.map((row, i) => (
                    <div key={i}
                      className={`grid grid-cols-[72px_1fr] px-5 py-3 items-center group hover:bg-gray-50 transition-colors cursor-default ${i < prog.rows.length - 1 ? 'border-b border-gray-50' : ''} ${internRef.isVisible ? `animate-scale-in ${rowDelays[i]}` : 'opacity-0'}`}>
                      <span className={`text-xs font-bold ${prog.badgeBg} ${prog.badgeText} px-2 py-0.5 rounded-md w-fit group-hover:scale-110 transition-transform duration-200`}>{row.branch}</span>
                      <span className="text-sm text-gray-700 leading-snug group-hover:text-gray-900 transition-colors duration-200">{row.course}</span>
                    </div>
                  ))}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ══ BROCHURES ══ */}
      <section className="py-20 bg-slate-50">
        <div ref={brochureRef.ref} className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className={`text-center mb-12 ${brochureRef.isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
            <span className="inline-block text-xs font-semibold text-violet-600 bg-violet-50 px-3 py-1 rounded-full mb-3 uppercase tracking-widest">Official Materials</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">2026 Internship Programs</h2>
            <p className="text-gray-500 text-sm max-w-lg mx-auto leading-relaxed">
              AICTE &amp; APSCHE approved programs — click any brochure to view and download.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 lg:gap-5">
            {brochures.map((b, i) => {
              const stagger = ['delay-0','delay-75','delay-150','delay-200','delay-300','delay-400']
              return (
                <div
                  key={i}
                  onClick={() => setLightboxIdx(i)}
                  className={`group cursor-pointer ${brochureRef.isVisible ? `animate-scale-in ${stagger[i]}` : 'opacity-0'}`}
                >
                  <div className="rounded-2xl overflow-hidden shadow-md ring-1 ring-gray-100 transition-all duration-500 group-hover:shadow-2xl group-hover:-translate-y-2 group-hover:scale-[1.03]">
                    <div className="relative">
                      <img src={b.src} alt={b.title} className="w-full h-auto block" loading="lazy" />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                        <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1.5 text-xs font-semibold text-gray-800 flex items-center gap-1.5">
                          <Download size={11} /> View &amp; Download
                        </div>
                      </div>
                    </div>
                  </div>
                  <p className="text-center text-xs font-semibold text-gray-700 mt-2.5 leading-tight">{b.title}</p>
                  <p className="text-center text-[10px] text-gray-400 mt-0.5">{b.sub}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── Brochure Lightbox ── */}
      {lightboxIdx !== null && (
        <div
          className="fixed inset-0 z-[999] flex items-center justify-center bg-black/85 backdrop-blur-sm animate-fade-in-up"
          onClick={() => setLightboxIdx(null)}
        >
          <div
            className="relative flex flex-col items-center max-w-2xl w-full mx-4"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close */}
            <button
              onClick={() => setLightboxIdx(null)}
              className="absolute -top-12 right-0 text-white/70 hover:text-white transition-colors"
              aria-label="Close"
            >
              <X size={26} />
            </button>

            {/* Image */}
            <div className="w-full rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={brochures[lightboxIdx].src}
                alt={brochures[lightboxIdx].title}
                className="w-full max-h-[72vh] object-contain bg-gray-950"
              />
            </div>

            {/* Caption + download */}
            <div className="flex items-center justify-between w-full mt-4 px-1">
              <div>
                <p className="text-white font-semibold text-sm">{brochures[lightboxIdx].title}</p>
                <p className="text-white/50 text-xs mt-0.5">{brochures[lightboxIdx].sub}</p>
              </div>
              <a
                href={brochures[lightboxIdx].src}
                download={`Prajna-Brochure-${brochures[lightboxIdx].title.replace(/\s+/g, '-')}.jpg`}
                className="flex items-center gap-2 bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold px-4 py-2 rounded-full transition-colors"
                onClick={(e) => e.stopPropagation()}
              >
                <Download size={13} /> Download
              </a>
            </div>

            {/* Prev / Next */}
            <button
              onClick={() => setLightboxIdx((lightboxIdx - 1 + brochures.length) % brochures.length)}
              className="absolute left-0 top-1/3 -translate-x-12 text-white/60 hover:text-white transition-colors"
              aria-label="Previous"
            >
              <ChevronLeft size={32} />
            </button>
            <button
              onClick={() => setLightboxIdx((lightboxIdx + 1) % brochures.length)}
              className="absolute right-0 top-1/3 translate-x-12 text-white/60 hover:text-white transition-colors"
              aria-label="Next"
            >
              <ChevronRight size={32} />
            </button>

            {/* Dot indicators */}
            <div className="flex items-center gap-1.5 mt-5">
              {brochures.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setLightboxIdx(i)}
                  className={`rounded-full transition-all duration-300 ${
                    i === lightboxIdx
                      ? 'w-5 h-1.5 bg-white'
                      : 'w-1.5 h-1.5 bg-white/30 hover:bg-white/60'
                  }`}
                  aria-label={`Go to brochure ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ══ WHY US ══ */}
      <section className="py-20 px-6 sm:px-8 lg:px-12 bg-slate-50">
        <div ref={whyRef.ref} className="max-w-5xl mx-auto">
          <div className={`text-center mb-14 ${whyRef.isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Why Choose Prajna Resources?</h2>
            <p className="text-gray-500 text-sm max-w-lg mx-auto">What sets us apart from the rest.</p>
          </div>
          <div className="grid sm:grid-cols-3 gap-6">
            {whyUs.map(({ icon: Icon, title, desc, color, bg }, i) => (
              <div key={title}
                className={`card rounded-2xl p-8 text-center group ${whyRef.isVisible ? `animate-scale-in delay-${i * 150}` : 'opacity-0'}`}>
                <div className={`w-14 h-14 ${bg} rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon size={26} className={color} />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2 text-base">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ CTA BANNER ══ */}
      <section ref={ctaRef.ref} className="py-20 px-6 sm:px-8 lg:px-12 bg-slate-50">
        <div className={`max-w-5xl mx-auto ${ctaRef.isVisible ? 'animate-scale-in' : 'opacity-0'}`}>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-violet-600 to-indigo-700 p-10 sm:p-16 text-center shadow-2xl shadow-violet-200">
            {/* Decorative rings */}
            <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full border border-white/10 animate-spin-slow" />
            <div className="absolute -bottom-8 -left-8 w-36 h-36 rounded-full border border-white/10 animate-spin-slow-rev" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-white/5 animate-pulse-scale" />

            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 bg-white/15 border border-white/20 px-3 py-1.5 rounded-full text-xs text-white/80 mb-5">
                <span className="animate-ping-slow w-1.5 h-1.5 rounded-full bg-emerald-300" />
                Admissions open · Batch 2025–26
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Ready to Shape Your Future?</h2>
              <p className="text-white/70 max-w-lg mx-auto text-sm leading-relaxed mb-8">
                Join thousands of students and professionals who have transformed their careers through Prajna Resources' industry-leading programs.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <Link to="/contact" className="bg-white text-violet-700 font-semibold px-7 py-3 rounded-full hover:bg-white/90 transition-all hover:shadow-lg hover:-translate-y-0.5">
                  Get Started Today
                </Link>
                <Link to="/about" className="border border-white/30 text-white font-medium px-7 py-3 rounded-full hover:bg-white/10 transition-colors">
                  Learn About Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
