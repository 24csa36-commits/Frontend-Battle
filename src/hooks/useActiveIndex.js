import { useState, useCallback } from 'react'

export function useActiveIndex(initial = null) {
  const [activeIndex, setActiveIndex] = useState(initial)

  const setIndex = useCallback((index) => {
    setActiveIndex(index)
  }, [])

  const toggle = useCallback((index) => {
    setActiveIndex(prev => prev === index ? null : index)
  }, [])

  const clear = useCallback(() => {
    setActiveIndex(null)
  }, [])

  return { activeIndex, setIndex, toggle, clear }
}