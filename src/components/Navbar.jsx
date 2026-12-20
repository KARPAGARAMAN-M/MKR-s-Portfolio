import { useEffect, useState } from 'react'
import { ArrowRight, Menu, X } from 'lucide-react'
import { NAV_LINKS, PROFILE } from '../data/portfolio'

export default function Navbar({ onOpenContact }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleLinkClick = () => {
    setMobileOpen(false)
  }

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-white transition-colors duration-200 ${
        scrolled || mobileOpen ? 'border-b border-neutral-200' : 'border-b border-neutral-100'
      }`}
    >
      <div className="mx-auto flex h-[76px] max-w-[1280px] items-center justify-between gap-4 px-5 sm:px-7 lg:px-10">
        {/* Left brand + subtle availability micro-line */}
        <a
          href="#top"
          onClick={handleLinkClick}
          className="group flex flex-col leading-tight"
        >
          <span className="text-[17px] font-bold tracking-[-0.02em] text-neutral-950 transition-opacity group-hover:opacity-75 sm:text-[18px]">
            {PROFILE.name}
          </span>
          <span className="mt-1 hidden items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.05em] text-neutral-500 lg:inline-flex">
            <span className="h-1.5 w-1.5 rounded-full bg-neutral-950" aria-hidden="true" />
            {PROFILE.availability}
          </span>
        </a>

        {/* Desktop navigation + solid CTA button */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="editorial-link text-[14.5px] font-medium text-neutral-700 transition-colors hover:text-neutral-950"
            >
              {link.label}
            </a>
          ))}

          <button
            type="button"
            onClick={onOpenContact}
            className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-neutral-950 px-4.5 py-2.5 text-[14px] font-medium text-white transition-colors duration-200 hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950"
          >
            <span>Get in touch</span>
            <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-neutral-200 text-neutral-900 transition-colors hover:border-neutral-400 md:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" strokeWidth={1.6} />
          ) : (
            <Menu className="h-5 w-5" strokeWidth={1.6} />
          )}
        </button>
      </div>

      {/* Mobile navigation dropdown */}
      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="border-t border-neutral-200 bg-white px-5 py-4 md:hidden"
        >
          <p className="mb-3 flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.05em] text-neutral-500">
            <span className="h-1.5 w-1.5 rounded-full bg-neutral-950" aria-hidden="true" />
            {PROFILE.availability}
          </p>
          <ul className="flex flex-col divide-y divide-neutral-100">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={handleLinkClick}
                  className="block py-3 text-[16px] font-medium text-neutral-800 transition-colors hover:text-neutral-950"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => {
              handleLinkClick()
              onOpenContact()
            }}
            className="mt-4 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-neutral-950 px-5 py-3 text-[14.5px] font-medium text-white transition-colors hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950"
          >
            <span>Get in touch</span>
            <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </nav>
      )}
    </header>
  )
}
