import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import LandingPage from './pages/LandingPage'
import ViaCrucis from './pages/ViaCrucis'
import FloraFauna from './pages/FloraFauna'
import Historia from './pages/Historia'

function App() {
  const [view, setView] = useState('landing')

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [view])

  const renderView = () => {
    switch (view) {
      case 'viacrucis': return <ViaCrucis setView={setView} />
      case 'florafauna': return <FloraFauna setView={setView} />
      case 'historia': return <Historia setView={setView} />
      default: return <LandingPage setView={setView} />
    }
  }

  return (
    <>
      <Navbar view={view} setView={setView} />
      <main>{renderView()}</main>
      <Footer setView={setView} />
    </>
  )
}

export default App
