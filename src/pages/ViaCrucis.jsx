import AudioGuide from '../components/AudioGuide'
import ImageGallery from '../components/ImageGallery'

const stations = [
  { num: 1, title: 'Jesús es condenado a muerte', desc: 'Primera estación del recorrido. Punto de inicio al pie del Cerro San Pedro.' },
  { num: 2, title: 'Jesús carga con la Cruz', desc: 'El camino comienza a ascender entre vegetación nativa y flores silvestres.' },
  { num: 3, title: 'Jesús cae por primera vez', desc: 'Un momento de reflexión rodeado del paisaje valluno.' },
  { num: 4, title: 'Jesús encuentra a su Madre', desc: 'Estación con vista parcial del valle de Cochabamba.' },
  { num: 5, title: 'Simón ayuda a llevar la Cruz', desc: 'El sendero se abre mostrando la ciudad en la distancia.' },
  { num: 6, title: 'La Verónica limpia el rostro de Jesús', desc: 'Rodeada de cactus y arbustos nativos del cerro.' },
  { num: 7, title: 'Jesús cae por segunda vez', desc: 'A medio camino, con un descanso natural junto al sendero.' },
  { num: 8, title: 'Jesús consuela a las mujeres', desc: 'Punto de descanso con bancas de piedra.' },
  { num: 9, title: 'Jesús cae por tercera vez', desc: 'La pendiente se incrementa hacia la cima del cerro.' },
  { num: 10, title: 'Jesús es despojado de sus vestiduras', desc: 'Vista panorámica se amplía conforme se asciende.' },
  { num: 11, title: 'Jesús es clavado en la Cruz', desc: 'Cerca de la cumbre, el aire se llena de devoción.' },
  { num: 12, title: 'Jesús muere en la Cruz', desc: 'Punto culminante de la reflexión espiritual.' },
  { num: 13, title: 'Jesús es bajado de la Cruz', desc: 'La serenidad del entorno acompaña la meditación.' },
  { num: 14, title: 'Jesús es sepultado', desc: 'Última estación antes de llegar al monumento del Cristo.' },
]

const galleryImages = [
  { src: '/images/crucis-1.jpg', alt: 'Estación I', caption: 'Estación I — Jesús es condenado a muerte' },
  { src: '/images/crucis-2.jpg', alt: 'Estación II', caption: 'Estación II — Jesús carga con la Cruz' },
  { src: '/images/crucis-3.jpg', alt: 'Estación III', caption: 'Estación III — Jesús cae por primera vez' },
  { src: '/images/crucis-4.jpg', alt: 'Estación IV', caption: 'Estación IV — Jesús encuentra a su Madre' },
  { src: '/images/crucis-5.jpg', alt: 'Estación V', caption: 'Estación V — Simón ayuda a llevar la Cruz' },
  { src: '/images/crucis-6.jpg', alt: 'Estación VI', caption: 'Estación VI — La Verónica limpia el rostro de Jesús' },
  { src: '/images/crucis-7.jpg', alt: 'Estación VII', caption: 'Estación VII — Jesús cae por segunda vez' },
  { src: '/images/crucis-8.jpg', alt: 'Estación VIII', caption: 'Estación VIII — Jesús consuela a las mujeres' },
  { src: '/images/crucis-9.jpg', alt: 'Estación IX', caption: 'Estación IX — Jesús cae por tercera vez' },
]

export default function ViaCrucis({ setView }) {
  return (
    <>
      {/* HERO */}
      <section className="subpage-hero" id="viacrucis-hero">
        <video className="hero-bg" autoPlay muted loop playsInline>
          <source src="/videos/crusis.mp4" type="video/mp4" />
        </video>
        <div className="hero-overlay" style={{ background: 'linear-gradient(180deg, rgba(87,99,41,0.4), rgba(0,0,0,0.7))' }} />
        <div className="hero-content">
          <button className="back-btn" onClick={() => setView('landing')}>
            <svg viewBox="0 0 24 24" style={{ width: 16, height: 16 }}><polyline points="15,18 9,12 15,6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
            Volver al inicio
          </button>
          <span className="subpage-handwriting">Recorrido de fe</span>
          <h1 className="subpage-title">Vía Crucis</h1>
          <p>Un camino de fe y devoción a través de las 14 estaciones que ascienden al Cristo de la Concordia.</p>
        </div>
        <div className="subpage-hero-curve" />
      </section>

      {/* CONTENIDO */}
      <div className="page-content">
        <AudioGuide title="Guía del Vía Crucis" description="Narración de las 14 estaciones — 12 min" />

        <h2>Las 14 Estaciones</h2>
        <p>El Vía Crucis del Cerro San Pedro es un recorrido espiritual que acompaña a los peregrinos en su ascenso hacia el Cristo de la Concordia. Cada estación está marcada con un monumento de piedra tallada que representa un momento de la Pasión de Cristo.</p>
        <p>En el camino te encuentras con Las 14 Estaciones del Vía Crucis. Son 14 paradas marcadas con monumentos de piedra tallada, hechos con un detalle increíble, donde cada uno te va contando un momento de la Pasión de Cristo. Es la combinación perfecta entre esfuerzo físico, arte local y fe, que hace que la subida sea muchísimo más dinámica, profunda y con un significado especial en cada paso que das.</p>

        <div className="card-grid" style={{ marginTop: '2rem', gap: '1.5rem' }}>
          {stations.map((s) => (
            <div className="station-card" key={s.num}>
              <span className="station-number">{s.num}</span>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--color-text)' }}>{s.title}</h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--color-text-light)', lineHeight: 1.4 }}>{s.desc}</p>
            </div>
          ))}
        </div>

        <h2>Galería Fotográfica</h2>
        <p>Imágenes del recorrido espiritual a través del Cerro San Pedro.</p>
        <ImageGallery images={galleryImages} />

        <h2>Información del Recorrido</h2>
        <div className="card-grid" style={{ marginTop: '1.5rem', gap: '1.5rem' }}>
          <div className="trail-card" style={{ borderLeftColor: 'var(--color-citrus)' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--color-citrus)' }}>📏 Distancia</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--color-text-light)' }}>Aproximadamente 2.5 km de ascenso con 1.399 gradas</p>
          </div>
          <div className="trail-card" style={{ borderLeftColor: 'var(--color-sky)' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--color-sky)' }}>⏱️ Duración</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--color-text-light)' }}>Entre 45 minutos y 1.5 horas según el ritmo</p>
          </div>
          <div className="trail-card" style={{ borderLeftColor: 'var(--color-olive)' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--color-olive)' }}>🌡️ Mejor Época</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--color-text-light)' }}>Todo el año. Clima templado entre 15°C y 25°C</p>
          </div>
        </div>
      </div>
    </>
  )
}
