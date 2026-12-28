import { ArrowRight, GraduationCap, Mail, MapPin, User } from 'lucide-react'
import { PROFILE } from '../data/portfolio'

const INFO_ICONS = {
  user: User,
  mail: Mail,
  location: MapPin,
  graduation: GraduationCap,
}

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative w-full border-t border-border-subtle bg-surface-alt"
    >
      <div className="relative mx-auto max-w-6xl px-6 py-12 md:px-12 md:py-16">
        {/* Subtle background section number 01 */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-12 top-8 hidden select-none font-display text-[56px] font-bold leading-none text-border-subtle md:block"
        >
          01
        </span>

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left column: Bio */}
          <div className="flex flex-col items-start gap-4 lg:col-span-6">
            <div className="flex items-center gap-2">
              <span className="h-0.5 w-5 bg-primary" aria-hidden="true" />
              <span className="font-label text-[12px] font-semibold uppercase tracking-[1.2px] text-primary">
                Who I Am
              </span>
            </div>

            <h2 className="font-headline text-[32px] font-bold uppercase leading-[1.08] tracking-[0.4px] text-on-surface md:text-[40px]">
              <span className="text-primary">About</span> Me
            </h2>

            <div className="flex flex-col gap-3">
              {PROFILE.aboutParagraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="font-body text-[15px] leading-[24px] text-secondary"
                >
                  {idx === 0 ? (
                    <>
                      I&apos;m{' '}
                      <span className="font-medium text-on-surface">
                        {PROFILE.name}
                      </span>
                      , a Computer Science and Engineering student at The Kavery
                      Engineering College, graduating in 2027.
                    </>
                  ) : (
                    paragraph
                  )}
                </p>
              ))}
            </div>

            <a
              href="#experience"
              className="mt-1 inline-flex items-center gap-2 rounded-sm bg-primary px-6 py-2.5 font-label text-[13px] font-semibold uppercase tracking-[0.4px] text-on-primary transition-opacity duration-150 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <span>More About Me</span>
              <ArrowRight className="h-[15px] w-[15px]" strokeWidth={2} />
            </a>
          </div>

          {/* Right column: 2×2 Dark Info Card */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-1 gap-6 rounded-sm border border-border-subtle bg-surface-card p-6 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]">
              {PROFILE.aboutInfoCards.map((item) => {
                const Icon = INFO_ICONS[item.icon]
                return (
                  <div key={item.label} className="flex items-start gap-4">
                    <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xs border border-border-subtle bg-surface text-primary">
                      <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} />
                    </div>
                    <div className="flex min-w-0 flex-col">
                      <span className="font-label text-[12px] font-medium uppercase tracking-[0.5px] text-secondary">
                        {item.label}
                      </span>
                      <span className="mt-0.5 break-words font-title text-[14.5px] font-semibold text-on-surface">
                        {item.value}
                      </span>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
