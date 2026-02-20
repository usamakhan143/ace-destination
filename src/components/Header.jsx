import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { EMAIL_CONFIG } from '../config/emailConfig'
import { useLanguage } from '../context/LanguageContext'
import { headerFooterTranslations } from '../translations/headerFooter'
import LanguageSelector from './LanguageSelector'
import './Header.css'

const Header = () => {
  const { currentLanguage } = useLanguage()
  const translations = headerFooterTranslations[currentLanguage] || headerFooterTranslations.en
  
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isDestinationsOpen, setIsDestinationsOpen] = useState(false)
  const location = useLocation()

  const destinations = [
    { name: translations.europe, path: '/destinations/europe' },
    { name: translations.asia, path: '/destinations/asia' },
    { name: translations.middleEast, path: '/destinations/middle-east' },
    { name: translations.africa, path: '/destinations/africa' },
    { name: translations.usa, path: '/destinations/usa' },
    { name: translations.islandGetaways, path: '/destinations/island-getaways' }
  ]

  const isActive = (path) => location.pathname === path

  // Initialize Trustpilot widget when component mounts
  useEffect(() => {
    const initTrustpilot = () => {
      if (window.Trustpilot && window.Trustpilot.loadFromElement) {
        const widgetElement = document.querySelector('.top-bar .trustpilot-widget')
        if (widgetElement) {
          window.Trustpilot.loadFromElement(widgetElement, true)
        }
      }
    }

    initTrustpilot()
    const timeout = setTimeout(initTrustpilot, 1000)

    return () => clearTimeout(timeout)
  }, [])

  return (
    <header className="header">
      {/* Top Bar with Contact Info */}
      <div className="top-bar">
        <div className="top-bar-container">
          <div className="contact-info">
            <a href={`mailto:${EMAIL_CONFIG.DISPLAY_EMAIL}`} className="contact-item">
              <i className="fas fa-envelope"></i>
              <span>{EMAIL_CONFIG.DISPLAY_EMAIL}</span>
            </a>
            <div className="contact-divider"></div>
            <a href="tel:+447377675506" className="contact-item">
              <i className="fas fa-phone"></i>
              <span>+44 7377675506</span>
            </a>
            <div className="contact-divider"></div>
            <div className="contact-item">
              <i className="fas fa-map-marker-alt"></i>
              <span>124 City Road, EC1V 2NX, London</span>
            </div>
            <div className="contact-divider"></div>
            <div className="language-selector-topbar">
              <LanguageSelector placement="desktop" />
            </div>
            <div className="contact-divider"></div>
            <div className="contact-item trustpilot-topbar">
              <div 
                className="trustpilot-widget" 
                data-locale="en-US" 
                data-template-id="56278e9abfbbba0bdcd568bc" 
                data-businessunit-id="674da8d34a42bb5131de47ca" 
                data-style-height="40px" 
                data-style-width="100%" 
                data-token="d9db7bc9-a51b-47fc-b6d1-8f02aa592971"
                style={{ minHeight: '24px', display: 'block' }}
              >
                <a href="https://www.trustpilot.com/review/ace-destinations.com" target="_blank" rel="noopener">Trustpilot</a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header with Logo and Navigation */}
      <div className="main-header">
        <div className="header-container">
          <Link to="/" className="logo">
            <img src="/ace-logo.png" alt="ACE Destinations" className="logo-image" />
          </Link>

          {/* Mobile Language Selector */}
          <div className="language-selector-mobile-wrapper">
            <LanguageSelector placement="mobile" />
          </div>

          <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
            <Link 
              to="/" 
              className={`nav-link ${isActive('/') ? 'active' : ''}`}
              onClick={() => setIsMenuOpen(false)}
            >
              {translations.home}
            </Link>
            <Link 
              to="/about" 
              className={`nav-link ${isActive('/about') ? 'active' : ''}`}
              onClick={() => setIsMenuOpen(false)}
            >
              {translations.aboutUs}
            </Link>
            
            <div 
              className="nav-dropdown"
              onMouseEnter={() => setIsDestinationsOpen(true)}
              onMouseLeave={() => setIsDestinationsOpen(false)}
            >
              <span className={`nav-link ${location.pathname.startsWith('/destinations') ? 'active' : ''}`}>
                {translations.destinations}
              </span>
              {isDestinationsOpen && (
                <div className="dropdown-menu">
                  {destinations.map((dest) => (
                    <Link
                      key={dest.path}
                      to={dest.path}
                      className="dropdown-item"
                      onClick={() => {
                        setIsMenuOpen(false)
                        setIsDestinationsOpen(false)
                      }}
                    >
                      {dest.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link 
              to="/travel-packages" 
              className={`nav-link ${isActive('/travel-packages') ? 'active' : ''}`}
              onClick={() => setIsMenuOpen(false)}
            >
              {translations.travelPackages}
            </Link>
            <Link 
              to="/flights-hotels" 
              className={`nav-link ${isActive('/flights-hotels') ? 'active' : ''}`}
              onClick={() => setIsMenuOpen(false)}
            >
              {translations.flightsHotels}
            </Link>
            <Link 
              to="/gallery" 
              className={`nav-link ${isActive('/gallery') ? 'active' : ''}`}
              onClick={() => setIsMenuOpen(false)}
            >
              {translations.gallery}
            </Link>
            <Link 
              to="/blog" 
              className={`nav-link ${isActive('/blog') ? 'active' : ''}`}
              onClick={() => setIsMenuOpen(false)}
            >
              {translations.blog}
            </Link>
            <Link 
              to="/contact" 
              className={`nav-link ${isActive('/contact') ? 'active' : ''}`}
              onClick={() => setIsMenuOpen(false)}
            >
              {translations.contact}
            </Link>
            <Link 
              to="/get-quote" 
              className="nav-link nav-cta"
              onClick={() => setIsMenuOpen(false)}
            >
              <i className="fas fa-paper-plane"></i>
              <span>{translations.getAQuote}</span>
            </Link>
          </nav>

          <button 
            className="menu-toggle"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header

