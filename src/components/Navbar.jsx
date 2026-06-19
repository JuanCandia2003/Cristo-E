import { useState, useEffect } from 'react'

export default function Navbar({ view, setView }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navigate = (v) => {
    setView(v)
    setMenuOpen(false)
  }

  const handleLinkClick = (e, targetView, elementId) => {
    e.preventDefault()
    navigate(targetView)
    if (elementId) {
      setTimeout(() => {
        const el = document.getElementById(elementId)
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
      }, 200)
    }
  }

  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}`} id="main-navbar">
      <div className="navbar-inner">
        <button className="navbar-logo" onClick={(e) => handleLinkClick(e, 'landing')} aria-label="Volver al inicio">
          <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            {/* Hill/Pedestal */}
            <path d="M16 52 C24 46, 40 46, 48 52" />
            <path d="M24 46 L26 40 L38 40 L40 46" />
            <rect x="28" y="34" width="8" height="6" />
            {/* Christ Figure */}
            <path d="M32 16 L32 34" />
            <path d="M18 20 C24 19, 40 19, 46 20" />
            <circle cx="32" cy="12" r="3" fill="currentColor" />
            <path d="M28 34 L26 46 M36 34 L38 46" />
          </svg>
          <div className="navbar-brand">
            <span className="navbar-title">Rutas Cochabamba</span>
            <span className="navbar-subtitle">Cada ruta cuenta una historia</span>
          </div>
        </button>

        <button
          className={`hamburger${menuOpen ? ' open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menú de navegación"
          id="hamburger-btn"
        >
          <span /><span /><span />
        </button>

        <div className={`nav-links${menuOpen ? ' open' : ''}`} id="nav-links">
          <a href="#" className={view === 'landing' ? 'active' : ''} onClick={(e) => handleLinkClick(e, 'landing')}>Inicio</a>
          <a href="#" className={view === 'viacrucis' ? 'active' : ''} onClick={(e) => handleLinkClick(e, 'viacrucis')}>Vía Crucis</a>
          <a href="#" className={view === 'florafauna' ? 'active' : ''} onClick={(e) => handleLinkClick(e, 'florafauna')}>Flora y Fauna</a>
          <a href="#" className={view === 'landing' ? '' : ''} onClick={(e) => handleLinkClick(e, 'landing', 'announcements-section')}>Eventos</a>
          <a href="#" className={view === 'historia' ? 'active' : ''} onClick={(e) => handleLinkClick(e, 'historia')}>Historia</a>
        </div>

        <div className="nav-actions">
          <button className="btn-search" aria-label="Buscar" onClick={(e) => handleLinkClick(e, 'landing', 'activities-section')}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: 18, height: 18 }}>
              <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
          </button>
          
          <button className="btn-qr" aria-label="Escanear código QR para iniciar" onClick={(e) => handleLinkClick(e, 'landing', 'footer')}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: 20, height: 20 }}>
              <rect x="3" y="3" width="7" height="7" />
              <rect x="14" y="3" width="7" height="7" />
              <rect x="14" y="14" width="7" height="7" />
              <rect x="3" y="14" width="7" height="7" />
              <path d="M7 17h.01M17 17h.01M17 7h.01M7 7h.01" strokeWidth="3.5" />
            </svg>
            <div className="btn-qr-text">
              <span className="btn-qr-title">Escanear QR</span>
              <span className="btn-qr-subtitle">Iniciar recorrido</span>
            </div>
          </button>
        </div>
      </div>
    </nav>
  )
}
