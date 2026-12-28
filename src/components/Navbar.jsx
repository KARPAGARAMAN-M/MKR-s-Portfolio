import { useEffect, useState } from 'react'
import { Download, Menu, X } from 'lucide-react'
import { NAV_LINKS, PROFILE } from '../data/portfolio'

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeId, setActiveId] = useState('home')

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(Boolean)
    if (!sections.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id)
        }
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] },
    )

    sections.forEach((sec) => observer.observe(sec))
    return () => observer.disconnect()
  }, [])

  const closeMenu = () => setMobileOpen(false)

  return (
    <header className="sticky top-0 z-30 w-full border-b border-border-subtle bg-surface">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-6 md:px-12">
        <a
          href="#home"
          onClick={closeMenu}
          className="shrink-0 font-display text-[24px] font-bold uppercase tracking-wide text-on-surface transition-opacity duration-150 hover:opacity-85"
        >
          {PROFILE.brandMark}
          <span className="text-primary">.</span>
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Primary Navigation" className="hidden lg:block">
          <ul className="flex items-center gap-6">
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id
              return (
                <li key={link.id}>
                  <a
                    href={link.href}
                    aria-current={isActive ? 'page' : undefined}
                    className={`pb-1 font-label text-[13px] font-semibold uppercase tracking-[0.4px] transition-colors duration-150 ${
                      isActive
                        ? 'border-b-2 border-primary text-primary'
                        : 'text-secondary hover:text-primary'
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-2.5">
          <a
            href={PROFILE.resumePath}
            download={PROFILE.resumeFileName}
            className="inline-flex items-center gap-2 rounded-sm bg-primary px-4 py-2 font-label text-[13px] font-semibold uppercase tracking-[0.4px] text-on-primary transition-opacity duration-150 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <Download className="h-[15px] w-[15px]" strokeWidth={2} />
            <span className="hidden sm:inline">Download CV</span>
            <span className="sm:hidden">CV</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-border-subtle bg-surface-card text-on-surface transition-colors duration-150 hover:border-primary hover:text-primary lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" strokeWidth={1.75} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation dropdown */}
      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile Navigation"
          className="border-t border-border-subtle bg-surface-alt px-6 py-4 lg:hidden"
        >
          <ul className="flex flex-col divide-y divide-border-subtle">
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id
              return (
                <li key={link.id}>
                  <a
                    href={link.href}
                    onClick={closeMenu}
                    className={`block py-3 font-label text-[13px] font-semibold uppercase tracking-[0.5px] transition-colors duration-150 ${
                      isActive ? 'text-primary' : 'text-secondary hover:text-primary'
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>
      )}
    </header>
  )
}
