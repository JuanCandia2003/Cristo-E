import AudioGuide from '../components/AudioGuide'
import ImageGallery from '../components/ImageGallery'

const species = [
  { name: 'Queñua', scientific: 'Polylepis tarapacana', type: 'Flora', desc: 'Árbol nativo de los Andes, con corteza rojiza que se desprende en láminas. Crece a altitudes superiores a los 3.000 m.', img: '/images/flora-fauna.png' },
  { name: 'Cactus Cardón', scientific: 'Trichocereus bridgesii', type: 'Flora', desc: 'Cactus columnar que puede alcanzar varios metros de altura. Icónico del paisaje andino semiárido.', img: '/images/flora-fauna.png' },
  { name: 'Kantuta', scientific: 'Cantua buxifolia', type: 'Flora', desc: 'Flor nacional de Bolivia. Sus pétalos rojos, amarillos y verdes representan la bandera nacional.', img: '/images/flora-fauna.png' },
  { name: 'Tangara de Montaña', scientific: 'Anisognathus igniventris', type: 'Fauna', desc: 'Ave de plumaje vibrante azul y naranja. Común en los bosques montanos del Cerro San Pedro.', img: '/images/flora-fauna.png' },
  { name: 'Colibrí Gigante', scientific: 'Patagona gigas', type: 'Fauna', desc: 'El colibrí más grande del mundo. Se alimenta del néctar de las flores del cerro.', img: '/images/flora-fauna.png' },
  { name: 'Zorro Andino', scientific: 'Lycalopex culpaeus', type: 'Fauna', desc: 'Cánido nativo de los Andes. Puede ser avistado al amanecer en las laderas del cerro.', img: '/images/flora-fauna.png' },
]

const trails = [
  { name: 'Sendero de las Gradas', distance: '2.5 km', difficulty: 'Moderado', duration: '1-1.5 horas', desc: 'El sendero principal con 1.399 gradas hasta la cima del Cristo.' },
  { name: 'Sendero Ecológico', distance: '3.2 km', difficulty: 'Fácil', duration: '2 horas', desc: 'Ruta alternativa por la ladera norte, ideal para observación de aves.' },
  { name: 'Ruta del Mirador', distance: '1.8 km', difficulty: 'Moderado', duration: '45 min', desc: 'Camino corto hasta el mirador sur con vista al valle.' },
]

const galleryImages = [
  { src: '/images/flora-fauna.png', alt: 'Flora del Cerro San Pedro', caption: 'Vegetación nativa', sub: 'Cerro San Pedro, Cochabamba' },
  { src: '/images/flora-fauna.png', alt: 'Ave andina', caption: 'Tangara de Montaña', sub: 'Anisognathus igniventris' },
  { src: '/images/flora-fauna.png', alt: 'Cactus del cerro', caption: 'Cactus Cardón', sub: 'Trichocereus bridgesii' },
  { src: '/images/flora-fauna.png', alt: 'Flores silvestres', caption: 'Kantuta — Flor Nacional', sub: 'Cantua buxifolia' },
  { src: '/images/senderismo-card.png', alt: 'Sendero del cerro', caption: 'Sendero Ecológico' },
  { src: '/images/flora-fauna.png', alt: 'Paisaje del cerro', caption: 'Vista del ecosistema andino' },
]

export default function FloraFauna({ setView }) {
  return (
    <>
      <section className="subpage-hero" id="florafauna-hero">
        <div className="hero-bg" style={{ backgroundImage: 'url(/images/flora-fauna.png)' }} />
        <div className="hero-overlay" style={{ background: 'linear-gradient(180deg, rgba(129,139,7,0.3), rgba(0,0,0,0.6))' }} />
        <div className="hero-content">
          <button className="back-btn" onClick={() => setView('landing')}>
            <svg viewBox="0 0 24 24"><polyline points="15,18 9,12 15,6" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            Volver al inicio
          </button>
          <h1>Flora y Fauna</h1>
          <p>Descubre la biodiversidad del Cerro San Pedro, hogar de especies únicas del ecosistema andino boliviano.</p>
        </div>
      </section>

      <div className="page-content">
        <AudioGuide title="Guía de Naturaleza" description="Recorrido por el ecosistema del cerro — 10 min" />

        <h2>Especies del Cerro San Pedro</h2>
        <p>El Cerro San Pedro alberga una rica biodiversidad con especies de flora y fauna adaptadas al clima templado del valle cochabambino, a una altitud de aproximadamente 2.840 metros sobre el nivel del mar.</p>

        <div className="card-grid" style={{ marginTop: '1.5rem' }}>
          {species.map((s, i) => (
            <div className="species-card" key={i}>
              <img src={s.img} alt={s.name} />
              <div className="species-info">
                <span className={`card-badge ${s.type === 'Flora' ? 'badge-art' : 'badge-sport'}`}>{s.type}</span>
                <h4>{s.name}</h4>
                <p className="scientific">{s.scientific}</p>
                <p>{s.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <h2>Galería de Naturaleza</h2>
        <ImageGallery images={galleryImages} />

        <h2>Senderos del Cerro</h2>
        <p>Explora los diferentes senderos disponibles para recorrer el Cerro San Pedro y disfrutar de su naturaleza.</p>

        <div style={{ display: 'grid', gap: '1rem', marginTop: '1rem' }}>
          {trails.map((t, i) => (
            <div className="trail-card" key={i}>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 600, marginBottom: '0.35rem' }}>{t.name}</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--color-text-light)', marginBottom: '0.5rem' }}>{t.desc}</p>
              <div className="trail-stats">
                <span className="trail-stat">
                  <svg viewBox="0 0 24 24"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
                  {t.difficulty}
                </span>
                <span className="trail-stat">
                  <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="2"/><polyline points="12,6 12,12 16,14" fill="none" stroke="currentColor" strokeWidth="2"/></svg>
                  {t.duration}
                </span>
                <span className="trail-stat">
                  <svg viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" fill="none" stroke="currentColor" strokeWidth="2"/></svg>
                  {t.distance}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
