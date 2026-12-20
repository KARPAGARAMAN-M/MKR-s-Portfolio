import { useEffect } from 'react'
import { ArrowUpRight, Linkedin, Mail, MessageCircle, X } from 'lucide-react'
import { PROFILE } from '../data/portfolio'

const CONTACT_OPTIONS = [
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    subtitle: 'Start a direct conversation',
    href: PROFILE.contact.whatsapp,
    icon: MessageCircle,
    external: true,
  },
  {
    id: 'email',
    label: 'Email',
    subtitle: PROFILE.contact.email,
    href: `mailto:${PROFILE.contact.email}`,
    icon: Mail,
    external: false,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    subtitle: 'Connect on LinkedIn',
    href: PROFILE.contact.linkedin,
    icon: Linkedin,
    external: true,
  },
]

export default function ContactModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div
      className="animate-backdrop-in fixed inset-0 z-[100] flex items-center justify-center bg-neutral-950/40 p-4 sm:p-6"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-modal-title"
        aria-describedby="contact-modal-description"
        className="animate-modal-in relative w-full max-w-[440px] rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-7"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2
              id="contact-modal-title"
              className="text-[22px] font-bold tracking-[-0.025em] text-neutral-950 sm:text-[24px]"
            >
              Let&apos;s Connect
            </h2>
            <p
              id="contact-modal-description"
              className="mt-1 text-[14.5px] leading-[1.5] text-neutral-600"
            >
              Choose your preferred way to reach me.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close contact dialog"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-neutral-200 text-neutral-600 transition-colors hover:border-neutral-950 hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950"
          >
            <X className="h-4.5 w-4.5" strokeWidth={1.6} />
          </button>
        </div>

        <ul className="mt-6 space-y-2.5">
          {CONTACT_OPTIONS.map((option) => {
            const Icon = option.icon
            return (
              <li key={option.id}>
                <a
                  href={option.href}
                  target={option.external ? '_blank' : undefined}
                  rel={option.external ? 'noopener noreferrer' : undefined}
                  onClick={onClose}
                  className="group flex items-center justify-between gap-4 rounded-xl border border-neutral-200 bg-neutral-50/70 px-4 py-3.5 transition-colors duration-200 hover:border-neutral-950 hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-neutral-200 bg-white text-neutral-800 transition-colors duration-200 group-hover:border-neutral-950 group-hover:bg-neutral-950 group-hover:text-white">
                      <Icon className="h-4.5 w-4.5" strokeWidth={1.6} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[15px] font-semibold text-neutral-950">
                        {option.label}
                      </p>
                      <p className="truncate text-[13px] text-neutral-500">
                        {option.subtitle}
                      </p>
                    </div>
                  </div>

                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-neutral-400 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-neutral-950"
                    strokeWidth={1.6}
                  />
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}

