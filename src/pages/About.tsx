import { Link } from 'react-router-dom'
import {
  Target, Eye, Users, Award, TrendingUp, BookOpen, ArrowRight,
  Cpu, Building2, CheckCircle, type LucideIcon,
} from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { useScrollReveal, useCounter } from '../hooks/useScrollReveal'

const whatWeDo = [
  {
    icon: Cpu,       title: 'Personalized Learning',
    desc: 'AI-driven platforms that adapt to each learner\'s pace and style.',
    color: 'text-violet-600', bg: 'bg-violet-50', ring: 'ring-violet-100',
  },
  {
    icon: BookOpen,  title: 'Skill Development',
    desc: 'Industry-aligned courses designed to prepare learners for future jobs.',
    color: 'text-blue-600',   bg: 'bg-blue-50',   ring: 'ring-blue-100',
  },
  {
    icon: Target,    title: 'Placement Readiness',
    desc: 'Dedicated training programs in aptitude, reasoning, communication, and technical skills.',
    color: 'text-emerald-600',bg: 'bg-emerald-50', ring: 'ring-emerald-100',
  },
  {
    icon: Building2, title: 'Corporate & Institutional Solutions',
    desc: 'Partnerships with colleges and organizations to deliver large-scale training, internships, and faculty development programs.',
    color: 'text-amber-600',  bg: 'bg-amber-50',  ring: 'ring-amber-100',
  },
]

const whyUs = [
  { text: 'Experienced educators & industry mentors' },
  { text: 'Innovative, tech-enabled learning platforms' },
  { text: 'Practical, hands-on training with live projects' },
  { text: 'End-to-end career support including assessments & placements' },
]

/* ─── Counter card ─── */
function StatCard({ value, suffix, label, icon: Icon, delay }: {
  value: number; suffix?: string; label: string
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

export default function About() {
  const statsRef   = useScrollReveal()
  const aboutRef   = useScrollReveal()
  const whatRef    = useScrollReveal()
  const mvRef      = useScrollReveal()
  const whyRef     = useScrollReveal()
  const ctaRef     = useScrollReveal()

  return (
    <div className="bg-white text-gray-900 min-h-screen">
      <Navbar />

      {/* ── HERO ── */}
      <div className="relative py-28 px-6 sm:px-8 lg:px-12 overflow-hidden bg-gradient-to-b from-slate-50 to-white">
        <div className="orb w-96 h-96 bg-violet-100/60 -top-24 -right-24 animate-blob" />
        <div className="orb w-64 h-64 bg-indigo-100/60 bottom-0 left-0 animate-blob delay-500" />

        <div className="relative max-w-4xl mx-auto text-center animate-fade-in-up">
          <span className="inline-flex items-center gap-2 bg-violet-50 border border-violet-100 px-3 py-1.5 rounded-full text-xs font-semibold text-violet-600 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-violet-500" />
            Next-Generation EdTech · Visakhapatnam, India
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            About <span className="text-shimmer">Prajna Resources</span>
          </h1>
          <p className="text-gray-500 text-lg leading-relaxed max-w-2xl mx-auto">
            Bridging the gap between traditional learning and industry-ready skills through innovative technology, interactive content, and personalized learning solutions.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 pb-24">

        {/* ── STATS ── */}
        <div ref={statsRef.ref} className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-24 -mt-8">
          {statsRef.isVisible && (
            <>
              <StatCard value={2015}  label="Year Founded"      icon={Award}      delay="delay-0"   />
              <StatCard value={5000} suffix="+" label="Careers Launched" icon={Users}      delay="delay-150" />
              <StatCard value={50}   suffix="+" label="Hiring Partners"  icon={TrendingUp} delay="delay-300" />
              <StatCard value={10}   suffix="+" label="Years Experience" icon={BookOpen}   delay="delay-400" />
            </>
          )}
        </div>

        {/* ── ABOUT US ── */}
        <div ref={aboutRef.ref} className="mb-20">
          <div className={`max-w-3xl mx-auto text-center ${aboutRef.isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
            <span className="inline-block text-xs font-semibold text-violet-600 bg-violet-50 px-3 py-1 rounded-full mb-4 uppercase tracking-widest">Who We Are</span>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">About Us</h2>
            <div className="space-y-4 text-gray-500 text-base leading-relaxed text-left sm:text-center">
              <p>
                At Prajna Resources Pvt Ltd., we believe education is the most powerful tool to transform lives. As a next-generation EdTech company, we are committed to bridging the gap between traditional learning and industry-ready skills through innovative technology, interactive content, and personalized learning solutions.
              </p>
              <p>
                Our journey began with a simple vision: to make quality education accessible, engaging, and impactful for every learner. Today, we empower students, graduates, and professionals with learning experiences that combine academic excellence, real-world applications, and cutting-edge digital platforms.
              </p>
            </div>
          </div>
        </div>

        {/* ── WHAT WE DO ── */}
        <div ref={whatRef.ref} className="mb-24">
          <div className={`text-center mb-12 ${whatRef.isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
            <span className="inline-block text-xs font-semibold text-violet-600 bg-violet-50 px-3 py-1 rounded-full mb-3 uppercase tracking-widest">Our Offerings</span>
            <h2 className="text-3xl font-bold text-gray-900">What We Do</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {whatWeDo.map(({ icon: Icon, title, desc, color, bg, ring }, i) => (
              <div key={title}
                className={`card rounded-2xl p-7 group ${whatRef.isVisible ? `animate-fade-in-up delay-${i * 100}` : 'opacity-0'}`}>
                <div className={`w-12 h-12 ${bg} ring-1 ${ring} rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300`}>
                  <Icon size={22} className={color} />
                </div>
                <h3 className="font-bold text-gray-900 mb-2 text-sm">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── MISSION & VISION ── */}
        <div ref={mvRef.ref} className="grid sm:grid-cols-2 gap-6 mb-24">
          <div className={`card rounded-2xl p-8 group ${mvRef.isVisible ? 'animate-fade-in-left' : 'opacity-0'}`}>
            <div className="w-12 h-12 bg-violet-50 ring-1 ring-violet-100 rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
              <Target size={22} className="text-violet-600" />
            </div>
            <span className="inline-block text-xs font-semibold text-violet-600 bg-violet-50 px-2.5 py-1 rounded-full mb-3 uppercase tracking-widest">Our Mission</span>
            <p className="text-gray-600 text-sm leading-relaxed">
              To democratize education by making affordable, accessible, and industry-relevant learning available to every student and professional, preparing them for the opportunities of tomorrow.
            </p>
          </div>

          <div className={`card rounded-2xl p-8 group ${mvRef.isVisible ? 'animate-fade-in-right' : 'opacity-0'}`}>
            <div className="w-12 h-12 bg-indigo-50 ring-1 ring-indigo-100 rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
              <Eye size={22} className="text-indigo-600" />
            </div>
            <span className="inline-block text-xs font-semibold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-full mb-3 uppercase tracking-widest">Our Vision</span>
            <p className="text-gray-600 text-sm leading-relaxed">
              To be a trusted global learning partner, creating a future where every learner has the skills and confidence to succeed in a fast-changing world.
            </p>
          </div>
        </div>

        {/* ── WHY CHOOSE US ── */}
        <div ref={whyRef.ref} className="mb-24">
          <div className={`text-center mb-12 ${whyRef.isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
            <span className="inline-block text-xs font-semibold text-violet-600 bg-violet-50 px-3 py-1 rounded-full mb-3 uppercase tracking-widest">Our Edge</span>
            <h2 className="text-3xl font-bold text-gray-900">Why Choose Us?</h2>
          </div>
          <div className={`grid sm:grid-cols-2 gap-4 max-w-3xl mx-auto ${whyRef.isVisible ? 'animate-fade-in-up delay-100' : 'opacity-0'}`}>
            {whyUs.map(({ text }, i) => (
              <div key={i} className="card rounded-2xl px-6 py-5 flex items-start gap-4 group hover:border-violet-200 transition-colors">
                <div className="w-8 h-8 rounded-full bg-emerald-50 ring-1 ring-emerald-100 flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform duration-300">
                  <CheckCircle size={16} className="text-emerald-500" />
                </div>
                <p className="text-gray-700 text-sm leading-relaxed font-medium">{text}</p>
              </div>
            ))}
          </div>
          <div className={`text-center mt-8 ${whyRef.isVisible ? 'animate-fade-in-up delay-200' : 'opacity-0'}`}>
            <Link to="/services" className="inline-flex items-center gap-2 text-sm font-semibold text-violet-600 hover:gap-3 transition-all">
              Explore our services <ArrowRight size={15} />
            </Link>
          </div>
        </div>

        {/* ── CTA ── */}
        <div ref={ctaRef.ref}
          className={`relative overflow-hidden rounded-3xl bg-gradient-to-br from-violet-600 to-indigo-700 p-12 text-center shadow-2xl shadow-violet-200 ${ctaRef.isVisible ? 'animate-scale-in' : 'opacity-0'}`}>
          <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full border border-white/10 animate-spin-slow" />
          <div className="absolute -bottom-10 -left-10 w-32 h-32 rounded-full border border-white/10 animate-spin-slow-rev" />
          <div className="relative z-10">
            <h2 className="text-2xl font-bold text-white mb-3">Join the Prajna Community</h2>
            <p className="text-white/70 text-sm mb-7 max-w-md mx-auto">Whether you're a student seeking opportunities or a company looking for talent, we're here to make the connection.</p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link to="/contact" className="bg-white text-violet-700 font-semibold px-7 py-3 rounded-full hover:bg-white/90 transition-all hover:shadow-lg hover:-translate-y-0.5 text-sm">
                Get in Touch
              </Link>
              <Link to="/services" className="border border-white/30 text-white font-medium px-7 py-3 rounded-full hover:bg-white/10 transition-colors text-sm">
                Our Services
              </Link>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
