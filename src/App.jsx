import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import './App.css'

import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'

import Home from './pages/Home'
import Historia from './pages/Historia'
import Atrakcje from './pages/Atrakcje'
import Ciekawostki from './pages/Ciekawostki'
import Galeria from './pages/Galeria'
import Kontakt from './pages/Kontakt'
import NotFound from './pages/NotFound'

export default function App() {
  const location = useLocation()

  return (
    <>
      <ScrollToTop />
      <Navbar />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/historia" element={<Historia />} />
          <Route path="/atrakcje" element={<Atrakcje />} />
          <Route path="/ciekawostki" element={<Ciekawostki />} />
          <Route path="/galeria" element={<Galeria />} />
          <Route path="/kontakt" element={<Kontakt />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </AnimatePresence>
      <Footer />
    </>
  )
}
