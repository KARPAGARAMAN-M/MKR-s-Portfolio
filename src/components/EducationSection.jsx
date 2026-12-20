import { Calendar, GraduationCap, MapPin } from 'lucide-react'
import { EDUCATION } from '../data/portfolio'

export default function EducationSection() {
  return (
    <section
      id="education"
      className="mx-auto max-w-[1280px] px-5 py-8 sm:px-7 sm:py-10 lg:px-10 lg:py-11"
    >
      <div className="mb-5">
        <h2 className="text-[22px] font-bold uppercase tracking-[-0.02em] text-neutral-950 sm:text-[26px]">
          <span className="mr-2 font-mono text-[16px] font-semibold text-neutral-400 sm:text-[18px]">
            06 /
          </span>
          Education
        </h2>
        <p className="mt-1 text-[15px] text-neutral-600 sm:text-[15.5px]">
          Academic background and institution details.
        </p>
      </div>

      <article className="rounded-xl border border-neutral-200 bg-neutral-50/60 p-5 transition-colors duration-200 hover:border-neutral-400 hover:bg-neutral-50 sm:p-7">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
            <img
              src={EDUCATION.logo}
              alt={`${EDUCATION.institution} official logo`}
              className="h-auto w-20 shrink-0 object-contain sm:w-24"
            />

            <div>
              <h3 className="text-[19px] font-bold leading-[1.25] tracking-[-0.015em] text-neutral-950 sm:text-[22px]">
                {EDUCATION.institution}
              </h3>
              <p className="mt-1.5 flex items-center gap-2 text-[15.5px] font-medium text-neutral-700 sm:text-[16.5px]">
                <GraduationCap className="h-4.5 w-4.5 shrink-0 text-neutral-500" strokeWidth={1.6} />
                <span>{EDUCATION.degree}</span>
              </p>
              <div className="mt-2.5 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[14px] text-neutral-600">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-neutral-400" strokeWidth={1.6} />
                  {EDUCATION.location}
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[13.5px]">
                  <Calendar className="h-4 w-4 text-neutral-400" strokeWidth={1.6} />
                  Expected Graduation: {EDUCATION.graduation}
                </span>
              </div>
            </div>
          </div>

          <span className="inline-flex w-fit shrink-0 items-center rounded-md border border-neutral-200 bg-white px-4 py-2 font-mono text-[13px] font-semibold uppercase tracking-[0.05em] text-neutral-800">
            2027 Batch
          </span>
        </div>
      </article>
    </section>
  )
}

