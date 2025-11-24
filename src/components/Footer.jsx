import { Link } from 'react-router-dom'
import './Footer.css'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-main">
          <div className="footer-content">
            <div className="footer-section footer-about">
              <div className="footer-logo">
                <img src="/ace-logo.png" alt="ACE Destinations" className="footer-logo-image" />
              </div>
              <p className="footer-tagline">Your Journey, Our Expertise</p>
              <p className="footer-description">
                Discover the world with ACE Destinations. We craft unforgettable travel experiences tailored to your dreams. With over a decade of expertise, we've helped thousands of travelers explore the globe.
              </p>
              <div className="footer-social">
                <h5>Follow Us</h5>
                <div className="social-links">
                  <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-link">
                    <i className="fab fa-facebook-f"></i>
                  </a>
                  <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-link">
                    <i className="fab fa-instagram"></i>
                  </a>
                  <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-link">
                    <i className="fab fa-twitter"></i>
                  </a>
                  <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-link">
                    <i className="fab fa-linkedin-in"></i>
                  </a>
                  <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="social-link">
                    <i className="fab fa-youtube"></i>
                  </a>
                </div>
              </div>
            </div>

            <div className="footer-section">
              <h4>Destinations</h4>
              <ul className="footer-links">
                <li><Link to="/destinations/europe">Europe</Link></li>
                <li><Link to="/destinations/asia">Asia</Link></li>
                <li><Link to="/destinations/middle-east">Middle East</Link></li>
                <li><Link to="/destinations/africa">Africa</Link></li>
                <li><Link to="/destinations/usa">USA & Canada</Link></li>
                <li><Link to="/destinations/island-getaways">Island Getaways</Link></li>
                <li><Link to="/destinations">View All Destinations</Link></li>
              </ul>
            </div>

            <div className="footer-section">
              <h4>Travel Packages</h4>
              <ul className="footer-links">
                <li><Link to="/travel-packages">All Packages</Link></li>
                <li><Link to="/travel-packages?category=romantic">Romantic Getaways</Link></li>
                <li><Link to="/travel-packages?category=family">Family Holidays</Link></li>
                <li><Link to="/travel-packages?category=adventure">Adventure Tours</Link></li>
                <li><Link to="/travel-packages?category=luxury">Luxury Escapes</Link></li>
                <li><Link to="/travel-packages?category=beach">Beach Vacations</Link></li>
                <li><Link to="/travel-packages?category=cruise">Cruise Packages</Link></li>
              </ul>
            </div>

            <div className="footer-section">
              <h4>Services</h4>
              <ul className="footer-links">
                <li><Link to="/flights-hotels#flight-booking">Flight Booking</Link></li>
                <li><Link to="/flights-hotels#hotel-reservations">Hotel Reservations</Link></li>
                <li><Link to="/flights-hotels#airport-transfers">Airport Transfers</Link></li>
                <li><Link to="/flights-hotels#custom-itinerary">Custom Itineraries</Link></li>
                <li><Link to="/flights-hotels#travel-insurance">Travel Insurance</Link></li>
                <li><Link to="/flights-hotels#visa-assistance">Visa Assistance</Link></li>
                <li><Link to="/get-quote">Get a Quote</Link></li>
              </ul>
            </div>

            <div className="footer-section footer-newsletter">
              <h4>Newsletter</h4>
              <p className="newsletter-description">Subscribe to receive exclusive travel deals and destination inspiration</p>
              <form className="newsletter-form">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="newsletter-input"
                  required
                />
                <button type="submit" className="newsletter-button">
                  Subscribe <i className="fas fa-arrow-right"></i>
                </button>
              </form>
              <div className="footer-contact">
                <div className="contact-item">
                  <i className="fas fa-envelope"></i>
                  <span>info@ace-destinations.com</span>
                </div>
                <div className="contact-item">
                  <i className="fas fa-phone"></i>
                  <span>+44 7377675506</span>
                </div>
                <div className="contact-item">
                  <i className="fas fa-map-marker-alt"></i>
                  <span>124 City Road, EC1V 2NX, London</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <p>&copy; {new Date().getFullYear()} ACE Destinations. All rights reserved.</p>
            <div className="footer-legal">
              <Link to="/privacy">Privacy Policy</Link>
              <Link to="/terms">Terms & Conditions</Link>
              <Link to="/cookies">Cookie Policy</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

