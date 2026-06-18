export default function Footer({ setView }) {
  return (
    <footer className="footer" id="footer">
      <div className="footer-inner">
        <div>
          <h4>Cristo de la Concordia</h4>
          <p>Cerro San Pedro, Cochabamba, Bolivia. El monumento más emblemático de la ciudad de la eterna primavera.</p>
          <div className="footer-social">
            <a href="#" aria-label="Facebook">
              <svg viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg>
            </a>
            <a href="#" aria-label="Instagram">
              <svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="5"/><circle cx="17.5" cy="6.5" r="1.5"/></svg>
            </a>
            <a href="#" aria-label="YouTube">
              <svg viewBox="0 0 24 24"><path d="M22.54 6.42a2.78 2.78 0 00-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 00-1.94 2A29 29 0 001 12a29 29 0 00.46 5.58 2.78 2.78 0 001.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 001.94-2A29 29 0 0023 12a29 29 0 00-.46-5.58zM9.75 15.02V8.98L15.5 12l-5.75 3.02z"/></svg>
            </a>
          </div>
        </div>
        <div>
          <h4>Explorar</h4>
          <p><a href="#" onClick={(e) => { e.preventDefault(); setView('landing') }}>Inicio</a></p>
          <p><a href="#" onClick={(e) => { e.preventDefault(); setView('viacrucis') }}>Vía Crucis</a></p>
          <p><a href="#" onClick={(e) => { e.preventDefault(); setView('florafauna') }}>Flora y Fauna</a></p>
          <p><a href="#" onClick={(e) => { e.preventDefault(); setView('historia') }}>Historia</a></p>
        </div>
        <div>
          <h4>Información</h4>
          <p>📍 Cerro San Pedro, Cochabamba</p>
          <p>🕐 Horario: 8:00 - 18:00 (Mar - Dom)</p>
          <p>📞 +591 4 4123456</p>
          <p>✉️ info@cristocochabamba.bo</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2025 Cristo de la Concordia — Cochabamba, Bolivia. Todos los derechos reservados.</p>
      </div>
    </footer>
  )
}
