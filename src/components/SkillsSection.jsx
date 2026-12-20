import { Code2, Database, Server, Wrench } from 'lucide-react'
import { SKILL_CATEGORIES } from '../data/portfolio'

const SKILL_ICONS = {
  code: Code2,
  server: Server,
  database: Database,
  wrench: Wrench,
}

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="mx-auto max-w-[1280px] px-5 py-8 sm:px-7 sm:py-10 lg:px-10 lg:py-11"
    >
      <div className="mb-5">
        <h2 className="text-[22px] font-bold uppercase tracking-[-0.02em] text-neutral-950 sm:text-[26px]">
          <span className="mr-2 font-mono text-[16px] font-semibold text-neutral-400 sm:text-[18px]">
            03 /
          </span>
          Technical Skills
        </h2>
        <p className="mt-1 text-[15px] text-neutral-600 sm:text-[15.5px]">
          Core languages, backend frameworks, databases, and development tools.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {SKILL_CATEGORIES.map((category) => {
          const Icon = SKILL_ICONS[category.icon]
          return (
            <div
              key={category.title}
              className="rounded-xl border border-neutral-200 bg-neutral-50/60 p-5 sm:p-6"
            >
              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-neutral-200 bg-white text-neutral-700">
                  <Icon className="h-4.5 w-4.5" strokeWidth={1.6} />
                </div>
                <div className="min-w-0">
                  <span className="font-mono text-[11.5px] font-semibold text-neutral-400">
                    {category.index}
                  </span>
                  <h3 className="text-[14px] font-bold uppercase tracking-[0.06em] text-neutral-950">
                    {category.title}
                  </h3>
                </div>
              </div>

              <ul className="mt-4 flex flex-wrap gap-2">
                {category.items.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-md border border-neutral-200 bg-white px-3 py-1.5 text-[13.5px] font-medium text-neutral-700"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          )
        })}
      </div>
    </section>
  )
}
