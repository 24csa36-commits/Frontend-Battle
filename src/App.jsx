import { useEffect } from 'react'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Hero from './components/sections/Hero'
import Features from './components/sections/Features'
import Pricing from './components/sections/Pricing'
import BentoGrid from './components/sections/BentoGrid'
import Accordion from './components/sections/Accordion'

export default function App() {
  // Restore scroll position on hard refresh
  useEffect(() => {
    window.history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)
  }, [])

  return (
    <>
      {/* Skip to main content — accessibility */}
      <a
        href="#main-content"
        style={{
          position: 'fixed',
          top: '-100px',
          left: '16px',
          zIndex: 9999,
          padding: '12px 20px',
          backgroundColor: 'var(--color-forsythia)',
          color: 'var(--color-oceanic)',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.85rem',
          fontWeight: '700',
          borderRadius: '8px',
          textDecoration: 'none',
          transition: 'top 175ms cubic-bezier(0,0,0.2,1)',
        }}
        onFocus={e => e.currentTarget.style.top = '16px'}
        onBlur={e => e.currentTarget.style.top = '-100px'}
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Features />
        <BentoGrid />
        <Pricing />
        <Accordion />
      </main>

      <Footer />
    </>
  )
}