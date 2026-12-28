import { Cloud, Code2, ExternalLink, FileText, Github } from 'lucide-react'
import { PROJECTS } from '../data/portfolio'

const PROJECT_ICONS = {
  code: Code2,
  file: FileText,
  cloud: Cloud,
}

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      className="relative w-full border-t border-border-subtle bg-surface-alt"
    >
      <div className="relative mx-auto max-w-6xl px-6 py-12 md:px-12 md:py-16">
        {/* Subtle background section number 03 */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-12 top-8 hidden select-none font-display text-[56px] font-bold leading-none text-border-subtle md:block"
        >
          03
        </span>

        <div className="flex flex-col gap-8">
          <div className="flex flex-col items-center gap-1.5 text-center">
            <span className="font-label text-[12px] font-semibold uppercase tracking-[1.2px] text-primary">
              My Work
            </span>
            <h2 className="font-headline text-[32px] font-bold uppercase leading-[1.08] tracking-[0.4px] text-on-surface md:text-[40px]">
              Featured <span className="text-primary">Projects</span>
            </h2>
            <p className="max-w-md font-body text-[14px] leading-[20px] text-secondary">
              Projects I have worked on which showcase my skills and interests.
            </p>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2">
            {PROJECTS.map((project) => {
              const Icon = PROJECT_ICONS[project.icon] || Code2
              return (
                <article
                  key={project.index}
                  className={`flex flex-col justify-between gap-4 rounded-sm border border-border-subtle bg-surface-card p-6 transition-colors duration-150 hover:border-primary/50 ${
                    project.spanFull ? 'lg:col-span-2' : ''
                  }`}
                >
                  <div className="flex flex-col gap-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xs border border-border-subtle bg-surface text-primary">
                        <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} />
                      </span>
                      <span className="rounded-xs border border-border-subtle bg-surface px-2.5 py-1 font-label text-[12px] font-medium uppercase tracking-[0.5px] text-primary">
                        {project.category}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="font-headline text-[24px] font-bold uppercase leading-[1.12] tracking-[0.2px] text-on-surface">
                        <span className="mr-1.5 text-secondary">{project.index} ·</span>
                        {project.title}
                      </h3>

                      {project.status && (
                        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-xs border border-primary bg-primary/15 px-2.5 py-0.5 font-label text-[11px] font-semibold uppercase tracking-[1px] text-primary">
                          <span
                            className="h-1.5 w-1.5 rounded-full bg-primary"
                            aria-hidden="true"
                          />
                          {project.status}
                        </span>
                      )}
                    </div>

                    <p className="max-w-[72ch] font-body text-[14.5px] leading-[22px] text-secondary">
                      {project.description}
                    </p>

                    <ul
                      className={`font-body text-[14px] text-secondary ${
                        project.spanFull
                          ? 'flex flex-wrap gap-x-6 gap-y-2'
                          : 'flex flex-col gap-1.5'
                      }`}
                    >
                      {project.highlights.map((item) => (
                        <li key={item} className="flex items-center gap-2">
                          <span
                            className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {project.links && project.links.length > 0 && (
                    <div className="flex flex-wrap items-center gap-2.5 border-t border-border-subtle pt-4">
                      {project.links.map((link) =>
                        link.type === 'external' ? (
                          <a
                            key={link.label}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-sm bg-primary px-3.5 py-1.5 font-label text-[12px] font-semibold uppercase tracking-[0.5px] text-on-primary transition-opacity duration-150 hover:opacity-90"
                          >
                            <span>{link.label}</span>
                            <ExternalLink className="h-[13px] w-[13px]" strokeWidth={2} />
                          </a>
                        ) : (
                          <a
                            key={link.label}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-sm border border-border-subtle bg-surface px-3.5 py-1.5 font-label text-[12px] font-medium uppercase tracking-[0.5px] text-on-surface transition-colors duration-150 hover:border-primary hover:text-primary"
                          >
                            <Github className="h-[13px] w-[13px]" strokeWidth={1.75} />
                            <span>{link.label}</span>
                          </a>
                        ),
                      )}
                    </div>
                  )}
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
