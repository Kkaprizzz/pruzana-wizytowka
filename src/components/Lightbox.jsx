import { useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Icon from './Icon'

// Pełnoekranowy podgląd zdjęcia z nawigacją (strzałki / klawiatura).
export default function Lightbox({ items, index, onClose, onPrev, onNext }) {
  const open = index !== null && index >= 0

  const handleKey = useCallback(
    (e) => {
      if (!open) return
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') onPrev()
      if (e.key === 'ArrowRight') onNext()
    },
    [open, onClose, onPrev, onNext]
  )

  useEffect(() => {
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [handleKey])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const item = open ? items[index] : null

  return (
    <AnimatePresence>
      {open && item && (
        <motion.div
          className="lightbox"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <button className="lb-btn lb-close" onClick={onClose} aria-label="Zamknij">
            <Icon name="i-close" />
          </button>
          <button
            className="lb-btn lb-prev"
            onClick={(e) => { e.stopPropagation(); onPrev() }}
            aria-label="Poprzednie zdjęcie"
          >
            <Icon name="i-arrow-left" />
          </button>

          <motion.figure
            className="lb-figure"
            key={index}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.3 }}
            onClick={(e) => e.stopPropagation()}
          >
            <img src={item.src} alt={item.caption} />
            <figcaption>{item.caption}</figcaption>
          </motion.figure>

          <button
            className="lb-btn lb-next"
            onClick={(e) => { e.stopPropagation(); onNext() }}
            aria-label="Następne zdjęcie"
          >
            <Icon name="i-arrow-right" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
