import { Briefcase } from 'lucide-react'
import { EDUCATION, EXPERIENCES } from '../data/portfolio'

export default function EducationExperienceSection() {
  return (
    <section className="relative w-full border-t border-border-subtle bg-surface">
      <div className="relative mx-auto max-w-6xl px-6 py-12 md:px-12 md:py-16">
        {/* Subtle background section number 04 */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-12 top-8 hidden select-none font-display text-[56px] font-bold leading-none text-border-subtle md:block"
        >
          04
        </span>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Education */}
          <div id="education" className="flex flex-col gap-6 lg:col-span-6">
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center gap-2">
                <span className="h-0.5 w-5 bg-primary" aria-hidden="true" />
                <span className="font-label text-[12px] font-semibold uppercase tracking-[1.2px] text-primary">
                  Education
                </span>
              </div>
              <h2 className="font-headline text-[32px] font-bold uppercase leading-[1.08] tracking-[0.4px] text-on-surface md:text-[40px]">
                My <span className="text-primary">Education</span>
              </h2>
            </div>

            <div className="flex flex-col justify-between gap-4 rounded-sm border border-border-subtle bg-surface-card p-6 sm:flex-row sm:items-start">
              <div className="flex items-start gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xs bg-white p-1.5">
                  <img
                    src={EDUCATION.logo}
                    alt={`${EDUCATION.institution} official crest`}
                    className="block h-full w-full object-contain"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="font-title text-[15.5px] font-semibold leading-[1.35] text-on-surface">
                    {EDUCATION.degree}
                  </h3>
                  <p className="font-body text-[14px] text-secondary">
                    {EDUCATION.institution}
                  </p>
                  <p className="font-body text-[13.5px] text-secondary/80">
                    {EDUCATION.status}
                  </p>
                </div>
              </div>
              <span className="shrink-0 font-label text-[12px] font-semibold tabular-nums tracking-[0.5px] text-primary">
                {EDUCATION.duration}
              </span>
            </div>
          </div>

          {/* Right Column: Experience / Internships */}
          <div id="experience" className="flex flex-col gap-6 lg:col-span-6">
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center gap-2">
                <span className="h-0.5 w-5 bg-primary" aria-hidden="true" />
                <span className="font-label text-[12px] font-semibold uppercase tracking-[1.2px] text-primary">
                  Experience
                </span>
              </div>
              <h2 className="font-headline text-[32px] font-bold uppercase leading-[1.08] tracking-[0.4px] text-on-surface md:text-[40px]">
                Internship <span className="text-primary">Experience</span>
              </h2>
            </div>

            <div className="flex flex-col gap-3">
              {EXPERIENCES.map((exp) => (
                <div
                  key={`${exp.company}-${exp.duration}`}
                  className="flex flex-col justify-between gap-3 rounded-sm border border-border-subtle bg-surface-card p-4 sm:flex-row sm:items-center"
                >
                  <div className="flex items-center gap-4">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xs border border-border-subtle bg-surface text-primary">
                      <Briefcase className="h-4 w-4" strokeWidth={1.75} />
                    </span>
                    <div className="flex flex-col">
                      <h3 className="font-title text-[15px] font-semibold text-on-surface">
                        {exp.role}
                      </h3>
                      <p className="font-body text-[14px] text-secondary">
                        {exp.company} · {exp.location}
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 pl-14 font-label text-[12px] font-medium tabular-nums tracking-[0.4px] text-primary sm:pl-0">
                    {exp.duration}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

