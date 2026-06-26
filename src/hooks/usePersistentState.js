import { useState, useEffect } from 'react'

/**
 * Drop-in replacement for useState that persists to localStorage.
 * Falls back silently if localStorage is unavailable (SSR / private browsing).
 *
 * @param {string} key          - localStorage key
 * @param {*}      initialValue - default value if nothing stored
 */
export function usePersistentState(key, initialValue) {
  const [state, setState] = useState(() => {
    try {
      const stored = localStorage.getItem(key)
      return stored !== null ? JSON.parse(stored) : initialValue
    } catch {
      return initialValue
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(state))
    } catch {
      // localStorage unavailable — degrade gracefully
    }
  }, [key, state])

  return [state, setState]
}