import { ArrowRight, Github, Linkedin } from 'lucide-react'
import { PROFILE } from '../data/portfolio'

export default function ContactSection({ onOpenContact }) {
  return (
    <>
      <section
        id="contact"
        className="w-full border-t border-border-subtle bg-surface-alt"
      >
        <div className="mx-auto max-w-6xl px-6 py-12 md:px-12">
          <div className="flex flex-col justify-between gap-6 rounded-sm border border-border-subtle bg-surface-card p-7 sm:p-8 lg:flex-row lg:items-center">
            <div className="flex max-w-xl flex-col gap-1.5">
              <h2 className="font-headline text-[32px] font-bold uppercase leading-[1.08] tracking-[0.4px] text-on-surface md:text-[40px]">
                Let&apos;s Work <span className="text-primary">Together</span>
              </h2>
              <p className="font-body text-[15px] leading-[24px] text-secondary">
                Have an opportunity or a project in mind? I&apos;d be happy to connect.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onOpenContact}
                className="inline-flex cursor-pointer items-center gap-2 rounded-sm bg-primary px-6 py-3 font-label text-[13px] font-semibold uppercase tracking-[0.4px] text-on-primary transition-opacity duration-150 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <span>Get in Touch</span>
                <ArrowRight className="h-4 w-4" strokeWidth={2} />
              </button>

              <a
                href={PROFILE.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm border border-border-subtle bg-surface px-6 py-3 font-label text-[13px] font-semibold uppercase tracking-[0.4px] text-on-surface transition-colors duration-150 hover:border-primary hover:text-primary"
              >
                <Linkedin className="h-4 w-4" strokeWidth={1.75} />
                <span>Connect on LinkedIn</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="w-full border-t border-border-subtle bg-surface">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 py-6 sm:flex-row sm:items-center md:px-12">
          <p className="font-label text-[12px] font-medium uppercase tracking-[0.5px] text-secondary">
            {PROFILE.nameUpper} · {PROFILE.roleTitle}
          </p>

          <div className="flex items-center gap-5">
            <a
              href={PROFILE.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="text-secondary transition-colors duration-150 hover:text-primary"
            >
              <Linkedin className="h-4 w-4" strokeWidth={1.6} />
            </a>
            <a
              href={PROFILE.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="text-secondary transition-colors duration-150 hover:text-primary"
            >
              <Github className="h-4 w-4" strokeWidth={1.6} />
            </a>
            <span className="font-label text-[12px] tabular-nums text-secondary">
              © 2026
            </span>
          </div>
        </div>
      </footer>
    </>
  )
}
