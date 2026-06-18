import { useState } from 'react'

const activities = [
  { category: 'Deportes', badge: 'badge-sport', title: 'Senderismo al Cristo', desc: 'Recorre las 1.399 gradas que ascienden al monumento. Un camino rodeado de naturaleza con vistas panorámicas del valle.', img: '/images/senderismo-card.png' },
  { category: 'Deportes', badge: 'badge-sport', title: 'Parapente sobre el Valle', desc: 'Vuela sobre Cochabamba y observa el Cristo desde las alturas. Una experiencia de adrenalina pura con vistas únicas.', img: '/images/senderismo-card.png' },
  { category: 'Cultura', badge: 'badge-culture', title: 'Festivales Tradicionales', desc: 'Vive las festividades de Urkupiña, Carnaval y las celebraciones religiosas que llenan de color y música la ciudad.', img: '/images/hero-landing.png' },
  { category: 'Arte', badge: 'badge-art', title: 'Artesanía Local', desc: 'Descubre textiles, cerámicas y obras de artistas cochabambinos en los mercados artesanales cercanos al cerro.', img: '/images/hero-landing.png' },
  { category: 'Cultura', badge: 'badge-culture', title: 'Gastronomía Valluna', desc: 'Saborea el pique macho, silpancho y chicha cochabambina. La capital gastronómica de Bolivia te espera.', img: '/images/hero-landing.png' },
  { category: 'Deportes', badge: 'badge-sport', title: 'Ciclismo de Montaña', desc: 'Explora las rutas del Cerro San Pedro en bicicleta. Senderos para todos los niveles con paisajes impresionantes.', img: '/images/senderismo-card.png' },
]

const announcements = [
  { date: '15 Jul 2025', title: 'Festival de la Primavera en el Cerro', desc: 'Celebra la llegada de la primavera con música en vivo, danzas tradicionales y una feria gastronómica al pie del Cristo.' },
  { date: '22 Ago 2025', title: 'Carrera de Ascenso — 1.399 Gradas', desc: 'Participa en la carrera anual de ascenso a las gradas del Cristo. Categorías para todas las edades.' },
  { date: '10 Sep 2025', title: 'Exposición Fotográfica del Valle', desc: 'Muestra fotográfica al aire libre con las mejores imágenes del Cristo y el valle cochabambino.' },
  { date: '24 Oct 2025', title: 'Noche de Estrellas en el Cerro', desc: 'Observación astronómica guiada desde la cima del Cerro San Pedro. Telescopios y guías especializados.' },
]

const mapPoints = [
  { id: 1, top: '25%', left: '50%', label: 'Cristo de la Concordia', desc: 'Monumento de 34.20m de altura' },
  { id: 2, top: '55%', left: '25%', label: 'Inicio de Gradas', desc: '1.399 escalones hasta la cima' },
  { id: 3, top: '40%', left: '75%', label: 'Teleférico', desc: 'Ascenso en teleférico panorámico' },
  { id: 4, top: '70%', left: '55%', label: 'Sendero Natural', desc: 'Ruta de senderismo ecológico' },
  { id: 5, top: '35%', left: '35%', label: 'Vía Crucis', desc: '14 estaciones de oración' },
]

export default function LandingPage({ setView }) {
  const [activePoint, setActivePoint] = useState(null)
  const [filter, setFilter] = useState('Todos')

  const filtered = filter === 'Todos' ? activities : activities.filter(a => a.category === filter)

  return (
    <>
      {/* HERO */}
      <section className="hero" id="hero-section">
        <div className="hero-bg" style={{ backgroundImage: 'url(/images/hero-landing.png)' }} />
        <div className="hero-overlay" />
        <div className="hero-content">
          <h1>Cristo de la Concordia</h1>
          <p>Cochabamba, la ciudad de la eterna primavera, te invita a descubrir uno de los monumentos más grandes del mundo desde lo alto del Cerro San Pedro.</p>
          <button className="btn-primary" onClick={() => setView('viacrucis')} id="cta-explore">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            Explorar
          </button>
        </div>
      </section>

      {/* ACTIVIDADES */}
      <section className="section" id="activities-section">
        <h2 className="section-title">Actividades en el Cristo</h2>
        <p className="section-subtitle">Aventura, cultura y arte en el corazón de Cochabamba</p>
        <div className="section-divider" />

        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
          {['Todos', 'Deportes', 'Cultura', 'Arte'].map(cat => (
            <button key={cat} className={filter === cat ? 'btn-primary' : 'btn-secondary'} onClick={() => setFilter(cat)} style={{ padding: '0.5rem 1.25rem', fontSize: '0.85rem' }}>
              {cat}
            </button>
          ))}
        </div>

        <div className="card-grid">
          {filtered.map((act, i) => (
            <div className="card" key={i} style={{ animationDelay: `${i * 0.1}s` }}>
              <img className="card-img" src={act.img} alt={act.title} />
              <div className="card-body">
                <span className={`card-badge ${act.badge}`}>{act.category}</span>
                <h3>{act.title}</h3>
                <p>{act.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* MAPA SIMULADO */}
      <section className="section" id="map-section">
        <h2 className="section-title">Mapa del Cerro San Pedro</h2>
        <p className="section-subtitle">Explora los puntos de interés del monumento</p>
        <div className="section-divider" />

        <div className="map-container" style={{ backgroundImage: 'linear-gradient(135deg, #c8dfc0 0%, #a8cce0 50%, #d4e0c8 100%)' }}>
          {/* SVG montaña decorativa */}
          <svg viewBox="0 0 800 400" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.15 }}>
            <polygon points="0,400 200,100 400,250 500,80 700,200 800,400" fill="#818B07"/>
            <polygon points="100,400 300,180 500,300 800,400" fill="#6CA2E8"/>
          </svg>

          {mapPoints.map(p => (
            <div key={p.id}>
              <div className="map-point" style={{ top: p.top, left: p.left }} onClick={() => setActivePoint(activePoint === p.id ? null : p.id)} aria-label={p.label}>
                <svg viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3" fill="white"/></svg>
              </div>
              {activePoint === p.id && (
                <div className="map-tooltip visible" style={{ top: `calc(${p.top} - 70px)`, left: p.left, transform: 'translateX(-50%)' }}>
                  <strong>{p.label}</strong>
                  <p style={{ fontSize: '0.8rem', color: '#6B6560', marginTop: '0.25rem' }}>{p.desc}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ANUNCIOS */}
      <section className="section" id="announcements-section" style={{ background: 'linear-gradient(180deg, transparent, rgba(108,162,232,0.05))' }}>
        <h2 className="section-title">Próximos Eventos</h2>
        <p className="section-subtitle">No te pierdas las actividades programadas en el Cristo</p>
        <div className="section-divider" />

        <div className="announcements-grid">
          {announcements.map((a, i) => (
            <div className="announcement" key={i}>
              <p className="announcement-date">{a.date}</p>
              <h3>{a.title}</h3>
              <p>{a.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="hero" style={{ minHeight: '50vh' }} id="cta-section">
        <div className="hero-bg" style={{ backgroundImage: 'url(/images/hero-landing.png)' }} />
        <div className="hero-overlay" />
        <div className="hero-content">
          <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '1rem', color: 'white' }}>¿Listo para la aventura?</h2>
          <p>Descubre la fe, la naturaleza y la historia que rodean al Cristo de la Concordia.</p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="btn-primary" onClick={() => setView('viacrucis')}>Vía Crucis</button>
            <button className="btn-primary" onClick={() => setView('florafauna')} style={{ background: 'var(--color-olive)' }}>Flora y Fauna</button>
            <button className="btn-primary" onClick={() => setView('historia')} style={{ background: 'var(--color-terracotta)' }}>Historia</button>
          </div>
        </div>
      </section>
    </>
  )
}
