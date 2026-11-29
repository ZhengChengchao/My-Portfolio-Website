import { useEffect, useRef } from 'react'
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom'
import { Header, Footer } from './components/SiteSections.jsx'
import HomePage from './pages/HomePage.jsx'
import AboutPage from './pages/AboutPage.jsx'
import PortfolioPage from './pages/PortfolioPage.jsx'
import ProjectPage from './pages/ProjectPage.jsx'
import ContactPage from './pages/ContactPage.jsx'

function SiteLayout() {
  const { pathname } = useLocation()
  const mainRef = useRef(null)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    mainRef.current?.focus({ preventScroll: true })
  }, [pathname])

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header key={pathname} />
      <main id="main-content" ref={mainRef} tabIndex={-1}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/portfolio" element={<PortfolioPage />} />
          <Route path="/portfolio/:projectId" element={<ProjectPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<section className="section shell"><h1>Page not found</h1><Link to="/portfolio">Browse Portfolio</Link></section>} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

export default function App() {
  return <BrowserRouter><SiteLayout /></BrowserRouter>
}
