import { useState } from 'react'
import axios from 'axios'
import { collection, addDoc } from 'firebase/firestore'
import { db } from '../config/firebase'
import './Contact.css'

const Contact = () => {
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
      // Save to Firebase
      await addDoc(collection(db, 'contacts'), {
        ...formData,
        timestamp: new Date(),
        status: 'new'
      })

      // Send email via PHP API
      await axios.post('/api/send-email.php', {
        to: 'info@acedestinations.com',
        subject: `Contact Form: ${formData.subject || 'General Inquiry'}`,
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
            src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1600&q=80" 
            alt="Contact Us" 
            className="hero-image"
          />
          <div className="hero-overlay"></div>
        </div>
        <div className="container">
          <div className="hero-content">
            <p className="hero-subtitle">Get in Touch</p>
            <h1 className="hero-title">Contact Us</h1>
            <p className="hero-description">
              We're here to help you plan your perfect journey. Reach out to us anytime.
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
                    <span className="contact-label">Email</span>
                    <a href="mailto:info@ace-destinations.com" className="contact-value">
                      info@ace-destinations.com
                    </a>
                  </div>
                </div>

                <div className="contact-item-compact">
                  <i className="fas fa-phone"></i>
                  <div className="contact-item-content">
                    <span className="contact-label">Phone</span>
                    <a href="tel:+447377675506" className="contact-value">
                      +44 7377675506
                    </a>
                  </div>
                </div>

                <div className="contact-item-compact">
                  <i className="fas fa-map-marker-alt"></i>
                  <div className="contact-item-content">
                    <span className="contact-label">Address</span>
                    <address className="contact-value">
                      124 City Road, EC1V 2NX<br />
                      London, United Kingdom
                    </address>
                  </div>
                </div>
              </div>

              <div className="contact-info-card">
                <h4 className="info-card-title">Business Hours</h4>
                <div className="hours-compact">
                  <div className="hours-row">
                    <span className="hours-day">Monday - Friday</span>
                    <span className="hours-time">9:00 AM - 6:00 PM</span>
                  </div>
                  <div className="hours-row">
                    <span className="hours-day">Saturday</span>
                    <span className="hours-time">10:00 AM - 4:00 PM</span>
                  </div>
                  <div className="hours-row">
                    <span className="hours-day">Sunday</span>
                    <span className="hours-time">Closed</span>
                  </div>
                </div>
              </div>

              <div className="contact-info-card">
                <h4 className="info-card-title">Follow Us</h4>
                <div className="social-links-compact">
                  <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-link-compact">
                    <i className="fab fa-facebook-f"></i>
                  </a>
                  <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-link-compact">
                    <i className="fab fa-instagram"></i>
                  </a>
                  <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-link-compact">
                    <i className="fab fa-twitter"></i>
                  </a>
                  <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-link-compact">
                    <i className="fab fa-linkedin-in"></i>
                  </a>
                  <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="social-link-compact">
                    <i className="fab fa-youtube"></i>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column - Contact Form */}
            <div className="contact-form-section">
              <h2 className="form-title">Send Us a Message</h2>
              <p className="form-intro">
                Fill out the form below and we'll get back to you as soon as possible.
              </p>

              <form className="contact-form" onSubmit={handleSubmit}>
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

                <div className="form-group">
                  <label htmlFor="phone">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter your phone number"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="subject">Subject</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="What is this regarding?"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="6"
                    placeholder="Tell us how we can help you..."
                  ></textarea>
                </div>

                {submitStatus === 'success' && (
                  <div className="form-message success">
                    <i className="fas fa-check-circle"></i>
                    Thank you! We've received your message and will get back to you within 24 hours.
                  </div>
                )}

                {submitStatus === 'error' && (
                  <div className="form-message error">
                    <i className="fas fa-exclamation-circle"></i>
                    There was an error sending your message. Please try again or contact us directly.
                  </div>
                )}

                <button type="submit" className="submit-btn" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <i className="fas fa-spinner fa-spin"></i>
                      Sending...
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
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

