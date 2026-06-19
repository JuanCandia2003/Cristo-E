import { useState, useEffect, useRef, useCallback } from 'react'

const activities = [
  { category: 'Deportes', badge: 'badge-sport', title: 'Senderismo al Cristo', desc: 'Recorre las 1.399 gradas que ascienden al monumento. Un camino rodeado de naturaleza con vistas panorámicas del valle.', img: '/images/senderismo-card.png' },
  { category: 'Deportes', badge: 'badge-sport', title: 'Parapente sobre el Valle', desc: 'Vuela sobre Cochabamba y observa el Cristo desde las alturas. Una experiencia de adrenalina pura con vistas únicas.', img: '/images/hero-landing.png' },
  { category: 'Cultura', badge: 'badge-culture', title: 'Festivales Tradicionales', desc: 'Vive las festividades de Urkupiña, Carnaval y las celebraciones religiosas que llenan de color y música la ciudad.', img: '/images/activities-collage.png' },
  { category: 'Arte', badge: 'badge-art', title: 'Artesanía Local', desc: 'Descubre textiles, cerámicas y obras de artistas cochabambinos en los mercados artesanales cercanos al cerro.', img: '/images/activities-collage.png' },
  { category: 'Cultura', badge: 'badge-culture', title: 'Gastronomía Valluna', desc: 'Saborea el pique macho, silpancho y chicha cochabambina. La capital gastronómica de Bolivia te espera.', img: '/images/activities-collage.png' },
  { category: 'Deportes', badge: 'badge-sport', title: 'Ciclismo de Montaña', desc: 'Explora las rutas del Cerro San Pedro en bicicleta. Senderos para todos los niveles con paisajes impresionantes.', img: '/images/senderismo-card.png' },
]

const announcements = [
  { date: '15 Jul 2025', title: 'Festival de la Primavera en el Cerro', desc: 'Celebra la llegada de la primavera con música en vivo, danzas tradicionales y una feria gastronómica al pie del Cristo.' },
  { date: '22 Ago 2025', title: 'Carrera de Ascenso — 1.399 Gradas', desc: 'Participa en la carrera anual de ascenso a las gradas del Cristo. Categorías para todas las edades.' },
  { date: '10 Sep 2025', title: 'Exposición Fotográfica del Valle', desc: 'Muestra fotográfica al aire libre con las mejores imágenes del Cristo y el valle cochabambino.' },
  { date: '24 Oct 2025', title: 'Noche de Estrellas en el Cerro', desc: 'Observación astronómica guiada desde la cima del Cerro San Pedro. Telescopios y guías especializados.' },
]

const categories = [
  { id: 'rutas', title: 'Vía Crucis', desc: 'Recorrido de las 14 estaciones', iconClass: 'cat-rutas', icon: 'route', target: 'viacrucis' },
  { id: 'senderos', title: 'Rutas', desc: 'Senderos del Cerro San Pedro', iconClass: 'cat-senderos', icon: 'map', target: 'rutas' },
  { id: 'historia', title: 'Historia', desc: 'Conoce nuestro patrimonio', iconClass: 'cat-historia', icon: 'history', target: 'historia' },
  { id: 'flora', title: 'Flora y Fauna', desc: 'Naturaleza que inspira', iconClass: 'cat-flora', icon: 'leaf', target: 'florafauna' },
  { id: 'miradores', title: 'Miradores', desc: 'Vistas del valle', iconClass: 'cat-miradores', icon: 'eye', target: 'miradores' },
]

const miradorImages = [
  { src: '/images/mirador-1.jpg', caption: 'Mirador del Cristo — vista panorámica de Cochabamba' },
  { src: '/images/mirador-2.png', caption: 'Mirador Sendero Ecológico — naturaleza andina' },
  { src: '/images/mirador-3.jpg', caption: 'Mirador Sur — el valle desde las alturas' },
  { src: '/images/mirador-4.jpg', caption: 'Mirador Estaciones — fe con vista' },
  { src: '/images/mirador-5.jpg', caption: 'Vista del Cristo desde el valle' },
  { src: '/images/mirador-6.jpg', caption: 'Amanecer en el Cerro San Pedro' },
  { src: '/images/mirador-7.jpg', caption: 'Mirador de la escalinata' },
  { src: '/images/mirador-8.jpg', caption: 'Panorámica nocturna de Cochabamba' },
]

const trailsInfo = [
  { name: 'Sendero de las Gradas', distance: '2.5 km', difficulty: 'Moderado', duration: '1-1.5 h', desc: '1.399 gradas hasta la cima del Cristo. El recorrido clásico.' },
  { name: 'Sendero Ecológico', distance: '3.2 km', difficulty: 'Fácil', duration: '2 h', desc: 'Ladera norte del cerro, ideal para observación de aves y flora nativa.' },
  { name: 'Ruta del Mirador', distance: '1.8 km', difficulty: 'Moderado', duration: '45 min', desc: 'Camino corto al mirador sur con la mejor vista panorámica del valle.' },
]

const renderCatIcon = (iconName) => {
  switch (iconName) {
    case 'route':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 20l-5-2V4l5 2 6-2 5 2v14l-5-2-6 2zM9 6v14M15 4v14" />
        </svg>
      )
    case 'map':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 20l-5-2V4l5 2 6-2 5 2v14l-5-2-6 2zM3 6v14M15 4v14" />
          <path d="M12 6v14" />
        </svg>
      )
    case 'history':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 8v4l3 3M12 2a10 10 0 11-10 10c0-2.3 1.1-4.7 2.8-6.3L6 8" />
          <path d="M2 3h4v4" />
        </svg>
      )
    case 'eye':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      )
    case 'leaf':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M11 20A7 7 0 014 13c0-3 2.5-6 7-10 4.5 4 7 7 7 10a7 7 0 01-7 7z M11 3v17" />
        </svg>
      )
    default:
      return null
  }
}

export default function LandingPage({ setView }) {
  const [filter, setFilter] = useState('Todos')
  const [activeIndex, setActiveIndex] = useState(0)
  const [sliderIndex, setSliderIndex] = useState(0)
  const [featuredDot, setFeaturedDot] = useState(0)
  const [activeCategory, setActiveCategory] = useState(null)
  const [miradorIndex, setMiradorIndex] = useState(0)

  const filtered = filter === 'Todos' ? activities : activities.filter(a => a.category === filter)

  useEffect(() => { setActiveIndex(0) }, [filter])

  const carouselRef = useRef(null)
  const touchStartX = useRef(0)
  const touchEndX = useRef(0)

  const nextSlide = useCallback(() => setActiveIndex(prev => (prev + 1) % filtered.length), [filtered.length])
  const prevSlide = useCallback(() => setActiveIndex(prev => (prev - 1 + filtered.length) % filtered.length), [filtered.length])

  const handleTouchStart = (e) => { touchStartX.current = e.touches[0].clientX }
  const handleTouchMove = (e) => { touchEndX.current = e.touches[0].clientX }
  const handleTouchEnd = () => {
    const diff = touchStartX.current - touchEndX.current
    if (Math.abs(diff) > 50) {
      diff > 0 ? nextSlide() : prevSlide()
    }
  }

  const miradorTouchStartX = useRef(0)
  const miradorTouchEndX = useRef(0)

  const handleMiradorTouchStart = (e) => { miradorTouchStartX.current = e.touches[0].clientX }
  const handleMiradorTouchMove = (e) => { miradorTouchEndX.current = e.touches[0].clientX }
  const handleMiradorTouchEnd = () => {
    const diff = miradorTouchStartX.current - miradorTouchEndX.current
    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        setMiradorIndex(prev => (prev + 1) % miradorImages.length)
      } else {
        setMiradorIndex(prev => (prev - 1 + miradorImages.length) % miradorImages.length)
      }
    }
  }

  const handleCategoryClick = (target) => {
    if (target === 'viacrucis' || target === 'florafauna' || target === 'historia') {
      setView(target)
    } else if (target === 'rutas') {
      setActiveCategory('rutas')
    } else if (target === 'miradores') {
      setActiveCategory('miradores')
      setMiradorIndex(0)
    } else {
      alert("¡Próximamente disponible! Estamos construyendo esta ruta y experiencia para ti.")
    }
  }

  return (
    <>
      {/* REDESIGNED HERO */}
      <section className="hero-container" id="hero-section">
        <div className="hero-left">
          <div className="hero-left-decor" />
          <svg className="hero-left-leaves" viewBox="0 0 100 100" fill="currentColor" color="var(--color-olive)">
            <path d="M10 80 C20 60, 40 50, 60 60 C50 80, 30 90, 10 80 Z" opacity="0.8" />
            <path d="M5 60 C15 45, 30 35, 45 45 C35 60, 20 70, 5 60 Z" opacity="0.6" />
            <path d="M25 40 C35 25, 50 15, 65 25 C55 40, 40 50, 25 40 Z" opacity="0.4" />
            <path d="M10 80 L60 60" stroke="currentColor" strokeWidth="2" />
            <path d="M5 60 L45 45" stroke="currentColor" strokeWidth="2" />
          </svg>
          <div>
            <span className="hero-handwriting">Descubre</span>
            <h1 className="hero-title-main">Cochabamba</h1>
            <p className="hero-desc">
              Explora sus historias, paisajes y experiencias únicas. Cada ruta cuenta una historia en la ciudad de la eterna primavera.
            </p>
            <div className="hero-buttons">
              <button className="btn-hero-start" onClick={() => setView('viacrucis')}>
                Comenzar recorrido
                <span className="arrow-circle">→</span>
              </button>
              <button className="btn-hero-more" onClick={() => handleCategoryClick('map')}>
                Conocer más
                <span className="play-circle">▶</span>
              </button>
            </div>
          </div>
        </div>
        <div className="hero-right">
          <div className="hero-image-wrapper" style={{ backgroundImage: 'url(/images/hero-landing.png)' }}>
            <div className="hero-image-overlay" />
          </div>
          <div className="hero-slider-dots">
            {[0].map(dot => (
              <span key={dot} className={`hero-slider-dot active`} />
            ))}
          </div>
        </div>
      </section>

      {/* CATEGORÍAS */}
      <section className="section section-palette-olive" id="categories-section">
        <h2 className="section-title">Explora el Cristo</h2>
        <p className="section-subtitle">Elige tu próxima aventura en el Cerro San Pedro</p>
        <div className="section-divider" />
        <div className="categories-card">
          {categories.map((cat, i) => (
            <div className="category-item" key={i} onClick={() => handleCategoryClick(cat.target)}>
              <div className={`category-icon-circle ${cat.iconClass}`}>
                {renderCatIcon(cat.icon)}
              </div>
              <span className="category-title">{cat.title}</span>
              <span className="category-desc">{cat.desc}</span>
            </div>
          ))}
        </div>
      </section>

      {/* CATEGORY MODALS — RUTAS (senderos del cerro) */}
      {activeCategory === 'rutas' && (
        <section className="section" id="rutas-section" style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem 1.5rem' }}>
          <span className="section-label-handwritten" style={{ textAlign: 'center', display: 'block', marginBottom: '0.25rem' }}>Rutas del Cerro</span>
          <h2 className="section-title" style={{ textAlign: 'center' }}>Senderos para Explorar</h2>
          <p className="section-subtitle" style={{ textAlign: 'center' }}>Elige tu sendero y descubre el Cerro San Pedro a tu ritmo</p>
          <div className="section-divider" />

          <div className="routes-interactive-grid">
            {trailsInfo.map((t, i) => {
              const diffBars = t.difficulty === 'Fácil' ? 1 : t.difficulty === 'Moderado' ? 2 : 3
              const colors = ['var(--color-olive)', 'var(--color-citrus)', 'var(--color-terracotta)']
              return (
                <div className="route-interactive-card" key={i} onClick={() => setView('florafauna')} style={{ cursor: 'pointer', '--card-accent': colors[i % 3] }}>
                  <div className="route-card-icon">
                    {i === 0 ? (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                      </svg>
                    ) : i === 1 ? (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
                        <polyline points="9 22 9 12 15 12 15 22" />
                      </svg>
                    ) : (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                    )}
                  </div>
                  <h3 className="route-card-title">{t.name}</h3>
                  <p className="route-card-desc">{t.desc}</p>
                  <div className="route-card-stats-row">
                    <div className="route-card-stat">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
                      <span>{t.duration}</span>
                    </div>
                    <div className="route-card-stat">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" /><circle cx="12" cy="10" r="3" /></svg>
                      <span>{t.distance}</span>
                    </div>
                  </div>
                  <div className="route-card-difficulty">
                    <span className="route-card-diff-label">Dificultad</span>
                    <div className="route-card-diff-bars">
                      {[1, 2, 3].map(bar => (
                        <span key={bar} className={`route-card-diff-bar ${bar <= diffBars ? 'active' : ''}`} style={{ '--bar-color': colors[i % 3] }} />
                      ))}
                    </div>
                  </div>
                  <button className="route-card-cta">
                    Explorar sendero <span>→</span>
                  </button>
                </div>
              )
            })}
          </div>
        </section>
      )}

      {/* CATEGORY MODALS — MIRADORES */}
      {activeCategory === 'miradores' && (
        <section className="section" id="miradores-section" style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem 1.5rem' }}>
          <span className="section-label-handwritten" style={{ textAlign: 'center', display: 'block', marginBottom: '0.25rem' }}>Miradores</span>
          <h2 className="section-title" style={{ textAlign: 'center' }}>Vistas del Valle</h2>
          <p className="section-subtitle" style={{ textAlign: 'center' }}>Descubre Cochabamba desde las alturas del Cerro San Pedro</p>
          <div className="section-divider" />

          <div className="mirador-showcase">
            <div className="mirador-carousel" onTouchStart={handleMiradorTouchStart} onTouchMove={handleMiradorTouchMove} onTouchEnd={handleMiradorTouchEnd}>
              <div className="mirador-carousel-track" style={{ transform: `translateX(-${miradorIndex * 100}%)` }}>
                {miradorImages.map((m, i) => (
                  <div className="mirador-slide" key={i}>
                    <img src={m.src} alt={m.caption} />
                    <div className="mirador-slide-overlay">
                      <span className="mirador-slide-count">{i + 1} / {miradorImages.length}</span>
                      <div className="mirador-slide-caption">{m.caption}</div>
                    </div>
                  </div>
                ))}
              </div>
              {miradorImages.length > 1 && (
                <>
                  <button className="carousel-btn carousel-btn-prev" onClick={() => setMiradorIndex(prev => (prev - 1 + miradorImages.length) % miradorImages.length)} aria-label="Anterior">‹</button>
                  <button className="carousel-btn carousel-btn-next" onClick={() => setMiradorIndex(prev => (prev + 1) % miradorImages.length)} aria-label="Siguiente">›</button>
                </>
              )}
            </div>

            {miradorImages.length > 1 && (
              <div className="mirador-thumbnails">
                {miradorImages.map((m, i) => (
                  <button
                    key={i}
                    className={`mirador-thumb ${miradorIndex === i ? 'active' : ''}`}
                    onClick={() => setMiradorIndex(i)}
                    style={{ backgroundImage: `url(${m.src})` }}
                    aria-label={m.caption}
                  />
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* ACTIVIDADES — CARRUSEL */}
      <section className="section section-palette-mint" id="activities-section">
        <h2 className="section-title">Actividades en el Cristo</h2>
        <p className="section-subtitle">Aventura, cultura y arte en el corazón de Cochabamba</p>
        <div className="section-divider" />

        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
          {['Todos', 'Deportes', 'Cultura', 'Arte'].map(cat => (
            <button key={cat} className={filter === cat ? 'btn-hero-start' : 'btn-hero-more'} onClick={() => setFilter(cat)} style={{ padding: '0.5rem 1.25rem', fontSize: '0.85rem' }}>
              {cat}
            </button>
          ))}
        </div>

        <div className="activities-carousel" ref={carouselRef} onTouchStart={handleTouchStart} onTouchMove={handleTouchMove} onTouchEnd={handleTouchEnd}>
          <div className="activities-track" style={{ transform: `translateX(-${activeIndex * 100}%)` }}>
            {filtered.map((act, i) => (
              <div className="activity-slide" key={i}>
                <img src={act.img} alt={act.title} />
                <div className="activity-slide-overlay">
                  <span className={`activity-slide-badge ${act.badge === 'badge-sport' ? 'badge-palette-sky' : act.badge === 'badge-culture' ? 'badge-palette-citrus' : 'badge-palette-olive'}`}>
                    {act.category}
                  </span>
                  <h3 className="activity-slide-title">{act.title}</h3>
                  <p className="activity-slide-desc">{act.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {filtered.length > 1 && (
            <>
              <button className="carousel-btn carousel-btn-prev" onClick={prevSlide} aria-label="Anterior">‹</button>
              <button className="carousel-btn carousel-btn-next" onClick={nextSlide} aria-label="Siguiente">›</button>
            </>
          )}
        </div>

        {filtered.length > 1 && (
          <div className="carousel-dots">
            {filtered.map((_, i) => (
              <span key={i} className={`carousel-dot ${activeIndex === i ? 'active' : ''}`} onClick={() => setActiveIndex(i)} />
            ))}
          </div>
        )}
      </section>

      {/* ANUNCIOS */}
      <section className="section section-palette-warm" id="announcements-section">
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
      <section className="hero" style={{ minHeight: '50vh', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }} id="cta-section">
        <div className="hero-bg" style={{ backgroundImage: 'url(/images/hero-landing.png)', filter: 'brightness(0.5)' }} />
        <div className="hero-overlay" />
        <div className="hero-content">
          <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '1rem', color: 'white' }}>¿Listo para la aventura?</h2>
          <p style={{ marginBottom: '2rem' }}>Descubre la fe, la naturaleza y la historia que rodean al Cristo de la Concordia.</p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="btn-hero-start" onClick={() => setView('viacrucis')} style={{ background: 'var(--color-citrus)' }}>Vía Crucis</button>
            <button className="btn-hero-start" onClick={() => setView('florafauna')} style={{ background: 'var(--color-olive)' }}>Flora y Fauna</button>
            <button className="btn-hero-start" onClick={() => setView('historia')} style={{ background: 'var(--color-terracotta)' }}>Historia</button>
          </div>
        </div>
      </section>
    </>
  )
}
