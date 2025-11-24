import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { packagesData } from '../data/packagesData'
import axios from 'axios'
import { collection, addDoc } from 'firebase/firestore'
import { db } from '../config/firebase'
import DatePicker from 'react-datepicker'
import 'react-datepicker/dist/react-datepicker.css'
import PhoneInput from 'react-phone-number-input'
import 'react-phone-number-input/style.css'
import './PackageDetail.css'

const PackageDetail = () => {
  const { slug } = useParams()
  const [packageData, setPackageData] = useState(null)
  const [selectedImage, setSelectedImage] = useState(null)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    travelDate: null,
    travelers: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)

  useEffect(() => {
    window.scrollTo(0, 0)
    const pkg = packagesData.find(p => p.slug === slug)
    
    if (pkg) {
      setPackageData(pkg)
      setSelectedImage(pkg.featuredImage || pkg.image)
    } else {
      setPackageData(null)
    }
  }, [slug])

  const handleImageClick = (image) => {
    setSelectedImage(image)
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleDateChange = (date) => {
    setFormData({
      ...formData,
      travelDate: date
    })
  }

  const handlePhoneChange = (value) => {
    setFormData({
      ...formData,
      phone: value || ''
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
        travelDate: formData.travelDate ? formData.travelDate.toISOString() : null,
        package: packageData.title,
        destination: packageData.destination,
        duration: packageData.duration,
        price: packageData.price,
        timestamp: new Date(),
        status: 'new'
      })

      // Send email via PHP API
      const response = await axios.post('/api/send-email.php', {
        to: 'info@acedestinations.com',
        subject: `Quote Request for ${packageData.title}`,
        message: `
          Package: ${packageData.title}
          Destination: ${packageData.destination}
          Duration: ${packageData.duration}
          Price: ${packageData.price} ${packageData.priceType}
          
          Contact Details:
          Name: ${formData.name}
          Email: ${formData.email}
          Phone: ${formData.phone}
          Travel Date: ${formData.travelDate ? formData.travelDate.toLocaleDateString() : 'Not specified'}
          Number of Travelers: ${formData.travelers}
          Message: ${formData.message}
        `
      })

      setSubmitStatus('success')
      setFormData({
        name: '',
        email: '',
        phone: '',
        travelDate: null,
        travelers: '',
        message: ''
      })
    } catch (error) {
      console.error('Error submitting quote:', error)
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (!packageData) {
    return (
      <div className="package-detail">
        <div className="container">
          <div className="not-found">
            <h2>Package Not Found</h2>
            <p>We couldn't find a package with slug: {slug}</p>
            <Link to="/travel-packages" className="btn btn-primary">
              View All Packages
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="package-detail">
      {/* Main Content */}
      <section className="package-main-content">
        <div className="container">
          <div className="content-layout">
            {/* Left Column - Gallery and Description */}
            <div className="content-left">
              {/* Package Info Section */}
              <div className="package-info-section">
                <div className="package-meta-row">
                  <div className="meta-item">
                    <i className="fas fa-map-marker-alt"></i>
                    <span>{packageData.destination}</span>
                  </div>
                  <div className="meta-item">
                    <i className="fas fa-clock"></i>
                    <span>{packageData.duration}</span>
                  </div>
                  <div className="package-category-badge">{packageData.category}</div>
                </div>
                <h1 className="package-title-main">{packageData.title}</h1>
              </div>

              {/* Gallery Section */}
              <div className="gallery-section">
                <div className="main-image">
                  <img src={selectedImage || packageData.featuredImage} alt={packageData.title} />
                </div>
                <div className="gallery-thumbnails">
                  {[packageData.featuredImage, ...packageData.galleryImages].slice(0, 6).map((image, index) => (
                    <div
                      key={index}
                      className={`thumbnail ${selectedImage === image ? 'active' : ''}`}
                      onClick={() => handleImageClick(image)}
                    >
                      <img src={image} alt={`${packageData.title} - Image ${index + 1}`} />
                    </div>
                  ))}
                </div>
              </div>

              {/* Description Section */}
              <div className="description-section">
                <h2 className="section-title">Package Overview</h2>
                <p className="short-description">{packageData.shortDescription}</p>
                <div className="long-description">
                  {packageData.longDescription.split('\n\n').map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column - Price and Contact Form */}
            <div className="content-right">
              <div className="booking-card">
                <div className="price-section">
                  <div className="price-amount">{packageData.price}</div>
                  <div className="price-type">{packageData.priceType}</div>
                </div>

                <div className="contact-form-section">
                  <h3>Contact Us</h3>
                  
                  <form className="package-contact-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                      <label htmlFor="name">Full Name *</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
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
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="phone">Phone Number *</label>
                      <PhoneInput
                        international
                        defaultCountry="GB"
                        value={formData.phone}
                        onChange={handlePhoneChange}
                        className="phone-input-wrapper"
                        id="phone"
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="travelDate">Preferred Travel Date</label>
                      <DatePicker
                        selected={formData.travelDate}
                        onChange={handleDateChange}
                        minDate={new Date()}
                        dateFormat="dd/MM/yyyy"
                        placeholderText="Select a date"
                        className="date-picker-input"
                        id="travelDate"
                        showPopperArrow={false}
                        calendarClassName="custom-calendar"
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="travelers">Number of Travelers</label>
                      <input
                        type="number"
                        id="travelers"
                        name="travelers"
                        value={formData.travelers}
                        onChange={handleChange}
                        min="1"
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="message">Additional Details</label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows="4"
                        placeholder="Tell us about your preferences or special requirements..."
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
                          <span>Submit Now</span>
                          <i className="fas fa-arrow-right"></i>
                        </>
                      )}
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default PackageDetail
