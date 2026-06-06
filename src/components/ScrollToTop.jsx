import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// Po zmianie trasy przewija stronę na samą górę.
export default function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' })
  }, [pathname])
  return null
}
