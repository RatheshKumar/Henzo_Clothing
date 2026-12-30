import { AnimatePresence, motion, MotionConfig, useScroll } from 'framer-motion'
import { useEffect } from 'react'
import { Link, Navigate, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import BagProvider from './context/BagContext.jsx'
import { useBag } from './context/useBag.js'
import { instagram } from './data/looks.js'
import AboutPage from './pages/AboutPage.jsx'
import CollectionPage from './pages/CollectionPage.jsx'
import HomePage from './pages/HomePage.jsx'
import ContactPage from './pages/ContactPage.jsx'
import './App.css'

const pageTitles = {
  '/': 'Henzo Clothing — Dress like you mean it.',
  '/collection': 'The Collection — Henzo Clothing',
  '/about': 'Our Story — Henzo Clothing',
  '/contact': 'Contact Henzo — Vadasery, Nagercoil',
}

function Header() {
  const { items, isOpen, toggleBag } = useBag()

  return (
    <header className="site-header">
      <Link className="brand" to="/" aria-label="Henzo Clothing home">
        <img src="/images/henzo-profile.jpg" alt="" />
        <span>HENZO<sup>®</sup></span>
      </Link>
      <nav className="main-nav" aria-label="Main navigation">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/collection">Collection</NavLink>
        <NavLink to="/about">Our story</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </nav>
      <div className="header-actions">
        <a className="header-social" href={instagram} target="_blank" rel="noreferrer">
          Instagram <span aria-hidden="true">↗</span>
        </a>
        <button
          className="bag-trigger"
          type="button"
          onClick={toggleBag}
          aria-label={`${isOpen ? 'Close' : 'Open'} bag, ${items.length} saved looks`}
          aria-expanded={isOpen}
          aria-controls="bag-dialog"
        >
          BAG <motion.span
            key={items.length}
            className="bag-count"
            initial={{ scale: 0.8, opacity: 0.5 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
          >
            {String(items.length).padStart(2, '0')}
          </motion.span>
        </button>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <Link className="footer-wordmark" to="/">HENZO<span>®</span></Link>
      <span className="footer-motto">DRESS LIKE YOU MEAN IT.</span>
      <a className="footer-social" href={instagram} target="_blank" rel="noreferrer">
        @HENZO__CLOTHINGS <span aria-hidden="true">↗</span>
      </a>
      <span className="footer-copyright">© HENZO CLOTHING</span>
    </footer>
  )
}

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
    document.title = pageTitles[pathname] || pageTitles['/']
  }, [pathname])

  return null
}

function SiteContent() {
  const location = useLocation()
  const { scrollYProgress } = useScroll()

  return (
    <div className="site-shell">
      <motion.div className="page-progress" aria-hidden="true">
        <motion.span style={{ scaleX: scrollYProgress }} />
      </motion.div>
      <ScrollToTop />
      <Header />
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          className="page-transition"
          key={location.pathname}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -7 }}
          transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
        >
          <Routes location={location}>
            <Route path="/" element={<HomePage />} />
            <Route path="/collection" element={<CollectionPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/visit" element={<Navigate to="/contact" replace />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </motion.div>
      </AnimatePresence>
      <Footer />
    </div>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BagProvider>
        <SiteContent />
      </BagProvider>
    </MotionConfig>
  )
}
