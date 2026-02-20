import { useState } from 'react'
import axios from 'axios'
import { collection, addDoc } from 'firebase/firestore'
import { db } from '../config/firebase'
import { EMAIL_CONFIG } from '../config/emailConfig'
import { useLanguage } from '../context/LanguageContext'
import { contactTranslations } from '../translations/contact'
import './Contact.css'

const Contact = () => {
  const { currentLanguage } = useLanguage()
  const translations = contactTranslations[currentLanguage] || contactTranslations.en
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus(null)

    try {
      // Save to Firebase (optional - form will still work if this fails)
      try {
        await addDoc(collection(db, 'contacts'), {
          ...formData,
          timestamp: new Date(),
          status: 'new'
        })
      } catch (firebaseError) {
        // Log Firebase error but continue with email sending
        console.warn('Firebase save failed (this is optional):', firebaseError)
      }

      // Send email via PHP API
      await axios.post('/api/send-email.php', {
        to: EMAIL_CONFIG.CONTACT_EMAIL,
        subject: EMAIL_CONFIG.SUBJECTS.CONTACT,
        message: `
          Name: ${formData.name}
          Email: ${formData.email}
          Phone: ${formData.phone}
          Subject: ${formData.subject || 'General Inquiry'}
          Message: ${formData.message}
        `
      })

      setSubmitStatus('success')
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      })
    } catch (error) {
      console.error('Error submitting contact form:', error)
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="contact-page">
      {/* Hero Section */}
      <section className="contact-hero">
        <div className="hero-background">
          <img 
            src="/contact-us-page.jpeg" 
            alt="Contact Us" 
            className="hero-image"
          />
          <div className="hero-overlay"></div>
        </div>
        <div className="container">
          <div className="hero-content">
            <p className="hero-subtitle">{translations.getInTouch}</p>
            <h1 className="hero-title">{translations.contactUs}</h1>
            <p className="hero-description">
              {translations.heroDescription}
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="contact-main">
        <div className="container">
          <div className="contact-layout">
            {/* Left Column - Contact Information */}
            <div className="contact-info-section">
              <div className="contact-info-card">
                <div className="contact-item-compact">
                  <i className="fas fa-envelope"></i>
                  <div className="contact-item-content">
                    <span className="contact-label">{translations.email}</span>
                    <a href={`mailto:${EMAIL_CONFIG.DISPLAY_EMAIL}`} className="contact-value">
                      {EMAIL_CONFIG.DISPLAY_EMAIL}
                    </a>
                  </div>
                </div>

                <div className="contact-item-compact">
                  <i className="fas fa-phone"></i>
                  <div className="contact-item-content">
                    <span className="contact-label">{translations.phone}</span>
                    <a href="tel:+447377675506" className="contact-value">
                      +44 7377675506
                    </a>
                  </div>
                </div>

                <div className="contact-item-compact">
                  <i className="fas fa-map-marker-alt"></i>
                  <div className="contact-item-content">
                    <span className="contact-label">{translations.address}</span>
                    <address className="contact-value">
                      124 City Road, EC1V 2NX<br />
                      London, United Kingdom
                    </address>
                  </div>
                </div>
              </div>

              <div className="contact-info-card">
                <h4 className="info-card-title">{translations.businessHours}</h4>
                <div className="hours-compact">
                  <div className="hours-row">
                    <span className="hours-day">{translations.mondayFriday}</span>
                    <span className="hours-time">{translations.hours1}</span>
                  </div>
                  <div className="hours-row">
                    <span className="hours-day">{translations.saturday}</span>
                    <span className="hours-time">{translations.hours2}</span>
                  </div>
                  <div className="hours-row">
                    <span className="hours-day">{translations.sunday}</span>
                    <span className="hours-time">{translations.closed}</span>
                  </div>
                </div>
              </div>

              <div className="contact-info-card">
                <h4 className="info-card-title">{translations.followUs}</h4>
                <div className="social-links-compact">
                  <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-link-compact">
                    <i className="fab fa-facebook-f"></i>
                  </a>
                  <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-link-compact">
                    <i className="fab fa-instagram"></i>
                  </a>
                  <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" className="social-link-compact">
                    <i className="fab fa-tiktok"></i>
                  </a>
                  <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-link-compact">
                    <i className="fab fa-linkedin-in"></i>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column - Contact Form */}
            <div className="contact-form-section">
              <h2 className="form-title">{translations.sendUsMessage}</h2>
              <p className="form-intro">
                {translations.formIntro}
              </p>

              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="name">{translations.fullNameRequired}</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder={translations.enterFullName}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">{translations.emailAddressRequired}</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder={translations.enterEmailAddress}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="phone">{translations.phoneNumber}</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder={translations.enterPhoneNumber}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="subject">{translations.subject}</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder={translations.whatIsThisRegarding}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message">{translations.messageRequired}</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="6"
                    placeholder={translations.tellUsHowWeCanHelp}
                  ></textarea>
                </div>

                {submitStatus === 'success' && (
                  <div className="form-message success">
                    <i className="fas fa-check-circle"></i>
                    {translations.successMessage}
                  </div>
                )}

                {submitStatus === 'error' && (
                  <div className="form-message error">
                    <i className="fas fa-exclamation-circle"></i>
                    {translations.errorMessage}
                  </div>
                )}

                <button type="submit" className="submit-btn" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <i className="fas fa-spinner fa-spin"></i>
                      {translations.sending}
                    </>
                  ) : (
                    <>
                      <span>{translations.sendMessage}</span>
                      <i className="fas fa-arrow-right"></i>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact

