import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import './Header.css'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isDestinationsOpen, setIsDestinationsOpen] = useState(false)
  const location = useLocation()

  const destinations = [
    { name: 'Europe', path: '/destinations/europe' },
    { name: 'Asia', path: '/destinations/asia' },
    { name: 'Middle East', path: '/destinations/middle-east' },
    { name: 'Africa', path: '/destinations/africa' },
    { name: 'USA', path: '/destinations/usa' },
    { name: 'Island Getaways', path: '/destinations/island-getaways' }
  ]

  const isActive = (path) => location.pathname === path

  return (
    <header className="header">
      {/* Top Bar with Contact Info */}
      <div className="top-bar">
        <div className="top-bar-container">
          <div className="contact-info">
            <a href="mailto:info@ace-destinations.com" className="contact-item">
              <i className="fas fa-envelope"></i>
              <span>info@ace-destinations.com</span>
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
          </div>
        </div>
      </div>

      {/* Main Header with Logo and Navigation */}
      <div className="main-header">
        <div className="header-container">
          <Link to="/" className="logo">
            <img src="/ace-logo.png" alt="ACE Destinations" className="logo-image" />
          </Link>

          <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
            <Link 
              to="/" 
              className={`nav-link ${isActive('/') ? 'active' : ''}`}
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
            <Link 
              to="/about" 
              className={`nav-link ${isActive('/about') ? 'active' : ''}`}
              onClick={() => setIsMenuOpen(false)}
            >
              About Us
            </Link>
            
            <div 
              className="nav-dropdown"
              onMouseEnter={() => setIsDestinationsOpen(true)}
              onMouseLeave={() => setIsDestinationsOpen(false)}
            >
              <span className={`nav-link ${location.pathname.startsWith('/destinations') ? 'active' : ''}`}>
                Destinations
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
              Travel Packages
            </Link>
            <Link 
              to="/flights-hotels" 
              className={`nav-link ${isActive('/flights-hotels') ? 'active' : ''}`}
              onClick={() => setIsMenuOpen(false)}
            >
              Flights & Hotels
            </Link>
            <Link 
              to="/gallery" 
              className={`nav-link ${isActive('/gallery') ? 'active' : ''}`}
              onClick={() => setIsMenuOpen(false)}
            >
              Gallery
            </Link>
            <Link 
              to="/blog" 
              className={`nav-link ${isActive('/blog') ? 'active' : ''}`}
              onClick={() => setIsMenuOpen(false)}
            >
              Blog
            </Link>
            <Link 
              to="/contact" 
              className={`nav-link ${isActive('/contact') ? 'active' : ''}`}
              onClick={() => setIsMenuOpen(false)}
            >
              Contact
            </Link>
            <Link 
              to="/get-quote" 
              className="nav-link nav-cta"
              onClick={() => setIsMenuOpen(false)}
            >
              <i className="fas fa-paper-plane"></i>
              <span>Get a Quote</span>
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

