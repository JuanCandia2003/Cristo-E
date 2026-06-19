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
          <img src="/images/logo.png" alt="Rutas Cochabamba" className="navbar-logo-img" />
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
              <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  )
}
