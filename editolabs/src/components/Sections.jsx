import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  Check,
  Globe,
  QrCode,
  Clapperboard,
  Workflow,
  Sparkles,
  Wrench,
  Zap,
  HeartHandshake,
  MonitorSmartphone,
  Lightbulb,
  Palette,
  Bot,
  Rocket,
  ExternalLink,
  ImageIcon,
  Send
} from 'lucide-react'
import { SITE, PROJECTS } from '../config'
import { Reveal, Heading, Btn } from './ui'
import { HeroArt, AboutArt } from './Illustrations'

export const Hero = () => (
  <section id="home" className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 lg:grid-cols-2 lg:py-24">
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
      <p className="mb-4 text-sm font-bold tracking-widest text-primary">YOUR DIGITAL GROWTH PARTNER</p>
      <h1 className="text-4xl font-extrabold leading-[1.1] sm:text-5xl lg:text-[56px]">
        Build Your Digital Presence. <span className="text-primary">Grow Your Business.</span>
      </h1>
      <p className="mt-6 max-w-lg text-lg text-muted">
        From stunning websites to smart automation, Editolabs helps businesses transform their ideas into powerful digital experiences.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Btn href="#services">
          Explore Our Services <ArrowRight size={16} />
        </Btn>
        <Btn href="#contact" variant="outline">
          Let's Talk
        </Btn>
      </div>
    </motion.div>
    <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.15 }}>
      <HeroArt />
    </motion.div>
  </section>
)

export const Expertise = () => (
  <section className="border-y border-slate-100 bg-white">
    <div className="mx-auto max-w-6xl px-5 py-8">
      <p className="mb-5 text-center text-xs font-bold tracking-widest text-muted">OUR EXPERTISE</p>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {[
          [MonitorSmartphone, 'Website Development'],
          [Lightbulb, 'Digital Solutions'],
          [Palette, 'Creative Editing'],
          [Workflow, 'Business Automation']
        ].map(([Icon, title]) => (
          <div key={title} className="flex items-center justify-center gap-2.5 text-sm font-semibold text-navy/80">
            <Icon size={20} className="text-primary" />
            {title}
          </div>
        ))}
      </div>
    </div>
  </section>
)

const whys = [
  [Sparkles, 'Modern Solutions', 'We create modern digital experiences that help businesses grow.'],
  [Wrench, 'Custom Development', "Every project is designed according to the client's requirements."],
  [Zap, 'Smart Automation', 'Simplify repetitive business tasks with intelligent workflows.'],
  [HeartHandshake, 'Reliable Support', 'We focus on delivering quality solutions and maintaining long-term relationships.']
]

export const Why = () => (
  <section className="bg-soft py-20">
    <div className="mx-auto max-w-6xl px-5">
      <Heading title="Why Businesses Choose Editolabs" />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {whys.map(([Icon, title, desc], i) => (
          <Reveal key={title} delay={i * 0.08} className="h-full">
            <div className="flex h-full flex-col rounded-2xl bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift">
              <div className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-soft text-primary">
                <Icon size={22} />
              </div>
              <h3 className="mb-2 text-lg font-bold">{title}</h3>
              <p className="text-sm leading-relaxed text-muted">{desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
)

const services = [
  [
    Globe,
    '01',
    'Website Development',
    'Fast, responsive websites built around your brand and goals.',
    ['Business websites', 'Portfolio websites', 'Landing pages', 'Custom web applications']
  ],
  [
    QrCode,
    '02',
    'QR Digital Menu Cards',
    'Contactless menus for restaurants, cafes and hotels.',
    ['Digital restaurant menus', 'Veg and Non-Veg categories', 'Food images and pricing', 'Restaurant admin dashboard', 'Easy menu management']
  ],
  [
    Clapperboard,
    '03',
    'Video & Creative Editing',
    'Scroll-stopping edits that tell your brand story.',
    ['Promotional videos', 'Social media reels', 'Business advertisements', 'Creative content editing']
  ],
  [
    Workflow,
    '04',
    'Workflow Automation',
    'Automate repetitive work with n8n and connected tools.',
    ['n8n workflow development', 'Customer communication automation', 'AI-powered customer support', 'WhatsApp and email integrations']
  ]
]

export const Services = () => (
  <section id="services" className="py-20">
    <div className="mx-auto max-w-6xl px-5">
      <Heading eyebrow="OUR SERVICES" title="Everything Your Business Needs to Grow" />
      <div className="grid gap-6 md:grid-cols-2">
        {services.map(([Icon, num, title, desc, items], i) => (
          <Reveal key={title} delay={(i % 2) * 0.1} className="h-full">
            <article className="group flex h-full flex-col justify-between rounded-2xl border border-slate-100 bg-white p-7 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift">
              <div>
                <div className="mb-5 flex items-center justify-between">
                  <div className="grid h-14 w-14 place-items-center rounded-2xl bg-soft text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                    <Icon size={26} />
                  </div>
                  <span className="text-3xl font-extrabold text-slate-200">{num}</span>
                </div>
                <h3 className="text-xl font-bold">{title}</h3>
                <p className="mt-2 text-sm text-muted">{desc}</p>
                <ul className="mt-4 space-y-2">
                  {items.map((x) => (
                    <li key={x} className="flex items-center gap-2 text-sm">
                      <Check size={16} className="shrink-0 text-primary" />
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
              <a href="#contact" className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-all hover:gap-2.5">
                Learn More <ArrowRight size={15} />
              </a>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
)

export const Work = () => (
  <section id="work" className="bg-soft py-20">
    <div className="mx-auto max-w-6xl px-5">
      <Heading
        eyebrow="OUR WORK"
        title="Turning Ideas Into Digital Experiences"
        sub="A selection of our recent projects and creative digital solutions."
      />
      <div className="grid gap-6 md:grid-cols-3">
        {PROJECTS.map((p, i) => (
          <Reveal key={i} delay={i * 0.08} className="h-full">
            <article className="flex h-full flex-col justify-between overflow-hidden rounded-2xl bg-white shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift">
              <div>
                {p.image ? (
                  <img src={p.image} alt={p.name} loading="lazy" className="h-44 w-full object-cover" />
                ) : (
                  <div className="grid h-44 place-items-center bg-gradient-to-br from-soft to-[#DCE7FF] text-primary/50">
                    <ImageIcon size={40} />
                  </div>
                )}
                <div className="p-6 pb-2">
                  <div className="mb-2 flex items-center gap-2">
                    <span className="rounded-full bg-soft px-3 py-1 text-xs font-semibold text-primary">{p.category}</span>
                    {p.placeholder && <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs text-muted">Concept</span>}
                  </div>
                  <h3 className="text-lg font-bold">{p.name}</h3>
                  <p className="mt-1 text-sm text-muted">{p.desc}</p>
                </div>
              </div>
              <div className="px-6 pb-6 pt-2">
                {p.link ? (
                  <a href={p.link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline">
                    View Project <ExternalLink size={14} />
                  </a>
                ) : (
                  <span className="inline-block text-sm font-semibold text-slate-400">Coming soon</span>
                )}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
)

const steps = [
  [Lightbulb, 'Understand', 'We understand your business and requirements.'],
  [Palette, 'Plan', 'We develop a suitable strategy.'],
  [Bot, 'Create', 'We design and develop your solution.'],
  [Rocket, 'Deliver', 'We launch and provide support.']
]

export const Process = () => (
  <section className="py-20">
    <div className="mx-auto max-w-6xl px-5">
      <Heading title="Simple Process. Powerful Results." />
      <div className="relative grid gap-8 md:grid-cols-4">
        <div className="absolute left-[12%] right-[12%] top-8 hidden border-t-2 border-dashed border-primary/30 md:block" />
        {steps.map(([Icon, title, desc], i) => (
          <Reveal key={title} delay={i * 0.1} className="relative text-center">
            <div className="relative mx-auto mb-5 grid h-16 w-16 place-items-center rounded-full bg-primary text-white shadow-lift">
              <Icon size={24} />
              <span className="absolute -right-1 -top-1 grid h-6 w-6 place-items-center rounded-full border-2 border-primary bg-white text-xs font-bold text-primary">
                {i + 1}
              </span>
            </div>
            <h3 className="text-lg font-bold">{title}</h3>
            <p className="mx-auto mt-1 max-w-[200px] text-sm text-muted">{desc}</p>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
)

export const About = () => (
  <section id="about" className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 lg:grid-cols-2">
    <Reveal>
      <AboutArt />
    </Reveal>
    <Reveal delay={0.1}>
      <p className="mb-3 text-sm font-bold tracking-widest text-primary">ABOUT EDITOLABS</p>
      <h2 className="text-3xl font-extrabold sm:text-4xl">Technology Meets Creativity</h2>
      <p className="mt-5 text-lg text-muted">
        At Editolabs, we believe every business deserves a strong digital presence. We combine creativity, modern technology, and practical solutions to help businesses move forward.
      </p>
      <ul className="mt-6 space-y-3">
        {[
          'Websites & QR menus built for real businesses',
          'Creative editing that gets attention',
          'Automation that saves your team time'
        ].map((item) => (
          <li key={item} className="flex items-center gap-3 font-medium">
            <span className="grid h-6 w-6 place-items-center rounded-full bg-soft text-primary">
              <Check size={14} />
            </span>
            {item}
          </li>
        ))}
      </ul>
    </Reveal>
  </section>
)

const OPTIONS = [
  'Website Development',
  'QR Digital Menu Card',
  'Video & Creative Editing',
  'Workflow Automation',
  'Other'
]

const Err = ({ message }) => (message ? <p className="mt-1 text-xs text-red-500">{message}</p> : null)

export const Contact = () => {
  const empty = { name: '', email: '', phone: '', service: '', message: '' }
  const [formData, setFormData] = useState(empty)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('')
  const [errorMsg, setErrorMsg] = useState('')

  const setField = (key) => (e) => {
    setFormData((prev) => ({ ...prev, [key]: e.target.value }))
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: '' }))
    }
    if (status) {
      setStatus('')
      setErrorMsg('')
    }
  }

  const submit = async (e) => {
    e.preventDefault()
    const errs = {}
    if (formData.name.trim().length < 2) errs.name = 'Please enter your name'
    if (!/^\S+@\S+\.\S+$/.test(formData.email)) errs.email = 'Enter a valid email address'
    if (formData.phone && !/^[+\d][\d\s-]{6,}$/.test(formData.phone)) errs.phone = 'Enter a valid phone number'
    if (!formData.service) errs.service = 'Please select a service'
    if (formData.message.trim().length < 10) errs.message = 'Tell us a bit more about your project (10+ characters)'

    setErrors(errs)
    if (Object.keys(errs).length) return

    setErrorMsg('')
    if (!SITE.formEndpoint) {
      setStatus('error')
      setErrorMsg('Form endpoint is not configured. Please try again later or reach out via WhatsApp.')
      return
    }

    try {
      setStatus('sending')
      const trimmedMessage = formData.message.trim()
      const payload = {
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        service: formData.service,
        message: trimmedMessage,
        description: trimmedMessage
      }
      const r = await fetch(SITE.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })
      if (!r.ok) {
        let serverMessage = ''
        try {
          const text = await r.text()
          if (text) {
            try {
              const json = JSON.parse(text)
              serverMessage = json.message || json.error || ''
            } catch {
              serverMessage = text
            }
          }
        } catch {
          // ignore body read error
        }
        throw new Error(serverMessage ? `HTTP ${r.status}: ${serverMessage}` : `HTTP ${r.status}`)
      }
      setStatus('sent')
      setFormData(empty)
    } catch (err) {
      setStatus('error')
      const detail = err?.message && !err.message.includes('Failed to fetch')
        ? ` (${err.message})`
        : ' — could not reach the server. Please check your connection or contact us via WhatsApp.'
      setErrorMsg(`Unable to send your enquiry${detail}`)
    }
  }

  const baseField =
    'w-full rounded-lg border bg-white px-4 py-3 text-sm outline-none transition-colors'
  const getFieldClass = (key) =>
    `${baseField} ${
      errors[key]
        ? 'border-red-300 focus:border-red-500 focus:ring-2 focus:ring-red-100'
        : 'border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20'
    }`

  const cleanWhatsAppNumber = SITE.whatsappNumber.replace(/[^\d]/g, '')
  const whatsappUrl = `https://wa.me/${cleanWhatsAppNumber}?text=${encodeURIComponent(SITE.whatsappMessage)}`

  return (
    <section id="contact" className="bg-soft py-20">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-5">
        <Reveal className="lg:col-span-2">
          <h2 className="text-3xl font-extrabold sm:text-4xl">Have an Idea? Let's Build It Together.</h2>
          <p className="mt-4 text-muted">Tell us about your project, and let's create something meaningful for your business.</p>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-[#25D366] px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:brightness-95"
          >
            Chat on WhatsApp
          </a>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-3">
          <form onSubmit={submit} noValidate className="space-y-4 rounded-2xl bg-white p-6 shadow-card sm:p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <input
                  name="name"
                  id="contact-name"
                  autoComplete="name"
                  className={getFieldClass('name')}
                  placeholder="Name"
                  value={formData.name}
                  onChange={setField('name')}
                  aria-label="Name"
                  aria-invalid={!!errors.name}
                />
                <Err message={errors.name} />
              </div>
              <div>
                <input
                  name="email"
                  id="contact-email"
                  autoComplete="email"
                  className={getFieldClass('email')}
                  placeholder="Email"
                  type="email"
                  value={formData.email}
                  onChange={setField('email')}
                  aria-label="Email"
                  aria-invalid={!!errors.email}
                />
                <Err message={errors.email} />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <input
                  name="phone"
                  id="contact-phone"
                  autoComplete="tel"
                  className={getFieldClass('phone')}
                  placeholder="Phone Number (optional)"
                  type="tel"
                  value={formData.phone}
                  onChange={setField('phone')}
                  aria-label="Phone"
                  aria-invalid={!!errors.phone}
                />
                <Err message={errors.phone} />
              </div>
              <div>
                <select
                  name="service"
                  id="contact-service"
                  className={`${getFieldClass('service')} ${!formData.service ? 'text-muted' : 'text-navy'}`}
                  value={formData.service}
                  onChange={setField('service')}
                  aria-label="Service required"
                  aria-invalid={!!errors.service}
                >
                  <option value="">Service Required</option>
                  {OPTIONS.map((o) => (
                    <option key={o} value={o} className="text-navy">
                      {o}
                    </option>
                  ))}
                </select>
                <Err message={errors.service} />
              </div>
            </div>

            <div>
              <textarea
                name="message"
                id="contact-message"
                rows="5"
                className={getFieldClass('message')}
                placeholder="Project Description (tell us your goals, requirements or timeline)"
                value={formData.message}
                onChange={setField('message')}
                aria-label="Project description"
                aria-invalid={!!errors.message}
              />
              <Err message={errors.message} />
            </div>

            <button
              type="submit"
              disabled={status === 'sending'}
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white shadow-lift transition hover:-translate-y-0.5 hover:bg-[#2a52c9] disabled:opacity-60"
            >
              <Send size={16} />
              {status === 'sending' ? 'Sending…' : 'Send Inquiry'}
            </button>

            {status === 'sent' && <p className="text-sm font-medium text-green-600">Thank you! Your enquiry has been received. We'll get back to you shortly.</p>}
            {status === 'error' && <p className="text-sm text-red-500">{errorMsg || 'Something went wrong while sending your enquiry. Please try again or reach out via WhatsApp.'}</p>}
          </form>
        </Reveal>
      </div>
    </section>
  )
}
