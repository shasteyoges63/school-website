import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { InstagramIcon } from '../ui/InstagramIcon'
import { Link } from 'react-router-dom'
import { Logo } from '../ui/Logo'
import { NAV_LINKS, PROGRAMS, SITE } from '../../data/site'

export function Footer() {
  return (
    <footer className="bg-plum-deep text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 md:grid-cols-2 lg:grid-cols-4 md:px-6">
        <div>
          <Logo variant="footer" />
          <p className="mt-4 text-sm leading-relaxed text-white/75">{SITE.bio}</p>
        </div>

        <div>
          <h3 className="font-display text-lg font-bold text-sun">Quick links</h3>
          <ul className="mt-4 space-y-2">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="text-sm text-white/80 transition hover:text-sun"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-lg font-bold text-sun">Our programs</h3>
          <ul className="mt-4 space-y-2">
            {PROGRAMS.map((p) => (
              <li key={p.id}>
                <Link
                  to="/programs"
                  className="text-sm text-white/80 transition hover:text-sun"
                >
                  {p.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-lg font-bold text-sun">Contact</h3>
          <ul className="mt-4 space-y-3 text-sm text-white/80">
            <li className="flex gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sun" />
              <span>{SITE.address}</span>
            </li>
            <li className="flex gap-2">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-sun" />
              <span>{SITE.hoursSummary}</span>
            </li>
            <li>
              <a href={SITE.phoneTel} className="flex items-center gap-2 transition hover:text-sun">
                <Phone className="h-4 w-4 text-sun" />
                {SITE.phone}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${SITE.email}`}
                className="flex items-center gap-2 transition hover:text-sun"
              >
                <Mail className="h-4 w-4 text-sun" />
                {SITE.email}
              </a>
            </li>
            <li>
              <a
                href={SITE.whatsappUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="flex items-center gap-2 transition hover:text-sun"
              >
                <Phone className="h-4 w-4 text-sun" />
                WhatsApp {SITE.whatsapp}
              </a>
            </li>
            <li>
              <a
                href={SITE.instagram}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 font-semibold transition hover:bg-brand-pink"
              >
                <InstagramIcon className="h-4 w-4" />
                {SITE.instagramHandle}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-6 text-center text-xs text-white/50">
        © {new Date().getFullYear()} Your Lill One, Old Pallavaram. All rights reserved.
      </div>
    </footer>
  )
}