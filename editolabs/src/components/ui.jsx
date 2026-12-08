import { motion } from 'framer-motion'

export const Reveal = ({ children, delay = 0, className = '' }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-40px' }}
    transition={{ duration: 0.5, delay }}
  >
    {children}
  </motion.div>
)

export const Heading = ({ eyebrow, title, sub }) => (
  <Reveal className="mx-auto max-w-2xl text-center mb-12">
    {eyebrow && <p className="text-sm font-bold tracking-widest text-primary mb-3">{eyebrow}</p>}
    <h2 className="text-3xl sm:text-4xl font-extrabold leading-tight">{title}</h2>
    {sub && <p className="mt-4 text-muted">{sub}</p>}
  </Reveal>
)

export const Btn = ({ variant = 'primary', className = '', ...props }) => {
  const baseClass = `inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 ${
    variant === 'primary'
      ? 'bg-primary text-white shadow-lift hover:bg-[#2a52c9]'
      : 'border border-primary/30 text-primary bg-white hover:bg-soft'
  } ${className}`

  if (props.href) {
    return <a {...props} className={baseClass} />
  }
  return <button type="button" {...props} className={baseClass} />
}

export const Logo = ({ dark = false, onClick }) => (
  <a href="#home" onClick={onClick} className="flex items-center gap-2.5" aria-label="Editolabs home">
    <img src="/logo-mark.png" alt="Editolabs" width="40" height="40" className="h-10 w-10 rounded-xl object-contain" />
    <span className={`text-xl font-extrabold tracking-tight ${dark ? 'text-white' : 'text-navy'}`}>
      Edito<span className="text-primary">Labs</span>
    </span>
  </a>
)
