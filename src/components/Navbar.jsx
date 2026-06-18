import { useState, useEffect } from 'react'

export default function Navbar({ view, setView }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navigate = (v) => {
    setView(v)
    setMenuOpen(false)
  }

  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}`} id="main-navbar">
      <div className="navbar-inner">
        <button className="navbar-logo" onClick={() => navigate('landing')}>
          <svg viewBox="0 0 32 32" fill="none">
            <circle cx="16" cy="16" r="15" fill="rgba(255,255,255,0.2)"/>
            <rect x="14" y="6" width="4" height="20" rx="1.5" fill="white"/>
            <rect x="8" y="10" width="16" height="4" rx="1.5" fill="white"/>
          </svg>
          Cristo de la Concordia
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
          <a href="#" className={view === 'landing' ? 'active' : ''} onClick={(e) => { e.preventDefault(); navigate('landing') }}>Inicio</a>
          <a href="#" className={view === 'viacrucis' ? 'active' : ''} onClick={(e) => { e.preventDefault(); navigate('viacrucis') }}>Vía Crucis</a>
          <a href="#" className={view === 'florafauna' ? 'active' : ''} onClick={(e) => { e.preventDefault(); navigate('florafauna') }}>Flora y Fauna</a>
          <a href="#" className={view === 'historia' ? 'active' : ''} onClick={(e) => { e.preventDefault(); navigate('historia') }}>Historia</a>
        </div>
      </div>
    </nav>
  )
}
