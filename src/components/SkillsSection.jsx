import { SKILL_PANELS } from '../data/portfolio'

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative w-full border-t border-border-subtle bg-surface"
    >
      <div className="relative mx-auto max-w-6xl px-6 py-12 md:px-12 md:py-16">
        {/* Subtle background section number 02 */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-12 top-8 hidden select-none font-display text-[56px] font-bold leading-none text-border-subtle md:block"
        >
          02
        </span>

        <div className="flex flex-col gap-8">
          <div className="flex flex-col items-center gap-1.5 text-center">
            <span className="font-label text-[12px] font-semibold uppercase tracking-[1.2px] text-primary">
              Expertise
            </span>
            <h2 className="font-headline text-[32px] font-bold uppercase leading-[1.08] tracking-[0.4px] text-on-surface md:text-[40px]">
              Technical <span className="text-primary">Skills</span>
            </h2>
            <p className="max-w-md font-body text-[14px] leading-[20px] text-secondary">
              Technologies and tools I work with and continue to learn to build
              practical software solutions.
            </p>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2">
            {SKILL_PANELS.map((panel) => (
              <div
                key={panel.title}
                className="flex flex-col gap-4 rounded-sm border border-border-subtle bg-surface-card p-6"
              >
                <div className="flex items-center justify-between border-b border-border-subtle pb-3">
                  <h3 className="font-display text-[24px] font-bold uppercase leading-none tracking-[0.4px] text-on-surface">
                    {panel.title}
                  </h3>
                  <span className="font-label text-[12px] font-semibold uppercase tracking-[1px] text-primary">
                    {panel.badge}
                  </span>
                </div>

                <ul className="flex flex-col divide-y divide-border-subtle">
                  {panel.items.map((skill) => (
                    <li
                      key={skill.name}
                      className="flex flex-col justify-between gap-1 py-3 first:pt-1 last:pb-1 sm:flex-row sm:items-center"
                    >
                      <span className="inline-flex items-center gap-2.5 font-label text-[13.5px] font-semibold uppercase tracking-[0.4px] text-on-surface">
                        <span
                          className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                          aria-hidden="true"
                        />
                        {skill.name}
                      </span>
                      <span className="pl-4 font-label text-[12px] font-medium uppercase tracking-[0.5px] text-primary sm:pl-0">
                        {skill.detail}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
