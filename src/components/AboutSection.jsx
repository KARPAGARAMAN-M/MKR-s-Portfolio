import { PROFILE } from '../data/portfolio'

export default function AboutSection() {
  return (
    <section
      id="about"
      className="mx-auto max-w-[1280px] px-5 py-8 sm:px-7 sm:py-10 lg:px-10 lg:py-11"
    >
      <div className="mb-5">
        <h2 className="text-[22px] font-bold uppercase tracking-[-0.02em] text-neutral-950 sm:text-[26px]">
          <span className="mr-2 font-mono text-[16px] font-semibold text-neutral-400 sm:text-[18px]">
            02 /
          </span>
          About
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-7 rounded-xl border border-neutral-200 bg-neutral-50/60 p-5 sm:p-7 lg:grid-cols-12 lg:gap-10 lg:p-8">
        {/* Left: bio paragraphs */}
        <div className="flex flex-col justify-center space-y-4 text-[15.5px] leading-[1.72] text-neutral-700 sm:text-[16.5px] lg:col-span-7">
          {PROFILE.aboutParagraphs.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

        {/* Right: structured key-value card */}
        <div className="lg:col-span-5">
          <dl className="divide-y divide-neutral-200 rounded-lg border border-neutral-200 bg-white px-5">
            {PROFILE.aboutDetails.map((item) => (
              <div key={item.label} className="py-3.5">
                <dt className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.06em] text-neutral-500">
                  {item.label}
                </dt>
                <dd className="mt-1 text-[15px] font-medium text-neutral-950 sm:text-[15.5px]">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
