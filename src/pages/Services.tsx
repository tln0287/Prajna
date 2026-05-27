import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import {
  ArrowRight, ChevronLeft, ChevronRight, X,
  GraduationCap, Briefcase,
  Layers, Users, Monitor, Target,
  Code, Award, TrendingUp, FileText, MessageSquare, Compass,
  Laptop, Clock, Star, Handshake, Shield,
  BookOpen, Building2,
  type LucideIcon,
} from 'lucide-react'
import brImg1 from '../brochers/IMG-20260522-WA0003 (1).jpg'
import brImg2 from '../brochers/IMG-20260522-WA0004.jpg'
import brImg3 from '../brochers/IMG-20260522-WA0005.jpg'
import brImg4 from '../brochers/IMG-20260522-WA0006.jpg'
import brImg5 from '../brochers/IMG-20260522-WA0007.jpg'
import brImg6 from '../brochers/IMG-20260522-WA0008.jpg'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { useScrollReveal, useCounter } from '../hooks/useScrollReveal'

interface SectionItem {
  icon: LucideIcon
  text: string
}

interface ServiceSection {
  emoji?: string
  title: string
  items: SectionItem[]
}

interface WhyItem {
  icon: LucideIcon
  text: string
}

interface StatItem {
  value: string
  label: string
  icon: LucideIcon
  numeric: number
  suffix: string
}

interface ProgramTable {
  year: string
  type: string
  weeks: string
  gradient: string
  badgeBg: string
  badgeText: string
  rows: { branch: string; course: string }[]
}

interface Service {
  id: string
  title: string
  shortDesc: string
  intro: string
  icon: LucideIcon
  floatIcons: [LucideIcon, LucideIcon, LucideIcon]
  color: string
  textColor: string
  bgColor: string
  ring: string
  sections: ServiceSection[]
  whyUs: WhyItem[]
  stats: StatItem[]
  programTables?: ProgramTable[]
  closing?: string
}

const serviceBrochures: Record<string, { src: string; title: string; sub: string }[]> = {
  'training-internships': [
    { src: brImg3, title: 'Agentic AI Frameworks',       sub: 'CSE · 8 Weeks'         },
    { src: brImg6, title: 'RTOS',                        sub: 'ECE · 8 Weeks'         },
    { src: brImg2, title: 'EV Technology',               sub: 'EEE · 8 Weeks'         },
    { src: brImg1, title: 'REVIT',                       sub: 'Civil · 8 Weeks'       },
    { src: brImg5, title: 'Full Stack Python & Agentic', sub: 'All Branches · 16 Wks' },
    { src: brImg4, title: 'Primavera & MS Project',      sub: 'Civil · Long Term'     },
  ],
}

const services: Service[] = [
  {
    id: 'training-internships',
    title: 'Training & Internships',
    shortDesc: 'Hands-on industry exposure bridging academics and real-world applications through expert-led programs.',
    intro: 'At Prajna Resources Pvt Ltd., we believe in preparing students and professionals with hands-on industry exposure that goes beyond classroom learning. Our training programs and internships are designed to bridge the gap between academics and real-world applications.',
    icon: GraduationCap,
    floatIcons: [Code, BookOpen, Award],
    color: 'bg-violet-50',
    textColor: 'text-violet-600',
    bgColor: 'from-violet-500 to-indigo-600',
    ring: 'ring-violet-100',
    sections: [
      {
   
        title: 'Training Programs',
        items: [
          { icon: Layers,   text: 'Domain-Specific Modules: Data Science, AI/ML, Full Stack Development, Cloud Computing, Cybersecurity, etc.' },
          { icon: Users,    text: 'Expert-Led Sessions: Delivered by certified trainers and industry professionals.' },
          { icon: Monitor,  text: 'Flexible Learning: Online, offline, and hybrid training options.' },
          { icon: Target,   text: 'Outcome-Oriented: Focus on industry-required skills, project-based learning, and problem-solving.' },
        ],
      },
      {
      
        title: 'Internship Opportunities',
        items: [
          { icon: Code,       text: 'Real-Time Projects: Work on live industry projects to gain practical experience.' },
          { icon: Handshake,  text: 'Industry Collaboration: Internships offered in collaboration with top companies and startups.' },
          { icon: Award,      text: 'Certification: Get recognized internship certificates endorsed by industry partners.' },
          { icon: TrendingUp, text: 'Career Support: Resume building, interview preparation, and mentorship for placement readiness.' },
        ],
      },
    ],
    whyUs: [
      { icon: Clock,     text: '120+ hours of practical training.' },
      { icon: BookOpen,  text: 'Blended learning approach with weekly assessments.' },
      { icon: Building2, text: 'Opportunities for long-term internships aligned with academic schedules.' },
      { icon: Star,      text: 'Direct exposure to industry practices through COE (Centre of Excellence) setups.' },
    ],
    stats: [
      { value: '120+', label: 'Training Hours',    icon: Clock,  numeric: 120, suffix: '+' },
      { value: '50+',  label: 'Expert Trainers',   icon: Users,  numeric: 50,  suffix: '+' },
      { value: '98%',  label: 'Satisfaction Rate', icon: Star,   numeric: 98,  suffix: '%' },
    ],
    programTables: [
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
    ],
  },
  {
    id: 'placement-support',
    title: 'Placement Support',
    shortDesc: 'End-to-end career guidance that bridges your learning journey with meaningful employment opportunities.',
    intro: 'At Prajna Resources Pvt. Ltd., we believe that skill development is only complete when it leads to meaningful career opportunities. Our Placement Support Program is designed to bridge the gap between learning and employment by guiding students and professionals toward the right career paths.',
    icon: Briefcase,
    floatIcons: [TrendingUp, FileText, Star],
    color: 'bg-emerald-50',
    textColor: 'text-emerald-600',
    bgColor: 'from-emerald-500 to-teal-600',
    ring: 'ring-emerald-100',
    sections: [
      {
        title: 'Our Placement Support Includes',
        items: [
          { icon: Compass,       text: 'Career Guidance & Counseling: Personalized sessions to help candidates identify their strengths and choose the right roles.' },
          { icon: FileText,      text: 'Resume Building & Profile Enhancement: Professional assistance in creating impactful resumes and optimizing LinkedIn profiles.' },
          { icon: MessageSquare, text: 'Mock Interviews: Training through simulated interviews and group discussions to boost confidence.' },
          { icon: Handshake,     text: 'Industry Connections: Access to our network of hiring partners, recruiters, and industry experts.' },
          { icon: Laptop,        text: 'Internships & Live Projects: Hands-on experience opportunities to build industry-ready skills.' },
          { icon: Briefcase,     text: 'Job Opportunities: Regular updates on openings from top companies across various domains.' },
        ],
      },
    ],
    whyUs: [
      { icon: Handshake, text: 'Strong ties with reputed companies and startups.' },
      { icon: Shield,    text: 'End-to-end placement guidance until you secure a job.' },
      { icon: Users,     text: 'Dedicated placement cell to support you throughout the recruitment process.' },
    ],
    stats: [
      { value: '5000+', label: 'Candidates Placed', icon: TrendingUp, numeric: 5000, suffix: '+' },
      { value: '500+',  label: 'Hiring Partners',   icon: Handshake,  numeric: 500,  suffix: '+' },
      { value: '95%',   label: 'Placement Rate',    icon: Target,     numeric: 95,   suffix: '%' },
    ],
    closing: 'At Prajna Resources Pvt. Ltd., our mission is not just to train you but to transform your learning into a successful career.',
  },
]

/* ─── Animated stat card ─── */
function StatCard({ stat, textColor, delay }: {
  stat: StatItem; textColor: string; delay: string
}) {
  const { ref, display } = useCounter(stat.numeric, 2000, stat.suffix)
  const Icon = stat.icon
  return (
    <div ref={ref as React.RefObject<HTMLDivElement>}
      className={`card rounded-2xl p-5 sm:p-7 text-center group animate-scale-in ${delay}`}>
      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-100 to-indigo-100 flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform duration-300">
        <Icon size={18} className={textColor} />
      </div>
      <div className={`text-2xl sm:text-3xl font-bold mb-1 ${textColor}`}>{display}</div>
      <div className="text-xs sm:text-sm text-gray-500">{stat.label}</div>
    </div>
  )
}

/* ─── Detail page ─── */
function ServiceDetail({ selected }: { selected: Service }) {
  const Icon = selected.icon
  const [F1, F2, F3] = selected.floatIcons
  const statsRef    = useScrollReveal()
  const sectionsRef = useScrollReveal()
  const progRef     = useScrollReveal()
  const whyRef      = useScrollReveal()
  const ctaRef      = useScrollReveal()
  const galleryRef  = useScrollReveal()
  const brochures   = serviceBrochures[selected.id] ?? []
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null)

  useEffect(() => {
    if (lightboxIdx === null) return
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape')      setLightboxIdx(null)
      if (e.key === 'ArrowRight')  setLightboxIdx(i => ((i ?? 0) + 1) % brochures.length)
      if (e.key === 'ArrowLeft')   setLightboxIdx(i => ((i ?? 0) - 1 + brochures.length) % brochures.length)
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [lightboxIdx, brochures.length])

  return (
    <div className="bg-white text-gray-900 min-h-screen">
      <Navbar />

      {/* ── Hero ── */}
      <div className={`relative bg-gradient-to-br ${selected.bgColor} pt-16 pb-24 px-6 sm:px-8 lg:px-12 overflow-hidden`}>
        {/* Background orbs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-white/10 animate-blob" />
          <div className="absolute bottom-0 -left-16 w-64 h-64 rounded-full bg-white/10 animate-blob delay-400" />
          <div className="absolute top-1/2 left-1/3 w-48 h-48 rounded-full bg-white/5 animate-blob delay-700" />
        </div>

        <div className="relative max-w-5xl mx-auto">
          {/* Breadcrumb */}
          <div className="flex flex-wrap items-center gap-1.5 text-white/60 text-xs sm:text-sm mb-10 animate-fade-in-left">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight size={12} />
            <Link to="/services" className="hover:text-white transition-colors">Services</Link>
            <ChevronRight size={12} />
            <span className="text-white/90">{selected.title}</span>
          </div>

          {/* Hero row */}
          <div className="flex flex-col lg:flex-row items-start lg:items-center gap-10 lg:gap-16">
            {/* Text */}
            <div className="flex-1 animate-fade-in-up delay-100">
              <div className="inline-flex items-center gap-2 bg-white/15 border border-white/25 px-3 py-1.5 rounded-full text-xs font-semibold text-white/90 mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse-scale" />
                Prajna Resources · EdTech
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 leading-tight">
                {selected.title}
              </h1>
              <p className="text-white/75 text-sm sm:text-base leading-relaxed max-w-xl">
                {selected.intro}
              </p>
              <div className="flex flex-wrap gap-3 mt-8">
                <Link to="/contact"
                  className="bg-white text-gray-900 font-semibold px-6 py-2.5 rounded-full text-sm hover:bg-white/90 transition-all hover:shadow-lg hover:-translate-y-0.5">
                  Get Started
                </Link>
                <Link to="/services"
                  className="border border-white/30 text-white font-medium px-6 py-2.5 rounded-full text-sm hover:bg-white/10 transition-colors">
                  All Services
                </Link>
              </div>
            </div>

            {/* Animated icon display */}
            <div className="hidden lg:flex items-center justify-center flex-shrink-0 animate-fade-in-right delay-300">
              <div className="relative w-52 h-52">
                {/* Pulsing outer ring */}
                <div className="absolute inset-0 rounded-full border border-white/20 animate-ping-slow" />
                {/* Spinning ring */}
                <div className="absolute inset-4 rounded-full border border-dashed border-white/30 animate-spin-slow" />
                {/* Counter-spinning ring */}
                <div className="absolute inset-10 rounded-full border border-white/20 animate-spin-slow-rev" />
                {/* Main icon box */}
                <div className="absolute inset-14 rounded-3xl bg-white/20 border border-white/30 flex items-center justify-center backdrop-blur-sm animate-float">
                  <Icon size={38} className="text-white" />
                </div>
                {/* Floating mini-icons */}
                <div className="absolute -top-2 right-4 w-9 h-9 rounded-2xl bg-white/15 border border-white/25 flex items-center justify-center animate-float delay-200">
                  <F1 size={15} className="text-white/80" />
                </div>
                <div className="absolute bottom-2 -left-4 w-9 h-9 rounded-2xl bg-white/15 border border-white/25 flex items-center justify-center animate-float delay-400">
                  <F2 size={15} className="text-white/80" />
                </div>
                <div className="absolute top-1/3 -right-5 w-9 h-9 rounded-2xl bg-white/15 border border-white/25 flex items-center justify-center animate-float delay-600">
                  <F3 size={15} className="text-white/80" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 sm:px-8 lg:px-12 py-16">

        {/* ── Stats ── */}
        <div ref={statsRef.ref} className="grid grid-cols-3 gap-4 sm:gap-6 -mt-12 mb-16">
          {statsRef.isVisible && selected.stats.map((s, i) => (
            <StatCard
              key={s.label}
              stat={s}
              textColor={selected.textColor}
              delay={['delay-0', 'delay-150', 'delay-300'][i]}
            />
          ))}
        </div>

        {/* ── Content sections ── */}
        <div ref={sectionsRef.ref} className="space-y-8 mb-16">
          {selected.sections.map((section, si) => (
            <div key={si}
              className={`rounded-2xl border border-gray-100 bg-white shadow-sm ${sectionsRef.isVisible ? `animate-fade-in-up delay-${si * 150}` : 'opacity-0'}`}>
              {/* Gradient header */}
              <div className={`bg-gradient-to-r ${selected.bgColor} px-7 py-5 rounded-t-2xl`}>
                <h2 className="font-bold text-white flex items-center gap-2 text-base sm:text-lg">
                  {section.emoji && <span className="text-xl">{section.emoji}</span>}
                  {section.title}
                </h2>
              </div>
              {/* Icon card grid */}
              <div className="p-5 sm:p-6 grid sm:grid-cols-2 gap-3">
                {section.items.map((item, ii) => {
                  const ItemIcon = item.icon
                  const colonIdx = item.text.indexOf(':')
                  const hasColon = colonIdx !== -1
                  const title = hasColon ? item.text.slice(0, colonIdx) : item.text
                  const desc  = hasColon ? item.text.slice(colonIdx + 1).trim() : ''
                  const scaleDelay = ['delay-0','delay-0','delay-150','delay-150','delay-300','delay-300'][ii] ?? 'delay-300'
                  return (
                    <div key={ii}
                      className={`flex items-start gap-3.5 p-4 rounded-xl bg-gray-50 border border-gray-100 group hover:bg-violet-50/40 hover:border-violet-200 transition-all duration-200 ${sectionsRef.isVisible ? `animate-scale-in ${scaleDelay}` : 'opacity-0'}`}>
                      <div className={`w-9 h-9 ${selected.color} ring-1 ${selected.ring} rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform duration-200`}>
                        <ItemIcon size={16} className={selected.textColor} />
                      </div>
                      <div className="min-w-0">
                        <p className="font-semibold text-gray-800 text-sm leading-snug">{title}</p>
                        {desc && <p className="text-gray-500 text-xs mt-1 leading-relaxed">{desc}</p>}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>

        {/* ── Internship Program Tables ── */}
        {selected.programTables && (
          <div ref={progRef.ref} className="mb-16">
            <div className={`text-center mb-8 ${progRef.isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
              <span className="inline-block text-xs font-semibold text-violet-600 bg-violet-50 px-3 py-1 rounded-full mb-3 uppercase tracking-widest">Program Schedule</span>
              <h2 className="text-2xl font-bold text-gray-900">Internship Programs</h2>
            </div>
            <div className="grid sm:grid-cols-2 gap-6">
              {selected.programTables.map((prog, pi) => {
                const cardAnim  = pi === 0 ? 'animate-fade-in-left' : 'animate-fade-in-right'
                const cardDelay = pi === 0 ? 'delay-0' : 'delay-150'
                const rowDelays = ['delay-200', 'delay-300', 'delay-400', 'delay-500']
                return (
                  <div key={prog.year}
                    className={`rounded-2xl border border-gray-100 bg-white shadow-sm overflow-hidden ${progRef.isVisible ? `${cardAnim} ${cardDelay}` : 'opacity-0'}`}>
                    {/* Animated gradient header */}
                    <div className={`bg-gradient-to-r ${prog.gradient} animate-gradient px-6 py-4 flex items-center justify-between`}>
                      <div>
                        <h3 className="text-white font-bold text-base">{prog.year}</h3>
                        <p className="text-white/75 text-xs mt-0.5">{prog.type}</p>
                      </div>
                      <span className={`bg-white/20 border border-white/30 text-white text-xs font-semibold px-3 py-1 rounded-full ${progRef.isVisible ? 'animate-scale-in delay-300' : 'opacity-0'}`}>
                        {prog.weeks}
                      </span>
                    </div>
                    {/* Column headers */}
                    <div className={`grid grid-cols-[72px_1fr] px-5 py-2.5 bg-gray-50 border-b border-gray-100 text-[11px] font-semibold text-gray-400 uppercase tracking-wider ${progRef.isVisible ? 'animate-fade-in-down delay-100' : 'opacity-0'}`}>
                      <span>Branch</span>
                      <span>Course Title</span>
                    </div>
                    {/* Rows — cascade in one by one */}
                    {prog.rows.map((row, i) => (
                      <div key={i}
                        className={`grid grid-cols-[72px_1fr] px-5 py-3 items-center group hover:bg-gray-50 transition-colors cursor-default ${i < prog.rows.length - 1 ? 'border-b border-gray-50' : ''} ${progRef.isVisible ? `animate-scale-in ${rowDelays[i]}` : 'opacity-0'}`}>
                        <span className={`text-xs font-bold ${prog.badgeBg} ${prog.badgeText} px-2 py-0.5 rounded-md w-fit group-hover:scale-110 transition-transform duration-200`}>{row.branch}</span>
                        <span className="text-sm text-gray-700 leading-snug group-hover:text-gray-900 transition-colors duration-200">{row.course}</span>
                      </div>
                    ))}
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* ── Brochure Gallery ── */}
        {brochures.length > 0 && (
          <div ref={galleryRef.ref} className="mb-16">
            <div className={`text-center mb-8 ${galleryRef.isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
              <span className="inline-block text-xs font-semibold text-violet-600 bg-violet-50 px-3 py-1 rounded-full mb-3 uppercase tracking-widest">Official Materials</span>
              <h2 className="text-2xl font-bold text-gray-900">2026 Internship Programs</h2>
              <p className="text-gray-500 text-xs mt-2">Click any brochure to view full size · Use arrow keys or buttons to navigate</p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {brochures.map((b, i) => {
                const delays = ['delay-0','delay-75','delay-150','delay-200','delay-300','delay-400']
                return (
                  <div key={i}
                    onClick={() => setLightboxIdx(i)}
                    className={`group relative rounded-2xl overflow-hidden shadow-sm cursor-pointer transition-all duration-500 hover:shadow-xl hover:-translate-y-2 ${galleryRef.isVisible ? `animate-scale-in ${delays[i]}` : 'opacity-0'}`}>
                    <img src={b.src} alt={b.title} className="w-full h-auto block transition-transform duration-500 group-hover:scale-105" loading="lazy" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3">
                      <p className="text-white font-semibold text-xs leading-tight">{b.title}</p>
                      <p className="text-white/70 text-[10px]">{b.sub}</p>
                      <p className="text-white/50 text-[10px] mt-1">Click to view</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* ── Why Choose Us ── */}
        <div ref={whyRef.ref} className="mb-16">
          <div className={`text-center mb-8 ${whyRef.isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
            <span className={`inline-block text-xs font-semibold ${selected.textColor} ${selected.color} px-3 py-1 rounded-full mb-3 uppercase tracking-widest`}>
              Our Edge
            </span>
            <h2 className="text-2xl font-bold text-gray-900">Why Choose Us?</h2>
          </div>
          <div className={`grid sm:grid-cols-2 ${selected.whyUs.length >= 3 ? 'lg:grid-cols-3' : ''} gap-5`}>
            {selected.whyUs.map((item, i) => {
              const WIcon = item.icon
              const delays = ['delay-0', 'delay-100', 'delay-200', 'delay-300']
              return (
                <div key={i}
                  className={`card rounded-2xl p-6 text-center group ${whyRef.isVisible ? `animate-scale-in ${delays[i]}` : 'opacity-0'}`}>
                  <div className={`w-12 h-12 ${selected.color} ring-1 ${selected.ring} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300`}>
                    <WIcon size={22} className={selected.textColor} />
                  </div>
                  <p className="text-gray-700 text-sm font-medium leading-relaxed">{item.text}</p>
                </div>
              )
            })}
          </div>
        </div>

        {/* ── Closing quote ── */}
        {selected.closing && (
          <div className={`text-center mb-16 ${whyRef.isVisible ? 'animate-fade-in-up delay-400' : 'opacity-0'}`}>
            <div className="inline-block max-w-2xl mx-auto">
              <div className="text-5xl text-violet-200 font-serif leading-none select-none">"</div>
              <p className="text-gray-600 text-base font-medium italic leading-relaxed px-6">
                {selected.closing}
              </p>
              <div className="text-5xl text-violet-200 font-serif leading-none text-right select-none mt-1">"</div>
            </div>
          </div>
        )}

        {/* ── CTA ── */}
        <div ref={ctaRef.ref}
          className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${selected.bgColor} p-10 sm:p-12 text-center shadow-2xl ${ctaRef.isVisible ? 'animate-scale-in' : 'opacity-0'}`}>
          <div className="absolute -top-10 -right-10 w-36 h-36 rounded-full border border-white/10 animate-spin-slow" />
          <div className="absolute -bottom-10 -left-10 w-28 h-28 rounded-full border border-white/10 animate-spin-slow-rev" />
          <div className="relative z-10">
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
              Ready to get started?
            </h3>
            <p className="text-white/70 text-sm mb-7 max-w-md mx-auto">
              Get in touch with our team to learn more about {selected.title} and begin your journey today.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link to="/contact"
                className="bg-white text-gray-900 font-semibold px-7 py-3 rounded-full hover:bg-white/90 transition-all hover:shadow-lg hover:-translate-y-0.5 text-sm">
                Contact Us
              </Link>
              <Link to="/services"
                className="border border-white/30 text-white font-medium px-7 py-3 rounded-full hover:bg-white/10 transition-colors text-sm">
                All Services
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* ── Lightbox ── */}
      {lightboxIdx !== null && (
        <div
          className="fixed inset-0 z-[200] bg-black/95 flex items-center justify-center p-4 animate-fade-in-up"
          onClick={() => setLightboxIdx(null)}
        >
          <div className="relative w-full max-w-sm" onClick={e => e.stopPropagation()}>
            <img
              src={brochures[lightboxIdx].src}
              alt={brochures[lightboxIdx].title}
              className="w-full rounded-2xl shadow-2xl animate-scale-in"
            />
            <div className="text-center mt-3">
              <p className="text-white font-semibold text-sm">{brochures[lightboxIdx].title}</p>
              <p className="text-white/50 text-xs">{brochures[lightboxIdx].sub}</p>
            </div>
            {/* Close */}
            <button
              onClick={() => setLightboxIdx(null)}
              className="absolute -top-3 -right-3 w-8 h-8 bg-white/15 border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors">
              <X size={14} />
            </button>
            {/* Prev */}
            <button
              onClick={() => setLightboxIdx(i => ((i ?? 0) - 1 + brochures.length) % brochures.length)}
              className="absolute left-2 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/15 border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors">
              <ChevronLeft size={18} />
            </button>
            {/* Next */}
            <button
              onClick={() => setLightboxIdx(i => ((i ?? 0) + 1) % brochures.length)}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/15 border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors">
              <ChevronRight size={18} />
            </button>
            {/* Dots */}
            <div className="flex justify-center gap-1.5 mt-3">
              {brochures.map((_, di) => (
                <button key={di} onClick={() => setLightboxIdx(di)}
                  className={`w-1.5 h-1.5 rounded-full transition-all ${di === lightboxIdx ? 'bg-white scale-125' : 'bg-white/30 hover:bg-white/60'}`} />
              ))}
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  )
}

/* ─── Services list page ─── */
export default function Services() {
  const { serviceId } = useParams<{ serviceId?: string }>()
  const selected = serviceId ? services.find((s) => s.id === serviceId) : null
  if (selected) return <ServiceDetail selected={selected} />

  const gridRef   = useScrollReveal()
  const whyRef    = useScrollReveal()
  const headerRef = useScrollReveal()

  return (
    <div className="bg-white text-gray-900 min-h-screen">
      <Navbar />

      {/* Header */}
      <div ref={headerRef.ref} className="relative py-24 px-6 sm:px-8 lg:px-12 overflow-hidden bg-gradient-to-b from-slate-50 to-white">
        <div className="orb w-80 h-80 bg-violet-100 top-0 right-0 -translate-y-1/2 animate-blob" />
        <div className="orb w-56 h-56 bg-indigo-100 bottom-0 left-0 translate-y-1/2 animate-blob delay-400" />
        <div className={`relative max-w-4xl mx-auto text-center ${headerRef.isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <span className="inline-block text-xs font-semibold text-violet-600 bg-violet-50 px-3 py-1 rounded-full mb-4 uppercase tracking-widest">What We Offer</span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">Our Services</h1>
          <p className="text-gray-500 text-lg leading-relaxed max-w-2xl mx-auto">
            Comprehensive training programs, internships, and placement support services designed to transform your learning into a successful career.
          </p>
        </div>
      </div>

      {/* Grid */}
      <div ref={gridRef.ref} className="max-w-5xl mx-auto px-6 sm:px-8 lg:px-12 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {services.map((service, i) => {
            const Icon = service.icon
            const delays = ['delay-0', 'delay-150']
            return (
              <Link key={service.id} to={`/services/${service.id}`}
                className={`group relative card rounded-2xl overflow-hidden flex flex-col ${gridRef.isVisible ? `animate-fade-in-up ${delays[i]}` : 'opacity-0'}`}>
                {/* Gradient accent stripe */}
                <div className={`h-1.5 bg-gradient-to-r ${service.bgColor}`} />
                <div className="p-8 flex flex-col flex-1">
                  <div className={`w-14 h-14 ${service.color} ring-1 ${service.ring} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300`}>
                    <Icon size={26} className={service.textColor} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed flex-1 mb-6">{service.shortDesc}</p>
                  {/* Mini stats */}
                  <div className="flex gap-4 mb-6 pb-6 border-b border-gray-100">
                    {service.stats.map((s) => (
                      <div key={s.label}>
                        <div className={`text-lg font-bold ${service.textColor}`}>{s.value}</div>
                        <div className="text-xs text-gray-400">{s.label}</div>
                      </div>
                    ))}
                  </div>
                  <div className={`flex items-center gap-1.5 text-sm font-semibold ${service.textColor} group-hover:gap-3 transition-all`}>
                    Explore <ArrowRight size={14} />
                  </div>
                </div>
              </Link>
            )
          })}
        </div>

        {/* Why choose us */}
        <div ref={whyRef.ref} className="mt-24">
          <div className={`text-center mb-12 ${whyRef.isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
            <h2 className="text-3xl font-bold text-gray-900 mb-3">Why Choose Prajna Resources?</h2>
            <p className="text-gray-500 text-sm max-w-md mx-auto">What sets us apart from the rest</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Users, title: 'Expert Mentors',    desc: 'Learn from industry veterans with 10+ years of experience.', color: 'text-violet-600', bg: 'bg-violet-50', ring: 'ring-violet-100' },
              { icon: Clock, title: 'Flexible Learning', desc: 'Online, offline, or hybrid — choose your mode.',               color: 'text-blue-600',   bg: 'bg-blue-50',   ring: 'ring-blue-100'   },
              { icon: Star,  title: 'Proven Results',    desc: '95% placement rate and 5000+ careers launched.',               color: 'text-amber-600',  bg: 'bg-amber-50',  ring: 'ring-amber-100'  },
            ].map(({ icon: WIcon, title, desc, color, bg, ring }, i) => (
              <div key={title}
                className={`card rounded-2xl p-7 text-center group ${whyRef.isVisible ? `animate-scale-in delay-${i * 150}` : 'opacity-0'}`}>
                <div className={`w-14 h-14 ${bg} ring-1 ${ring} rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform duration-300`}>
                  <WIcon size={26} className={color} />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
