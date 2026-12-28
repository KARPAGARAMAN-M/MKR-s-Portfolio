import { ArrowRight, Code2, Github, Linkedin, Mail } from 'lucide-react'
import { PROFILE } from '../data/portfolio'

export default function HeroSection({ onOpenContact }) {
  return (
    <section id="home" className="relative w-full overflow-hidden bg-surface">
      <div className="mx-auto max-w-6xl px-6 py-12 md:px-12 md:py-16">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left: Introduction & CTAs */}
          <div className="flex flex-col items-start gap-4 lg:col-span-7">
            <div className="animate-fade-up inline-flex items-center gap-2 rounded-sm border border-border-subtle bg-surface-card px-4 py-1.5">
              <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
              <span className="font-label text-[12px] font-medium uppercase tracking-[0.5px] text-on-surface">
                {PROFILE.availability}
              </span>
            </div>

            <h1 className="animate-fade-up animate-delay-1 font-display text-[42px] font-bold uppercase leading-[1.04] tracking-[-0.5px] text-on-surface sm:text-[52px] md:text-[60px]">
              Hi, I&apos;m{' '}
              <span className="text-primary">{PROFILE.nameUpper}</span>
            </h1>

            <p className="animate-fade-up animate-delay-1 font-title text-[15px] font-semibold text-on-surface sm:text-[16px]">
              {PROFILE.subtitle}
            </p>

            <p className="animate-fade-up animate-delay-2 max-w-[56ch] font-body text-[15px] leading-[26px] text-secondary sm:text-[16px]">
              {PROFILE.heroIntro}
            </p>

            <div className="animate-fade-up animate-delay-2 flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-sm bg-primary px-6 py-3 font-label text-[13px] font-semibold uppercase tracking-[0.4px] text-on-primary transition-opacity duration-150 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <span>View My Projects</span>
                <ArrowRight className="h-4 w-4" strokeWidth={2} />
              </a>

              <button
                type="button"
                onClick={onOpenContact}
                className="inline-flex cursor-pointer items-center justify-center rounded-sm border border-border-subtle bg-surface-card px-6 py-3 font-label text-[13px] font-semibold uppercase tracking-[0.4px] text-on-surface transition-colors duration-150 hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                Contact Me
              </button>
            </div>

            {/* Social Links Row */}
            <div className="animate-fade-up animate-delay-3 flex items-center gap-2.5 pt-2">
              <a
                href={PROFILE.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-border-subtle bg-surface-card text-primary transition-colors duration-150 hover:border-primary"
              >
                <Linkedin className="h-4 w-4" strokeWidth={1.75} />
              </a>
              <a
                href={PROFILE.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-border-subtle bg-surface-card text-primary transition-colors duration-150 hover:border-primary"
              >
                <Github className="h-4 w-4" strokeWidth={1.75} />
              </a>
              <a
                href={`mailto:${PROFILE.contact.email}`}
                aria-label="Send Email"
                className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-border-subtle bg-surface-card text-primary transition-colors duration-150 hover:border-primary"
              >
                <Mail className="h-4 w-4" strokeWidth={1.75} />
              </a>
            </div>
          </div>

          {/* Right: Seamless Background-Removed Portrait with Neon Lime Corner Accents */}
          <div className="animate-fade-up animate-delay-2 flex justify-center lg:col-span-5 lg:justify-end">
            <div className="relative w-72 sm:w-80">
              <div className="relative aspect-[3/4] w-full">
                {/* Neon Lime Corner Accents */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-2 -top-2 z-10 h-9 w-9 border-r-2 border-t-2 border-primary"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-2 -left-2 z-10 h-9 w-9 border-b-2 border-l-2 border-primary"
                />

                <div className="relative h-full w-full">
                  <img
                    src={PROFILE.photo}
                    alt={`Portrait of ${PROFILE.name}`}
                    className="block h-full w-full object-cover object-top"
                    style={{
                      WebkitMaskImage:
                        'radial-gradient(ellipse 76% 84% at 50% 42%, #000 50%, transparent 96%)',
                      maskImage:
                        'radial-gradient(ellipse 76% 84% at 50% 42%, #000 50%, transparent 96%)',
                    }}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 shadow-[inset_0_-64px_56px_-8px_#0D0D12]"
                  />
                </div>
              </div>

              {/* Left Floating Chip */}
              <div className="absolute -left-8 top-10 hidden items-center gap-2.5 rounded-sm border border-border-subtle bg-surface-card px-3 py-2 sm:flex">
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-xs border border-border-subtle bg-surface text-primary">
                  <Code2 className="h-3.5 w-3.5" strokeWidth={1.75} />
                </span>
                <span className="font-body text-[13px] leading-tight text-on-surface">
                  Java &amp; Web
                  <br />
                  Applications
                </span>
              </div>

              {/* Right Floating Chip */}
              <div className="absolute -right-4 bottom-6 hidden flex-col rounded-sm border border-border-subtle bg-surface-card px-3 py-2 sm:flex">
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
                  <span className="font-label text-[12px] font-semibold uppercase tracking-[1px] text-primary">
                    B.E. CSE &apos;27
                  </span>
                </div>
                <span className="mt-0.5 font-body text-[13px] text-secondary">
                  Build · Learn · Grow
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
