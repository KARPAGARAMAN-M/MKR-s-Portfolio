import { ArrowRight, FileText, Github, Linkedin, Mail } from 'lucide-react'
import { PROFILE } from '../data/portfolio'

export default function ContactSection({ onOpenContact }) {
  return (
    <>
      <section
        id="contact"
        className="mx-auto max-w-[1280px] px-5 pb-12 pt-8 sm:px-7 sm:pt-10 lg:px-10 lg:pt-11"
      >
        <h2 className="mb-5 text-[22px] font-bold uppercase tracking-[-0.02em] text-neutral-950 sm:text-[26px]">
          <span className="mr-2 font-mono text-[16px] font-semibold text-neutral-400 sm:text-[18px]">
            07 /
          </span>
          Contact
        </h2>

        {/* Signature connect banner card */}
        <div className="flex flex-col justify-between gap-7 rounded-2xl border border-neutral-200 bg-neutral-50 p-6 sm:p-8 lg:flex-row lg:items-center lg:p-9">
          <div>
            <h3 className="max-w-[580px] text-[24px] font-bold leading-[1.2] tracking-[-0.025em] text-neutral-950 sm:text-[30px] lg:text-[32px]">
              Have an opportunity or a project in mind?
            </h3>
            <p className="mt-2 text-[15.5px] text-neutral-600 sm:text-[16.5px]">
              I&apos;d be happy to connect.
            </p>

            {/* Contact chip links */}
            <div className="mt-5 flex flex-wrap gap-2.5">
              <a
                href={`mailto:${PROFILE.contact.email}`}
                className="inline-flex items-center gap-2 rounded-md border border-neutral-200 bg-white px-4 py-2.5 text-[13.5px] font-medium text-neutral-800 transition-colors hover:border-neutral-950 hover:text-neutral-950 sm:text-[14px]"
              >
                <Mail className="h-4 w-4 text-neutral-500" strokeWidth={1.6} />
                <span>{PROFILE.contact.email}</span>
              </a>

              <a
                href={PROFILE.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-neutral-200 bg-white px-4 py-2.5 text-[13.5px] font-medium text-neutral-800 transition-colors hover:border-neutral-950 hover:text-neutral-950 sm:text-[14px]"
              >
                <Linkedin className="h-4 w-4 text-neutral-500" strokeWidth={1.6} />
                <span>LinkedIn</span>
              </a>

              <a
                href={PROFILE.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-neutral-200 bg-white px-4 py-2.5 text-[13.5px] font-medium text-neutral-800 transition-colors hover:border-neutral-950 hover:text-neutral-950 sm:text-[14px]"
              >
                <Github className="h-4 w-4 text-neutral-500" strokeWidth={1.6} />
                <span>GitHub</span>
              </a>

              <a
                href={PROFILE.resumePath}
                download={PROFILE.resumeFileName}
                className="inline-flex items-center gap-2 rounded-md border border-neutral-200 bg-white px-4 py-2.5 text-[13.5px] font-medium text-neutral-800 transition-colors hover:border-neutral-950 hover:text-neutral-950 sm:text-[14px]"
              >
                <FileText className="h-4 w-4 text-neutral-500" strokeWidth={1.6} />
                <span>Resume (PDF)</span>
              </a>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenContact}
            className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-md bg-neutral-950 px-6 py-3.5 text-[14.5px] font-medium text-white transition-colors duration-200 hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950"
          >
            <span>Get In Touch</span>
            <ArrowRight className="h-4 w-4" strokeWidth={1.7} />
          </button>
        </div>
      </section>

      <footer className="mx-auto max-w-[1280px] border-t border-neutral-200 px-5 py-7 sm:px-7 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-2 text-[13.5px] text-neutral-600 sm:flex-row sm:items-center">
          <p>
            © 2026 <span className="font-semibold text-neutral-950">{PROFILE.nameUpper}</span> — {PROFILE.roleTitle}
          </p>
          <p className="font-mono text-[12.5px] text-neutral-500">{PROFILE.collegeName} · 2027</p>
        </div>
      </footer>
    </>
  )
}
