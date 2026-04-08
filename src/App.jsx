import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Preloader from './components/Preloader/Preloader'
import Navbar from './components/Navbar/Navbar'
import Footer from './components/Footer/Footer'
import Home from './pages/Home'
import Catalog from './pages/Catalog'
import PropertyDetail from './pages/PropertyDetail'
import Tasaciones from './pages/Tasaciones'
import Nosotros from './pages/Nosotros'



function App() {
  const [loading, setLoading] = useState(true)

  return (
    <>
      {loading && <Preloader onFinish={() => setLoading(false)} />}
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/propiedades" element={<Catalog />} />
        <Route path="/propiedad/:id" element={<PropertyDetail />}
        />
        <Route path="/tasaciones" element={<Tasaciones />} />
        <Route path="/nosotros" element={<Nosotros />} />

      </Routes>
      <Footer />
    </>
  )
}

export default App