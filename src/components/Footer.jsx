import { Link } from 'react-router-dom'
import { EMAIL_CONFIG } from '../config/emailConfig'
import { useLanguage } from '../context/LanguageContext'
import { headerFooterTranslations } from '../translations/headerFooter'
import './Footer.css'

const Footer = () => {
  const { currentLanguage } = useLanguage()
  const translations = headerFooterTranslations[currentLanguage] || headerFooterTranslations.en
  
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-main">
          <div className="footer-content">
            <div className="footer-section footer-about">
              <div className="footer-logo">
                <img src="/ace-logo.png" alt="ACE Destinations" className="footer-logo-image" />
              </div>
              <p className="footer-tagline">{translations.yourJourneyOurExpertise}</p>
              <p className="footer-description">
                {translations.footerDescription}
              </p>
              <div className="footer-social">
                <h5>{translations.followUs}</h5>
                <div className="social-links">
                  <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-link">
                    <i className="fab fa-facebook-f"></i>
                  </a>
                  <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-link">
                    <i className="fab fa-instagram"></i>
                  </a>
                  <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" className="social-link">
                    <i className="fab fa-tiktok"></i>
                  </a>
                  <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-link">
                    <i className="fab fa-linkedin-in"></i>
                  </a>
                </div>
              </div>
            </div>

            <div className="footer-section">
              <h4>{translations.destinations}</h4>
              <ul className="footer-links">
                <li><Link to="/destinations/europe">{translations.europe}</Link></li>
                <li><Link to="/destinations/asia">{translations.asia}</Link></li>
                <li><Link to="/destinations/middle-east">{translations.middleEast}</Link></li>
                <li><Link to="/destinations/africa">{translations.africa}</Link></li>
                <li><Link to="/destinations/usa">{translations.usa}</Link></li>
                <li><Link to="/destinations/island-getaways">{translations.islandGetaways}</Link></li>
                <li><Link to="/destinations">{translations.viewAllDestinations}</Link></li>
              </ul>
            </div>

            <div className="footer-section">
              <h4>{translations.travelPackages}</h4>
              <ul className="footer-links">
                <li><Link to="/travel-packages">{translations.allPackages}</Link></li>
                <li><Link to="/travel-packages?category=romantic">{translations.romanticGetaways}</Link></li>
                <li><Link to="/travel-packages?category=family">{translations.familyHolidays}</Link></li>
                <li><Link to="/travel-packages?category=adventure">{translations.adventureTours}</Link></li>
                <li><Link to="/travel-packages?category=luxury">{translations.luxuryEscapes}</Link></li>
                <li><Link to="/travel-packages?category=beach">{translations.beachVacations}</Link></li>
                <li><Link to="/travel-packages?category=cruise">{translations.cruisePackages}</Link></li>
              </ul>
            </div>

            <div className="footer-section">
              <h4>{translations.services}</h4>
              <ul className="footer-links">
                <li><Link to="/flights-hotels#flight-booking">{translations.flightBooking}</Link></li>
                <li><Link to="/flights-hotels#hotel-reservations">{translations.hotelReservations}</Link></li>
                <li><Link to="/flights-hotels#airport-transfers">{translations.airportTransfers}</Link></li>
                <li><Link to="/flights-hotels#custom-itinerary">{translations.customItineraries}</Link></li>
                <li><Link to="/flights-hotels#travel-insurance">{translations.travelInsurance}</Link></li>
                <li><Link to="/flights-hotels#visa-assistance">{translations.visaAssistance}</Link></li>
                <li><Link to="/get-quote">{translations.getAQuote}</Link></li>
              </ul>
            </div>

            <div className="footer-section footer-newsletter">
              <h4>{translations.newsletter}</h4>
              <p className="newsletter-description">{translations.newsletterDescription}</p>
              <form className="newsletter-form">
                <input 
                  type="email" 
                  placeholder={translations.enterYourEmail} 
                  className="newsletter-input"
                  required
                />
                <button type="submit" className="newsletter-button">
                  {translations.subscribe} <i className="fas fa-arrow-right"></i>
                </button>
              </form>
              <div className="footer-contact">
                <div className="contact-item">
                  <i className="fas fa-envelope"></i>
                  <span>{EMAIL_CONFIG.DISPLAY_EMAIL}</span>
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
            <p>&copy; {new Date().getFullYear()} ACE Destinations. {translations.allRightsReserved}.</p>
            <div className="footer-legal">
              <Link to="/privacy">{translations.privacyPolicy}</Link>
              <Link to="/terms">{translations.termsConditions}</Link>
              <Link to="/cookies">{translations.cookiePolicy}</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

