import { useState } from 'react'
import axios from 'axios'
import { collection, addDoc } from 'firebase/firestore'
import { db } from '../config/firebase'
import './GetQuote.css'

const GetQuote = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    destination: '',
    travelDate: '',
    duration: '',
    travelers: '',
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
      // Save to Firebase
      await addDoc(collection(db, 'quotes'), {
        ...formData,
        timestamp: new Date(),
        status: 'new'
      })

      // Send email via PHP API
      await axios.post('/api/send-email.php', {
        to: 'info@acedestinations.com',
        subject: `New Quote Request from ${formData.name}`,
        message: `
          Name: ${formData.name}
          Email: ${formData.email}
          Phone: ${formData.phone}
          Destination: ${formData.destination}
          Travel Date: ${formData.travelDate}
          Duration: ${formData.duration}
          Travelers: ${formData.travelers}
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
        travelers: '',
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
            <p className="hero-subtitle">Plan Your Journey</p>
            <h1 className="hero-title">Get a Quote</h1>
            <p className="hero-description">
              Tell us about your dream trip and our travel experts will create a customized quote tailored to your preferences and budget.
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
                <p className="section-subtitle">Why Choose Us</p>
                <h2 className="section-title">Your Trusted Travel Partner</h2>
                <div className="title-divider"></div>
                <p className="section-intro">
                  We're committed to making your travel dreams come true. Fill out the form and let our experts handle the rest.
                </p>
              </div>

              <div className="benefits-grid">
                <div className="benefit-card">
                  <div className="benefit-icon-wrapper">
                    <i className="fas fa-route"></i>
                  </div>
                  <h3>Customized Itineraries</h3>
                  <p>Tailored travel plans designed specifically for your preferences, interests, and budget.</p>
                </div>

                <div className="benefit-card">
                  <div className="benefit-icon-wrapper">
                    <i className="fas fa-hand-holding-usd"></i>
                  </div>
                  <h3>Best Price Guarantee</h3>
                  <p>We work with trusted partners to ensure you get the best value for your money.</p>
                </div>

                <div className="benefit-card">
                  <div className="benefit-icon-wrapper">
                    <i className="fas fa-headset"></i>
                  </div>
                  <h3>24/7 Support</h3>
                  <p>Our dedicated team is available around the clock to assist you throughout your journey.</p>
                </div>

                <div className="benefit-card">
                  <div className="benefit-icon-wrapper">
                    <i className="fas fa-user-tie"></i>
                  </div>
                  <h3>Expert Guidance</h3>
                  <p>Years of experience and local knowledge to help you discover hidden gems and authentic experiences.</p>
                </div>
              </div>

              <div className="contact-quick">
                <h3>Quick Contact</h3>
                <div className="quick-contact-items">
                  <a href="tel:+447377675506" className="quick-contact-item">
                    <i className="fas fa-phone-alt"></i>
                    <span>+44 7377675506</span>
                  </a>
                  <a href="mailto:info@ace-destinations.com" className="quick-contact-item">
                    <i className="fas fa-envelope"></i>
                    <span>info@ace-destinations.com</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column - Quote Form */}
            <div className="quote-form-section">
              <div className="form-header">
                <h2 className="form-title">Request a Custom Quote</h2>
                <p className="form-intro">
                  Tell us about your dream trip and we'll craft a personalized itinerary for you.
                </p>
              </div>

              <form className="quote-form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Full Name *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Enter your full name"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">Email Address *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="Enter your email address"
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="phone">Phone Number *</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      placeholder="Enter your phone number"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="destination">Destination</label>
                    <input
                      type="text"
                      id="destination"
                      name="destination"
                      value={formData.destination}
                      onChange={handleChange}
                      placeholder="e.g., Maldives, Paris, Thailand"
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="travelDate">Preferred Travel Date</label>
                    <input
                      type="date"
                      id="travelDate"
                      name="travelDate"
                      value={formData.travelDate}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="duration">Duration</label>
                    <select
                      id="duration"
                      name="duration"
                      value={formData.duration}
                      onChange={handleChange}
                    >
                      <option value="">Select duration</option>
                      <option value="3-5 days">3-5 days</option>
                      <option value="6-8 days">6-8 days</option>
                      <option value="9-12 days">9-12 days</option>
                      <option value="13+ days">13+ days</option>
                    </select>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="travelers">Number of Travelers</label>
                    <input
                      type="number"
                      id="travelers"
                      name="travelers"
                      value={formData.travelers}
                      onChange={handleChange}
                      min="1"
                      placeholder="Number of people"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="budget">Budget Range</label>
                    <select
                      id="budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                    >
                      <option value="">Select budget</option>
                      <option value="Under £1,000">Under £1,000</option>
                      <option value="£1,000 - £2,000">£1,000 - £2,000</option>
                      <option value="£2,000 - £3,000">£2,000 - £3,000</option>
                      <option value="£3,000 - £5,000">£3,000 - £5,000</option>
                      <option value="Over £5,000">Over £5,000</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="package">Interested Package (Optional)</label>
                  <input
                    type="text"
                    id="package"
                    name="package"
                    value={formData.package}
                    onChange={handleChange}
                    placeholder="e.g., Honeymoon in Maldives"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message">Additional Details</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="5"
                    placeholder="Tell us about your travel preferences, special requirements, or any questions you have..."
                  ></textarea>
                </div>

                {submitStatus === 'success' && (
                  <div className="form-message success">
                    <i className="fas fa-check-circle"></i>
                    Thank you! We've received your request and will contact you within 24 hours.
                  </div>
                )}

                {submitStatus === 'error' && (
                  <div className="form-message error">
                    <i className="fas fa-exclamation-circle"></i>
                    There was an error submitting your request. Please try again.
                  </div>
                )}

                <button type="submit" className="submit-btn" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <i className="fas fa-spinner fa-spin"></i>
                      Submitting...
                    </>
                  ) : (
                    <>
                      <span>Submit Request</span>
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
