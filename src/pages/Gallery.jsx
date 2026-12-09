import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import { galleryCategories, galleryItems } from '../data/gallery'

export default function Gallery() {
  const [category, setCategory] = useState('All')
  const [active, setActive] = useState(null)
  const items = category === 'All' ? galleryItems : galleryItems.filter((item) => item.category === category)

  useEffect(() => {
    if (active === null) return
    const onKey = (event) => {
      if (event.key === 'Escape') setActive(null)
      if (event.key === 'ArrowLeft') setActive((value) => (value - 1 + items.length) % items.length)
      if (event.key === 'ArrowRight') setActive((value) => (value + 1) % items.length)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey) }
  }, [active, items.length])

  function move(direction) {
    setActive((value) => (value + direction + items.length) % items.length)
  }

  return (
    <>
      <header className="page-hero gallery-hero">
        <img src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=2000&q=88" alt="Expansive agricultural landscape" />
        <div className="page-hero-overlay" />
        <div className="container page-hero-content">
          <p className="eyebrow">Our world</p>
          <h1>Field, lab &<br /><em>everything between.</em></h1>
        </div>
      </header>
      <section className="gallery-section section">
        <div className="container">
          <SectionHeading eyebrow="Visual journal" title="Science in its element." />
          <div className="gallery-filters">
            {galleryCategories.map((item) => <button type="button" className={category === item ? 'active' : ''} key={item} onClick={() => setCategory(item)}>{item}</button>)}
          </div>
          <motion.div layout className="masonry-grid">
            <AnimatePresence>
              {items.map((item, index) => (
                <motion.button layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className={`gallery-item ${item.size}`} key={item.src} onClick={() => setActive(index)}>
                  <img src={item.src} alt={item.alt} />
                  <span><b>{item.category}</b><small>View image</small></span>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
      <AnimatePresence>
        {active !== null && (
          <motion.div className="lightbox" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} role="dialog" aria-modal="true">
            <button className="lightbox-close" type="button" onClick={() => setActive(null)} aria-label="Close lightbox"><X /></button>
            <button className="lightbox-prev" type="button" onClick={() => move(-1)} aria-label="Previous image"><ChevronLeft /></button>
            <motion.img key={items[active].src} initial={{ scale: 0.96, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} src={items[active].src} alt={items[active].alt} />
            <button className="lightbox-next" type="button" onClick={() => move(1)} aria-label="Next image"><ChevronRight /></button>
            <p>{items[active].category}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
