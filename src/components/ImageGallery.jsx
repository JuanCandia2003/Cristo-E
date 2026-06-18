import { useState, useEffect } from 'react'

export default function ImageGallery({ images }) {
  const [selectedIndex, setSelectedIndex] = useState(null)

  const isOpen = selectedIndex !== null

  useEffect(() => {
    const handleKey = (e) => {
      if (!isOpen) return
      if (e.key === 'Escape') setSelectedIndex(null)
      if (e.key === 'ArrowRight') setSelectedIndex((i) => (i + 1) % images.length)
      if (e.key === 'ArrowLeft') setSelectedIndex((i) => (i - 1 + images.length) % images.length)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [isOpen, images.length])

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  return (
    <>
      <div className="gallery-grid" id="image-gallery">
        {images.map((img, i) => (
          <div key={i} className="gallery-item" onClick={() => setSelectedIndex(i)}>
            <img src={img.src} alt={img.alt} loading="lazy" />
            {img.caption && <div className="gallery-caption">{img.caption}</div>}
          </div>
        ))}
      </div>

      {isOpen && (
        <div className="gallery-modal" onClick={() => setSelectedIndex(null)} id="gallery-modal">
          <div className="gallery-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedIndex(null)} aria-label="Cerrar">×</button>

            <button className="modal-nav modal-prev" onClick={() => setSelectedIndex((selectedIndex - 1 + images.length) % images.length)} aria-label="Anterior">
              <svg viewBox="0 0 24 24"><polyline points="15,18 9,12 15,6" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </button>

            <img src={images[selectedIndex].src} alt={images[selectedIndex].alt} />

            {images[selectedIndex].caption && (
              <p className="gallery-modal-caption">{images[selectedIndex].caption}</p>
            )}
            {images[selectedIndex].sub && (
              <p className="gallery-modal-sub">{images[selectedIndex].sub}</p>
            )}

            <button className="modal-nav modal-next" onClick={() => setSelectedIndex((selectedIndex + 1) % images.length)} aria-label="Siguiente">
              <svg viewBox="0 0 24 24"><polyline points="9,6 15,12 9,18" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </button>
          </div>
        </div>
      )}
    </>
  )
}
