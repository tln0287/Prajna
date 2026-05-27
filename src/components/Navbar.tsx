import { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ChevronDown, Menu, X } from 'lucide-react'
import PrajnaLogo from './PrajnaLogo'

interface NavLink {
  label: string; path: string
  dropdown?: boolean; items?: { label: string; path: string }[]
}

const navLinks: NavLink[] = [
  { label: 'Home',     path: '/' },
  { label: 'About Us', path: '/about' },
  {
    label: 'Services', path: '/services', dropdown: true,
    items: [
      { label: 'Training & Internships', path: '/services/training-internships' },
      { label: 'Placement Support',      path: '/services/placement-support'    },
    ],
  },
  { label: 'FAQs',    path: '/faqs'    },
  { label: 'Contact', path: '/contact' },
]

interface NavbarProps { transparent?: boolean }

export default function Navbar({ transparent = false }: NavbarProps) {
  const [menuOpen,     setMenuOpen]     = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [mobileServOpen, setMobileServOpen] = useState(false)
  const [scrolled,    setScrolled]     = useState(false)

  const dropdownRef = useRef<HTMLDivElement>(null)
  const location    = useLocation()

  /* scroll detection */
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', h)
    return () => window.removeEventListener('scroll', h)
  }, [])

  /* close everything on route change */
  useEffect(() => {
    setMenuOpen(false)
    setDropdownOpen(false)
    setMobileServOpen(false)
  }, [location])

  /* click-outside closes desktop dropdown */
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

  const isActive = (path: string) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path)

  /* ── style variants (transparent = hero dark overlay, false = light pages) ── */
  const isDark = transparent

  const navBase = transparent
    ? 'absolute top-0 left-0 right-0 z-20'
    : `sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/96 backdrop-blur-xl border-b border-gray-100 shadow-sm' : 'bg-white'
      }`

  const linkInactive = isDark ? 'text-white/75 hover:text-white' : 'text-gray-600 hover:text-gray-900'
  const linkActive   = isDark ? 'bg-white/15 text-white' : 'bg-violet-50 text-violet-700'
  const pillBg       = isDark ? 'liquid-glass'         : 'bg-gray-100/80'
  const ctaPrimary   = isDark ? 'bg-white text-black hover:bg-white/90'
                               : 'bg-violet-600 text-white hover:bg-violet-700'
  const mobileToggle = isDark ? 'liquid-glass text-white'
                               : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
  const mobilePanel  = isDark ? 'liquid-glass'
                               : 'bg-white border border-gray-100 shadow-xl'
  const mobileLinkInactive = isDark
    ? 'text-white/75 hover:text-white hover:bg-white/10'
    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
  const mobileLinkActive = isDark ? 'bg-white/15 text-white' : 'bg-violet-50 text-violet-700'
  const mobileDivider    = isDark ? 'border-white/10'        : 'border-gray-100'
  const dropdownPanel    = isDark
    ? 'bg-black/60 backdrop-blur-xl border border-white/10'
    : 'bg-white border border-gray-100 shadow-2xl'
  const dropdownLinkBase = isDark
    ? 'text-white/75 hover:text-white hover:bg-white/10'
    : 'text-gray-600 hover:text-violet-700 hover:bg-violet-50'

  return (
    <nav className={`${navBase} flex items-center justify-between px-5 sm:px-8 py-2.5`}>

      {/* ── Logo ── */}
      <Link to="/" className="flex items-center flex-shrink-0 group">
        <PrajnaLogo
          h="h-9 sm:h-11"
          variant={isDark ? 'white' : 'color'}
          className="group-hover:scale-105 transition-transform duration-200"
        />
      </Link>

      {/* ── Desktop nav pill – outer wrapper is plain relative so dropdown escapes liquid-glass overflow:hidden ── */}
      <div ref={dropdownRef} className="hidden md:flex relative">
        <div className={`flex ${pillBg} items-center gap-0.5 rounded-xl px-2 py-1.5 transition-all duration-300`}>
          {navLinks.map((link) =>
            link.dropdown ? (
              <button
                key={link.label}
                onClick={() => setDropdownOpen((o) => !o)}
                className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive(link.path) ? linkActive : linkInactive
                }`}
              >
                {link.label}
                <ChevronDown
                  size={13}
                  className={`transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`}
                />
              </button>
            ) : (
              <Link
                key={link.label}
                to={link.path}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive(link.path) ? linkActive : linkInactive
                }`}
              >
                {link.label}
              </Link>
            )
          )}
        </div>

        {/* Dropdown panel lives outside the pill so overflow:hidden never clips it */}
        {dropdownOpen && (
          <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-56 z-50">
            <div className={`${dropdownPanel} rounded-2xl p-1.5 animate-slide-down shadow-2xl`}>
              {navLinks.find(l => l.dropdown)?.items?.map((item) => (
                <Link
                  key={item.label}
                  to={item.path}
                  onClick={() => setDropdownOpen(false)}
                  className={`flex items-center px-3 py-2.5 rounded-xl text-sm transition-colors ${dropdownLinkBase}`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ── Desktop CTAs ── */}
      <div className="hidden md:flex items-center gap-2.5">
        <Link to="/contact"
          className={`text-sm font-medium px-4 py-2 rounded-full transition-all duration-200 shadow-sm hover:shadow-md ${ctaPrimary}`}>
          Get in Touch
        </Link>
      </div>

      {/* ── Mobile toggle ── */}
      <button
        className={`md:hidden p-2 rounded-lg transition-colors ${mobileToggle}`}
        onClick={() => setMenuOpen((o) => !o)}
        aria-label="Toggle menu"
      >
        {menuOpen ? <X size={18} /> : <Menu size={18} />}
      </button>

      {/* ── Mobile menu ── */}
      {menuOpen && (
        <div className={`absolute top-[68px] left-4 right-4 z-30 md:hidden ${mobilePanel} rounded-2xl p-3 flex flex-col gap-0.5 animate-slide-down`}>
          {navLinks.map((link) => (
            <div key={link.label}>
              {link.dropdown ? (
                <>
                  <button
                    className={`flex items-center justify-between w-full px-4 py-3 rounded-xl text-sm font-medium transition-colors ${mobileLinkInactive}`}
                    onClick={() => setMobileServOpen((o) => !o)}
                  >
                    <span>{link.label}</span>
                    <ChevronDown size={13} className={`transition-transform ${mobileServOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {mobileServOpen && (
                    <div className="pl-3 flex flex-col gap-0.5 mb-1">
                      {link.items?.map((item) => (
                        <Link
                          key={item.label}
                          to={item.path}
                          onClick={() => { setMenuOpen(false); setMobileServOpen(false) }}
                          className={`block px-4 py-2.5 rounded-xl text-sm transition-colors ${dropdownLinkBase}`}
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <Link
                  to={link.path}
                  onClick={() => setMenuOpen(false)}
                  className={`block px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                    isActive(link.path) ? mobileLinkActive : mobileLinkInactive
                  }`}
                >
                  {link.label}
                </Link>
              )}
            </div>
          ))}

          <div className={`flex gap-2 mt-1 pt-3 border-t ${mobileDivider}`}>
            <Link to="/contact" onClick={() => setMenuOpen(false)}
              className={`flex-1 text-sm font-medium px-4 py-2.5 rounded-full text-center transition-colors ${ctaPrimary}`}>
              Get in Touch
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}
