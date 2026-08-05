import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import Topbar from './components/Topbar'
import Footer from './components/Footer'
import Reveal from './components/Reveal'
import Home from './pages/Home'
import Pricing from './pages/Pricing'
import FeaturesPage from './pages/Features'
import Contact from './pages/Contact'

// On navigation: scroll to the URL hash target if there is one, otherwise to the top
function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1))
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

  return null
}

function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <div className="min-h-screen bg-white text-gray-900">
        <Topbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/features" element={<FeaturesPage />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Reveal><Footer /></Reveal>
      </div>
    </BrowserRouter>
  )
}

export default App
