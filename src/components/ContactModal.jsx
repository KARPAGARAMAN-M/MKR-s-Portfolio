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
      className="animate-backdrop-in fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 sm:p-6"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-modal-title"
        aria-describedby="contact-modal-description"
        className="animate-modal-in relative w-full max-w-[440px] rounded-sm border border-border-subtle bg-surface-card p-6 sm:p-7"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2
              id="contact-modal-title"
              className="font-headline text-[30px] font-bold uppercase leading-none tracking-[0.3px] text-on-surface"
            >
              Let&apos;s <span className="text-primary">Connect</span>
            </h2>
            <p
              id="contact-modal-description"
              className="mt-2 font-body text-[14px] leading-[20px] text-secondary"
            >
              Choose your preferred way to reach me.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close contact dialog"
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-sm border border-border-subtle bg-surface text-secondary transition-colors duration-150 hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <X className="h-[18px] w-[18px]" strokeWidth={1.75} />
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
                  className="group flex items-center justify-between gap-4 rounded-sm border border-border-subtle bg-surface px-4 py-3.5 transition-colors duration-150 hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xs border border-border-subtle bg-surface-card text-primary transition-colors duration-150 group-hover:border-primary group-hover:bg-primary group-hover:text-on-primary">
                      <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} />
                    </div>
                    <div className="min-w-0">
                      <p className="font-title text-[15px] font-semibold text-on-surface">
                        {option.label}
                      </p>
                      <p className="truncate font-body text-[13px] text-secondary">
                        {option.subtitle}
                      </p>
                    </div>
                  </div>

                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-secondary transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                    strokeWidth={1.75}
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
