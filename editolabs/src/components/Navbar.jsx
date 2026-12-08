import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import { NAV } from '../config'
import { Logo, Btn } from './ui'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    if (open) window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [open])

  return (
    <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/95 backdrop-blur">
      <nav className="mx-auto flex h-[72px] max-w-6xl items-center justify-between px-5">
        <Logo onClick={() => setOpen(false)} />
        <ul className="hidden lg:flex items-center gap-8 text-sm font-medium">
          {NAV.map(([label, href]) => (
            <li key={href}>
              <a href={href} className="text-navy/80 transition-colors hover:text-primary">
                {label}
              </a>
            </li>
          ))}
          <li>
            <Btn href="#contact" className="!py-2.5">Get Started</Btn>
          </li>
        </ul>
        <button
          className="lg:hidden p-2 text-navy"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      {open && (
        <div className="lg:hidden border-t border-slate-100 bg-white px-5 pb-5">
          {NAV.map(([label, href]) => (
            <a
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className="block py-3 font-medium text-navy/90 transition-colors hover:text-primary"
            >
              {label}
            </a>
          ))}
          <Btn href="#contact" onClick={() => setOpen(false)} className="mt-2 w-full">
            Get Started
          </Btn>
        </div>
      )}
    </header>
  )
}
