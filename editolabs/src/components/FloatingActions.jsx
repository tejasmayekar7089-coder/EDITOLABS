import { useState, useRef, useEffect, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, X, Send } from 'lucide-react'
import { SITE } from '../config'

// Recognizable WhatsApp SVG icon
const WhatsAppIcon = ({ size = 26, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.456 5.711 1.457h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
)

const GREETING =
  "Hi! I'm the Editolabs assistant. I can tell you about our services, answer questions, and help connect you with our team. How can I help?"
const QUICK = ['What services do you offer?', 'Tell me about QR menus', 'I need a website']

const getLocalAnswer = (text) => {
  const m = text.toLowerCase()
  if (m.includes('service') || m.includes('offer') || m.includes('what do you do')) {
    return 'We provide four core digital solutions:\n\n• Website Development — responsive business sites, landing pages & web apps\n• QR Digital Menu Cards — contactless menus with categories & food photos\n• Video & Creative Editing — reels, ads & brand storytelling\n• Workflow Automation — n8n automations & AI integrations'
  }
  if (m.includes('qr') || m.includes('menu') || m.includes('restaurant') || m.includes('cafe') || m.includes('food')) {
    return 'Our QR Digital Menus help restaurants, cafes, and bars offer fast, contactless ordering. Key features include:\n\n• Veg / Non-Veg categories\n• Rich food photos & pricing\n• Easy instant menu updates\n• Custom branding matching your restaurant'
  }
  if (m.includes('web') || m.includes('site') || m.includes('landing')) {
    return 'We build high-performance, mobile-responsive websites tailored to your business goals. Whether you need a fresh landing page, full corporate website, or custom web platform, our team handles design to launch.'
  }
  if (m.includes('video') || m.includes('edit') || m.includes('reel')) {
    return 'We create engaging social media reels, promotional brand videos, and advertisements optimized for Instagram, YouTube, and digital ad campaigns.'
  }
  if (m.includes('automat') || m.includes('n8n') || m.includes('flow') || m.includes('bot')) {
    return 'We automate repetitive business workflows with n8n, AI assistants, and CRM/WhatsApp/Email integrations to save your team hours every week.'
  }
  if (m.includes('contact') || m.includes('reach') || m.includes('talk') || m.includes('hire') || m.includes('price') || m.includes('quote') || m.includes('cost')) {
    return 'You can submit your project inquiry via the Contact form below, or tap the green WhatsApp button to chat directly with our team!'
  }
  return null
}

export function Chatbot() {
  const [open, setOpen] = useState(false)
  const [msgs, setMsgs] = useState([{ from: 'bot', text: GREETING }])
  const [text, setText] = useState('')
  const [busy, setBusy] = useState(false)
  const end = useRef(null)

  const sessionId = useMemo(() => Math.random().toString(36).slice(2), [])

  useEffect(() => {
    end.current?.scrollIntoView({ behavior: 'smooth' })
  }, [msgs, busy])

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    if (open) window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [open])

  const send = async (t) => {
    const message = (t ?? text).trim()
    if (!message || busy) return
    setMsgs((m) => [...m, { from: 'user', text: message }])
    setText('')

    if (!SITE.chatWebhookUrl) {
      const local = getLocalAnswer(message)
      if (local) {
        setMsgs((m) => [...m, { from: 'bot', text: local }])
      } else {
        setMsgs((m) => [
          ...m,
          {
            from: 'bot',
            text: 'Thanks for reaching out! Please submit your inquiry through our Contact form below or message us directly on WhatsApp, and our team will get back to you shortly.'
          }
        ])
      }
      return
    }

    setBusy(true)
    try {
      const r = await fetch(SITE.chatWebhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId, message })
      })
      if (!r.ok) throw new Error(`HTTP error ${r.status}`)
      const contentType = r.headers.get('content-type') || ''
      let botReply = ''
      if (contentType.includes('application/json')) {
        const d = await r.json()
        const payload = Array.isArray(d) ? d[0] : d
        botReply = payload?.reply || payload?.output || payload?.text || payload?.message || ''
      } else {
        botReply = await r.text()
      }
      setMsgs((m) => [...m, { from: 'bot', text: botReply || 'Thanks! Our team will follow up.' }])
    } catch {
      const fallback = getLocalAnswer(message)
      setMsgs((m) => [
        ...m,
        {
          from: 'bot',
          text: fallback || "Sorry, I couldn't reach the server right now. Please message us on WhatsApp or use the contact form."
        }
      ])
    } finally {
      setBusy(false)
    }
  }

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-24 right-4 z-50 flex h-[480px] max-h-[70vh] w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-2xl sm:right-6"
          >
            <div className="flex items-center justify-between bg-primary px-4 py-3 text-white">
              <div className="flex items-center gap-2.5">
                <img src="/logo-mark.png" alt="" className="h-8 w-8 rounded-lg object-contain" />
                <div>
                  <p className="text-sm font-bold">Editolabs Assistant</p>
                  <p className="text-xs opacity-80">Customer support</p>
                </div>
              </div>
              <button onClick={() => setOpen(false)} aria-label="Close chat" className="rounded p-1 hover:bg-white/20">
                <X size={18} />
              </button>
            </div>
            <div className="flex-1 space-y-3 overflow-y-auto bg-soft/60 p-4">
              {msgs.map((m, i) => (
                <div key={i} className={`flex ${m.from === 'user' ? 'justify-end' : ''}`}>
                  <p
                    className={`max-w-[85%] whitespace-pre-line rounded-2xl px-3.5 py-2 text-sm ${
                      m.from === 'user' ? 'bg-primary text-white' : 'bg-white text-navy shadow-sm'
                    }`}
                  >
                    {m.text}
                  </p>
                </div>
              ))}
              {busy && <p className="text-xs text-muted">Typing…</p>}
              {msgs.length === 1 && (
                <div className="flex flex-wrap gap-2">
                  {QUICK.map((q) => (
                    <button
                      key={q}
                      onClick={() => send(q)}
                      className="rounded-full border border-primary/30 bg-white px-3 py-1.5 text-xs font-medium text-primary transition-colors hover:bg-soft"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              )}
              <div ref={end} />
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault()
                send()
              }}
              className="flex gap-2 border-t border-slate-100 p-3"
            >
              <input
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Type your message…"
                aria-label="Message"
                disabled={busy}
                className="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-primary disabled:opacity-60"
              />
              <button
                type="submit"
                disabled={busy || !text.trim()}
                className="grid h-10 w-10 place-items-center rounded-lg bg-primary text-white transition-opacity disabled:opacity-50"
                aria-label="Send"
              >
                <Send size={16} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
      <button
        onClick={() => setOpen(!open)}
        aria-label={open ? 'Close chat' : 'Open chat'}
        aria-expanded={open}
        className="fixed bottom-5 right-4 z-50 grid h-14 w-14 place-items-center rounded-full bg-primary text-white shadow-lift transition hover:scale-105 sm:right-6"
      >
        {open ? <X /> : <MessageCircle />}
      </button>
    </>
  )
}

export const WhatsAppButton = () => {
  const cleanNumber = SITE.whatsappNumber.replace(/[^\d]/g, '')
  return (
    <a
      href={`https://wa.me/${cleanNumber}?text=${encodeURIComponent(SITE.whatsappMessage)}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-20 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105 sm:right-24"
    >
      <WhatsAppIcon size={28} />
    </a>
  )
}
