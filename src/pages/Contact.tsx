import { useState } from 'react'
import { Mail, Phone, MapPin, Clock, Send, CheckCircle, Sparkles, Globe } from 'lucide-react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { useScrollReveal } from '../hooks/useScrollReveal'

const contactInfo = [
  {
    icon: MapPin,
    label: 'Office Address',
    lines: ['1-82-14/1/1, Sector-3, M.V.P.Colony', 'Visakhapatnam, 530017', 'Andhra Pradesh, India'],
    color: 'text-violet-600', bg: 'bg-violet-50', ring: 'ring-violet-100',
  },
  {
    icon: Phone,
    label: 'Phone',
    lines: ['+91 83411 66085'],
    color: 'text-blue-600', bg: 'bg-blue-50', ring: 'ring-blue-100',
  },
  {
    icon: Mail,
    label: 'Email',
    lines: ['info@prajnaresources.com'],
    color: 'text-emerald-600', bg: 'bg-emerald-50', ring: 'ring-emerald-100',
  },
  {
    icon: Globe,
    label: 'Website',
    lines: ['prajnaresources.com'],
    color: 'text-indigo-600', bg: 'bg-indigo-50', ring: 'ring-indigo-100',
  },
  {
    icon: Clock,
    label: 'Business Hours',
    lines: ['Mon–Fri: 9:00 AM – 6:00 PM', 'Sat: 9:00 AM – 1:00 PM'],
    color: 'text-amber-600', bg: 'bg-amber-50', ring: 'ring-amber-100',
  },
]

const serviceOptions = [
  'Skill Development', 'Internships', 'CRT Training',
  'Job Placements', 'Outsourcing', 'MOUs / Partnerships', 'Other',
]

const inputBase =
  'w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 text-sm placeholder-gray-400 ' +
  'focus:outline-none focus:ring-2 focus:ring-violet-400/50 focus:border-violet-400 transition-all duration-200'

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', phone: '', service: '', message: '' })

  const headerRef = useScrollReveal()
  const infoRef   = useScrollReveal()
  const formRef   = useScrollReveal()

  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); setSubmitted(true) }
  const reset = () => setForm({ name: '', email: '', phone: '', service: '', message: '' })

  return (
    <div className="bg-white text-gray-900 min-h-screen">
      <Navbar />

      {/* ── HEADER ── */}
      <div ref={headerRef.ref}
        className="relative py-28 px-6 sm:px-8 lg:px-12 overflow-hidden bg-gradient-to-b from-emerald-50/50 to-white">
        <div className="orb w-80 h-80 bg-emerald-100/60 -top-20 -right-20 animate-blob" />
        <div className="orb w-56 h-56 bg-teal-100/60 bottom-0 left-10 animate-blob delay-400" />
        <div className={`relative max-w-4xl mx-auto text-center ${headerRef.isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <span className="inline-block text-xs font-semibold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full mb-4 uppercase tracking-widest">
            Reach Out
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">Get in Touch</h1>
          <p className="text-gray-500 text-lg leading-relaxed max-w-xl mx-auto">
            Have questions about our services? Ready to start your journey? We'd love to hear from you.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 pb-24">
        <div className="grid lg:grid-cols-5 gap-8">

          {/* ── CONTACT INFO ── */}
          <div ref={infoRef.ref} className="lg:col-span-2 space-y-3">
            {contactInfo.map(({ icon: Icon, label, lines, color, bg, ring }, i) => (
              <div key={label}
                className={`card rounded-2xl p-5 flex items-start gap-4 group ${infoRef.isVisible ? `animate-fade-in-left delay-${i * 100}` : 'opacity-0'}`}>
                <div className={`w-10 h-10 ${bg} ring-1 ${ring} rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon size={17} className={color} />
                </div>
                <div>
                  <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5">{label}</div>
                  {lines.map((line, j) => {
                    if (label === 'Email') return (
                      <a key={j} href={`mailto:${line}`} className={`block text-sm ${color} hover:underline font-medium`}>{line}</a>
                    )
                    if (label === 'Phone') return (
                      <a key={j} href={`tel:${line.replace(/\s/g, '')}`} className={`block text-sm ${color} hover:underline font-medium`}>{line}</a>
                    )
                    if (label === 'Website') return (
                      <a key={j} href={`https://${line}`} target="_blank" rel="noopener noreferrer"
                        className={`block text-sm ${color} hover:underline font-medium`}>{line}</a>
                    )
                    return <div key={j} className="text-sm text-gray-700">{line}</div>
                  })}
                </div>
              </div>
            ))}

            {/* Map placeholder */}
            <div className={`card rounded-2xl overflow-hidden h-40 flex items-center justify-center bg-gradient-to-br from-gray-50 to-slate-100 ${infoRef.isVisible ? 'animate-fade-in-left delay-500' : 'opacity-0'}`}>
              <div className="text-center text-gray-400">
                <MapPin size={26} className="mx-auto mb-2 text-violet-400 animate-float" />
                <div className="text-sm font-medium text-gray-600">Visakhapatnam, AP</div>
                <div className="text-xs text-gray-400 mt-0.5">M.V.P. Colony – 530017</div>
              </div>
            </div>
          </div>

          {/* ── FORM ── */}
          <div ref={formRef.ref}
            className={`lg:col-span-3 card rounded-2xl p-8 ${formRef.isVisible ? 'animate-fade-in-right' : 'opacity-0'}`}>
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-16 animate-scale-in">
                <div className="relative mb-6">
                  <div className="w-20 h-20 rounded-full bg-emerald-100 flex items-center justify-center animate-pulse-scale">
                    <CheckCircle size={36} className="text-emerald-500" />
                  </div>
                  <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-violet-100 flex items-center justify-center animate-bounce">
                    <Sparkles size={13} className="text-violet-500" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Message Sent!</h3>
                <p className="text-gray-500 text-sm max-w-sm mb-2">
                  Thank you for reaching out. Our team will get back to you within 24 business hours.
                </p>
                <p className="text-gray-400 text-xs mb-8">
                  You can also reach us directly at{' '}
                  <a href="mailto:info@prajnaresources.com" className="text-violet-600 hover:underline">
                    info@prajnaresources.com
                  </a>
                </p>
                <button
                  onClick={() => { setSubmitted(false); reset() }}
                  className="border border-gray-200 text-gray-700 text-sm font-medium px-6 py-2.5 rounded-full hover:bg-gray-50 transition-colors"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <div className="animate-fade-in-up">
                <h2 className="text-xl font-bold text-gray-900 mb-1">Send Us a Message</h2>
                <p className="text-gray-400 text-sm mb-7">
                  Or email us directly at{' '}
                  <a href="mailto:info@prajnaresources.com" className="text-violet-600 hover:underline">
                    info@prajnaresources.com
                  </a>
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="animate-fade-in-up delay-75">
                      <label className="block text-xs font-semibold text-gray-500 mb-2">Full Name *</label>
                      <input type="text" required placeholder="Your full name"
                        className={inputBase} value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })} />
                    </div>
                    <div className="animate-fade-in-up delay-150">
                      <label className="block text-xs font-semibold text-gray-500 mb-2">Email Address *</label>
                      <input type="email" required placeholder="your@email.com"
                        className={inputBase} value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })} />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="animate-fade-in-up delay-200">
                      <label className="block text-xs font-semibold text-gray-500 mb-2">Phone Number</label>
                      <input type="tel" placeholder="+91 XXXXX XXXXX"
                        className={inputBase} value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                    </div>
                    <div className="animate-fade-in-up delay-250">
                      <label className="block text-xs font-semibold text-gray-500 mb-2">Service of Interest</label>
                      <select className={`${inputBase} cursor-pointer`} value={form.service}
                        onChange={(e) => setForm({ ...form, service: e.target.value })}>
                        <option value="">Select a service</option>
                        {serviceOptions.map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>
                  </div>

                  <div className="animate-fade-in-up delay-300">
                    <label className="block text-xs font-semibold text-gray-500 mb-2">Message *</label>
                    <textarea required rows={5}
                      placeholder="Tell us about your requirements or questions..."
                      className={`${inputBase} resize-none`} value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })} />
                  </div>

                  <button type="submit"
                    className="w-full bg-violet-600 text-white font-semibold px-6 py-3.5 rounded-full hover:bg-violet-700 transition-all hover:shadow-lg hover:shadow-violet-200 hover:-translate-y-0.5 flex items-center justify-center gap-2 animate-fade-in-up delay-400">
                    <Send size={16} />
                    Send Message
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
