import { useState } from 'react'
import { ChevronDown, HelpCircle, MessageCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { useScrollReveal } from '../hooks/useScrollReveal'

const faqs = [
  {
    q: 'What services do you provide?',
    a: 'We offer a wide range of training programs, internships, and placement support services designed to help students and professionals enhance their skills and career opportunities.',
  },
  {
    q: 'Who can enroll in your programs?',
    a: 'Our programs are open to students, recent graduates, and working professionals who want to upskill or reskill in their chosen fields.',
  },
  {
    q: 'How do I register for a course or internship?',
    a: 'You can register directly through our website by filling out the application form. Once submitted, our team will contact you with further details.',
  },
  {
    q: 'Do you provide placement assistance?',
    a: 'Yes, we provide placement support including resume building, interview preparation, and direct connections with hiring companies.',
  },
  {
    q: 'Are the courses online or offline?',
    a: 'We provide both online and offline training options depending on the program. You can choose the mode that best suits your needs.',
  },
  {
    q: 'Will I receive a certificate after completing a course?',
    a: 'Yes, upon successful completion of the program, you will receive a recognized certificate.',
  },
  {
    q: 'Do you offer free demo classes?',
    a: 'Yes, we provide demo classes for selected courses so that you can experience our teaching style before enrolling.',
  },
  {
    q: 'What is the duration of your programs?',
    a: 'The duration varies depending on the program — ranging from short-term workshops to multi-week training sessions. Detailed information is available on each program\'s page.',
  },
  {
    q: 'Do you offer internships along with training?',
    a: 'Yes, many of our training programs are integrated with internships to give you hands-on practical experience.',
  },
  {
    q: 'How can I contact you for more information?',
    a: 'You can reach us via email, phone, or by submitting an inquiry form on our website. Our support team will respond within 24 hours.',
  },
]

function FAQItem({ faq, index, isOpen, onToggle }: {
  faq: { q: string; a: string }
  index: number
  isOpen: boolean
  onToggle: () => void
}) {
  return (
    <div className={`card rounded-2xl overflow-hidden transition-all duration-300 ${isOpen ? 'shadow-md border-violet-100' : ''}`}>
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
      >
        <div className="flex items-center gap-4">
          <span className="flex-shrink-0 w-7 h-7 rounded-full bg-violet-50 border border-violet-100 flex items-center justify-center text-xs font-bold text-violet-600">
            {index + 1}
          </span>
          <span className="font-semibold text-gray-900 text-sm sm:text-base">{faq.q}</span>
        </div>
        <ChevronDown
          size={18}
          className={`flex-shrink-0 text-violet-500 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>

      <div className={`grid transition-all duration-300 ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
        <div className="overflow-hidden">
          <p className="px-6 pb-5 text-gray-500 text-sm leading-relaxed pl-[4.25rem]">
            {faq.a}
          </p>
        </div>
      </div>
    </div>
  )
}

export default function FAQs() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  const headerRef = useScrollReveal()
  const listRef   = useScrollReveal()
  const ctaRef    = useScrollReveal()

  const toggle = (i: number) => setOpenIndex(openIndex === i ? null : i)

  return (
    <div className="bg-white text-gray-900 min-h-screen">
      <Navbar />

      {/* ── HERO ── */}
      <div className="relative py-24 px-6 sm:px-8 lg:px-12 overflow-hidden bg-gradient-to-b from-slate-50 to-white">
        <div className="orb w-80 h-80 bg-violet-100/60 -top-20 -right-20 animate-blob" />
        <div className="orb w-56 h-56 bg-indigo-100/60 bottom-0 left-0 animate-blob delay-400" />

        <div ref={headerRef.ref} className={`relative max-w-3xl mx-auto text-center ${headerRef.isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <div className="inline-flex items-center gap-2 bg-violet-50 border border-violet-100 px-3 py-1.5 rounded-full text-xs font-semibold text-violet-600 mb-6">
            <HelpCircle size={13} />
            Got Questions?
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-5">
            Frequently Asked <span className="text-shimmer">Questions</span>
          </h1>
          <p className="text-gray-500 text-lg leading-relaxed max-w-xl mx-auto">
            Everything you need to know about our programs, enrollment, and support.
          </p>
        </div>
      </div>

      {/* ── FAQ LIST ── */}
      <div ref={listRef.ref} className="max-w-3xl mx-auto px-6 sm:px-8 lg:px-12 py-16">
        <div className={`flex flex-col gap-3 ${listRef.isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          {faqs.map((faq, i) => (
            <FAQItem
              key={i}
              faq={faq}
              index={i}
              isOpen={openIndex === i}
              onToggle={() => toggle(i)}
            />
          ))}
        </div>
      </div>

      {/* ── CTA ── */}
      <div ref={ctaRef.ref} className="max-w-3xl mx-auto px-6 sm:px-8 lg:px-12 pb-24">
        <div className={`relative overflow-hidden rounded-3xl bg-gradient-to-br from-violet-600 to-indigo-700 p-10 sm:p-14 text-center shadow-2xl shadow-violet-200 ${ctaRef.isVisible ? 'animate-scale-in' : 'opacity-0'}`}>
          <div className="absolute -top-8 -right-8 w-36 h-36 rounded-full border border-white/10 animate-spin-slow" />
          <div className="absolute -bottom-8 -left-8 w-28 h-28 rounded-full border border-white/10 animate-spin-slow-rev" />
          <div className="relative z-10">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-white/15 border border-white/20 mb-5">
              <MessageCircle size={22} className="text-white" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-3">Still have questions?</h2>
            <p className="text-white/70 text-sm mb-7 max-w-sm mx-auto">
              Can't find what you're looking for? Our team is happy to help.
            </p>
            <Link to="/contact"
              className="inline-block bg-white text-violet-700 font-semibold px-7 py-3 rounded-full hover:bg-white/90 transition-all hover:shadow-lg hover:-translate-y-0.5 text-sm">
              Contact Us
            </Link>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
