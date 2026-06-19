import AudioGuide from '../components/AudioGuide'
import ImageGallery from '../components/ImageGallery'

const timelineItems = [
  {
    year: '1987',
    title: 'Inicio del Proyecto y Primera Piedra',
    desc: 'Bajo la iniciativa de la Asociación Cristo de la Concordia y liderado por el escultor César Terrazas Pardo, se inicia la gran obra en la cima del Cerro San Pedro.'
  },
  {
    year: '1989',
    title: 'Fundición de la Estructura',
    desc: 'Trabajo intensivo de vaciado de hormigón armado para la estructura de soporte. Cientos de obreros y voluntarios de Cochabamba participan en la construcción.'
  },
  {
    year: '1993',
    title: 'Modelado del Escultor',
    desc: 'Los hermanos César y Wálter Terrazas Pardo finalizan los detalles artísticos del rostro, las manos y el ropaje del Cristo, dándole su aspecto icónico de bienvenida.'
  },
  {
    year: '1994',
    title: 'Inauguración Oficial',
    desc: 'El 20 de noviembre de 1994, el monumento es oficialmente inaugurado y consagrado, convirtiéndose en el Cristo más alto del mundo en su época (superando al Cristo Redentor de Río).'
  },
  {
    year: '1997',
    title: 'Instalación del Teleférico',
    desc: 'Se inaugura el sistema de teleférico que conecta la ciudad de Cochabamba (Parque de la Autonomía) con la cima del Cerro San Pedro, facilitando el acceso de los turistas.'
  }
]

const galleryImages = [
  { src: '/images/construccion-1.png', alt: 'Construcción del Cristo', caption: 'Scaffolding y obra gruesa del Cristo (circa 1989)' },
  { src: '/images/construccion-2.jpg', alt: 'Obra del Cristo', caption: 'Fundición de la estructura de hormigón armado' },
  { src: '/images/construccion-3.jpg', alt: 'Trabajadores', caption: 'Obreros trabajando en los brazos extendidos' },
  { src: '/images/construccion-4.jpg', alt: 'Cerro San Pedro', caption: 'Cerro San Pedro durante la construcción' },
]

export default function Historia({ setView }) {
  return (
    <>
      <section className="subpage-hero" id="historia-hero">
        <video className="hero-bg" autoPlay muted loop playsInline>
          <source src="/videos/construccion video.mp4" type="video/mp4" />
        </video>
        <div className="hero-overlay" style={{ background: 'linear-gradient(180deg, rgba(87,99,41,0.4), rgba(0,0,0,0.7))' }} />
        <div className="hero-content">
          <button className="back-btn" onClick={() => setView('landing')}>
            <svg viewBox="0 0 24 24" style={{ width: 16, height: 16 }}><polyline points="15,18 9,12 15,6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
            Volver al inicio
          </button>
          <span className="subpage-handwriting">Legado monumental</span>
          <h1 className="subpage-title">Historia</h1>
          <p>Descubre el origen, el proceso de construcción y los hitos históricos del Cristo de la Concordia, el monumento más emblemático de Cochabamba.</p>
        </div>
        <div className="subpage-hero-curve" />
      </section>

      <div className="page-content">
        <AudioGuide title="Guía Histórica" description="Historia de la construcción del monumento — 8 min" />

        <h2>La Gran Hazaña del Valle</h2>
        <p>¡Hola! ¿Sabías que hace más de 35 años nació uno de los mayores orgullos de Cochabamba? Todo comenzó con la histórica visita del Papa Juan Pablo II, un momento que nos inspiró a unirnos como pueblo para demostrar de qué estamos hechos cuando remamos hacia el mismo lado.</p>
        <p>Fue en 1987 cuando se empezó a construir el Cristo de la Concordia, que en ese entonces se coronó como el más grande del mundo. Lo más lindo de esta historia es que no fue obra de unos cuantos; fue un esfuerzo real de toda la comunidad: la Iglesia, el gobierno, las empresas y, sobre todo, la gente de a pie.</p>
        <p>El Cristo de la Concordia no solo es un símbolo de fe, sino también una obra maestra de la ingeniería boliviana. Con una altura de 34.20 metros (y 40.44 metros en total contando el pedestal de 6.24 metros), supera al famoso Cristo Redentor en Río de Janeiro, Brasil, que mide 30 metros de estatua. Su peso total aproximado es de 2.200 toneladas. Está construido de hormigón armado, capaz de resistir sismos y fuertes ráfagas de viento típicas del Cerro San Pedro.</p>

        <div className="video-container" style={{ margin: '2rem 0', borderRadius: '24px', overflow: 'hidden', boxShadow: 'var(--shadow-md)' }}>
          <video controls width="100%" style={{ display: 'block' }}>
            <source src="/videos/construccion video.mp4" type="video/mp4" />
          </video>
        </div>

        <h2>Línea de Tiempo Visual</h2>
        <div className="timeline" id="history-timeline">
          {timelineItems.map((item, i) => (
            <div className="timeline-item" key={i}>
              <div className="timeline-dot" />
              <div className="timeline-year">{item.year}</div>
              <div className="timeline-content">
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <h2>Fotografías Históricas</h2>
        <p>Documentación visual de la construcción del Cristo de la Concordia y su evolución a lo largo de los años.</p>
        <ImageGallery images={galleryImages} />

        <h2>Datos Curiosos del Monumento</h2>
        <div className="card-grid" style={{ marginTop: '1.5rem', gap: '1.5rem' }}>
          <div className="trail-card" style={{ borderLeftColor: 'var(--color-terracotta)' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--color-terracotta)', marginBottom: '0.5rem' }}>👐 Envergadura</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--color-text-light)', lineHeight: 1.4 }}>Los brazos extendidos del Cristo tienen una envergadura total de 32.87 metros.</p>
          </div>
          <div className="trail-card" style={{ borderLeftColor: 'var(--color-terracotta)' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--color-terracotta)', marginBottom: '0.5rem' }}>🚶 Escaleras Interiores</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--color-text-light)', lineHeight: 1.4 }}>En el interior del Cristo hay 1.399 escalones que permiten subir hasta los brazos, desde donde hay miradores.</p>
          </div>
          <div className="trail-card" style={{ borderLeftColor: 'var(--color-terracotta)' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--color-terracotta)', marginBottom: '0.5rem' }}>⛰️ Altura del Cerro</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--color-text-light)', lineHeight: 1.4 }}>La estatua está situada a 2.840 metros sobre el nivel del mar, elevándose 265 metros sobre el valle de Cochabamba.</p>
          </div>
        </div>
      </div>
    </>
  )
}
