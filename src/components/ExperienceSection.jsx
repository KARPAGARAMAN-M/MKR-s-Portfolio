import { Briefcase } from 'lucide-react'
import { EXPERIENCES } from '../data/portfolio'

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="mx-auto max-w-[1280px] px-5 py-8 sm:px-7 sm:py-10 lg:px-10 lg:py-11"
    >
      <div className="mb-5">
        <h2 className="text-[22px] font-bold uppercase tracking-[-0.02em] text-neutral-950 sm:text-[26px]">
          <span className="mr-2 font-mono text-[16px] font-semibold text-neutral-400 sm:text-[18px]">
            05 /
          </span>
          Experience
        </h2>
        <p className="mt-1 text-[15px] text-neutral-600 sm:text-[15.5px]">
          Internships and practical software development training.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {EXPERIENCES.map((exp) => (
          <div
            key={`${exp.company}-${exp.duration}`}
            className="flex flex-col justify-between rounded-xl border border-neutral-200 bg-neutral-50/60 p-5 sm:p-6"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-md border border-neutral-200 bg-white text-neutral-700">
                  <Briefcase className="h-4.5 w-4.5" strokeWidth={1.6} />
                </div>
                <span className="font-mono text-[12.5px] font-semibold text-neutral-400">
                  {exp.index}
                </span>
              </div>

              <h3 className="mt-4 text-[17px] font-bold tracking-[-0.015em] text-neutral-950 sm:text-[18px]">
                {exp.company}
              </h3>
              <p className="mt-1 text-[15px] font-medium text-neutral-700">
                {exp.role}
              </p>
            </div>

            <div className="mt-5 border-t border-neutral-200 pt-3.5">
              <p className="font-mono text-[13px] text-neutral-700">
                {exp.duration}
              </p>
              {exp.location && (
                <p className="mt-0.5 text-[13.5px] text-neutral-500">
                  {exp.location}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
