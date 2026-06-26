import { useState, useEffect, useRef } from 'react'
import Icon from '../ui/Icon'
import Button from '../ui/Button'
import { NAV_LINKS } from '../../constants/index.js'

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const searchRef = useRef(null)

  // Scroll detection — adds backdrop blur after 20px
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Focus search input when opened
  useEffect(() => {
    if (isSearchOpen && searchRef.current) {
      searchRef.current.focus()
    }
  }, [isSearchOpen])

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMobileOpen(false)
      }
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  // Smooth scroll handler
  const handleNavClick = (e, href) => {
    e.preventDefault()
    setIsMobileOpen(false)
    const target = document.querySelector(href)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <>
      <header
        role="banner"
        className={`fixed top-0 left-0 right-0 z-50 h-16 flex items-center transition-all duration-300 ${
          isScrolled 
            ? 'bg-bg-primary/80 backdrop-blur-md border-b border-white/10' 
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="w-full max-w-[1280px] mx-auto px-6 flex items-center justify-between gap-6">

          {/* ── Logo ── */}
          <a
            href="/"
            aria-label="NeuralOps Home"
            className="flex items-center gap-2.5 no-underline shrink-0 group"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-forsythia to-saffron flex items-center justify-center shadow-[0_0_15px_rgba(255,200,1,0.3)] transition-transform duration-300 group-hover:scale-105">
              <Icon name="cube-16-solid" size={18} color="var(--color-oceanic)" />
            </div>
            <span className="font-mono font-bold text-[1.1rem] text-text-primary tracking-tight">
              Neural<span className="text-forsythia">Ops</span>
            </span>
          </a>

          {/* ── Desktop Nav Links ── */}
          <nav
            role="navigation"
            aria-label="Main navigation"
            className="hidden lg:flex items-center gap-2 flex-1 justify-center"
          >
            {NAV_LINKS.map(({ label, href }) => (
              <a
                key={href}
                href={href}
                onClick={(e) => handleNavClick(e, href)}
                className="font-mono text-[0.85rem] text-text-muted no-underline px-3.5 py-2 rounded-md transition-colors duration-200 hover:text-text-primary hover:bg-white/5"
              >
                {label}
              </a>
            ))}
          </nav>

          {/* ── Desktop Right Actions ── */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            {/* Search */}
            <div className="relative flex items-center">
              <div className={`overflow-hidden transition-all duration-300 ease-out flex items-center ${isSearchOpen ? 'w-48 opacity-100 mr-2' : 'w-0 opacity-0'}`}>
                <input
                  ref={searchRef}
                  type="search"
                  placeholder="Search..."
                  aria-label="Search"
                  className="w-full bg-white/5 border border-white/10 rounded-md px-3 py-1.5 text-text-primary font-mono text-sm outline-none focus:border-forsythia/50 focus:ring-1 focus:ring-forsythia/50 transition-colors placeholder:text-text-muted/50"
                />
              </div>
              <button
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                aria-label={isSearchOpen ? 'Close search' : 'Open search'}
                className="bg-transparent border-none cursor-pointer text-text-muted flex items-center p-2 rounded-md transition-colors duration-200 hover:text-text-primary hover:bg-white/5"
              >
                <Icon name={isSearchOpen ? 'x-mark' : 'search'} size={18} color="currentColor" />
              </button>
            </div>

            <Button variant="ghost" size="sm">Log in</Button>
            <Button variant="primary" size="sm">Get Started</Button>
          </div>

          {/* ── Mobile Hamburger ── */}
          <button
            className="lg:hidden flex flex-col items-center justify-center gap-[5px] bg-transparent border-none cursor-pointer p-2 rounded-md text-text-primary group"
            onClick={() => setIsMobileOpen(prev => !prev)}
            aria-label={isMobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMobileOpen}
          >
            {[0, 1, 2].map(i => (
              <span
                key={i}
                className="block w-[22px] h-[2px] bg-text-primary rounded-sm transition-all duration-300 group-hover:bg-forsythia"
                style={{
                  transform: isMobileOpen
                    ? i === 0 ? 'translateY(7px) rotate(45deg)'
                      : i === 2 ? 'translateY(-7px) rotate(-45deg)'
                        : 'scaleX(0)'
                    : 'none',
                  opacity: isMobileOpen && i === 1 ? 0 : 1,
                }}
              />
            ))}
          </button>

        </div>
      </header>

      {/* ── Mobile Drawer ── */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        className={`fixed top-16 left-0 right-0 z-[49] bg-bg-primary/95 backdrop-blur-xl border-b border-white/10 overflow-hidden transition-all duration-300 ease-out ${
          isMobileOpen ? 'max-h-[400px] py-6 px-6 opacity-100' : 'max-h-0 py-0 px-6 opacity-0'
        }`}
      >
        <nav aria-label="Mobile navigation links" className="flex flex-col">
          {NAV_LINKS.map(({ label, href }, i) => (
            <a
              key={href}
              href={href}
              onClick={(e) => handleNavClick(e, href)}
              className={`block font-mono text-base text-text-secondary no-underline py-3.5 transition-colors duration-200 hover:text-forsythia ${
                i < NAV_LINKS.length - 1 ? 'border-b border-white/5' : ''
              }`}
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="flex gap-3 mt-6">
          <Button variant="ghost" size="sm" className="flex-1">Log in</Button>
          <Button variant="primary" size="sm" className="flex-1">Get Started</Button>
        </div>
      </div>
    </>
  )
}