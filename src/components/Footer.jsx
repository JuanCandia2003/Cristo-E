export default function Footer({ setView }) {
  const handleScrollToTop = (e, targetView) => {
    e.preventDefault()
    setView(targetView)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer id="footer">
      {/* 1. QR ESCANER BANNER */}
      <div className="qr-footer-banner">
        <div className="qr-footer-inner">
          <div className="qr-footer-left">
            <span className="qr-footer-cursive">Escanéame</span>
            <h3 className="qr-footer-title">Escanea, explora y vive la experiencia</h3>
            <p className="qr-footer-desc">
              Nuestros códigos QR están ubicados estratégicamente a lo largo de las estaciones y senderos. Te guiarán en cada paso con audioguías, fotos históricas y detalles únicos.
            </p>
          </div>
          
          <div className="qr-steps-flow">
            {/* Step 1: Escanea */}
            <div className="qr-step-item">
              <div className="qr-step-icon-circle">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="3" width="7" height="7" />
                  <rect x="14" y="3" width="7" height="7" />
                  <rect x="14" y="14" width="7" height="7" />
                  <rect x="3" y="14" width="7" height="7" />
                  <path d="M7 17h.01M17 17h.01M17 7h.01M7 7h.01" strokeWidth="3" />
                </svg>
              </div>
              <span className="qr-step-label">1. Escanea</span>
              <span className="qr-step-sublabel">Código QR</span>
            </div>

            {/* Step 2: Descubre */}
            <div className="qr-step-item">
              <div className="qr-step-icon-circle">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
                  <line x1="12" y1="18" x2="12.01" y2="18" strokeWidth="3" />
                </svg>
              </div>
              <span className="qr-step-label">2. Descubre</span>
              <span className="qr-step-sublabel">Contenido</span>
            </div>

            {/* Step 3: Escucha */}
            <div className="qr-step-item">
              <div className="qr-step-icon-circle">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 18v-6a9 9 0 0118 0v6M21 19a2 2 0 01-2 2h-1a2 2 0 01-2-2v-3a2 2 0 012-2h3 M3 19a2 2 0 002 2h1a2 2 0 002-2v-3a2 2 0 00-2-2H3" />
                </svg>
              </div>
              <span className="qr-step-label">3. Escucha</span>
              <span className="qr-step-sublabel">Audioguía</span>
            </div>

            {/* Step 4: Disfruta */}
            <div className="qr-step-item">
              <div className="qr-step-icon-circle">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z" />
                  <circle cx="12" cy="13" r="4" />
                </svg>
              </div>
              <span className="qr-step-label">4. Disfruta</span>
              <span className="qr-step-sublabel">Tu aventura</span>
            </div>
          </div>
        </div>

        {/* Decorative Flower Vectors (SVG) in bottom right */}
        <svg className="flower-decor-container" viewBox="0 0 200 200" fill="none">
          <circle cx="120" cy="120" r="15" fill="#FFE699" />
          <path d="M120 105 C110 80, 130 80, 120 105 Z" fill="#E85C20" opacity="0.9" />
          <path d="M120 135 C110 160, 130 160, 120 135 Z" fill="#E85C20" opacity="0.9" />
          <path d="M105 120 C80 110, 80 130, 105 120 Z" fill="#E85C20" opacity="0.9" />
          <path d="M135 120 C160 110, 160 130, 135 120 Z" fill="#E85C20" opacity="0.9" />
          
          <path d="M110 110 C90 90, 110 70, 110 110 Z" fill="#E85C20" opacity="0.75" />
          <path d="M130 130 C150 150, 130 170, 130 130 Z" fill="#E85C20" opacity="0.75" />
          <path d="M110 130 C90 150, 70 130, 110 130 Z" fill="#E85C20" opacity="0.75" />
          <path d="M130 110 C150 90, 170 110, 130 110 Z" fill="#E85C20" opacity="0.75" />

          {/* Another smaller yellow flower */}
          <circle cx="60" cy="140" r="10" fill="#E85C20" />
          <path d="M60 130 C50 110, 70 110, 60 130 Z" fill="#FFE699" />
          <path d="M60 150 C50 170, 70 170, 60 150 Z" fill="#FFE699" />
          <path d="M50 140 C30 130, 30 150, 50 140 Z" fill="#FFE699" />
          <path d="M70 140 C90 130, 90 150, 70 140 Z" fill="#FFE699" />
        </svg>
      </div>

      {/* 2. STANDARD FOOTER SECTION */}
      <div className="footer-standard">
        <div className="footer-inner">
          <div>
            <h4>Rutas Cochabamba</h4>
            <p>Cerro San Pedro, Cochabamba, Bolivia. El monumento del Cristo de la Concordia y sus senderos naturales.</p>
            <div className="footer-social">
              <a href="#" aria-label="Facebook">
                <svg viewBox="0 0 24 24" style={{ width: 18, height: 18 }} fill="currentColor"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg>
              </a>
              <a href="#" aria-label="Instagram">
                <svg viewBox="0 0 24 24" style={{ width: 18, height: 18 }} fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="5"/><circle cx="17.5" cy="6.5" r="1.5"/></svg>
              </a>
              <a href="#" aria-label="YouTube">
                <svg viewBox="0 0 24 24" style={{ width: 18, height: 18 }} fill="currentColor"><path d="M22.54 6.42a2.78 2.78 0 00-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 00-1.94 2A29 29 0 001 12a29 29 0 00.46 5.58zM9.75 15.02V8.98L15.5 12l-5.75 3.02z"/></svg>
              </a>
            </div>
          </div>
          <div>
            <h4>Explorar</h4>
            <p><a href="#" onClick={(e) => handleScrollToTop(e, 'landing')}>Inicio</a></p>
            <p><a href="#" onClick={(e) => handleScrollToTop(e, 'viacrucis')}>Vía Crucis</a></p>
            <p><a href="#" onClick={(e) => handleScrollToTop(e, 'florafauna')}>Flora y Fauna</a></p>
            <p><a href="#" onClick={(e) => handleScrollToTop(e, 'historia')}>Historia</a></p>
          </div>
          <div>
            <h4>Contacto</h4>
            <p>📍 Cerro San Pedro, Cochabamba</p>
            <p>🕐 Horario: 8:00 - 18:00 (Mar - Dom)</p>
            <p>📞 +591 4 4123456</p>
            <p>✉️ info@rutascochabamba.bo</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2026 Rutas Cochabamba — Cochabamba, Bolivia. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
