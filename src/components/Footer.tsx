import { Link } from 'react-router-dom'
import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook, Instagram, ArrowUpRight, Globe } from 'lucide-react'
import PrajnaLogo from './PrajnaLogo'

const footerLinks = {
  Services: [
    { label: 'Training & Internships', path: '/services/training-internships' },
    { label: 'Placement Support',      path: '/services/placement-support'    },
  ],
  Company: [
    { label: 'About Us',  path: '/about'   },
    { label: 'FAQs',      path: '/faqs'    },
    { label: 'Careers',   path: '/contact' },
    { label: 'Contact',   path: '/contact' },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-white">
      <div className="h-px bg-gradient-to-r from-transparent via-violet-500/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* ── Brand ── */}
          <div className="lg:col-span-1">
            <Link to="/" className="inline-flex items-center mb-5 group">
              <PrajnaLogo
                h="h-12 sm:h-14"
                variant="color"
                className="group-hover:scale-105 transition-transform duration-200"
              />
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Empowering careers and transforming futures through quality education, skill development, and industry partnerships.
            </p>
            <div className="flex items-center gap-2.5">
              {[Linkedin, Twitter, Facebook, Instagram].map((Icon, i) => (
                <a key={i} href="#"
                  className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-violet-600 hover:border-violet-600 transition-all duration-200">
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* ── Links ── */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="font-semibold text-xs text-gray-400 mb-5 uppercase tracking-widest">{title}</h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link to={link.path}
                      className="group flex items-center gap-1 text-gray-400 hover:text-white text-sm transition-colors duration-200">
                      {link.label}
                      <ArrowUpRight size={11} className="opacity-0 group-hover:opacity-100 transition-opacity -mt-0.5" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* ── Contact ── */}
          <div>
            <h3 className="font-semibold text-xs text-gray-400 mb-5 uppercase tracking-widest">Contact</h3>
            <ul className="space-y-3.5">
              <li className="flex items-start gap-3 text-sm text-gray-400">
                <MapPin size={15} className="mt-0.5 flex-shrink-0 text-violet-400" />
                <span>1-82-14/1/1, Sector-3, M.V.P.Colony,<br />Visakhapatnam, 530017</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-400">
                <Phone size={15} className="flex-shrink-0 text-violet-400" />
                <a href="tel:+918341166085" className="hover:text-white transition-colors">+91 83411 66085</a>
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-400">
                <Mail size={15} className="flex-shrink-0 text-violet-400" />
                <a href="mailto:info@prajnaresources.com" className="hover:text-white transition-colors">
                  info@prajnaresources.com
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-400">
                <Globe size={15} className="flex-shrink-0 text-violet-400" />
                <a href="https://prajnaresources.com" target="_blank" rel="noopener noreferrer"
                  className="hover:text-white transition-colors">
                  prajnaresources.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-600">
          <p>© 2025 Prajna Resources Pvt LTD. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-gray-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gray-400 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
