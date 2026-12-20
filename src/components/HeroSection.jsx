import {
  ArrowDown,
  Briefcase,
  Code2,
  Download,
  GraduationCap,
  Layers,
} from 'lucide-react'
import { PROFILE, QUICK_FACTS } from '../data/portfolio'

const FACT_ICONS = {
  graduation: GraduationCap,
  code: Code2,
  layers: Layers,
  briefcase: Briefcase,
}

export default function HeroSection() {
  return (
    <section
      id="top"
      className="mx-auto max-w-[1280px] px-5 pb-9 pt-8 sm:px-7 sm:pt-10 lg:px-10 lg:pt-12"
    >
      {/* Split hero: name/role/intro/CTAs left, framed portrait card right */}
      <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-10 lg:gap-12">
        <div className="md:col-span-7 lg:col-span-8">
          <p className="animate-fade-up mb-2.5 font-mono text-[12.5px] font-semibold uppercase tracking-[0.1em] text-neutral-400">
            01 / Home
          </p>
          <h1 className="animate-fade-up font-bold uppercase leading-[1.0] tracking-[-0.035em] text-neutral-950 text-[clamp(2.45rem,5.2vw,4.5rem)]">
            {PROFILE.nameUpper}
          </h1>

          <p className="animate-fade-up animate-delay-1 mt-3 text-[18px] font-medium uppercase tracking-[0.06em] text-neutral-700 sm:text-[22px] lg:text-[26px]">
            Java Full Stack Developer
          </p>

          <p className="animate-fade-up animate-delay-1 mt-2 font-mono text-[12px] font-medium uppercase tracking-[0.06em] text-neutral-500 sm:text-[12.5px]">
            {PROFILE.department} · {PROFILE.graduationYear}
          </p>

          <p className="animate-fade-up animate-delay-2 mt-5 max-w-[600px] text-[16px] leading-[1.7] text-neutral-600 sm:text-[17px]">
            {PROFILE.heroIntro}
          </p>

          {/* Compact, subtle skill tags */}
          <ul className="animate-fade-up animate-delay-2 mt-5 flex flex-wrap gap-2">
            {PROFILE.heroHighlights.map((item) => (
              <li
                key={item}
                className="rounded-md border border-neutral-200 bg-neutral-50 px-3 py-1 font-mono text-[12px] font-medium text-neutral-700"
              >
                {item}
              </li>
            ))}
          </ul>

          {/* Compact action buttons */}
          <div className="animate-fade-up animate-delay-3 mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-md bg-neutral-950 px-5 py-2.5 text-[13.5px] font-medium text-white transition-colors duration-200 hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950"
            >
              <span>View My Work</span>
              <ArrowDown className="h-4 w-4" strokeWidth={1.7} />
            </a>

            <a
              href={PROFILE.resumePath}
              download={PROFILE.resumeFileName}
              className="inline-flex items-center gap-2 rounded-md border border-neutral-300 bg-white px-5 py-2.5 text-[13.5px] font-medium text-neutral-900 transition-colors duration-200 hover:border-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950"
            >
              <Download className="h-4 w-4" strokeWidth={1.7} />
              <span>Download Resume</span>
            </a>
          </div>
        </div>

        {/* Right portrait card matched to the updated square headshot */}
        <div className="animate-fade-up animate-delay-2 flex justify-start md:col-span-5 md:justify-end lg:col-span-4">
          <figure className="w-full max-w-[300px] overflow-hidden rounded-xl border border-neutral-200 bg-white sm:max-w-[330px] lg:max-w-[360px]">
            <div className="bg-neutral-100">
              <img
                src={PROFILE.photo}
                alt={`Portrait of ${PROFILE.name}`}
                className="aspect-square w-full object-cover object-top"
              />
            </div>
            <figcaption className="border-t border-neutral-200 bg-neutral-50 px-4 py-3.5 text-center">
              <p className="text-[14.5px] font-semibold text-neutral-950">
                {PROFILE.name}{' '}
                <span className="font-normal text-neutral-400">—</span>{' '}
                <span className="font-medium text-neutral-600">
                  {PROFILE.roleTitle}
                </span>
              </p>
            </figcaption>
          </figure>
        </div>
      </div>

      {/* 4-column summary strip */}
      <div className="animate-fade-up animate-delay-3 mt-10 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:mt-11 lg:grid-cols-4">
        {QUICK_FACTS.map((fact) => {
          const Icon = FACT_ICONS[fact.icon]
          return (
            <div
              key={fact.label}
              className="flex items-center gap-4 rounded-xl border border-neutral-200 bg-neutral-50/70 px-5 py-4"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-neutral-200 bg-white text-neutral-700">
                <Icon className="h-5 w-5" strokeWidth={1.6} />
              </div>
              <div className="min-w-0">
                <p className="truncate text-[18px] font-bold tracking-[-0.02em] text-neutral-950">
                  {fact.value}
                </p>
                <p className="truncate text-[13.5px] text-neutral-500">
                  {fact.label}
                </p>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
