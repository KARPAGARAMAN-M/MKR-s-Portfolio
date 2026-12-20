import { ExternalLink, Github } from 'lucide-react'
import { PROJECTS } from '../data/portfolio'

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      className="mx-auto max-w-[1280px] px-5 py-8 sm:px-7 sm:py-10 lg:px-10 lg:py-11"
    >
      <div className="mb-5">
        <h2 className="text-[22px] font-bold uppercase tracking-[-0.02em] text-neutral-950 sm:text-[26px]">
          <span className="mr-2 font-mono text-[16px] font-semibold text-neutral-400 sm:text-[18px]">
            04 /
          </span>
          Projects
        </h2>
        <p className="mt-1 text-[15px] text-neutral-600 sm:text-[15.5px]">
          Practical software applications and academic projects.
        </p>
      </div>

      <div className="space-y-4">
        {PROJECTS.map((project) => (
          <article
            key={project.index}
            className="group rounded-xl border border-neutral-200 bg-neutral-50/60 p-5 transition-colors duration-200 hover:border-neutral-400 hover:bg-neutral-50 sm:p-6 lg:p-7"
          >
            <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center lg:gap-8">
              <div className="min-w-0 flex-1">
                <h3 className="text-[17px] font-bold uppercase leading-[1.3] tracking-[-0.015em] text-neutral-950 sm:text-[19px] lg:text-[20px]">
                  <span className="mr-2 font-mono text-[15px] font-semibold text-neutral-400 sm:text-[16px]">
                    {project.index} /
                  </span>
                  {project.title}
                </h3>

                <p className="mt-2.5 max-w-[780px] text-[15px] leading-[1.68] text-neutral-600 sm:text-[16px]">
                  {project.description}
                </p>

                {project.technologies && project.technologies.length > 0 && (
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-md border border-neutral-200 bg-white px-3 py-1.5 font-mono text-[12.5px] font-medium text-neutral-800"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Right-aligned action buttons / status badge */}
              <div className="flex shrink-0 flex-wrap items-center gap-2.5 lg:flex-col lg:items-end">
                {project.links && project.links.length > 0 ? (
                  project.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-md border border-neutral-300 bg-white px-4.5 py-2.5 text-[13.5px] font-medium text-neutral-900 transition-colors duration-200 hover:border-neutral-950 hover:bg-neutral-950 hover:text-white"
                    >
                      {link.type === 'github' ? (
                        <Github className="h-4 w-4" strokeWidth={1.6} />
                      ) : (
                        <ExternalLink className="h-4 w-4" strokeWidth={1.6} />
                      )}
                      <span>{link.label}</span>
                    </a>
                  ))
                ) : project.status ? (
                  <span className="inline-flex items-center rounded-md border border-neutral-200 bg-white px-4 py-2 font-mono text-[12.5px] font-semibold uppercase tracking-[0.05em] text-neutral-700">
                    {project.status}
                  </span>
                ) : null}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
