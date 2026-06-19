import AudioGuide from '../components/AudioGuide'
import ImageGallery from '../components/ImageGallery'

const categories = [
  {
    label: 'Mamíferos Silvestres',
    type: 'Fauna',
    species: [
      { name: 'Zorro Andino', scientific: 'Lycalopex culpaeus', desc: 'Se los ve frecuentemente cerca de las escalinatas en busca de pequeños roedores o restos de comida.', img: '/images/zorro-andino.jpg' },
      { name: 'Gato Montés', scientific: 'Género Leopardus', desc: 'Un hallazgo científico valioso mediante cámaras trampa, lo que confirma la presencia de felinos silvestres adaptados a la presión urbana.', img: '/images/gato-montes.jpg' },
      { name: 'Hurón Menor', scientific: 'Galictis cuja', desc: 'Un mustélido carnívoro cuya presencia sorprendió a los investigadores; se alimenta de insectos, huevos y vertebrados pequeños.', img: '/images/huron-menor.jpg' },
      { name: 'Conejillos de Indias Silvestres o "Cuis"', scientific: 'Cavia tschudii', desc: 'Pequeños roedores nativos que habitan entre los matorrales bajos y rocas del cerro.', img: '/images/conejillos.jpg' },
    ],
  },
  {
    label: 'Flora Nativa',
    type: 'Flora',
    species: [
      { name: 'Cactáceas', scientific: 'Trichocereus spp., Opuntia spp.', desc: 'Diferentes variedades de cactus columnares y cactus planos (tunas) que retienen agua eficientemente, adaptadas a la sequía.', img: '/images/Cactneas.jpg' },
    ],
  },
  {
    label: 'Flora Introducida o de Reforestación',
    type: 'Flora',
    species: [
      { name: 'Eucaliptos', scientific: 'Eucalyptus spp.', desc: 'Árboles de gran altura introducidos históricamente en la región que cubren gran parte de las laderas.', img: '/images/Eucalipto.jpg' },
      { name: 'Molles', scientific: 'Schinus molle', desc: 'Árboles nativos y emblemáticos de los valles interandinos que se adaptan perfectamente al suelo pedregoso del cerro.', img: '/images/Molle.jpg' },
      { name: 'Pinos', scientific: 'Pinus spp.', desc: 'Utilizados en sectores específicos para consolidar el suelo y reforestar las zonas erosionadas.', img: '/images/Pinos.webp' },
    ],
  },
]

const galleryImages = [
  { src: '/images/silvestre-1.jpg', alt: 'Flora del Cerro San Pedro', caption: 'Flora y Fauna del Cerro', sub: 'Cerro San Pedro, Cochabamba' },
  { src: '/images/silvestre-2.jpg', alt: 'Vida silvestre', caption: 'Vida Silvestre', sub: 'Mamíferos del cerro' },
  { src: '/images/silvestre3.jpg', alt: 'Paisaje natural', caption: 'Paisaje del Ecosistema', sub: 'Naturaleza andina' },
  { src: '/images/flora-fauna.png', alt: 'Vista del cerro', caption: 'Vista del Cerro San Pedro', sub: 'Cristo de la Concordia' },
]

export default function FloraFauna({ setView }) {
  return (
    <>
      <section className="subpage-hero" id="florafauna-hero">
        <div className="hero-bg" style={{ backgroundImage: 'url(/images/flora-fauna.png)' }} />
        <div className="hero-overlay" style={{ background: 'linear-gradient(180deg, rgba(87,99,41,0.4), rgba(0,0,0,0.7))' }} />
        <div className="hero-content">
          <button className="back-btn" onClick={() => setView('landing')}>
            <svg viewBox="0 0 24 24" style={{ width: 16, height: 16 }}><polyline points="15,18 9,12 15,6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            Volver al inicio
          </button>
          <span className="subpage-handwriting">Naturaleza andina</span>
          <h1 className="subpage-title">Flora y Fauna</h1>
          <p>Descubre la biodiversidad del Cerro San Pedro, hogar de especies únicas del ecosistema andino boliviano.</p>
        </div>
        <div className="subpage-hero-curve" />
      </section>

      <div className="page-content">
        <AudioGuide title="Guía de Naturaleza" description="Recorrido por el ecosistema del cerro — 10 min" />

        <h2>Biodiversidad del Cerro San Pedro</h2>
        <p>El Cerro San Pedro, el espacio urbano-natural donde se erige el Cristo de la Concordia, alberga una biodiversidad andina y de valles secos interandinos.</p>

        {categories.map((cat, ci) => (
          <div key={ci}>
            <h3 style={{ marginTop: '2.5rem', marginBottom: '0.5rem', color: 'var(--color-olive)' }}>{cat.label}</h3>
            <div className="card-grid" style={{ gap: '1.5rem' }}>
              {cat.species.map((s, i) => (
                <div className="species-card" key={i}>
                  <div className="species-img-wrapper">
                    <img src={s.img} alt={s.name} style={{ borderBottomColor: cat.type === 'Flora' ? 'var(--color-olive-light)' : 'var(--color-sky)' }} />
                    <span className="species-img-caption">{s.name}</span>
                  </div>
                  <div className="species-info">
                    <span className={`card-badge ${cat.type === 'Flora' ? 'badge-art' : 'badge-sport'}`}>{cat.type}</span>
                    <h4>{s.name}</h4>
                    <p className="scientific">{s.scientific}</p>
                    <p style={{ fontSize: '0.88rem', color: 'var(--color-text-light)', lineHeight: 1.4 }}>{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        <h2>Galería de Naturaleza</h2>
        <ImageGallery images={galleryImages} />

      </div>
    </>
  )
}
