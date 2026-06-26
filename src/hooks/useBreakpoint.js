import { useState, useEffect } from 'react'
import { BREAKPOINTS } from '../constants/index.js'

export function useBreakpoint() {
  const [isMobile, setIsMobile] = useState(
    () => window.innerWidth < BREAKPOINTS.desktop
  )

  useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${BREAKPOINTS.desktop - 1}px)`)

    const handler = (e) => setIsMobile(e.matches)

    // Modern API
    if (mql.addEventListener) {
      mql.addEventListener('change', handler)
    } else {
      mql.addListener(handler)
    }

    return () => {
      if (mql.removeEventListener) {
        mql.removeEventListener('change', handler)
      } else {
        mql.removeListener(handler)
      }
    }
  }, [])

  return { isMobile, isDesktop: !isMobile }
}