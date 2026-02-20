import { useState } from 'react'
import axios from 'axios'
import { collection, addDoc } from 'firebase/firestore'
import { db } from '../config/firebase'
import { EMAIL_CONFIG } from '../config/emailConfig'
import { useLanguage } from '../context/LanguageContext'
import { getQuoteTranslations } from '../translations/getQuote'
import './GetQuote.css'

const GetQuote = () => {
  const { currentLanguage } = useLanguage()
  const translations = getQuoteTranslations[currentLanguage] || getQuoteTranslations.en
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    destination: '',
    travelDate: '',
    duration: '',
    travellers: '',
    budget: '',
    message: '',
    package: ''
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
      await addDoc(collection(db, 'quotes'), {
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
        subject: EMAIL_CONFIG.SUBJECTS.QUOTE,
        message: `
          Name: ${formData.name}
          Email: ${formData.email}
          Phone: ${formData.phone}
          Destination: ${formData.destination}
          Travel Date: ${formData.travelDate}
          Duration: ${formData.duration}
          Travellers: ${formData.travellers}
          Budget: ${formData.budget}
          Package: ${formData.package}
          Message: ${formData.message}
        `
      })

      setSubmitStatus('success')
      setFormData({
        name: '',
        email: '',
        phone: '',
        destination: '',
        travelDate: '',
        duration: '',
        travellers: '',
        budget: '',
        message: '',
        package: ''
      })
    } catch (error) {
      console.error('Error submitting quote:', error)
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="get-quote-page">
      {/* Hero Section */}
      <section className="quote-hero">
        <div className="hero-background">
          <img 
            src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1600&q=80" 
            alt="Get a Quote" 
            className="hero-image"
          />
          <div className="hero-overlay"></div>
        </div>
        <div className="container">
          <div className="hero-content">
            <p className="hero-subtitle">{translations.planYourJourney}</p>
            <h1 className="hero-title">{translations.getAQuote}</h1>
            <p className="hero-description">
              {translations.heroDescription}
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="quote-main">
        <div className="container">
          <div className="quote-layout">
            {/* Left Column - Information */}
            <div className="quote-info-section">
              <div className="info-header">
                <p className="section-subtitle">{translations.whyChooseUs}</p>
                <h2 className="section-title">{translations.yourTrustedTravelPartner}</h2>
                <div className="title-divider"></div>
                <p className="section-intro">
                  {translations.infoIntro}
                </p>
              </div>

              <div className="benefits-grid">
                <div className="benefit-card">
                  <div className="benefit-icon-wrapper">
                    <i className="fas fa-route"></i>
                  </div>
                  <h3>{translations.customisedItineraries}</h3>
                  <p>{translations.customisedItinerariesDesc}</p>
                </div>

                <div className="benefit-card">
                  <div className="benefit-icon-wrapper">
                    <i className="fas fa-hand-holding-usd"></i>
                  </div>
                  <h3>{translations.bestPriceGuarantee}</h3>
                  <p>{translations.bestPriceGuaranteeDesc}</p>
                </div>

                <div className="benefit-card">
                  <div className="benefit-icon-wrapper">
                    <i className="fas fa-headset"></i>
                  </div>
                  <h3>{translations.support247}</h3>
                  <p>{translations.support247Desc}</p>
                </div>

                <div className="benefit-card">
                  <div className="benefit-icon-wrapper">
                    <i className="fas fa-user-tie"></i>
                  </div>
                  <h3>{translations.expertGuidance}</h3>
                  <p>{translations.expertGuidanceDesc}</p>
                </div>
              </div>

              <div className="contact-quick">
                <h3>{translations.quickContact}</h3>
                <div className="quick-contact-items">
                  <a href="tel:+447377675506" className="quick-contact-item">
                    <i className="fas fa-phone-alt"></i>
                    <span>+44 7377675506</span>
                  </a>
                  <a href={`mailto:${EMAIL_CONFIG.DISPLAY_EMAIL}`} className="quick-contact-item">
                    <i className="fas fa-envelope"></i>
                    <span>{EMAIL_CONFIG.DISPLAY_EMAIL}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column - Quote Form */}
            <div className="quote-form-section">
              <div className="form-header">
                <h2 className="form-title">{translations.requestCustomQuote}</h2>
                <p className="form-intro">
                  {translations.formIntro}
                </p>
              </div>

              <form className="quote-form" onSubmit={handleSubmit}>
                <div className="form-row">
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
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="phone">{translations.phoneNumberRequired}</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      placeholder={translations.enterPhoneNumber}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="destination">{translations.destination}</label>
                    <input
                      type="text"
                      id="destination"
                      name="destination"
                      value={formData.destination}
                      onChange={handleChange}
                      placeholder={translations.destinationExample}
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="travelDate">{translations.preferredTravelDate}</label>
                    <input
                      type="date"
                      id="travelDate"
                      name="travelDate"
                      value={formData.travelDate}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="duration">{translations.duration}</label>
                    <select
                      id="duration"
                      name="duration"
                      value={formData.duration}
                      onChange={handleChange}
                    >
                      <option value="">{translations.selectDuration}</option>
                      <option value="3-5 days">{translations.duration3to5}</option>
                      <option value="6-8 days">{translations.duration6to8}</option>
                      <option value="9-12 days">{translations.duration9to12}</option>
                      <option value="13+ days">{translations.duration13plus}</option>
                    </select>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="travellers">{translations.numberOfTravellers}</label>
                    <input
                      type="number"
                      id="travellers"
                      name="travellers"
                      value={formData.travellers}
                      onChange={handleChange}
                      min="1"
                      placeholder={translations.numberOfPeople}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="budget">{translations.budgetRange}</label>
                    <select
                      id="budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                    >
                      <option value="">{translations.selectBudget}</option>
                      <option value="Under £1,000">{translations.budgetUnder1000}</option>
                      <option value="£1,000 - £2,000">{translations.budget1000to2000}</option>
                      <option value="£2,000 - £3,000">{translations.budget2000to3000}</option>
                      <option value="£3,000 - £5,000">{translations.budget3000to5000}</option>
                      <option value="Over £5,000">{translations.budgetOver5000}</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="package">{translations.interestedPackage}</label>
                  <input
                    type="text"
                    id="package"
                    name="package"
                    value={formData.package}
                    onChange={handleChange}
                    placeholder={translations.packageExample}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message">{translations.additionalDetails}</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="5"
                    placeholder={translations.additionalDetailsPlaceholder}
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
                      {translations.submitting}
                    </>
                  ) : (
                    <>
                      <span>{translations.submitRequest}</span>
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

export default GetQuote
