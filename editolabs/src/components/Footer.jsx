import { Instagram, Linkedin, Youtube, Facebook, Mail, Phone, MapPin } from 'lucide-react'
import { SITE, NAV } from '../config'
import { Logo } from './ui'

const services = [
  'Website Development',
  'QR Digital Menu Cards',
  'Video & Creative Editing',
  'Workflow Automation'
]

export default function Footer() {
  const soc = [
    [Instagram, 'instagram'],
    [Linkedin, 'linkedin'],
    [Youtube, 'youtube'],
    [Facebook, 'facebook']
  ]
  const cleanPhone = SITE.phone.replace(/[^\d+]/g, '')

  return (
    <footer className="bg-navy text-white/80">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo dark />
          <p className="mt-4 text-sm leading-relaxed">
            A digital solutions and creative agency helping businesses build their online presence and simplify operations.
          </p>
          <div className="mt-5 flex gap-3">
            {soc.map(([Icon, key]) => {
              const url = SITE.social[key]
              const isExternal = url && url !== '#'
              return (
                <a
                  key={key}
                  href={url}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noreferrer' : undefined}
                  aria-label={key}
                  className="grid h-9 w-9 place-items-center rounded-full bg-white/10 transition hover:bg-primary hover:text-white"
                >
                  <Icon size={16} />
                </a>
              )
            })}
          </div>
        </div>

        <div>
          <h4 className="mb-4 font-bold text-white">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            {NAV.map(([label, href]) => (
              <li key={href}>
                <a href={href} className="transition-colors hover:text-white">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-bold text-white">Our Services</h4>
          <ul className="space-y-2 text-sm">
            {services.map((s) => (
              <li key={s}>
                <a href="#services" className="transition-colors hover:text-white">
                  {s}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-bold text-white">Contact</h4>
          <ul className="space-y-3 text-sm">
            <li>
              <a href={`mailto:${SITE.email}`} className="flex items-start gap-2.5 transition-colors hover:text-white">
                <Mail size={16} className="mt-0.5 shrink-0" />
                <span>{SITE.email}</span>
              </a>
            </li>
            <li>
              <a href={`tel:${cleanPhone}`} className="flex items-start gap-2.5 transition-colors hover:text-white">
                <Phone size={16} className="mt-0.5 shrink-0" />
                <span>{SITE.phone}</span>
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin size={16} className="mt-0.5 shrink-0 text-white/60" />
              <span>{SITE.address}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-5 text-center text-xs">
        © {new Date().getFullYear()} Editolabs. All rights reserved.
      </div>
    </footer>
  )
}
